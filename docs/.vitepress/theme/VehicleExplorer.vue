<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'

interface ChapterLink {
  label: string
  href: string
}

interface VehiclePart {
  id: string
  num: string
  name: string
  enName: string
  tag: string
  color: string
  x: number // percentage from left on cutaway plate
  y: number // percentage from top on cutaway plate
  summary: string
  internals: string[]
  keySpec: string
  chapters: ChapterLink[]
}

const zoomFocus = ref(false)
const selectedId = ref<string>('powertrain')

const parts: VehiclePart[] = [
  {
    id: 'powertrain',
    num: '01',
    name: 'Khoang Động cơ, Truyền lực & Trao đổi nhiệt',
    enName: 'Powertrain · Drive Unit & Heat Exchanger',
    tag: 'POWERTRAIN',
    color: '#D97706',
    x: 29,
    y: 56,
    summary:
      'Cụm tạo mô-men xoắn, hệ thống phanh động cơ/tái sinh, bộ trao đổi nhiệt làm mát và cơ cấu truyền lực ra bánh xe chủ động — quyết định trực tiếp động lực học dọc và quản lý nhiệt của xe.',
    internals: [
      'Cụm động cơ / mô-tơ truyền động & hộp giảm tốc / hộp số',
      'Bộ trao đổi nhiệt (Radiator / Heat Exchanger) & bơm tuần hoàn',
      'Khớp đồng tốc CV (Homokinetic) & gối tựa thủy lực (Hydrolager)'
    ],
    keySpec: 'M_wheel = M_eng · i_G · i_D · η  |  Thermal & Drivetrain MBS',
    chapters: [
      { label: 'ASI101 Ch. 3–7 — Động cơ & Hệ truyền lực', href: '/asi101/chuong-03' },
      { label: 'MSA201 Ch. 8 — Mô hình hóa Truyền lực', href: '/msa201/chuong-08' },
      { label: 'AEE301 Ch. 9 — Engine Management (EMS)', href: '/aee301/chuong-09' }
    ]
  },
  {
    id: 'front-brake',
    num: '02',
    name: 'Bánh trước, Phanh đĩa & Hệ thống Treo trước',
    enName: 'Front Wheel, Disc Brake (ABS) & Suspension',
    tag: 'BRAKE / TIRE',
    color: '#E11D48',
    x: 45,
    y: 74,
    summary:
      'Vết tiếp xúc lốp trước chịu đồng thời lực phanh (chiếm ~65–75% lực phanh toàn xe do dịch chuyển tải dọc), lực dẫn hướng lái và dao động nhún thẳng đứng qua hệ thống treo.',
    internals: [
      'Đĩa phanh, cùm phanh thủy lực (Fixed/Floating Caliper) & cảm biến tốc độ ABS',
      'Mâm xe & lốp hướng kính (Tread, Carcass, Belt, Bead) — mô hình Pacejka',
      'Góc đặt bánh xe: Camber (γ), Toe (δ), Caster (τ), Scrub Radius (r_r)'
    ],
    keySpec: 'M_B = 2·μ·A_piston·r_eff·p_B  |  √(F_x² + F_y²) ≤ μ_max·F_z',
    chapters: [
      { label: 'ASI101 Ch. 9 — Hệ thống phanh', href: '/asi101/chuong-09' },
      { label: 'MSA201 Ch. 6 — Hệ thống treo bánh xe', href: '/msa201/chuong-06' },
      { label: 'MSA201 Ch. 7 — Tiếp xúc Đường–Lốp (Pacejka)', href: '/msa201/chuong-07' }
    ]
  },
  {
    id: 'console-can',
    num: '03',
    name: 'Bảng điều khiển trung tâm & Mạng CAN / ECU',
    enName: 'Center Instrumentation, CAN Bus & Control Loops',
    tag: 'CAN / HMI',
    color: '#059669',
    x: 48,
    y: 38,
    summary:
      'Trung tâm hiển thị thông số vận hành (tốc độ, trạng thái pin, cảnh báo DTC/ABS/SRS) kết nối trực tiếp với mạng CAN Bus (500 kbps) và các ECU điều khiển theo kiến trúc phân lớp AUTOSAR.',
    internals: [
      'Cụm đồng hồ & màn hình trung tâm (CAN Cluster / HUD)',
      'Mạng CAN_H / CAN_L vi sai (điện trở đầu cuối 2 × 120 Ω = 60 Ω)',
      'Kiến trúc phần mềm ECU: SWC → RTE → BSW → MCAL'
    ],
    keySpec: 'CAN 2.0B (500 kbps) / CAN FD  |  ISO 14229 UDS Diagnostics',
    chapters: [
      { label: 'AEE301 Ch. 3 — Hệ thống điện & CAN Bus', href: '/aee301/chuong-03' },
      { label: 'AEE301 Ch. 12 — Instrumentation & HUD', href: '/aee301/chuong-12' },
      { label: 'EBS311 Ch. 11 — FlexCAN & CAN FD', href: '/ebs311/chuong-11' }
    ]
  },
  {
    id: 'srs-safety',
    num: '04',
    name: 'Túi khí kép (SRS) & An toàn Chủ động ADAS',
    enName: 'Dual Airbags (SRS), Steering & ADAS Safety',
    tag: 'SRS / ADAS',
    color: '#DB2777',
    x: 57,
    y: 32,
    summary:
      'Hệ thống an toàn bị động (túi khí kép, căng đai khẩn cấp kích hoạt qua cảm biến gia tốc va chạm) kết hợp an toàn chủ động (ABS/ESP, FCW/AEB) và lọc nhiễu tín hiệu cảm biến số.',
    internals: [
      'Túi khí kép (Driver/Passenger SRS) & ECU phát hiện va chạm (Crash Sensor)',
      'Trục lái hấp thụ xung lực & cơ cấu lái thanh răng – bánh răng',
      'Xử lý tín hiệu cảm biến (Nyquist, lọc FIR/IIR, FFT) & điều khiển ngang'
    ],
    keySpec: 'Airbag deployment < 30 ms  |  Single Track: δ = l/R + EG·a_y',
    chapters: [
      { label: 'AEE301 Ch. 15 — Comfort & Safety (SRS/ADAS)', href: '/aee301/chuong-15' },
      { label: 'MSA201 Ch. 10 — Single Track Model', href: '/msa201/chuong-10' },
      { label: 'DGT302 Ch. 1 — Lấy mẫu & Tín hiệu cảm biến', href: '/dgt302/chuong-01' }
    ]
  },
  {
    id: 'cabin-body',
    num: '05',
    name: 'Khung Cabin, Vỏ xe & Khí động học (6-DoF)',
    enName: 'Cabin Spaceframe, Body Shell & Aerodynamics',
    tag: 'CHASSIS',
    color: '#2563EB',
    x: 68,
    y: 50,
    summary:
      'Khung cabin cứng vững bảo vệ hành khách và làm hệ quy chiếu trung tâm K_V (6 bậc tự do: 3 tịnh tiến + 3 góc Cardan Yaw/Pitch/Roll). Thiết kế khí động học quyết định 85% sức cản không khí.',
    internals: [
      'Khung cabin chịu lực (Spaceframe / Monocoque) & kính chắn gió',
      'Hệ trục gắn trên xe K_V và ma trận quay Cardan Z-Y-X',
      'Sức cản hình dáng (85%) · Ma sát bề mặt (10%) · Nội tại (5%)'
    ],
    keySpec: 'F_Wx = c_x(σ) · A_W · (ρ/2) · v_R²  |  6-DoF Rigid Body',
    chapters: [
      { label: 'ASI101 Ch. 10 — Kỹ thuật thân xe', href: '/asi101/chuong-10' },
      { label: 'MSA201 Ch. 5 — Động học thân xe 6 DoF', href: '/msa201/chuong-05' },
      { label: 'MSA201 Ch. 9 — Lực khí động học & Lò xo', href: '/msa201/chuong-09' }
    ]
  },
  {
    id: 'rear-brake',
    num: '06',
    name: 'Phanh bánh sau & Hệ thống Treo cầu sau',
    enName: 'Rear Brake Assembly & Rear Suspension Kinematics',
    tag: 'REAR AXLE',
    color: '#0284C7',
    x: 75,
    y: 41,
    summary:
      'Cầu sau đảm nhận ổn định hướng khi quay vòng và phanh (phân bố lực phanh EBD tránh khóa cứng bánh sau gây văng đuôi/oversteer). Động học treo cầu sau (Twist-Beam / Multi-Link) kiểm soát độ chụm Toe-in.',
    internals: [
      'Cụm phanh bánh sau & phân bố lực phanh trước/sau (tham số n_b)',
      'Hệ thống treo sau (Twist-Beam / 4-Link / 5-Link) & thanh cân bằng',
      'Chuyển vị tải ngang (Lateral Load Transfer) trong mô hình 14-DoF Twin Track'
    ],
    keySpec: 'M_B,h = n_b · M_B  |  Twin Track: 14 DoF · 9 Rigid Bodies',
    chapters: [
      { label: 'MSA201 Ch. 11 — Twin Track Model (14 DoF)', href: '/msa201/chuong-11' },
      { label: 'MSA201 Ch. 12 — Mô hình Xe 3D (FASIM_C++)', href: '/msa201/chuong-12' },
      { label: 'AEE301 Ch. 14 — Điện gầm ABS / ESP', href: '/aee301/chuong-14' }
    ]
  },
  {
    id: 'charger-bms',
    num: '07',
    name: 'Bộ nạp phụ, Hệ thống Sạc & Quản lý Pin (BMS)',
    enName: 'Auxiliary Charger, Battery Management & EV Power',
    tag: 'BMS / CHARGE',
    color: '#7C3AED',
    x: 78,
    y: 28,
    summary:
      'Cụm nạp điện phụ trợ, mạch chuyển đổi DC–DC và hệ thống quản lý pin (BMS) giám sát điện áp, dòng điện, nhiệt độ và ước lượng trạng thái sạc (SoC/SoH) trên xe điện/hybrid.',
    internals: [
      'Bộ nạp phụ / On-Board Charger & mạch bảo vệ quá áp/quá dòng',
      'Hệ thống quản lý pin BMS (Cell Balancing, Thermal Control)',
      'Cung cấp nguồn ổn định 12V cho toàn bộ mạng ECU thân xe'
    ],
    keySpec: '12V Auxiliary Bus · HV Charging & BMS Protection',
    chapters: [
      { label: 'AEE301 Ch. 4 — Ắc quy & BMS', href: '/aee301/chuong-04' },
      { label: 'AEE301 Ch. 5 — Hệ thống sạc', href: '/aee301/chuong-05' },
      { label: 'ASI101 Ch. 13 — Xe Hybrid & Điện', href: '/asi101/chuong-13' }
    ]
  }
]

