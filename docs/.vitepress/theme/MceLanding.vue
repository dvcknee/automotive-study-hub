<script setup lang="ts">
import { withBase } from 'vitepress'

const groups = [
  {
    index: '01',
    tag: 'MEASUREMENT',
    title: 'Hệ thống Đo lường',
    desc: 'Nguyên lý cảm biến, khối xử lý tín hiệu và bài toán thiết kế hệ đo.',
    chapters: [
      { num: 'CH 01', name: 'Measurement Systems — Hệ thống đo lường', link: '/mce201/chuong-01' },
      { num: 'CH 02', name: 'Instrumentation System Elements', link: '/mce201/chuong-02' },
      { num: 'CH 03', name: 'Measurement Case Studies', link: '/mce201/chuong-03' }
    ]
  },
  {
    index: '02',
    tag: 'CONTROL & PID',
    title: 'Điều khiển & Chấp hành',
    desc: 'Vòng kín, bộ điều khiển quá trình (P/PI/PID) và phần tử chấp hành.',
    chapters: [
      { num: 'CH 04', name: 'Control Systems — Hệ thống điều khiển', link: '/mce201/chuong-04' },
      { num: 'CH 05', name: 'Process Controllers (PID)', link: '/mce201/chuong-05' },
      { num: 'CH 06', name: 'Correction Elements — Phần tử chấp hành', link: '/mce201/chuong-06' }
    ]
  },
  {
    index: '03',
    tag: 'MODELING & NYQUIST',
    title: 'Mô hình hóa & Đáp ứng',
    desc: 'Hàm truyền G(s), đáp ứng quá độ, đáp ứng tần số, Nyquist và thiết kế hệ điều khiển.',
    chapters: [
      { num: 'CH 08', name: 'System Models — Mô hình hệ thống', link: '/mce201/chuong-08' },
      { num: 'CH 09', name: 'Transfer Function — Hàm truyền', link: '/mce201/chuong-09' },
      { num: 'CH 10', name: 'System Response — Đáp ứng hệ thống', link: '/mce201/chuong-10' },
      { num: 'CH 11', name: 'Frequency Response — Đáp ứng tần số', link: '/mce201/chuong-11' },
      { num: 'CH 12', name: 'Nyquist Diagrams — Giản đồ Nyquist', link: '/mce201/chuong-12' },
      { num: 'CH 13', name: 'Control System Design — Thiết kế điều khiển', link: '/mce201/chuong-13' }
    ]
  }
]
</script>

