import { subjects } from './subjects'

const STORAGE_KEY = 'automotive_hub_reading_v1'
const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '')

export interface SubjectProgress {
  lastPath: string
  lastTitle: string
  scrollY: number
  scrollPct: number
  visited: string[]
  updatedAt: number
}

export type ReadingStore = Record<string, SubjectProgress>

const SUBJECT_CODES = new Set(subjects.map((s) => s.code.toLowerCase()))

export function normalizeAppPath(rawHref: string): string {
  if (!rawHref) return '/'
  let path = rawHref
  try {
    if (/^https?:\/\//i.test(rawHref) && typeof window !== 'undefined') {
      const url = new URL(rawHref)
      if (url.origin !== window.location.origin) return rawHref
      path = url.pathname
    } else {
      path = rawHref.split('#')[0].split('?')[0]
    }
  } catch {
    path = rawHref.split('#')[0].split('?')[0]
  }

  if (BASE_PREFIX && path.startsWith(BASE_PREFIX)) {
    path = path.slice(BASE_PREFIX.length) || '/'
  }
  if (!path.startsWith('/')) path = '/' + path
  path = path.replace(/\.html$/i, '')
  path = path.replace(/\/index$/i, '/')
  if (path.length > 1 && path.endsWith('/')) {
    // Keep trailing slash only for subject index pages (single segment like /ebs211/)
    const trimmed = path.replace(/\/+$/, '')
    const parts = trimmed.split('/').filter(Boolean)
    path = parts.length === 1 && SUBJECT_CODES.has(parts[0].toLowerCase()) ? `/${parts[0].toLowerCase()}/` : trimmed
  } else {
    const parts = path.split('/').filter(Boolean)
    if (parts.length === 1 && SUBJECT_CODES.has(parts[0].toLowerCase())) {
      path = `/${parts[0].toLowerCase()}/`
    }
  }
  return path
}

export function getSubjectFromPath(rawHref: string): string | null {
  const path = normalizeAppPath(rawHref)
  const seg = path.split('/').filter(Boolean)[0]?.toLowerCase()
  if (seg && SUBJECT_CODES.has(seg)) return seg
  return null
}

export function isSubjectIndexPath(rawHref: string): boolean {
  const path = normalizeAppPath(rawHref)
  const parts = path.split('/').filter(Boolean)
  return parts.length === 1 && SUBJECT_CODES.has(parts[0].toLowerCase())
}

export function formatShortLabel(path: string, fallbackTitle?: string): string {
  const norm = normalizeAppPath(path)
  const match = norm.match(/\/chuong-(\d+)$/i)
  if (match) return `Ch. ${Number(match[1])}`
  if (norm.endsWith('/gioi-thieu')) return 'Giới thiệu'
  if (norm.endsWith('/phu-luc-a')) return 'Phụ lục A'
  if (fallbackTitle) {
    return fallbackTitle.replace(/\s*\|\s*AUTOMOTIVE HUB.*$/i, '').trim().slice(0, 32)
  }
  return 'Bài đang đọc'
}

export function getAllProgress(): ReadingStore {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? (parsed as ReadingStore) : {}
  } catch {
    return {}
  }
}

export function getSubjectProgress(subjectCode: string): SubjectProgress | null {
  const key = subjectCode.toLowerCase()
  const store = getAllProgress()
  return store[key] || null
}

export function getLatestProgress(): { code: string; progress: SubjectProgress } | null {
  const store = getAllProgress()
  let best: { code: string; progress: SubjectProgress } | null = null
  for (const [code, progress] of Object.entries(store)) {
    if (!progress?.lastPath || !SUBJECT_CODES.has(code)) continue
    if (!best || (progress.updatedAt || 0) > (best.progress.updatedAt || 0)) {
      best = { code, progress }
    }
  }
  return best
}

function writeStore(store: ReadingStore) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    window.dispatchEvent(new CustomEvent('hub-progress-updated'))
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function saveReadingProgress(
  rawPath: string,
  opts?: { scrollY?: number; scrollPct?: number; title?: string; preserveScrollIfZero?: boolean }
) {
  if (typeof window === 'undefined') return
  const norm = normalizeAppPath(rawPath)
  const subject = getSubjectFromPath(norm)
  if (!subject || isSubjectIndexPath(norm)) return

  const store = getAllProgress()
  const prev = store[subject]
  const visited = Array.isArray(prev?.visited) ? [...prev.visited] : []
  if (!visited.includes(norm)) visited.push(norm)

  const samePage = prev?.lastPath === norm
  let nextScrollY = opts?.scrollY ?? (samePage ? prev.scrollY : 0)
  let nextScrollPct = opts?.scrollPct ?? (samePage ? prev.scrollPct : 0)

  if (opts?.preserveScrollIfZero && samePage && nextScrollY === 0 && (prev?.scrollY || 0) > 0) {
    nextScrollY = prev.scrollY
    nextScrollPct = prev.scrollPct
  }

  store[subject] = {
    lastPath: norm,
    lastTitle: opts?.title || (samePage ? prev.lastTitle : '') || formatShortLabel(norm),
    scrollY: Math.max(0, Math.round(nextScrollY)),
    scrollPct: Math.min(100, Math.max(0, Math.round(nextScrollPct))),
    visited,
    updatedAt: Date.now()
  }

  writeStore(store)
}

export function clearAllProgress() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new CustomEvent('hub-progress-updated'))
  } catch {
    // Ignore
  }
}
