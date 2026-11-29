<script setup lang="ts">
import { withBase } from 'vitepress'

const blocks = [
  {
    code: 'MODULE_01 · CLO1–3',
    title: 'Nền tảng Điện tử, Mạng CAN & Nguồn',
    sub: 'Chương 1 – 5 · Nguyên lý, DSO/OBD2, CAN/MOST, Ắc quy & Máy phát',
    chapters: [
      { num: '01', name: 'Electrical & Electronic Principles', link: '/aee301/chuong-01' },
      { num: '02', name: 'Tools & Diagnostic Equipment (DSO/J2534)', link: '/aee301/chuong-02' },
      { num: '03', name: 'Electrical Systems, CAN Bus & EMC', link: '/aee301/chuong-03' },
      { num: '04', name: 'Batteries (Lead-Acid, AGM, BMS)', link: '/aee301/chuong-04' },
      { num: '05', name: 'Charging Systems & Alternators', link: '/aee301/chuong-05' }
    ]
  },
  {
    code: 'MODULE_02 · CLO4–5',
    title: 'Hệ thống Động cơ & Quản lý EMS',
    sub: 'Chương 6 – 9 · Khởi động, Đánh lửa, Phun xăng/Diesel & Motronic',
    chapters: [
      { num: '06', name: 'Starting Systems (PMGR, ISG/BAS)', link: '/aee301/chuong-06' },
      { num: '07', name: 'Ignition Systems (ESA, DIS, COP, CDI)', link: '/aee301/chuong-07' },
      { num: '08', name: 'Fuel Control (MPI, GDI, CRDi, Euro 6)', link: '/aee301/chuong-08' },
      { num: '09', name: 'Engine Management (TWC, EGR, EGAS)', link: '/aee301/chuong-09' }
    ]
  },
  {
    code: 'MODULE_03 · CLO5–6',
    title: 'Chiếu sáng, Phụ trợ, Đồng hồ & HVAC',
    sub: 'Chương 10 – 13 · HID/LED/AHS, Cảm biến mưa, IPC/HUD & Điều hòa',
    chapters: [
      { num: '10', name: 'Lighting Systems (HID, LED, AHS, HSD)', link: '/aee301/chuong-10' },
      { num: '11', name: 'Auxiliary Systems (Wipers, Horn, CAN/LIN)', link: '/aee301/chuong-11' },
      { num: '12', name: 'Instrumentation, GPS, HUD & Pinion Factor', link: '/aee301/chuong-12' },
      { num: '13', name: 'HVAC, Fail-Soft & EV Heat Pump', link: '/aee301/chuong-13' }
    ]
  },
  {
    code: 'MODULE_04 · CLO5–6',
    title: 'Điện Gầm & An toàn Chủ động/Thụ động',
    sub: 'Chương 14 – 15 · ABS/ESP, MagneRide, ECAT, SRS Airbags & ADAS',
    chapters: [
      { num: '14', name: 'Chassis Electrical (ABS, ESP, TPMS)', link: '/aee301/chuong-14' },
      { num: '15', name: 'Comfort & Safety (SRS, OCS, ACC, ADAS)', link: '/aee301/chuong-15' }
    ]
  }
]
</script>

<template>
  <div class="aee-page">
    <div class="aee-glow aee-glow-1" aria-hidden="true"></div>
    <div class="aee-glow aee-glow-2" aria-hidden="true"></div>

    <header class="aee-hero">
      <div class="aee-hero-left">
        <div class="aee-pill">
          <span class="aee-dot"></span>
          <span>AEE301 · TOM DENTON 5TH ED. · MENTOR AUDITED</span>
        </div>

        <h1 class="aee-title">
          Automobile <span class="aee-grad">Electricity</span><br />
          &amp; Electronic Systems
        </h1>

        <p class="aee-desc">
          Trọn bộ <strong>15 chương chuẩn Syllabus FLM (BIT_AS_K20C)</strong> được biên soạn theo quy trình
          NotebookLM 3 nguồn mục tiêu kết hợp <strong>Mentor Audit</strong> — kèm bảng thuật ngữ Anh–Việt,
          bẫy thi cuối kỳ và <strong>75 câu MCQ chuẩn Final Exam</strong>.
        </p>

        <div class="aee-actions">
          <a class="aee-btn-primary" :href="withBase('/aee301/chuong-01')">
            Bắt đầu Chương 1 →
          </a>
          <a class="aee-btn-ghost" :href="withBase('/aee301/chuong-03')">
            Xem nhanh Mạng CAN (Ch. 3)
          </a>
        </div>
      </div>

      <!-- CAN-C High-Speed Differential Signal Card -->
      <div class="aee-scope-card" aria-hidden="true">
        <div class="aee-scope-head">
          <span>CAN_C_BUS · 500 KBPS · 60Ω</span>
          <span class="aee-tag-live">DOMINANT / RECESSIVE</span>
        </div>
        <svg viewBox="0 0 420 165" class="aee-svg" fill="none">
          <g font-family="JetBrains Mono" font-size="10" fill="#94A3B8">
            <text x="6" y="34">3.5V</text>
            <text x="6" y="86">2.5V</text>
            <text x="6" y="138">1.5V</text>
          </g>
          <line x1="48" y1="82" x2="408" y2="82" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4" />
          <!-- CAN-High (2.5V -> 3.5V) -->
          <path d="M50 82 H95 L103 30 H165 L173 82 H225 L233 30 H285 L293 82 H340 L348 30 H392 L400 82" stroke="#F59E0B" stroke-width="2.4" />
          <!-- CAN-Low (2.5V -> 1.5V) -->
          <path d="M50 82 H95 L103 134 H165 L173 82 H225 L233 134 H285 L293 82 H340 L348 134 H392 L400 82" stroke="#10B981" stroke-width="2.4" />
          <g font-family="JetBrains Mono" font-size="10" font-weight="600">
            <text x="118" y="22" fill="#F59E0B">CAN-H (0)</text>
            <text x="118" y="152" fill="#10B981">CAN-L (0)</text>
            <text x="184" y="74" fill="#94A3B8">REC (1)</text>
          </g>
        </svg>
        <div class="aee-scope-foot">
          <span>15 CHAPTERS · 60 SESSIONS</span>
          <span>75 FE MCQS INCLUDED</span>
        </div>
      </div>
    </header>

    <section class="aee-grid-wrap">
      <div class="aee-grid">
        <div v-for="b in blocks" :key="b.code" class="aee-card">
          <div class="aee-card-code">{{ b.code }}</div>
          <h2 class="aee-card-title">{{ b.title }}</h2>
          <p class="aee-card-sub">{{ b.sub }}</p>

          <div class="aee-ch-list">
            <a v-for="ch in b.chapters" :key="ch.num" :href="withBase(ch.link)" class="aee-ch">
              <span class="aee-ch-num">{{ ch.num }}</span>
              <span class="aee-ch-name">{{ ch.name }}</span>
              <span class="aee-ch-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.aee-page {
  position: relative;
  min-height: 100vh;
  background: #0d1117;
  color: #f8fafc;
  padding: 5.5rem 2rem 6rem;
  overflow: hidden;
}

