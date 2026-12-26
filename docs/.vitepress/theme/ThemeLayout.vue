<script setup lang="ts">
import DefaultTheme, { useSidebar } from 'vitepress/theme'
import { useRoute, useRouter, withBase } from 'vitepress'
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import {
  normalizeAppPath,
  getSubjectFromPath,
  isSubjectIndexPath,
  getSubjectProgress,
  saveReadingProgress,
  formatShortLabel
} from './readingProgress'

const SIDEBAR_PREF_KEY = 'automotive_hub_sidebar_collapsed_v1'

const { Layout } = DefaultTheme
const { hasSidebar } = useSidebar()
const route = useRoute()
const router = useRouter()

const sidebarCollapsed = ref(false)

function applySidebarCollapsed(collapsed: boolean) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (collapsed) {
    root.dataset.sidebarCollapsed = 'true'
  } else {
    delete root.dataset.sidebarCollapsed
  }
}

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
  applySidebarCollapsed(sidebarCollapsed.value)
  try {
    window.localStorage.setItem(SIDEBAR_PREF_KEY, sidebarCollapsed.value ? '1' : '0')
  } catch {
    // Ignore storage errors
  }
}

const resumeToast = ref<{ visible: boolean; label: string; pct: number }>({
  visible: false,
  label: '',
  pct: 0
})

let scrollTimer: number | null = null
let toastTimer: number | null = null
let restoreCancel: (() => void) | null = null
let isRestoringScroll = false
let lastKnownPath = ''

function syncSubjectTheme(path: string) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const subject = getSubjectFromPath(path)
  if (subject) {
    root.dataset.subject = subject
  } else {
    delete root.dataset.subject
  }
}

function getCurrentDocTitle(): string {
  if (typeof document === 'undefined') return ''
  const h1 = document.querySelector('.vp-doc h1')
  const text = h1?.textContent?.trim()
  if (text) return text.slice(0, 80)
  return document.title.replace(/\s*\|\s*AUTOMOTIVE HUB.*$/i, '').trim().slice(0, 80)
}

function getScrollPct(y: number): number {
  const doc = document.documentElement
  const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight)
  if (maxScroll <= 0) return 0
  return Math.min(100, Math.max(0, Math.round((y / maxScroll) * 100)))
}

function saveCurrentScroll() {
  if (typeof window === 'undefined' || isRestoringScroll) return
  const norm = normalizeAppPath(window.location.pathname)
  const subject = getSubjectFromPath(norm)
  if (!subject || isSubjectIndexPath(norm)) return
  const y = window.scrollY || 0
  saveReadingProgress(norm, {
    scrollY: y,
    scrollPct: getScrollPct(y),
    title: getCurrentDocTitle()
  })
}

function scheduleScrollSave() {
  if (isRestoringScroll) return
  if (scrollTimer !== null) window.clearTimeout(scrollTimer)
  scrollTimer = window.setTimeout(() => {
    scrollTimer = null
    saveCurrentScroll()
  }, 220)
}

function showResumeToast(path: string, pct: number) {
  resumeToast.value = {
    visible: true,
    label: formatShortLabel(path),
    pct
  }
  if (toastTimer !== null) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    resumeToast.value.visible = false
    toastTimer = null
  }, 4500)
}

function scrollToTopAndReset() {
  if (restoreCancel) {
    restoreCancel()
    restoreCancel = null
  }
  resumeToast.value.visible = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
  const norm = normalizeAppPath(window.location.pathname)
  saveReadingProgress(norm, { scrollY: 0, scrollPct: 0, title: getCurrentDocTitle() })
}

function cancelActiveRestore() {
  if (restoreCancel) {
    restoreCancel()
    restoreCancel = null
  }
}

