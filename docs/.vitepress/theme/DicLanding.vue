<script setup lang="ts">
import { withBase } from 'vitepress'

const blocks = [
  {
    code: 'SILICON_01',
    title: 'Hệ đếm, Logic & Mạch Tổ hợp',
    sub: 'Chương 2 – 6 · Nền tảng Boolean, K-Map & Adders/Mux',
    chapters: [
      { num: '02', name: 'Hệ thống số & Phần bù 2', link: '/dic201/chuong-02' },
      { num: '03', name: 'Cổng Logic & PLD', link: '/dic201/chuong-03' },
      { num: '04', name: 'Đại số Boolean & Karnaugh Map', link: '/dic201/chuong-04' },
      { num: '05', name: 'Phân tích Mạch Logic Tổ hợp', link: '/dic201/chuong-05' },
      { num: '06', name: 'Các Mạch Logic Tổ hợp Cơ bản', link: '/dic201/chuong-06' }
    ]
  },
  {
    code: 'SILICON_02',
    title: 'Mạch Tuần tự & Khả trình',
    sub: 'Chương 7 – 10 · Latch, Flip-Flop, Counter & FPGA',
    chapters: [
      { num: '07', name: 'Latch, Flip-Flop & Oneshot', link: '/dic201/chuong-07' },
      { num: '08', name: 'Thanh ghi Dịch (Shift Register)', link: '/dic201/chuong-08' },
      { num: '09', name: 'Bộ đếm (Counters)', link: '/dic201/chuong-09' },
      { num: '10', name: 'Logic Khả trình (SPLD / CPLD / FPGA)', link: '/dic201/chuong-10' }
    ]
  },
  {
    code: 'SILICON_03',
    title: 'Bộ nhớ, ADC/DAC, MCU & CMOS',
    sub: 'Chương 11 – 15 · Kiến trúc hệ thống số hoàn chỉnh',
    chapters: [
      { num: '11', name: 'Bộ nhớ Bán dẫn (RAM / ROM / Flash)', link: '/dic201/chuong-11' },
      { num: '12', name: 'Chuyển đổi Tín hiệu (ADC / DAC)', link: '/dic201/chuong-12' },
      { num: '13', name: 'Truyền Dữ liệu (Data Transmission)', link: '/dic201/chuong-13' },
      { num: '14', name: 'Hệ thống Máy tính & MCU / SoC', link: '/dic201/chuong-14' },
      { num: '15', name: 'Công nghệ IC (CMOS / TTL)', link: '/dic201/chuong-15' }
    ]
  }
]
</script>

<template>
  <div class="dic-page">
    <div class="dic-orb dic-orb-1" aria-hidden="true"></div>
    <div class="dic-orb dic-orb-2" aria-hidden="true"></div>

    <header class="dic-hero">
      <div class="dic-hero-left">
        <div class="dic-pill">
          <span class="dic-pulse"></span>
          <span>SEMESTER 3 · DIC201 · DUAL-VIEW SLIDE + SUMMARY</span>
        </div>

        <h1 class="dic-title">
          Digital <span class="dic-grad">Circuits</span><br />
          &amp; Logic Systems
        </h1>

        <p class="dic-desc">
          Giáo trình <em>Digital Fundamentals</em> (Thomas L. Floyd) — mỗi chương tích hợp sẵn
          <strong>khung xem Google Slides trực tiếp</strong> kèm <strong>tóm tắt cốt lõi &amp; gợi ý thuyết trình</strong>
          để ôn thi Final 50 câu hiệu quả.
        </p>

        <div class="dic-actions">
          <a class="dic-btn-primary" :href="withBase('/dic201/chuong-02')">
            Vào Chương 2 (Slide + Note) →
          </a>
          <a class="dic-btn-ghost" :href="withBase('/dic201/gioi-thieu')">
            Đọc Lời mở đầu
          </a>
        </div>
      </div>

      <!-- Digital Timing Diagram Glass Card -->
      <div class="dic-glass-card" aria-hidden="true">
        <div class="dic-glass-head">
          <span>TIMING_WAVEFORM.VCD</span>
          <span class="dic-tag-live">CLK ↑ RISING EDGE</span>
        </div>
        <svg viewBox="0 0 420 165" class="dic-svg" fill="none">
          <g font-family="JetBrains Mono" font-size="10" fill="#94A3B8">
            <text x="8" y="34">CLK</text>
            <text x="8" y="86">D_IN</text>
            <text x="8" y="138">Q_OUT</text>
          </g>
          <!-- CLK -->
          <path d="M55 40 H85 V18 H115 V40 H145 V18 H175 V40 H205 V18 H235 V40 H265 V18 H295 V40 H325 V18 H355 V40 H405" stroke="#818CF8" stroke-width="2" />
          <!-- D_IN -->
          <path d="M55 92 H100 V70 H220 V92 H310 V70 H405" stroke="#C084FC" stroke-width="2.2" />
          <!-- Q_OUT (latched on rising edge) -->
          <path d="M55 144 H145 V122 H265 V144 H325 V122 H405" stroke="#38BDF8" stroke-width="2.2" />
          <!-- Rising edge vertical guides -->
          <g stroke="rgba(192,132,252,0.22)" stroke-dasharray="3 3">
            <line x1="85" y1="12" x2="85" y2="155" />
            <line x1="145" y1="12" x2="145" y2="155" />
            <line x1="205" y1="12" x2="205" y2="155" />
            <line x1="265" y1="12" x2="265" y2="155" />
            <line x1="325" y1="12" x2="325" y2="155" />
          </g>
        </svg>
        <div class="dic-glass-foot">
          <span>BOOLEAN · K-MAP · FF · FPGA · CMOS</span>
          <span>14 SLIDE DECKS</span>
        </div>
      </div>
    </header>

    <section class="dic-grid-wrap">
      <div class="dic-grid">
        <div v-for="b in blocks" :key="b.code" class="dic-card">
          <div class="dic-card-code">{{ b.code }}</div>
          <h2 class="dic-card-title">{{ b.title }}</h2>
          <p class="dic-card-sub">{{ b.sub }}</p>

          <div class="dic-ch-list">
            <a v-for="ch in b.chapters" :key="ch.num" :href="withBase(ch.link)" class="dic-ch">
              <span class="dic-ch-num">{{ ch.num }}</span>
              <span class="dic-ch-name">{{ ch.name }}</span>
              <span class="dic-ch-badge">SLIDE</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <footer class="dic-footer">
      <span>DIC201 · Digital Circuits (Thomas L. Floyd)</span>
      <a :href="withBase('/')">← Quay lại Automotive Study Hub</a>
    </footer>
  </div>