.aee-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  pointer-events: none;
  opacity: 0.22;
}

.aee-glow-1 {
  width: 440px;
  height: 440px;
  top: -80px;
  right: 8%;
  background: #f59e0b;
}

.aee-glow-2 {
  width: 360px;
  height: 360px;
  bottom: 6%;
  left: 4%;
  background: #10b981;
}

.aee-hero {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  margin: 0 auto 4rem;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 3rem;
  align-items: center;
}

.aee-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.32);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #fbbf24;
  margin-bottom: 1.4rem;
}

.aee-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
}

.aee-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.3rem, 4.6vw, 3.85rem);
  font-weight: 700;
  line-height: 1.12;
  margin: 0 0 1.3rem;
  letter-spacing: -0.02em;
}

.aee-grad {
  background: linear-gradient(90deg, #f59e0b, #fbbf24, #34d399);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.aee-desc {
  font-size: 1.04rem;
  line-height: 1.75;
  color: #cbd5e1;
  max-width: 580px;
  margin: 0 0 2rem;
}

.aee-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.aee-btn-primary {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.55rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #0d1117 !important;
  font-weight: 700;
  text-decoration: none !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.aee-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(245, 158, 11, 0.32);
}

.aee-btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.45rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(245, 158, 11, 0.32);
  color: #fde68a !important;
  font-weight: 600;
  text-decoration: none !important;
  transition: background 0.2s ease;
}

.aee-btn-ghost:hover {
  background: rgba(245, 158, 11, 0.12);
}

.aee-scope-card {
  background: rgba(22, 27, 34, 0.85);
  border: 1px solid rgba(245, 158, 11, 0.28);
  border-radius: 16px;
  padding: 1.25rem;
  box-shadow: 0 24px 55px rgba(0, 0, 0, 0.45);
}

.aee-scope-head,
.aee-scope-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
}

.aee-scope-head {
  margin-bottom: 0.85rem;
}

.aee-scope-foot {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.aee-tag-live {
  color: #34d399;
  font-weight: 600;
}

.aee-svg {
  width: 100%;
  height: auto;
  display: block;
}

.aee-grid-wrap {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  margin: 0 auto;
}

.aee-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.75rem;
}

.aee-card {
  background: rgba(22, 27, 34, 0.76);
  border: 1px solid rgba(245, 158, 11, 0.18);
  border-radius: 16px;
  padding: 1.65rem;
  transition: border-color 0.22s ease, transform 0.22s ease;
}

.aee-card:hover {
  border-color: rgba(245, 158, 11, 0.45);
  transform: translateY(-2px);
}

.aee-card-code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 600;
  color: #f59e0b;
  letter-spacing: 0.1em;
  margin-bottom: 0.55rem;
}

.aee-card-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.32rem;
  font-weight: 700;
  color: #f8fafc;
  margin: 0 0 0.4rem;
  border: none !important;
  padding: 0 !important;
}

.aee-card-sub {
  font-size: 0.9rem;
  color: #94a3b8;
  margin: 0 0 1.25rem;
}

.aee-ch-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.aee-ch {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  background: rgba(13, 17, 23, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.06);
  text-decoration: none !important;
  color: #e2e8f0 !important;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.aee-ch:hover {
  border-color: rgba(245, 158, 11, 0.45);
  background: rgba(245, 158, 11, 0.09);
}

.aee-ch-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 700;
  color: #f59e0b;
  min-width: 24px;
}

.aee-ch-name {
  flex: 1;
  font-size: 0.92rem;
  font-weight: 500;
}

.aee-ch-arrow {
  color: #34d399;
  font-weight: 700;
}

@media (max-width: 960px) {
  .aee-hero,
  .aee-grid {
    grid-template-columns: 1fr;
  }
}
</style>