function restoreScrollPosition(targetY: number, path: string, pct: number) {
  if (typeof window === 'undefined' || targetY <= 40) return
  cancelActiveRestore()

  isRestoringScroll = true
  const timeouts: number[] = []
  let cancelled = false

  const cleanup = () => {
    if (cancelled) return
    cancelled = true
    isRestoringScroll = false
    timeouts.forEach((id) => window.clearTimeout(id))
    window.removeEventListener('wheel', cleanup)
    window.removeEventListener('touchstart', cleanup)
    window.removeEventListener('keydown', onKeyCancel)
  }

  const onKeyCancel = (e: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
      cleanup()
    }
  }

  const apply = () => {
    if (cancelled) return
    const doc = document.documentElement
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight)
    const clamped = maxScroll > 0 ? Math.min(targetY, maxScroll) : targetY
    window.scrollTo({ top: clamped, behavior: 'instant' as ScrollBehavior })
  }

  window.addEventListener('wheel', cleanup, { passive: true, once: true })
  window.addEventListener('touchstart', cleanup, { passive: true, once: true })
  window.addEventListener('keydown', onKeyCancel, { passive: true })

  nextTick(() => {
    apply()
    requestAnimationFrame(apply)
  })
  timeouts.push(window.setTimeout(apply, 180))
  timeouts.push(window.setTimeout(apply, 420))
  timeouts.push(
    window.setTimeout(() => {
      apply()
      cleanup()
    }, 650)
  )

  restoreCancel = cleanup
  showResumeToast(path, pct)
}

function decorateSidebarVisited() {
  if (typeof document === 'undefined') return
  const subject = getSubjectFromPath(route.path)
  if (!subject) return
  const progress = getSubjectProgress(subject)
  const visitedSet = new Set(progress?.visited || [])
  const links = document.querySelectorAll<HTMLAnchorElement>('.VPSidebarItem a.link')
  links.forEach((a) => {
    const href = a.getAttribute('href') || ''
    const norm = normalizeAppPath(href)
    if (visitedSet.has(norm) && !isSubjectIndexPath(norm)) {
      a.classList.add('is-read')
    } else {
      a.classList.remove('is-read')
    }
  })
}

function closeOpenMenus() {
  if (typeof document === 'undefined') return
  const active = document.activeElement as HTMLElement | null
  if (active && typeof active.blur === 'function') {
    active.blur()
  }
  document.querySelectorAll('.VPFlyout .button[aria-expanded="true"]').forEach((btn) => {
    btn.setAttribute('aria-expanded', 'false')
  })
}

function handleEnterPage(rawHref: string, fromHref: string, isInitialMount = false) {
  if (typeof window === 'undefined') return
  const hasHash = rawHref.includes('#') || (isInitialMount && Boolean(window.location.hash))
  const normTo = normalizeAppPath(rawHref)
  const normFrom = fromHref ? normalizeAppPath(fromHref) : ''
  const toSubject = getSubjectFromPath(normTo)
  const fromSubject = normFrom ? getSubjectFromPath(normFrom) : null

  syncSubjectTheme(normTo)

  // If landing directly on a subject index page (e.g. opening /ebs211/ from bookmark or new tab),
  // jump straight to the last read chapter unless the user navigated back from a chapter of that same subject.
  if (toSubject && isSubjectIndexPath(normTo)) {
    const cameFromSameSubjectChapter =
      fromSubject === toSubject && normFrom !== '' && !isSubjectIndexPath(normFrom)
    if (!cameFromSameSubjectChapter) {
      const progress = getSubjectProgress(toSubject)
      if (progress?.lastPath && !isSubjectIndexPath(progress.lastPath)) {
        const targetHref = withBase(progress.lastPath)
        window.setTimeout(() => {
          router.go(targetHref)
        }, 0)
        return
      }
    }
    return
  }

  // Inside a chapter page
  if (toSubject && !isSubjectIndexPath(normTo)) {
    const saved = getSubjectProgress(toSubject)
    const shouldRestore =
      !hasHash &&
      saved &&
      saved.lastPath === normTo &&
      saved.scrollY > 40 &&
      (isInitialMount || fromSubject !== toSubject || isSubjectIndexPath(normFrom))

    if (shouldRestore) {
      restoreScrollPosition(saved.scrollY, normTo, saved.scrollPct)
    } else {
      // Save visit right away without wiping existing scrollY on same page reload
      saveReadingProgress(normTo, {
        title: getCurrentDocTitle(),
        preserveScrollIfZero: true
      })
    }

    nextTick(() => {
      window.setTimeout(decorateSidebarVisited, 80)
    })
  }
}