const selectedPart = computed(
  () => parts.find((p) => p.id === selectedId.value) || parts[0]
)

const stageStyle = computed(() => {
  if (!zoomFocus.value) {
    return {
      transform: 'scale(1)',
      transformOrigin: '50% 50%'
    }
  }
  return {
    transform: 'scale(1.55)',
    transformOrigin: `${selectedPart.value.x}% ${selectedPart.value.y}%`
  }
})
</script>

<template>
  <div class="vx-wrap">
    <!-- Top Controls -->
    <div class="vx-toolbar">
      <div class="vx-tool-left">
        <span class="vx-badge-plate">TECHNICAL CUTAWAY PLATE</span>
        <span class="vx-hint">Bấm trực tiếp vào các điểm số trên mặt cắt ô tô để xem cấu tạo &amp; mở chương học</span>
      </div>
      <div class="vx-tool-actions">
        <button
          type="button"
          class="vx-zoom-btn"
          :class="{ active: zoomFocus }"
          @click="zoomFocus = !zoomFocus"
        >
          {{ zoomFocus ? '🔍 Đang phóng to chi tiết (1.55x)' : '🔍 Phóng to vào điểm chọn' }}
        </button>
      </div>
    </div>

    <!-- Main Workbench -->
    <div class="vx-grid">
      <!-- Real Technical Cutaway Image + Precision Hotspots -->
      <div class="vx-canvas-card">
        <div class="vx-plate-viewport">
          <div class="vx-plate-stage" :style="stageStyle">
            <img
              :src="withBase('/images/vehicle-cutaway.jpg')"
              alt="Mặt cắt kỹ thuật cấu tạo bên trong ô tô"
              class="vx-plate-img"
            />

            <!-- Interactive Hotspot Pins -->
            <button
              v-for="p in parts"
              :key="p.id"
              type="button"
              class="vx-hotspot"
              :class="{ active: selectedId === p.id }"
              :style="{ left: `${p.x}%`, top: `${p.y}%`, '--pin-col': p.color }"
              :title="`${p.num} · ${p.name}`"
              @click="selectedId = p.id"
            >
              <span class="vx-hotspot-ring"></span>
              <span class="vx-hotspot-core">{{ p.num }}</span>
            </button>
          </div>
        </div>

        <!-- Quick subsystem selector pills -->
        <div class="vx-pill-row">
          <button
            v-for="p in parts"
            :key="p.id"
            type="button"
            class="vx-pill"
            :class="{ active: selectedId === p.id }"
            :style="{ '--p-col': p.color }"
            @click="selectedId = p.id"
          >
            <span class="vx-dot"></span>
            {{ p.num }} · {{ p.tag }}
          </button>
        </div>

        <div class="vx-plate-note">
          Kiến trúc tách riêng Asset hình ảnh thật + lớp Hotspot tọa độ — có thể thay thế ảnh cutaway khác hoặc nâng cấp lên mô hình 3D <code>.glb</code> (<code>@google/model-viewer</code> / TresJS) mà không đổi giao diện.
        </div>
      </div>

      <!-- Right Technical Inspector -->
      <aside class="vx-inspector" :style="{ '--p-col': selectedPart.color }">
        <div class="vx-ins-tag">{{ selectedPart.num }} · {{ selectedPart.tag }}</div>
        <h3 class="vx-ins-title">{{ selectedPart.name }}</h3>
        <div class="vx-ins-en">{{ selectedPart.enName }}</div>
        <p class="vx-ins-summary">{{ selectedPart.summary }}</p>

        <div class="vx-ins-block">
          <div class="vx-ins-label">Cấu tạo &amp; Thành phần lõi</div>
          <ul class="vx-ins-list">
            <li v-for="item in selectedPart.internals" :key="item">{{ item }}</li>
          </ul>
        </div>

        <div class="vx-ins-spec">
          <div class="vx-ins-label">Công thức / Thông số chuẩn</div>
          <code>{{ selectedPart.keySpec }}</code>
        </div>

        <div class="vx-ins-block">
          <div class="vx-ins-label">Mở chương học tương ứng</div>
          <div class="vx-links">
            <a
              v-for="ch in selectedPart.chapters"
              :key="ch.href"
              :href="withBase(ch.href)"
              class="vx-link"
            >
              <span>{{ ch.label }}</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.vx-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.vx-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.95rem 1.3rem;
  border-radius: 14px;
  background: rgba(15, 34, 46, 0.85);
  border: 1px solid rgba(96, 165, 250, 0.22);
}

