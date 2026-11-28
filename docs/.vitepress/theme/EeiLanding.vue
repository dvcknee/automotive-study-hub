<script setup lang="ts">
import { withBase } from 'vitepress'

const modules = [
  {
    code: 'MOD_01',
    accent: 'cyan',
    title: 'Cơ sở Điện học & Mạch DC/AC',
    subtitle: 'Chương 1 – 6 · Nền tảng đo kiểm & phân tích mạch',
    chapters: [
      { num: '01', name: 'Cơ sở điện học', link: '/eei101/chuong-01' },
      { num: '02', name: 'Mô phỏng mạch điện', link: '/eei101/chuong-02' },
      { num: '03', name: 'Thiết bị đo và phép đo', link: '/eei101/chuong-03' },
      { num: '04', name: 'Linh kiện thụ động (R/L/C)', link: '/eei101/chuong-04' },
      { num: '05', name: 'Mạch điện một chiều (DC)', link: '/eei101/chuong-05' },
      { num: '06', name: 'Điện áp & dòng xoay chiều (AC)', link: '/eei101/chuong-06' }
    ]
  },
  {
    code: 'MOD_02',
    accent: 'emerald',
    title: 'Bán dẫn, Bộ nguồn & Khuếch đại',
    subtitle: 'Chương 7 – 11 · Linh kiện tích cực & xử lý tín hiệu',
    chapters: [
      { num: '07', name: 'Chất bán dẫn (Diode/BJT/MOSFET)', link: '/eei101/chuong-07' },
      { num: '08', name: 'Nguồn điện và bộ nguồn', link: '/eei101/chuong-08' },
      { num: '09', name: 'Mạch khuếch đại', link: '/eei101/chuong-09' },
      { num: '10', name: 'Bộ khuếch đại thuật toán (Op-Amp)', link: '/eei101/chuong-10' },
      { num: '11', name: 'Mạch dao động', link: '/eei101/chuong-11' }
    ]
  },
  {
    code: 'MOD_03',
    accent: 'violet',
    title: 'Logic, Cảm biến & Truyền tín hiệu',
    subtitle: 'Chương 12 – 14 · Kết nối trực tiếp sang Embedded & CAN',
    chapters: [
      { num: '12', name: 'Mạch logic số', link: '/eei101/chuong-12' },
      { num: '13', name: 'Cảm biến và giao tiếp', link: '/eei101/chuong-13' },
      { num: '14', name: 'Truyền tín hiệu có dây & không dây', link: '/eei101/chuong-14' }
    ]
  }
]
</script>

