<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'
import { subjects } from './subjects'
import {
  getAllProgress,
  formatShortLabel,
  clearAllProgress,
  type ReadingStore
} from './readingProgress'

const activeSection = ref('hero')
const progressMap = ref<ReadingStore>({})

function refreshProgress() {
  progressMap.value = getAllProgress()
}

const latestEntry = computed(() => {
  const store = progressMap.value
  let best: { code: string; name: string; label: string; href: string; pct: number } | null = null
  let bestTime = 0
  for (const sub of subjects) {
    const p = store[sub.code.toLowerCase()]
    if (p?.lastPath && (p.updatedAt || 0) > bestTime) {
      bestTime = p.updatedAt || 0
      best = {
        code: sub.code,
        name: sub.shortName,
        label: formatShortLabel(p.lastPath, p.lastTitle),
        href: p.lastPath,
        pct: p.scrollPct || 0
      }
    }
  }
  return best
})

const hasAnyProgress = computed(() => Object.keys(progressMap.value).length > 0)

function handleResetProgress() {
  clearAllProgress()
}

const cards = computed(() =>
  subjects.map((sub, idx) => {
    const num = String(idx + 1).padStart(2, '0')
    const p = progressMap.value[sub.code.toLowerCase()]
    const visitedCount = p?.visited?.length || 0
    const resumeHref = p?.lastPath || sub.href
    const resumeLabel = p?.lastPath ? formatShortLabel(p.lastPath, p.lastTitle) : ''
    const progressText =
      p?.lastPath
        ? `Đang đọc ${resumeLabel}${p.scrollPct > 0 ? ` (${p.scrollPct}%)` : ''} · Đã xem ${visitedCount} bài`
        : ''
    return {
      ...sub,
      id: `section-${num}`,
      num,
      kicker: `${sub.semester.toUpperCase()} · ${sub.code}`,
      cta: p?.lastPath ? `Tiếp tục ${resumeLabel}` : `Mở môn ${sub.code}`,
      targetHref: resumeHref,
      progressText,
      scrollPct: p?.scrollPct || 0,
      hasProgress: Boolean(p?.lastPath),
      reverse: idx % 2 === 1
    }
  })
)

const sections = computed(() => [
  { id: 'hero', label: 'Start' },
  ...cards.value.map((c) => ({ id: c.id, label: c.num }))
])

let observer: IntersectionObserver | null = null

onMounted(() => {
  refreshProgress()
  window.addEventListener('hub-progress-updated', refreshProgress)
  window.addEventListener('storage', refreshProgress)

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      }
    },
    { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
  )

  sections.value.forEach((s) => {
    const el = document.getElementById(s.id)
    if (el && observer) observer.observe(el)
  })
})

