<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'

const activeSection = ref('hero')

const sections = [
  { id: 'hero', label: 'Start' },
  { id: 'section-01', label: '01' },
  { id: 'section-02', label: '02' },
  { id: 'section-03', label: '03' }
]

const cards = [
  {
    id: 'section-01',
    num: '01',
    kicker: 'KỲ 1 · ASI101',
    title: 'Introduction to Automotive System',
    body: 'Hệ thống hóa trọn bộ 18 chương lý thuyết từ nền tảng cơ khí (động cơ, ly hợp, hộp số, trục truyền động) đến tư duy hệ thống ô tô hiện đại. Mỗi chương tách rõ mục tiêu, ý cốt lõi, lỗi hay nhầm và câu hỏi ôn tập.',
    cta: 'Mở môn ASI101',
    href: '/asi101/',
    image: '/images/sec-01.jpg',
    alt: 'Động cơ và hệ thống truyền lực ô tô',
    reverse: false
  },
  {
    id: 'section-02',
    num: '02',
    kicker: 'KỲ 1 · EEI101',
    title: 'Electrical & Electronics Engineering',
    body: 'Trọn bộ 14 chương Điện – Điện tử nền tảng cho kỹ sư ô tô: Cơ sở điện học, Thiết bị đo (DMM/Oscilloscope), Mạch DC/AC, Bán dẫn, Bộ nguồn, Op-Amp, Mạch Logic, Cảm biến và Truyền tín hiệu.',
    cta: 'Mở môn EEI101',
    href: '/eei101/',
    image: '/images/sec-02.jpg',
    alt: 'Mạch điện và phần cứng kỹ thuật ô tô',
    reverse: true
  },
  {
    id: 'section-03',
    num: '03',
    kicker: 'KỲ 4 · MCE201',
    title: 'Measurement & Control Engineering',
    body: 'Hệ thống đo lường, vòng điều khiển kín PID, hàm truyền G(s), đáp ứng tần số và giản đồ Nyquist — thiết kế riêng theo phong cách Swiss Editorial (nền giấy ấm Light Mode) giúp đổi gió khi học.',
    cta: 'Mở môn MCE201',
    href: '/mce201/',
    image: '/images/sec-03.jpg',
    alt: 'Hệ thống đo lường và điều khiển ô tô',
    reverse: false
  }
]

let observer: IntersectionObserver | null = null

onMounted(() => {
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

  sections.forEach((s) => {
    const el = document.getElementById(s.id)
    if (el && observer) observer.observe(el)
  })
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="mntn-page">
    <!-- Fixed Right Scroll Progress Rail (MNTN signature) -->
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
          <span>AUTOMOTIVE STUDY HUB · FPTU</span>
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
          <a class="mntn-btn-gold" :href="withBase('/asi101/')">
            <span>Mở môn ASI101</span>
            <span class="mntn-arrow">→</span>
          </a>
          <button type="button" class="mntn-scroll-btn" @click="scrollTo('section-01')">
            <span>Cuộn xuống</span>
            <span class="mntn-down">↓</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 3 Alternating Editorial Sections (01, 02, 03) -->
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
          <div class="mntn-kicker">
            <span class="mntn-line"></span>
            <span>{{ card.kicker }}</span>
          </div>
          <h2 class="mntn-story-title">{{ card.title }}</h2>
          <p class="mntn-story-body">{{ card.body }}</p>
          <a class="mntn-read-more" :href="withBase(card.href)">
            <span>{{ card.cta }}</span>
            <span class="mntn-arrow">→</span>
          </a>
        </div>

        <div class="mntn-story-media">
          <div class="mntn-img-frame">
            <img :src="withBase(card.image)" :alt="card.alt" loading="lazy" />
          </div>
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
          <h3>Môn học hiện có</h3>
          <a :href="withBase('/asi101/')">Kỳ 1 — ASI101 (Automotive Systems)</a>
          <a :href="withBase('/eei101/')">Kỳ 1 — EEI101 (Electrical &amp; Electronics)</a>
          <a :href="withBase('/dic201/')">Kỳ 3 — DIC201 (Digital Circuits)</a>
          <a :href="withBase('/mce201/')">Kỳ 4 — MCE201 (Measurement &amp; Control)</a>
          <a :href="withBase('/msa201/')">Kỳ 4 — MSA201 (Modeling &amp; Simulation)</a>
          <a :href="withBase('/aee301/')">Kỳ 5 — AEE301 (Automotive Electricity)</a>
          <a :href="withBase('/ebs211/')">Kỳ 3 — EBS211 (Embedded Systems)</a>
          <a :href="withBase('/ebs311/')">Kỳ 4 — EBS311 (Advanced Embedded)</a>
          <a :href="withBase('/peb301/')">Kỳ 5 — PEB301 (Practice of Embedded)</a>
          <a :href="withBase('/los201/')">Kỳ 5 — LOS201 (Linux &amp; Open Source)</a>
          <a :href="withBase('/dgt302/')">Kỳ 5 — DGT302 (Digital Signal Processing)</a>
        </div>

        <div class="mntn-footer-col">
          <h3>Lối tắt</h3>
          <a :href="withBase('/asi101/chuong-01')">Chương 1 — Tổng quan ngành</a>
          <a :href="withBase('/asi101/chuong-18')">Chương 18 — Tiêu chuẩn AUTOSAR</a>
          <a href="https://github.com/dvcknee/automotive-study-hub" target="_blank" rel="noreferrer">
            GitHub Repository ↗
          </a>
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
  right: 2.25rem;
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
  gap: 1.1rem;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.52);
  font-size: 0.85rem;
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
  height: 46px;
  background: rgba(255, 255, 255, 0.25);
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
  padding: 0 2rem 6rem;
  display: flex;
  flex-direction: column;
  gap: 9.5rem;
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
  margin: 0 0 1.8rem;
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
  aspect-ratio: 4 / 5;
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(251, 215, 132, 0.14);
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.45);
  background: #0f2632;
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
    gap: 6rem;
  }

  .mntn-footer-inner {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
</style>