<template>
  <div class="eei-hub">
    <!-- Subtle Blueprint Grid & Glow -->
    <div class="eei-grid-bg" aria-hidden="true"></div>
    <div class="eei-glow eei-glow-1" aria-hidden="true"></div>
    <div class="eei-glow eei-glow-2" aria-hidden="true"></div>

    <!-- Top Technical Hero -->
    <section class="eei-hero">
      <div class="eei-hero-content">
        <div class="eei-badge">
          <span class="eei-dot"></span>
          <span>SEMESTER 1 · EEI101 · 14 CHAPTERS</span>
        </div>

        <h1 class="eei-title">
          Electrical &amp; Electronics<br />
          <span class="eei-gradient">Engineering</span>
        </h1>

        <p class="eei-desc">
          Nền tảng Điện – Điện tử cốt lõi cho kỹ sư Công nghệ Ô tô số: từ định luật mạch DC/AC,
          kỹ năng đo kiểm bằng <strong>Oscilloscope / DMM</strong> đến bán dẫn, Op-Amp, mạch logic và cảm biến.
        </p>

        <div class="eei-actions">
          <a class="eei-btn-primary" :href="withBase('/eei101/chuong-01')">
            <span>Bắt đầu Chương 1</span>
            <span>→</span>
          </a>
          <a class="eei-btn-secondary" :href="withBase('/eei101/gioi-thieu')">
            <span>Đọc Lời mở đầu (Intro)</span>
          </a>
        </div>
      </div>

      <!-- Oscilloscope Waveform Visual Card -->
      <div class="eei-scope-card" aria-hidden="true">
        <div class="eei-scope-header">
          <span class="eei-scope-tag">CH1 · 500mV/div</span>
          <span class="eei-scope-tag green">CH2 · PWM 50Hz</span>
          <span class="eei-scope-status">TRIG'D</span>
        </div>
        <svg viewBox="0 0 420 170" class="eei-scope-svg" fill="none">
          <!-- Scope grid -->
          <g stroke="rgba(56,189,248,0.12)" stroke-width="1">
            <line x1="0" y1="42" x2="420" y2="42" />
            <line x1="0" y1="85" x2="420" y2="85" />
            <line x1="0" y1="128" x2="420" y2="128" />
            <line x1="70" y1="0" x2="70" y2="170" />
            <line x1="140" y1="0" x2="140" y2="170" />
            <line x1="210" y1="0" x2="210" y2="170" />
            <line x1="280" y1="0" x2="280" y2="170" />
            <line x1="350" y1="0" x2="350" y2="170" />
          </g>
          <!-- Sine wave (Cyan) -->
          <path
            d="M0 85 Q 35 20, 70 85 T 140 85 T 210 85 T 280 85 T 350 85 T 420 85"
            stroke="#38BDF8"
            stroke-width="2.5"
            stroke-linecap="round"
          />
          <!-- Square PWM wave (Emerald) -->
          <path
            d="M0 132 H45 V102 H105 V132 H185 V102 H245 V132 H325 V102 H385 V132 H420"
            stroke="#34D399"
            stroke-width="2"
            stroke-linejoin="round"
          />
        </svg>
        <div class="eei-scope-footer">
          <span>Vpp: 3.30 V</span>
          <span>f: 1.00 kHz</span>
          <span>R_bus: 60.0 Ω</span>
        </div>
      </div>
    </section>

    <!-- 3-Module Bento Syllabus Grid -->
    <section class="eei-modules">
      <div class="eei-section-head">
        <span class="eei-mono-label">// CURRICULUM MAP</span>
        <h2>Bản đồ 14 Chương — Bấm chọn học ngay</h2>
      </div>

      <div class="eei-bento">
        <div v-for="mod in modules" :key="mod.code" class="eei-card" :class="mod.accent">
          <div class="eei-card-top">
            <span class="eei-card-code">{{ mod.code }}</span>
            <span class="eei-card-count">{{ mod.chapters.length }} chương</span>
          </div>
          <h3 class="eei-card-title">{{ mod.title }}</h3>
          <p class="eei-card-sub">{{ mod.subtitle }}</p>

          <div class="eei-chapter-list">
            <a
              v-for="ch in mod.chapters"
              :key="ch.num"
              :href="withBase(ch.link)"
              class="eei-ch-link"
            >
              <span class="eei-ch-num">{{ ch.num }}</span>
              <span class="eei-ch-name">{{ ch.name }}</span>
              <span class="eei-ch-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Lab Hardware Bridge Bar -->
    <section class="eei-lab-bar">
      <div class="eei-lab-inner">
        <div>
          <span class="eei-mono-label">// LAB HARDWARE BRIDGE</span>
          <p>
            Áp dụng trực tiếp Chương 3, 5, 7, 13 trên bàn lab FPTU:
            <code>Keithley DMM6500</code> · <code>Keithley 2231A-30-3</code> ·
            <code>Tektronix TBS1072C</code> · <code>AFG1022</code>
          </p>
        </div>
        <a class="eei-back-hub" :href="withBase('/')">← Quay lại Automotive Study Hub</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.eei-hub {
  position: relative;
  min-height: 100vh;
  background-color: #090b10;
  color: #f8fafc;
  overflow: hidden;
  padding: 5.5rem 2rem 5rem;
}

.eei-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 15%, #000 50%, transparent 100%);
  pointer-events: none;
}

.eei-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(110px);
  pointer-events: none;
  opacity: 0.24;
}

.eei-glow-1 {
  width: 460px;
  height: 460px;
  background: #38bdf8;
  top: -160px;
  left: 8%;
}

.eei-glow-2 {
  width: 380px;
  height: 380px;
  background: #34d399;
  top: 120px;
  right: 6%;
}

/* Hero */
.eei-hero {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  margin: 0 auto 5rem;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 3.5rem;
}

.eei-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.28);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: #38bdf8;
  letter-spacing: 0.08em;
  margin-bottom: 1.4rem;
}

.eei-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 10px #34d399;
}

.eei-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.4rem, 4.8vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0 0 1.25rem;
}

.eei-gradient {
  background: linear-gradient(95deg, #38bdf8 0%, #34d399 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.eei-desc {
  color: #94a3b8;
  font-size: 1.04rem;
  line-height: 1.75;
  max-width: 560px;
  margin: 0 0 2rem;
}

.eei-desc strong {
  color: #e2e8f0;
}

.eei-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.eei-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1.55rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #38bdf8, #0ea5e9);
  color: #06101a !important;
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none !important;
  box-shadow: 0 10px 30px rgba(56, 189, 248, 0.28);
  transition: transform 0.2s ease, filter 0.2s ease;
}