<template>
  <div class="swiss-page">
    <!-- Swiss Editorial Masthead -->
    <header class="swiss-hero">
      <div class="swiss-meta-bar">
        <span>SEMESTER 4 · MCE201</span>
        <span>12 CHAPTERS + INTRO</span>
        <span>SWISS EDITORIAL EDITION</span>
      </div>

      <div class="swiss-hero-grid">
        <div class="swiss-hero-left">
          <h1 class="swiss-title">
            Measurement &amp;<br />
            Control <span class="swiss-accent">Engineering</span>
          </h1>
          <p class="swiss-lead">
            Nền tảng đo lường, vòng điều khiển kín PID, hàm truyền và đáp ứng tần số —
            chìa khóa để thiết kế bộ điều khiển <strong>AEB / ACC / LKA</strong> trong MATLAB/Simulink và nhúng ô tô.
          </p>
          <div class="swiss-actions">
            <a class="swiss-btn-primary" :href="withBase('/mce201/chuong-01')">
              Bắt đầu Chapter 1 →
            </a>
            <a class="swiss-btn-outline" :href="withBase('/mce201/gioi-thieu')">
              Đọc Lời mở đầu
            </a>
          </div>
        </div>

        <!-- Crisp Swiss Closed-Loop Control Diagram -->
        <div class="swiss-diagram-box" aria-hidden="true">
          <div class="swiss-diag-label">FIG 01. CLOSED-LOOP FEEDBACK SYSTEM</div>
          <svg viewBox="0 0 460 190" class="swiss-svg" fill="none">
            <!-- Forward path -->
            <line x1="18" y1="68" x2="72" y2="68" stroke="#141416" stroke-width="2" />
            <circle cx="84" cy="68" r="12" stroke="#141416" stroke-width="2" fill="#F6F4EF" />
            <text x="80" y="72" fill="#141416" font-size="13" font-family="JetBrains Mono">+</text>

            <line x1="96" y1="68" x2="134" y2="68" stroke="#141416" stroke-width="2" />
            <rect x="134" y="44" width="102" height="48" stroke="#EA580C" stroke-width="2" fill="#FFF7ED" />
            <text x="150" y="65" fill="#EA580C" font-size="11" font-weight="700" font-family="JetBrains Mono">PID C(s)</text>
            <text x="148" y="81" fill="#52525B" font-size="9.5" font-family="JetBrains Mono">Controller</text>

            <line x1="236" y1="68" x2="274" y2="68" stroke="#141416" stroke-width="2" />
            <rect x="274" y="44" width="104" height="48" stroke="#141416" stroke-width="2" fill="#FFFFFF" />
            <text x="292" y="65" fill="#141416" font-size="11" font-weight="700" font-family="JetBrains Mono">Plant G(s)</text>
            <text x="291" y="81" fill="#52525B" font-size="9.5" font-family="JetBrains Mono">Actuator</text>

            <line x1="378" y1="68" x2="442" y2="68" stroke="#141416" stroke-width="2" />
            <polygon points="442,68 433,63 433,73" fill="#141416" />

            <!-- Feedback path -->
            <circle cx="406" cy="68" r="3.5" fill="#141416" />
            <polyline points="406,68 406,144 300,144" stroke="#141416" stroke-width="2" />
            <rect x="196" y="122" width="104" height="44" stroke="#141416" stroke-width="2" fill="#EAE5DA" />
            <text x="211" y="142" fill="#141416" font-size="11" font-weight="700" font-family="JetBrains Mono">Sensor H(s)</text>
            <text x="215" y="156" fill="#52525B" font-size="9.5" font-family="JetBrains Mono">Measurement</text>
            <polyline points="196,144 84,144 84,80" stroke="#141416" stroke-width="2" />
            <polygon points="84,80 79,89 89,89" fill="#141416" />

            <!-- Signals -->
            <text x="20" y="58" fill="#52525B" font-size="11" font-family="JetBrains Mono">r(t)</text>
            <text x="103" y="58" fill="#EA580C" font-size="11" font-family="JetBrains Mono">e(t)</text>
            <text x="414" y="58" fill="#141416" font-size="11" font-weight="700" font-family="JetBrains Mono">y(t)</text>
            <text x="92" y="102" fill="#EA580C" font-size="12" font-weight="700" font-family="JetBrains Mono">−</text>
          </svg>
          <div class="swiss-diag-foot">
            <span>T(s) = C(s)G(s) / [1 + C(s)G(s)H(s)]</span>
          </div>
        </div>
      </div>
    </header>

    <!-- 3-Column Swiss Grid Syllabus -->
    <section class="swiss-syllabus">
      <div class="swiss-grid">
        <div v-for="g in groups" :key="g.index" class="swiss-col">
          <div class="swiss-col-head">
            <span class="swiss-num">{{ g.index }}</span>
            <span class="swiss-tag">{{ g.tag }}</span>
          </div>
          <h2 class="swiss-col-title">{{ g.title }}</h2>
          <p class="swiss-col-desc">{{ g.desc }}</p>

          <div class="swiss-list">
            <a
              v-for="ch in g.chapters"
              :key="ch.num"
              :href="withBase(ch.link)"
              class="swiss-item"
            >
              <span class="swiss-item-num">{{ ch.num }}</span>
              <span class="swiss-item-name">{{ ch.name }}</span>
              <span class="swiss-item-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <footer class="swiss-footer">
      <span>MCE201 · Measurement &amp; Control Engineering</span>
      <a :href="withBase('/')">← Quay lại Automotive Study Hub</a>
    </footer>
  </div>