onUnmounted(() => {
  window.removeEventListener('hub-progress-updated', refreshProgress)
  window.removeEventListener('storage', refreshProgress)
  if (observer) observer.disconnect()
})

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="mntn-page">
    <!-- Fixed Right Scroll Progress Rail (Auto-synced with all subjects) -->
    <aside class="mntn-rail" aria-label="Tiến độ cuộn trang">
      <button
        v-for="s in sections"
        :key="s.id"
        type="button"
        class="mntn-rail-item"
        :class="{ active: activeSection === s.id }"
        @click="scrollTo(s.id)"
      >
        <span class="mntn-rail-label">{{ s.label }}</span>
        <span class="mntn-rail-bar"></span>
      </button>
    </aside>

    <!-- Full-bleed Atmospheric Hero -->
    <section
      id="hero"
      class="mntn-hero"
      :style="{ backgroundImage: `url(${withBase('/images/hero.jpg')})` }"
    >
      <div class="mntn-hero-overlay"></div>

      <div class="mntn-hero-inner">
        <div class="mntn-kicker">
          <span class="mntn-line"></span>
          <span>AUTOMOTIVE STUDY HUB · FPTU · {{ subjects.length }} MÔN HỌC</span>
        </div>

        <h1 class="mntn-hero-title">
          Làm chủ Kiến thức Nền<br />
          Công nghệ Ô tô số
        </h1>

        <p class="mntn-hero-sub">
          Không gian tài liệu chuẩn hóa theo từng môn học — đọc tập trung, tra cứu tức thời
          và kết nối trực tiếp với lộ trình Embedded, CAN, FreeRTOS &amp; AUTOSAR.
        </p>

        <div class="mntn-hero-actions">
          <a
            v-if="latestEntry"
            class="mntn-btn-gold"
            :href="withBase(latestEntry.href)"
          >
            <span>Tiếp tục {{ latestEntry.code }} · {{ latestEntry.label }}</span>
            <span class="mntn-arrow">→</span>
          </a>
          <a v-else class="mntn-btn-gold" :href="withBase('/asi101/')">
            <span>Mở môn ASI101</span>
            <span class="mntn-arrow">→</span>
          </a>
          <button type="button" class="mntn-scroll-btn" @click="scrollTo('section-01')">
            <span>Cuộn xem {{ subjects.length }} môn</span>
            <span class="mntn-down">↓</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Individual Alternating Editorial Stories (01 .. N, auto-synced from subjects.ts) -->
    <main class="mntn-sections">
      <article
        v-for="card in cards"
        :key="card.id"
        :id="card.id"
        class="mntn-story"
        :class="{ reverse: card.reverse }"
      >
        <div class="mntn-story-text">
          <div class="mntn-watermark" aria-hidden="true">{{ card.num }}</div>
          <div class="mntn-kicker" :style="{ color: card.accent }">
            <span class="mntn-line" :style="{ backgroundColor: card.accent }"></span>
            <span>{{ card.kicker }}</span>
          </div>
          <h2 class="mntn-story-title">{{ card.name }}</h2>
          <p class="mntn-story-body">{{ card.body }}</p>
          <p
            v-if="card.hasProgress"
            class="mntn-progress-line"
            :style="{ color: card.accent }"
          >
            {{ card.progressText }}
          </p>
          <a
            class="mntn-read-more"
            :href="withBase(card.targetHref)"
            :style="{ color: `${card.accent} !important` }"
          >
            <span>{{ card.cta }}</span>
            <span class="mntn-arrow">→</span>
          </a>
        </div>

        <div class="mntn-story-media">
          <a
            v-if="card.image"
            class="mntn-img-frame mntn-img-link"
            :href="withBase(card.targetHref)"
          >
            <img :src="withBase(card.image)" :alt="card.alt || card.name" loading="lazy" />
          </a>

          <!-- Bespoke Editorial Poster Frame for subjects without a custom photo -->
          <a
            v-else
            class="mntn-img-frame mntn-poster"
            :href="withBase(card.targetHref)"
            :style="{ '--poster-accent': card.accent }"
          >
            <div class="mntn-poster-grid" aria-hidden="true"></div>
            <div class="mntn-poster-glow" aria-hidden="true"></div>

            <div class="mntn-poster-top">
              <span class="mntn-poster-sem">{{ card.semester }}</span>
              <span class="mntn-poster-badge">{{ card.badge }}</span>
            </div>

            <div class="mntn-poster-center">
              <div class="mntn-poster-num">{{ card.num }}</div>
              <div class="mntn-poster-code">{{ card.code }}</div>
              <div class="mntn-poster-short">{{ card.shortName }}</div>
            </div>

            <div class="mntn-poster-bottom">
              <div class="mntn-poster-tags">
                <span v-for="tag in card.highlights" :key="tag" class="mntn-poster-tag">
                  {{ tag }}
                </span>
              </div>
              <div class="mntn-poster-stats">
                <span>{{ card.stats }}</span>
                <span class="mntn-poster-go">Vào học →</span>
              </div>
            </div>
          </a>
        </div>
      </article>
    </main>

    <!-- Editorial Footer -->
    <footer class="mntn-footer">
      <div class="mntn-footer-inner">
        <div class="mntn-footer-brand">
          <div class="mntn-brand-logo">AUTOMOTIVE</div>
          <p class="mntn-footer-desc">
            Kho tri thức nền tảng Công nghệ Ô tô số — tối ưu cho tự học, ôn thi và xây dựng nền tảng
            Embedded / Classic AUTOSAR / ADAS.
          </p>
          <p class="mntn-copyright">© 2026 Automotive Study Hub · Built with VitePress</p>
        </div>

        <div class="mntn-footer-col">
          <h3>Môn học hiện có ({{ subjects.length }})</h3>
          <a v-for="sub in subjects" :key="sub.code" :href="withBase(sub.href)">
            {{ sub.semester }} — {{ sub.code }} ({{ sub.shortName }})
          </a>
        </div>

        <div class="mntn-footer-col">
          <h3>Lối tắt</h3>
          <a :href="withBase('/asi101/chuong-01')">Chương 1 — Tổng quan ngành</a>
          <a :href="withBase('/asi101/chuong-18')">Chương 18 — Tiêu chuẩn AUTOSAR</a>
          <a href="https://github.com/dvcknee/automotive-study-hub" target="_blank" rel="noopener noreferrer">
            GitHub Repository ↗
          </a>
          <button
            v-if="hasAnyProgress"
            type="button"
            class="mntn-reset-link"
            @click="handleResetProgress"
          >
            Đặt lại tiến độ đọc
          </button>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.mntn-page {
  background-color: #0b1d26;
  color: #ffffff;
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;
}