onMounted(() => {
  try {
    sidebarCollapsed.value = window.localStorage.getItem(SIDEBAR_PREF_KEY) === '1'
  } catch {
    sidebarCollapsed.value = false
  }
  applySidebarCollapsed(sidebarCollapsed.value)

  syncSubjectTheme(route.path)
  lastKnownPath = normalizeAppPath(window.location.pathname)

  // Hook VitePress router to save current scroll & seamlessly redirect subject index links
  router.onBeforeRouteChange = (to: string) => {
    cancelActiveRestore()
    if (scrollTimer !== null) {
      window.clearTimeout(scrollTimer)
      scrollTimer = null
    }
    saveCurrentScroll()

    const normFrom = normalizeAppPath(window.location.pathname)
    const normTo = normalizeAppPath(to)
    lastKnownPath = normFrom

    const toSubject = getSubjectFromPath(normTo)
    const fromSubject = getSubjectFromPath(normFrom)

    if (toSubject && isSubjectIndexPath(normTo) && !to.includes('#')) {
      const cameFromSameSubjectChapter = fromSubject === toSubject && !isSubjectIndexPath(normFrom)
      if (!cameFromSameSubjectChapter) {
        const progress = getSubjectProgress(toSubject)
        if (progress?.lastPath && !isSubjectIndexPath(progress.lastPath)) {
          closeOpenMenus()
          const targetHref = withBase(progress.lastPath)
          window.setTimeout(() => {
            router.go(targetHref)
          }, 0)
          return false
        }
      }
    }
    return true
  }

  router.onAfterRouteChange = (to: string) => {
    closeOpenMenus()
    handleEnterPage(to, lastKnownPath, false)
    lastKnownPath = normalizeAppPath(to)
  }

  // Initial page load check (including direct URL / bookmark open / refresh)
  const referrerNorm = document.referrer ? normalizeAppPath(document.referrer) : ''
  handleEnterPage(window.location.pathname + window.location.hash, referrerNorm, true)

  window.addEventListener('scroll', scheduleScrollSave, { passive: true })
  window.addEventListener('beforeunload', saveCurrentScroll)
  window.addEventListener('pagehide', saveCurrentScroll)
  document.addEventListener('visibilitychange', onVisibilityChange)
  window.addEventListener('hub-progress-updated', decorateSidebarVisited)
})

function onVisibilityChange() {
  if (document.visibilityState === 'hidden') saveCurrentScroll()
}

onUnmounted(() => {
  cancelActiveRestore()
  if (scrollTimer !== null) window.clearTimeout(scrollTimer)
  if (toastTimer !== null) window.clearTimeout(toastTimer)
  window.removeEventListener('scroll', scheduleScrollSave)
  window.removeEventListener('beforeunload', saveCurrentScroll)
  window.removeEventListener('pagehide', saveCurrentScroll)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  window.removeEventListener('hub-progress-updated', decorateSidebarVisited)
})

watch(
  () => route.path,
  (newPath) => {
    syncSubjectTheme(newPath)
    nextTick(() => decorateSidebarVisited())
  },
  { immediate: true }
)
</script>

<template>
  <Layout>
    <template #nav-bar-content-before>
      <button
        v-if="hasSidebar"
        type="button"
        class="hub-sidebar-toggle"
        :aria-label="sidebarCollapsed ? 'Mở mục lục' : 'Thu gọn mục lục'"
        :aria-expanded="!sidebarCollapsed"
        :title="sidebarCollapsed ? 'Mở mục lục' : 'Thu gọn mục lục'"
        @click="toggleSidebar"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="9" y1="4" x2="9" y2="20" />
          <path v-if="sidebarCollapsed" d="M13 10l2.5 2-2.5 2" />
          <path v-else d="M15.5 10l-2.5 2 2.5 2" />
        </svg>
      </button>
    </template>
  </Layout>

  <Transition name="hub-toast">
    <div v-if="resumeToast.visible" class="hub-resume-toast" role="status" aria-live="polite">
      <span class="hub-resume-text">
        Tiếp tục {{ resumeToast.label }}<template v-if="resumeToast.pct > 0"> ({{ resumeToast.pct }}%)</template>
      </span>
      <button type="button" class="hub-resume-btn" @click="scrollToTopAndReset">
        Về đầu
      </button>
    </div>
  </Transition>
</template>