.eei-btn-primary:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.eei-btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.4rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 163, 184, 0.24);
  color: #e2e8f0 !important;
  font-weight: 600;
  font-size: 0.94rem;
  text-decoration: none !important;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.eei-btn-secondary:hover {
  border-color: #38bdf8;
  background: rgba(56, 189, 248, 0.08);
}

/* Scope Card */
.eei-scope-card {
  background: rgba(14, 19, 29, 0.86);
  border: 1px solid rgba(56, 189, 248, 0.22);
  border-radius: 14px;
  padding: 1.1rem 1.25rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(10px);
}

.eei-scope-header,
.eei-scope-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
}

.eei-scope-header {
  margin-bottom: 0.75rem;
}

.eei-scope-tag {
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  padding: 0.2rem 0.55rem;
  border-radius: 5px;
}

.eei-scope-tag.green {
  color: #34d399;
  background: rgba(52, 211, 153, 0.12);
}

.eei-scope-status {
  color: #34d399;
  font-weight: 600;
}

.eei-scope-svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
  background: #06080d;
  border: 1px solid rgba(148, 163, 184, 0.12);
}

.eei-scope-footer {
  margin-top: 0.75rem;
  color: #94a3b8;
}

/* Modules Bento */
.eei-modules {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  margin: 0 auto 3.5rem;
}

.eei-section-head {
  margin-bottom: 2rem;
}

.eei-mono-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: #38bdf8;
  letter-spacing: 0.12em;
  display: block;
  margin-bottom: 0.5rem;
}

.eei-section-head h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.85rem;
  font-weight: 700;
  color: #f8fafc;
  margin: 0;
  border: none !important;
  padding: 0 !important;
}

.eei-bento {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.eei-card {
  background: rgba(15, 21, 33, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 14px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.eei-card:hover {
  transform: translateY(-3px);
  border-color: rgba(56, 189, 248, 0.4);
}

.eei-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.9rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
}

.eei-card-code {
  padding: 0.22rem 0.6rem;
  border-radius: 6px;
  font-weight: 600;
}

.eei-card.cyan .eei-card-code {
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.14);
}

.eei-card.emerald .eei-card-code {
  color: #34d399;
  background: rgba(52, 211, 153, 0.14);
}

.eei-card.violet .eei-card-code {
  color: #a78bfa;
  background: rgba(167, 139, 250, 0.14);
}

.eei-card-count {
  color: #64748b;
}

.eei-card-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #f8fafc;
  margin: 0 0 0.4rem;
}

.eei-card-sub {
  color: #94a3b8;
  font-size: 0.88rem;
  margin: 0 0 1.25rem;
  line-height: 1.5;
}

.eei-chapter-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.eei-ch-link {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.6rem 0.75rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid transparent;
  color: #cbd5e1 !important;
  text-decoration: none !important;
  font-size: 0.9rem;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.eei-ch-link:hover {
  background: rgba(56, 189, 248, 0.1);
  border-color: rgba(56, 189, 248, 0.28);
  color: #ffffff !important;
}

.eei-ch-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: #38bdf8;
  font-weight: 600;
}

.eei-ch-name {
  flex: 1;
}

.eei-ch-arrow {
  color: #64748b;
  font-size: 0.85rem;
}

/* Lab Bridge Bar */
.eei-lab-bar {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  margin: 0 auto;
}

.eei-lab-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.35rem 1.75rem;
  border-radius: 12px;
  background: rgba(14, 19, 29, 0.85);
  border: 1px solid rgba(52, 211, 153, 0.22);
}

.eei-lab-inner p {
  margin: 0;
  color: #cbd5e1;
  font-size: 0.94rem;
  line-height: 1.6;
}

.eei-lab-inner code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.84rem;
  color: #34d399;
  background: rgba(52, 211, 153, 0.1);
  padding: 0.15rem 0.45rem;
  border-radius: 5px;
}

.eei-back-hub {
  color: #38bdf8 !important;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none !important;
  white-space: nowrap;
}

.eei-back-hub:hover {
  text-decoration: underline !important;
}

@media (max-width: 1024px) {
  .eei-hero {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .eei-bento {
    grid-template-columns: 1fr;
  }
}
</style>