</template>

<style scoped>
.swiss-page {
  background-color: #f6f4ef;
  color: #141416;
  min-height: 100vh;
  padding: 2.5rem 2rem 4rem;
}

.swiss-hero,
.swiss-syllabus,
.swiss-footer {
  max-width: 1200px;
  margin: 0 auto;
}

.swiss-meta-bar {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 0.75rem 0;
  border-top: 2px solid #141416;
  border-bottom: 1px solid rgba(20, 20, 22, 0.2);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #52525b;
  margin-bottom: 3rem;
}

.swiss-hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3.5rem;
  align-items: center;
  padding-bottom: 3.5rem;
  border-bottom: 2px solid #141416;
}

.swiss-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4.25rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: #141416;
  margin: 0 0 1.4rem;
}

.swiss-accent {
  color: #ea580c;
}

.swiss-lead {
  font-size: 1.05rem;
  line-height: 1.75;
  color: #3f3f46;
  max-width: 540px;
  margin: 0 0 2rem;
}

.swiss-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.swiss-btn-primary {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.6rem;
  background-color: #141416;
  color: #f6f4ef !important;
  font-weight: 700;
  font-size: 0.94rem;
  text-decoration: none !important;
  transition: background-color 0.2s ease;
}

.swiss-btn-primary:hover {
  background-color: #ea580c;
}

.swiss-btn-outline {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.45rem;
  border: 1.5px solid #141416;
  color: #141416 !important;
  font-weight: 600;
  font-size: 0.94rem;
  text-decoration: none !important;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.swiss-btn-outline:hover {
  background-color: #141416;
  color: #f6f4ef !important;
}

/* Diagram Box */
.swiss-diagram-box {
  background: #ffffff;
  border: 1.5px solid #141416;
  padding: 1.25rem;
  box-shadow: 6px 6px 0 #141416;
}

.swiss-diag-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #ea580c;
  margin-bottom: 0.75rem;
}

.swiss-svg {
  width: 100%;
  height: auto;
  display: block;
}

.swiss-diag-foot {
  margin-top: 0.75rem;
  padding-top: 0.65rem;
  border-top: 1px solid rgba(20, 20, 22, 0.14);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: #3f3f46;
}

/* 3-Column Swiss Grid */
.swiss-syllabus {
  padding: 3.5rem 0;
}

.swiss-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
}

.swiss-col {
  display: flex;
  flex-direction: column;
}

.swiss-col-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-bottom: 2px solid #141416;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
}

.swiss-num {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #ea580c;
  line-height: 1;
}

.swiss-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #52525b;
}

.swiss-col-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #141416;
  margin: 0 0 0.45rem;
  border: none !important;
  padding: 0 !important;
}

.swiss-col-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #52525b;
  margin: 0 0 1.25rem;
}

.swiss-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid rgba(20, 20, 22, 0.16);
}

.swiss-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 0.4rem;
  border-bottom: 1px solid rgba(20, 20, 22, 0.14);
  color: #141416 !important;
  text-decoration: none !important;
  font-size: 0.92rem;
  transition: background-color 0.15s ease, padding-left 0.15s ease;
}

.swiss-item:hover {
  background-color: #eae5da;
  padding-left: 0.75rem;
}

.swiss-item-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: #ea580c;
  flex-shrink: 0;
}

.swiss-item-name {
  flex: 1;
  font-weight: 500;
}

.swiss-item-arrow {
  color: #71717a;
}

.swiss-footer {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 2px solid #141416;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: #52525b;
}

.swiss-footer a {
  color: #ea580c !important;
  font-weight: 700;
  text-decoration: none !important;
}

@media (max-width: 1024px) {
  .swiss-hero-grid,
  .swiss-grid {
    grid-template-columns: 1fr;
  }
}
</style>