.vx-tool-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
}

.vx-badge-plate {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #08131a;
  background: #fbd784;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.vx-hint {
  font-size: 0.86rem;
  color: #cbd5e1;
}

.vx-zoom-btn {
  padding: 0.45rem 0.9rem;
  border-radius: 9px;
  border: 1px solid rgba(251, 215, 132, 0.32);
  background: rgba(8, 19, 26, 0.75);
  color: #f8fafc;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.vx-zoom-btn.active {
  background: #fbd784;
  border-color: #fbd784;
  color: #08131a;
}

.vx-grid {
  display: grid;
  grid-template-columns: 1.38fr 0.82fr;
  gap: 1.5rem;
  align-items: start;
}

.vx-canvas-card {
  background: #0c1d28;
  border: 1px solid rgba(96, 165, 250, 0.24);
  border-radius: 16px;
  padding: 1.15rem;
}

.vx-plate-viewport {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.14);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.04);
}

.vx-plate-stage {
  position: relative;
  width: 100%;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform-origin 0.45s ease;
}

.vx-plate-img {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
  pointer-events: none;
}

/* Precision Hotspot Pins */
.vx-hotspot {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 30px;
  height: 30px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  z-index: 4;
}

.vx-hotspot-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid var(--pin-col);
  opacity: 0.55;
  animation: vxPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.vx-hotspot-core {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #0b1d26;
  border: 2.5px solid var(--pin-col);
  color: #ffffff;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.vx-hotspot:hover .vx-hotspot-core {
  transform: scale(1.16);
}