/* Fixed Right Scroll Rail */
.mntn-rail {
  position: fixed;
  right: 2rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 25;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0;
}

.mntn-rail-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.48);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  transition: color 0.25s ease;
}

.mntn-rail-item:hover,
.mntn-rail-item.active {
  color: #ffffff;
}

.mntn-rail-bar {
  width: 3px;
  height: 26px;
  background: rgba(255, 255, 255, 0.22);
  transition: background-color 0.25s ease;
}

.mntn-rail-item.active .mntn-rail-bar {
  background: #fbd784;
}

/* Hero Section */
.mntn-hero {
  position: relative;
  min-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-size: cover;
  background-position: center 40%;
  background-repeat: no-repeat;
  padding: 8rem 2rem 10rem;
}

.mntn-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(11, 29, 38, 0.72) 0%,
    rgba(11, 29, 38, 0.38) 42%,
    rgba(11, 29, 38, 0.84) 80%,
    #0b1d26 100%
  );
  pointer-events: none;
}

.mntn-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
  width: 100%;
  margin: 0 auto;
}

.mntn-kicker {
  display: inline-flex;
  align-items: center;
  gap: 1.25rem;
  color: #fbd784;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  margin-bottom: 1.4rem;
}

.mntn-line {
  display: inline-block;
  width: 56px;
  height: 2px;
  background-color: #fbd784;
  flex-shrink: 0;
}

.mntn-hero-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.5rem, 5.4vw, 4.75rem);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.015em;
  color: #ffffff;
  margin: 0 0 1.5rem;
}

.mntn-hero-sub {
  max-width: 600px;
  font-size: 1.08rem;
  line-height: 1.75;
  color: #d1dfe6;
  margin: 0 0 2.4rem;
}

.mntn-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
}

.mntn-btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1.75rem;
  border-radius: 999px;
  background-color: #fbd784;
  color: #0b1d26 !important;
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none !important;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.mntn-btn-gold:hover {
  background-color: #ffe3a1;
  transform: translateY(-2px);
}

.mntn-scroll-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.5rem 0;
  transition: color 0.2s ease;
}

.mntn-scroll-btn:hover {
  color: #fbd784;
}

.mntn-down {
  font-size: 1.1rem;
}

/* Alternating Editorial Sections */
.mntn-sections {
  position: relative;
  z-index: 3;
  max-width: 1180px;
  margin: -3.5rem auto 0;
  padding: 0 2rem 7rem;
  display: flex;
  flex-direction: column;
  gap: 8.5rem;
}

.mntn-story {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 5rem;
}

.mntn-story.reverse .mntn-story-text {
  order: 2;
}

.mntn-story.reverse .mntn-story-media {
  order: 1;
}

.mntn-story-text {
  position: relative;
  padding-left: 4.5rem;
  padding-top: 2.5rem;
}

.mntn-watermark {
  position: absolute;
  top: -2.4rem;
  left: -0.4rem;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: clamp(6.5rem, 11vw, 11rem);
  font-weight: 800;
  line-height: 1;
  color: rgba(255, 255, 255, 0.08);
  user-select: none;
  pointer-events: none;
}

.mntn-story-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(1.9rem, 3.3vw, 3.1rem);
  font-weight: 600;
  line-height: 1.2;
  color: #ffffff;
  margin: 0 0 1.4rem;
  border: none !important;
  padding: 0 !important;
}

.mntn-story-body {
  font-size: 1.02rem;
  line-height: 1.85;
  color: #bfd0d9;
  margin: 0 0 1.4rem;
}

.mntn-progress-line {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  opacity: 0.9;
  margin: 0 0 1rem;
}

.mntn-reset-link {
  background: transparent;
  border: none;
  padding: 0;
  text-align: left;
  font-size: 0.88rem;
  color: #8fa6b3;
  cursor: pointer;
  margin-top: 0.4rem;
  transition: color 0.18s ease;
}