</template>

<style scoped>
.dic-page {
  position: relative;
  min-height: 100vh;
  background-color: #0c0d16;
  color: #f5f3ff;
  overflow: hidden;
  padding: 5.2rem 2rem 4.5rem;
}

.dic-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(120px);
  opacity: 0.24;
  pointer-events: none;
}

.dic-orb-1 {
  width: 480px;
  height: 480px;
  background: #6366f1;
  top: -180px;
  left: 6%;
}

.dic-orb-2 {
  width: 400px;
  height: 400px;
  background: #a855f7;
  top: 100px;
  right: 4%;
}

.dic-hero,
.dic-grid-wrap,
.dic-footer {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  margin: 0 auto;
}

.dic-hero {
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  gap: 3.5rem;
  align-items: center;
  margin-bottom: 4.5rem;
}

.dic-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  background: rgba(129, 140, 248, 0.12);
  border: 1px solid rgba(192, 132, 252, 0.3);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  color: #c084fc;
  letter-spacing: 0.08em;
  margin-bottom: 1.35rem;
}

.dic-pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #c084fc;
  box-shadow: 0 0 10px #c084fc;
}

.dic-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4.1rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
  margin: 0 0 1.25rem;
}

.dic-grad {
  background: linear-gradient(95deg, #818cf8 0%, #c084fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dic-desc {
  color: #a5b4fc;
  font-size: 1.02rem;
  line-height: 1.75;
  max-width: 560px;
  margin: 0 0 2rem;
}

.dic-desc strong {
  color: #ffffff;
}

.dic-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.dic-btn-primary {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.55rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #818cf8, #a855f7);
  color: #ffffff !important;
  font-weight: 700;
  font-size: 0.94rem;
  text-decoration: none !important;
  box-shadow: 0 12px 32px rgba(129, 140, 248, 0.3);
  transition: transform 0.2s ease, filter 0.2s ease;
}

.dic-btn-primary:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.dic-btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.4rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(192, 132, 252, 0.26);
  color: #e2e8f0 !important;
  font-weight: 600;
  font-size: 0.94rem;
  text-decoration: none !important;
}

.dic-btn-ghost:hover {
  border-color: #c084fc;
  background: rgba(192, 132, 252, 0.1);
}

.dic-glass-card {
  background: rgba(19, 21, 40, 0.72);
  border: 1px solid rgba(129, 140, 248, 0.25);
  border-radius: 16px;
  padding: 1.15rem 1.25rem;
  backdrop-filter: blur(14px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.dic-glass-head,
.dic-glass-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
}

.dic-glass-head {
  margin-bottom: 0.75rem;
}

.dic-tag-live {
  color: #c084fc;
  background: rgba(192, 132, 252, 0.14);
  padding: 0.18rem 0.55rem;
  border-radius: 5px;
}

.dic-svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
  background: #070812;
  border: 1px solid rgba(129, 140, 248, 0.14);
}

.dic-glass-foot {
  margin-top: 0.75rem;
}

.dic-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 3.5rem;
}

.dic-card {
  background: rgba(19, 21, 40, 0.72);
  border: 1px solid rgba(129, 140, 248, 0.2);
  border-radius: 16px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.dic-card:hover {
  transform: translateY(-3px);
  border-color: rgba(192, 132, 252, 0.45);
}

.dic-card-code {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: #c084fc;
  background: rgba(192, 132, 252, 0.14);
  padding: 0.22rem 0.6rem;
  border-radius: 6px;
  margin-bottom: 0.85rem;
}

.dic-card-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.35rem;
  border: none !important;
  padding: 0 !important;
}

.dic-card-sub {
  color: #94a3b8;
  font-size: 0.88rem;
  margin: 0 0 1.25rem;
  line-height: 1.5;
}

.dic-ch-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.dic-ch {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.6rem 0.75rem;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid transparent;
  color: #e2e8f0 !important;
  text-decoration: none !important;
  font-size: 0.89rem;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.dic-ch:hover {
  background: rgba(129, 140, 248, 0.14);
  border-color: rgba(192, 132, 252, 0.35);
}

.dic-ch-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: #818cf8;
}

.dic-ch-name {
  flex: 1;
}

.dic-ch-badge {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  font-weight: 700;
  color: #c084fc;
  background: rgba(192, 132, 252, 0.14);
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
}

.dic-footer {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(129, 140, 248, 0.2);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: #94a3b8;
}

.dic-footer a {
  color: #c084fc !important;
  font-weight: 700;
  text-decoration: none !important;
}

@media (max-width: 1024px) {
  .dic-hero,
  .dic-grid {
    grid-template-columns: 1fr;
  }
}
</style>