.vx-hotspot.active {
  z-index: 6;
}

.vx-hotspot.active .vx-hotspot-core {
  background: var(--pin-col);
  border-color: #ffffff;
  transform: scale(1.22);
}

@keyframes vxPing {
  75%,
  100% {
    transform: scale(1.7);
    opacity: 0;
  }
}

.vx-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.vx-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.38rem 0.75rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: #cbd5e1;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.18s ease;
}

.vx-pill.active,
.vx-pill:hover {
  border-color: var(--p-col);
  background: color-mix(in srgb, var(--p-col) 24%, transparent);
  color: #ffffff;
}

.vx-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--p-col);
}

.vx-plate-note {
  margin-top: 0.9rem;
  font-size: 0.78rem;
  line-height: 1.55;
  color: #94a3b8;
}

.vx-plate-note code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  color: #fbd784;
  background: rgba(255, 255, 255, 0.06) !important;
  padding: 0.1rem 0.35rem !important;
  border-radius: 4px;
}

.vx-inspector {
  background: rgba(12, 27, 38, 0.94);
  border: 1px solid color-mix(in srgb, var(--p-col) 40%, transparent);
  border-top: 3px solid var(--p-col);
  border-radius: 16px;
  padding: 1.5rem;
}

.vx-ins-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--p-col);
  margin-bottom: 0.45rem;
}

.vx-ins-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.25rem;
  border: none !important;
  padding: 0 !important;
}

.vx-ins-en {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: #94a3b8;
  margin-bottom: 1rem;
}

.vx-ins-summary {
  font-size: 0.92rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0 0 1.2rem;
}

.vx-ins-block {
  margin-bottom: 1.2rem;
}

.vx-ins-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 0.55rem;
}

.vx-ins-list {
  margin: 0;
  padding-left: 1.15rem;
  color: #e2e8f0;
  font-size: 0.88rem;
  line-height: 1.65;
}

.vx-ins-spec {
  margin-bottom: 1.2rem;
  padding: 0.8rem 0.95rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.36);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.vx-ins-spec code {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: #fde047;
  background: transparent !important;
  padding: 0 !important;
  word-break: break-word;
}

.vx-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.vx-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 0.85rem;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #f1f5f9 !important;
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none !important;
  transition: all 0.18s ease;
}

.vx-link:hover {
  border-color: var(--p-col);
  background: color-mix(in srgb, var(--p-col) 18%, transparent);
}

@media (max-width: 980px) {
  .vx-grid {
    grid-template-columns: 1fr;
  }
}
</style>