.mntn-reset-link:hover {
  color: #fbd784;
}

.mntn-reset-link:active {
  opacity: 0.75;
}

.mntn-read-more {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  color: #fbd784 !important;
  font-size: 0.96rem;
  font-weight: 700;
  text-decoration: none !important;
  letter-spacing: 0.02em;
}

.mntn-read-more .mntn-arrow,
.mntn-btn-gold .mntn-arrow {
  transition: transform 0.22s ease;
}

.mntn-read-more:hover .mntn-arrow,
.mntn-btn-gold:hover .mntn-arrow {
  transform: translateX(5px);
}

.mntn-img-frame {
  display: block;
  aspect-ratio: 4 / 5;
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(251, 215, 132, 0.14);
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.45);
  background: #0f2632;
  text-decoration: none !important;
}

.mntn-img-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.65s ease;
}

.mntn-img-frame:hover img {
  transform: scale(1.035);
}

/* Bespoke Editorial Poster Frame (Auto-generated for every subject without a photo) */
.mntn-poster {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2.25rem;
  background: linear-gradient(155deg, #0d222d 0%, #07131a 60%, #0a1b24 100%);
  border: 1px solid color-mix(in srgb, var(--poster-accent) 32%, transparent);
  transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
}

.mntn-poster:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--poster-accent) 70%, transparent);
  box-shadow: 0 32px 68px rgba(0, 0, 0, 0.55);
}

.mntn-poster-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 32px 32px;
  pointer-events: none;
}

.mntn-poster-glow {
  position: absolute;
  width: 280px;
  height: 280px;
  right: -60px;
  top: -60px;
  border-radius: 50%;
  background: var(--poster-accent);
  opacity: 0.16;
  filter: blur(70px);
  pointer-events: none;
}

.mntn-poster-top,
.mntn-poster-center,
.mntn-poster-bottom {
  position: relative;
  z-index: 2;
}

.mntn-poster-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.mntn-poster-sem {
  color: var(--poster-accent);
  font-weight: 700;
}

.mntn-poster-badge {
  padding: 0.28rem 0.75rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--poster-accent) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--poster-accent) 38%, transparent);
  color: #f8fafc;
  font-size: 0.7rem;
}

.mntn-poster-center {
  text-align: left;
  margin: auto 0;
}

.mntn-poster-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9rem;
  font-weight: 700;
  color: color-mix(in srgb, var(--poster-accent) 80%, #ffffff);
  letter-spacing: 0.24em;
  margin-bottom: 0.5rem;
}

.mntn-poster-code {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(3rem, 5.2vw, 4.4rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.mntn-poster-short {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.35rem;
  font-style: italic;
  color: #cbd5e1;
}

.mntn-poster-tags {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.4rem;
}

.mntn-poster-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: #e2e8f0;
  padding: 0.45rem 0.8rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border-left: 3px solid var(--poster-accent);
}

.mntn-poster-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: #94a3b8;
}

.mntn-poster-go {
  color: var(--poster-accent);
  font-weight: 700;
}

/* Footer */
.mntn-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 4.5rem 2rem 5rem;
  background-color: #08161d;
}

.mntn-footer-inner {
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 3rem;
}

.mntn-brand-logo {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.55rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #ffffff;
  margin-bottom: 1rem;
}

.mntn-footer-desc {
  color: #9fb3bf;
  line-height: 1.75;
  max-width: 380px;
  margin: 0 0 1.8rem;
  font-size: 0.95rem;
}

.mntn-copyright {
  color: rgba(255, 255, 255, 0.42);
  font-size: 0.85rem;
  margin: 0;
}

.mntn-footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.mntn-footer-col h3 {
  color: #fbd784;
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 0.4rem;
}

.mntn-footer-col a {
  color: #c8d7df !important;
  text-decoration: none !important;
  font-size: 0.95rem;
  transition: color 0.2s ease;
}

.mntn-footer-col a:hover {
  color: #fbd784 !important;
}

/* Responsive */
@media (max-width: 1024px) {
  .mntn-rail {
    display: none;
  }

  .mntn-story {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .mntn-story.reverse .mntn-story-text,
  .mntn-story.reverse .mntn-story-media {
    order: unset;
  }

  .mntn-story-text {
    padding-left: 1.5rem;
  }

  .mntn-sections {
    gap: 5.5rem;
  }

  .mntn-footer-inner {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
</style>
