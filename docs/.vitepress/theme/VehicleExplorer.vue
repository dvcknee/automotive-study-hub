<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'

interface ChapterLink {
  label: string
  href: string
}

interface VehiclePart {
  id: string
  name: string
  enName: string
  tag: string
  color: string
  summary: string
  internals: string[]
  keySpec: string
  chapters: ChapterLink[]
}

const explode = ref(35)
const flowMode = ref<'mechanical' | 'can'>('mechanical')
const selectedId = ref<string>('powertrain')

const parts: VehiclePart[] = [
  {
    id: 'body',
    name: 'Thân xe & Khí động học',
    enName: 'Vehicle Body · 6-DoF Cardan Frame',
    tag: 'CHASSIS',
    color: '#60A5FA',
    summary:
      'Khung vỏ liền khối đóng vai trò hệ quy chiếu trung tâm K_V (6 bậc tự do: x, y, z và 3 góc quay Cardan Yaw ψ, Pitch θ, Roll φ). Hình dáng khí động học quyết định 85% lực cản không khí ở tốc độ cao.',
    internals: [
      'Khung chịu lực Monocoque & vùng hấp thụ xung lực',
      'Hệ trục gắn trên xe K_V (Yaw ψ · Pitch θ · Roll φ)',
      'Sức cản hình dáng (85%) · Ma sát bề mặt (10%) · Nội tại (5%)'
    ],
    keySpec: 'F_Wx = c_x(σ) · A_W · (ρ/2) · v_R²  |  c_x ≈ 0.22–0.35',
    chapters: [
      { label: 'ASI101 Ch. 10 — Kỹ thuật thân xe', href: '/asi101/chuong-10' },
      { label: 'MSA201 Ch. 5 — Động học thân xe 6 DoF', href: '/msa201/chuong-05' },
      { label: 'MSA201 Ch. 9 — Lực khí động học', href: '/msa201/chuong-09' }
    ]
  },
  {
    id: 'powertrain',
    name: 'Động cơ & Hệ truyền lực',
    enName: 'Powertrain · ICE / EV Motor & Drivetrain',
    tag: 'DRIVETRAIN',
    color: '#FBD784',
    summary:
      'Tạo mô-men xoắn và truyền công suất qua ly hợp đàn hồi xoắn, hộp số, bộ vi sai và bán trục (khớp đồng tốc CV) ra các bánh xe chủ động, trực tiếp chi phối động lực học dọc và độ trượt bánh xe.',
    internals: [
      'Động cơ ICE / Mô-tơ điện & Gối tựa thủy lực (Hydrolager)',
      'Ly hợp ma sát (1 DoF xoắn) & Hộp số (tỉ số truyền i_G)',
      'Bộ vi sai (Differential) & Khớp đồng tốc CV (Homokinetic)'
    ],
    keySpec: 'M_wheel = M_eng · i_G · i_D · η  |  FWD / RWD / AWD',
    chapters: [
      { label: 'ASI101 Ch. 3–7 — Động cơ & Truyền lực', href: '/asi101/chuong-03' },
      { label: 'MSA201 Ch. 8 — Mô hình hóa Truyền lực', href: '/msa201/chuong-08' },
      { label: 'AEE301 Ch. 9 — Engine Management (EMS)', href: '/aee301/chuong-09' }
    ]
  },
  {
    id: 'suspension',
    name: 'Hệ thống Treo 3D (MBS)',
    enName: 'Wheel Suspensions · MacPherson & 5-Link',
    tag: 'SUSPENSION',
    color: '#38BDF8',
    summary:
      'Kết nối thân xe với 4 bánh xe qua các vòng kín động học (kinematic loops), vừa hấp thụ dao động mặt đường (lò xo + giảm chấn + thanh cân bằng) vừa giữ góc đặt bánh xe (Camber, Toe, Caster) tối ưu.',
    internals: [
      'Cầu trước MacPherson / Double Wishbone (giải tường minh)',
      'Cầu sau Multi-Link / 5-Link (4 vòng kín, giải Newton-Raphson)',
      'Gối cao su Elasto-kinematics (6-DoF) & Thanh cân bằng Anti-Roll'
    ],
    keySpec: 'f = Σ f_Gi − 6·n_L  |  Quarter-Vehicle: m_A z̈_A + d_A Δż + c_A Δz = 0',
    chapters: [
      { label: 'ASI101 Ch. 8 — Hệ thống treo', href: '/asi101/chuong-08' },
      { label: 'MSA201 Ch. 3 — Kutzbach-Grübler & Vòng kín', href: '/msa201/chuong-03' },
      { label: 'MSA201 Ch. 6 — Mô hình hóa Hệ thống treo', href: '/msa201/chuong-06' }
    ]
  },
  {
    id: 'brakes',
    name: 'Phanh, Lốp & Kiểm soát Ổn định',
    enName: 'Braking (ABS/ESP) & Tire Contact Patch',
    tag: 'TIRE / ABS',
    color: '#F43F5E',
    summary:
      'Vết tiếp xúc lốp là giao diện duy nhất truyền lực kéo, phanh và quay vòng xuống mặt đường. Hệ thống phanh đĩa thủy lực kết hợp ABS/ESP điều biến áp suất từng bánh để không vượt giới hạn Vòng tròn Kamm.',
    internals: [
      'Phanh đĩa thủy lực (M_B = 2·μ·A_piston·r_eff·p_B)',
      'Mô hình lốp Pacejka Magic Formula (B, C, D, E) & PT1 trễ động',
      'Vòng tròn bám Kamm: √(F_x² + F_y²) ≤ μ_max · F_z'
    ],
    keySpec: 'y(x) = D · sin(C · arctan(Bx − E(Bx − arctan Bx)))',
    chapters: [
      { label: 'ASI101 Ch. 9 — Hệ thống phanh', href: '/asi101/chuong-09' },
      { label: 'MSA201 Ch. 7 — Tiếp xúc Đường–Lốp (Pacejka)', href: '/msa201/chuong-07' },
      { label: 'AEE301 Ch. 14 — Điện gầm ABS / ESP', href: '/aee301/chuong-14' }
    ]
  },
  {
    id: 'battery',
    name: 'Ắc quy, Pin HV & Quản lý Năng lượng',
    enName: 'Battery Pack, BMS & Power Electronics',
    tag: 'BMS / EV',
    color: '#F59E0B',
    summary:
      'Cung cấp nguồn 12V cho toàn bộ mạng ECU hoặc nguồn cao áp (400V–800V) cho xe Hybrid/EV. Bộ quản lý pin BMS giám sát liên tục điện áp từng cell, nhiệt độ, SoC/SoH và ngắt rơ-le an toàn khi sự cố.',
    internals: [
      'Cụm cell pin đặt sàn (hạ thấp trọng tâm CoG chống lật)',
      'Mạch quản lý BMS (Cell Balancing, SoC / SoH Estimation)',
      'Biến tần Inverter DC–AC & Hệ thống sạc / Bơm nhiệt EV'
    ],
    keySpec: '12V ECU Bus / 400V–800V HV Pack  |  ISO 16750-2',
    chapters: [
      { label: 'AEE301 Ch. 4 — Ắc quy & BMS', href: '/aee301/chuong-04' },
      { label: 'AEE301 Ch. 5 — Hệ thống sạc', href: '/aee301/chuong-05' },
      { label: 'ASI101 Ch. 13 — Xe Hybrid & Điện', href: '/asi101/chuong-13' }
    ]
  },
  {
    id: 'can',
    name: 'Mạng Truyền thông CAN & ECU',
    enName: 'In-Vehicle Network · CAN Bus & AUTOSAR',
    tag: 'CAN / ECU',
    color: '#10B981',
    summary:
      'Xương sống thần kinh nối hàng chục ECU (Engine, ABS/ESP, BMS, ADAS, BCM) qua cặp dây xoắn vi sai CAN_H / CAN_L (500 kbps) với cơ chế phân xử không phá hủy theo ID và phân lớp phần mềm chuẩn Classic AUTOSAR.',
    internals: [
      'Cặp dây xoắn CAN_H / CAN_L + 2 điện trở đầu cuối 120 Ω (tổng 60 Ω)',
      'Bộ thu phát Transceiver (SN65HVD230 / TJA1050) & FlexCAN',
      'Kiến trúc phân lớp: Application SWC → RTE → BSW → MCAL'
    ],
    keySpec: 'CAN 2.0B (500 kbps) / CAN FD (2–5 Mbps) · Arbitration by ID',
    chapters: [
      { label: 'AEE301 Ch. 3 — Hệ thống điện & CAN Bus', href: '/aee301/chuong-03' },
      { label: 'EBS311 Ch. 11 — FlexCAN & CAN FD', href: '/ebs311/chuong-11' },
      { label: 'ASI101 Ch. 18 — Tiêu chuẩn AUTOSAR', href: '/asi101/chuong-18' }
    ]
  },
  {
    id: 'adas',
    name: 'Cảm biến ADAS & Xử lý Tín hiệu',
    enName: 'Radar / Camera / LiDAR & Lateral Control',
    tag: 'ADAS / DSP',
    color: '#EC4899',
    summary:
      'Thu nhận môi trường xung quanh xe bằng Radar sóng mm, Camera và LiDAR, lọc nhiễu bằng DSP/FFT rồi đưa vào mô hình động lực học xe một vết (Single Track) để tính toán cảnh báo FCW, phanh tự động AEB hoặc giữ làn LKA.',
    internals: [
      'Radar 77 GHz (đo khoảng cách & vận tốc Doppler) + Camera kính lái',
      'Xử lý tín hiệu số: Lấy mẫu Nyquist, lọc FIR/IIR & Radix-2 FFT',
      'Điều khiển ngang: Góc lái Ackermann & Hệ số tự lái EG'
    ],
    keySpec: 'TTC = d / v_rel  |  δ = l/R + EG · a_y  (Understeer EG > 0)',
    chapters: [
      { label: 'AEE301 Ch. 15 — An toàn SRS & ADAS', href: '/aee301/chuong-15' },
      { label: 'MSA201 Ch. 10 — Single Track Model', href: '/msa201/chuong-10' },
      { label: 'DGT302 Ch. 8 — Radix-2 FFT (Radar DSP)', href: '/dgt302/chuong-08' }
    ]
  }
]

const selectedPart = computed(
  () => parts.find((p) => p.id === selectedId.value) || parts[0]
)

const t = computed(() => explode.value / 100)
</script>

<template>
  <div class="vx-wrap">
    <!-- Top Controls -->
    <div class="vx-toolbar">
      <div class="vx-slider-group">
        <label class="vx-label" for="vx-explode">
          Tách lớp (Explode View): <strong>{{ explode }}%</strong>
        </label>
        <input
          id="vx-explode"
          v-model.number="explode"
          type="range"
          min="0"
          max="100"
          step="1"
          class="vx-range"
        />
        <div class="vx-presets">
          <button type="button" :class="{ active: explode === 0 }" @click="explode = 0">0% Lắp kín</button>
          <button type="button" :class="{ active: explode === 40 }" @click="explode = 40">40% X-Ray</button>
          <button type="button" :class="{ active: explode === 100 }" @click="explode = 100">100% Tách rời</button>
        </div>
      </div>

      <div class="vx-flow-toggle">
        <span class="vx-label">Luồng mô phỏng:</span>
        <button
          type="button"
          :class="{ active: flowMode === 'mechanical' }"
          @click="flowMode = 'mechanical'"
        >
          ⚙ Lực cơ khí
        </button>
        <button
          type="button"
          :class="{ active: flowMode === 'can' }"
          @click="flowMode = 'can'"
        >
          ⚡ Mạng CAN / Điện
        </button>
      </div>
    </div>

    <!-- Main Workbench -->
    <div class="vx-grid">
      <!-- Interactive Cutaway SVG Canvas -->
      <div class="vx-canvas-card">
        <div class="vx-canvas-head">
          <span>AUTOMOTIVE X-RAY · CLICK BỘ PHẬN ĐỂ XEM CHI TIẾT</span>
          <span class="vx-badge-live">{{ flowMode === 'mechanical' ? 'TORQUE & LOAD PATH' : 'CAN 500 KBPS BUS' }}</span>
        </div>

        <svg viewBox="0 0 760 440" class="vx-svg" role="img" aria-label="Mô hình tách lớp ô tô tương tác">
          <defs>
            <pattern id="vx-grid-bg" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.07)" stroke-width="1" />
            </pattern>
            <linearGradient id="vx-body-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(96,165,250,0.22)" />
              <stop offset="100%" stop-color="rgba(15,38,50,0.45)" />
            </linearGradient>
          </defs>

          <rect width="760" height="440" fill="url(#vx-grid-bg)" />

          <!-- Road baseline -->
          <line x1="40" y1="382" x2="720" y2="382" stroke="rgba(148,163,184,0.28)" stroke-dasharray="8 6" />
          <text x="695" y="400" text-anchor="end" font-family="JetBrains Mono" font-size="10" fill="#64748B">
            ROAD SURFACE · z_S
          </text>

          <!-- LAYER 1: VEHICLE BODY SHELL (Moves UP on explode) -->
          <g
            class="vx-layer"
            :class="{ selected: selectedId === 'body' }"
            :transform="`translate(0, ${-t * 58})`"
            @click="selectedId = 'body'"
          >
            <path
              d="M115 245 L155 182 Q210 132 305 126 L455 126 Q525 130 578 178 L646 196 Q674 206 676 238 L676 266 L622 266 A54 54 0 0 0 514 266 L264 266 A54 54 0 0 0 156 266 L104 266 Q102 252 115 245 Z"
              fill="url(#vx-body-grad)"
              stroke="#60A5FA"
              stroke-width="2"
            />
            <!-- Cabin glass -->
            <path
              d="M210 184 Q248 144 315 140 L446 140 Q495 144 532 184 Z"
              fill="rgba(96,165,250,0.12)"
              stroke="rgba(147,197,253,0.65)"
              stroke-width="1.4"
            />
            <line x1="365" y1="140" x2="352" y2="184" stroke="rgba(147,197,253,0.5)" stroke-width="1.4" />
            <text x="380" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="11" fill="#93C5FD">
              01 · BODY &amp; AERO (6-DoF)
            </text>
          </g>

          <!-- LAYER 2: ADAS SENSORS (Moves FRONT-RIGHT on explode) -->
          <g
            class="vx-layer"
            :class="{ selected: selectedId === 'adas' }"
            :transform="`translate(${t * 36}, ${-t * 28})`"
            @click="selectedId = 'adas'"
          >
            <!-- Windshield camera -->
            <rect x="492" y="156" width="24" height="14" rx="3" fill="rgba(236,72,153,0.35)" stroke="#EC4899" stroke-width="1.6" />
            <!-- Front radar -->
            <rect x="656" y="220" width="16" height="24" rx="3" fill="rgba(236,72,153,0.45)" stroke="#EC4899" stroke-width="1.6" />
            <!-- Radar fan cone -->
            <path d="M672 232 L738 198 L738 266 Z" fill="rgba(236,72,153,0.14)" stroke="rgba(236,72,153,0.5)" stroke-dasharray="4 3" />
            <text x="692" y="186" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#F472B6">
              07 · ADAS
            </text>
          </g>

          <!-- LAYER 3: CAN BUS / ECU NETWORK (Center spine) -->
          <g
            class="vx-layer"
            :class="{ selected: selectedId === 'can' }"
            :transform="`translate(0, ${-t * 8})`"
            @click="selectedId = 'can'"
          >
            <!-- Central Gateway ECU -->
            <rect x="378" y="206" width="68" height="32" rx="6" fill="rgba(16,185,129,0.22)" stroke="#10B981" stroke-width="1.8" />
            <text x="412" y="226" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#6EE7B7">
              GW ECU
            </text>
            <!-- CAN Bus Trunk -->
            <path
              d="M210 222 L378 222 M446 222 L640 222 M412 238 L412 276"
              stroke="#10B981"
              stroke-width="2.2"
              :class="{ 'vx-pulse': flowMode === 'can' }"
            />
            <circle cx="210" cy="222" r="5" fill="#10B981" />
            <circle cx="568" cy="222" r="5" fill="#10B981" />
            <text x="305" y="212" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#34D399">
              06 · CAN BUS 500k
            </text>
          </g>

          <!-- LAYER 4: POWERTRAIN / ENGINE & DRIVETRAIN (Moves RIGHT/FRONT slightly) -->
          <g
            class="vx-layer"
            :class="{ selected: selectedId === 'powertrain' }"
            :transform="`translate(${t * 22}, ${t * 6})`"
            @click="selectedId = 'powertrain'"
          >
            <rect x="520" y="216" width="96" height="54" rx="8" fill="rgba(251,215,132,0.18)" stroke="#FBD784" stroke-width="2" />
            <text x="568" y="240" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#FDE68A">
              ICE / MOTOR
            </text>
            <text x="568" y="256" text-anchor="middle" font-family="JetBrains Mono" font-size="8.5" fill="#FBD784">
              02 · POWERTRAIN
            </text>
            <!-- Driveshaft -->
            <line
              x1="210"
              y1="264"
              x2="520"
              y2="254"
              stroke="#FBD784"
              stroke-width="3.5"
              :class="{ 'vx-pulse': flowMode === 'mechanical' }"
            />
          </g>

          <!-- LAYER 5: HV BATTERY PACK / BMS (Moves DOWN into floor) -->
          <g
            class="vx-layer"
            :class="{ selected: selectedId === 'battery' }"
            :transform="`translate(0, ${t * 48})`"
            @click="selectedId = 'battery'"
          >
            <rect x="275" y="274" width="222" height="30" rx="5" fill="rgba(245,158,11,0.2)" stroke="#F59E0B" stroke-width="2" />
            <line x1="312" y1="274" x2="312" y2="304" stroke="rgba(245,158,11,0.45)" />
            <line x1="349" y1="274" x2="349" y2="304" stroke="rgba(245,158,11,0.45)" />
            <line x1="386" y1="274" x2="386" y2="304" stroke="rgba(245,158,11,0.45)" />
            <line x1="423" y1="274" x2="423" y2="304" stroke="rgba(245,158,11,0.45)" />
            <line x1="460" y1="274" x2="460" y2="304" stroke="rgba(245,158,11,0.45)" />
            <text x="386" y="322" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#FBBF24">
              05 · BATTERY PACK &amp; BMS
            </text>
          </g>

          <!-- LAYER 6: SUSPENSIONS (Moves DOWN-OUTWARD) -->
          <g
            class="vx-layer"
            :class="{ selected: selectedId === 'suspension' }"
            :transform="`translate(0, ${t * 28})`"
            @click="selectedId = 'suspension'"
          >
            <!-- Rear spring/damper -->
            <path d="M210 236 L210 250 L200 256 L220 264 L200 272 L220 280 L210 286 L210 302" stroke="#38BDF8" stroke-width="2.4" fill="none" />
            <!-- Front MacPherson strut -->
            <path d="M568 236 L568 250 L558 256 L578 264 L558 272 L578 280 L568 286 L568 302" stroke="#38BDF8" stroke-width="2.4" fill="none" />
            <text x="210" y="228" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#7DD3FC">
              03 · 5-LINK
            </text>
            <text x="568" y="210" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#7DD3FC">
              03 · MACPHERSON
            </text>
          </g>

          <!-- LAYER 7: WHEELS, TIRES & DISC BRAKES (Moves DOWN toward road) -->
          <g
            class="vx-layer"
            :class="{ selected: selectedId === 'brakes' }"
            :transform="`translate(0, ${t * 42})`"
            @click="selectedId = 'brakes'"
          >
            <!-- Rear wheel -->
            <circle cx="210" cy="306" r="46" fill="#09131c" stroke="#94A3B8" stroke-width="4" />
            <circle cx="210" cy="306" r="24" fill="rgba(244,63,94,0.18)" stroke="#F43F5E" stroke-width="2.5" />
            <rect x="226" y="294" width="12" height="22" rx="3" fill="#F43F5E" />
            <!-- Front wheel -->
            <circle cx="568" cy="306" r="46" fill="#09131c" stroke="#94A3B8" stroke-width="4" />
            <circle cx="568" cy="306" r="24" fill="rgba(244,63,94,0.18)" stroke="#F43F5E" stroke-width="2.5" />
            <rect x="584" y="294" width="12" height="22" rx="3" fill="#F43F5E" />
            <text x="568" y="370" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#FDA4AF">
              04 · TIRE CONTACT &amp; ABS/ESP BRAKE
            </text>
          </g>
        </svg>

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
            {{ p.tag }}
          </button>
        </div>
      </div>

      <!-- Right Technical Inspector -->
      <aside class="vx-inspector" :style="{ '--p-col': selectedPart.color }">
        <div class="vx-ins-tag">{{ selectedPart.tag }}</div>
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
  gap: 1.5rem;
}

.vx-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
  padding: 1.1rem 1.4rem;
  border-radius: 14px;
  background: rgba(15, 34, 46, 0.85);
  border: 1px solid rgba(96, 165, 250, 0.22);
}

.vx-slider-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
}

.vx-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: #cbd5e1;
}

.vx-label strong {
  color: #fbd784;
}

.vx-range {
  width: 170px;
  accent-color: #fbd784;
  cursor: pointer;
}

.vx-presets,
.vx-flow-toggle {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.vx-presets button,
.vx-flow-toggle button {
  padding: 0.36rem 0.72rem;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(8, 19, 26, 0.75);
  color: #cbd5e1;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.73rem;
  cursor: pointer;
  transition: all 0.18s ease;
}

.vx-presets button.active,
.vx-flow-toggle button.active {
  background: #fbd784;
  border-color: #fbd784;
  color: #08131a;
  font-weight: 700;
}

.vx-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 1.5rem;
  align-items: start;
}

.vx-canvas-card {
  background: #08131c;
  border: 1px solid rgba(96, 165, 250, 0.22);
  border-radius: 16px;
  padding: 1.25rem;
}

.vx-canvas-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
  margin-bottom: 0.85rem;
}

.vx-badge-live {
  color: #34d399;
  font-weight: 700;
}

.vx-svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 10px;
  background: #060f17;
  border: 1px solid rgba(148, 163, 184, 0.12);
}

.vx-layer {
  cursor: pointer;
  transition: transform 0.25s ease, opacity 0.2s ease;
}

.vx-layer:hover {
  filter: brightness(1.22);
}

.vx-layer.selected {
  filter: drop-shadow(0 0 10px rgba(251, 215, 132, 0.48));
}

.vx-pulse {
  stroke-dasharray: 10 6;
  animation: vxDash 1.1s linear infinite;
}

@keyframes vxDash {
  to {
    stroke-dashoffset: -32;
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
  padding: 0.36rem 0.72rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
  color: #cbd5e1;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.18s ease;
}

.vx-pill.active,
.vx-pill:hover {
  border-color: var(--p-col);
  background: color-mix(in srgb, var(--p-col) 18%, transparent);
  color: #ffffff;
}

.vx-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--p-col);
}

.vx-inspector {
  background: rgba(12, 27, 38, 0.92);
  border: 1px solid color-mix(in srgb, var(--p-col) 36%, transparent);
  border-top: 3px solid var(--p-col);
  border-radius: 16px;
  padding: 1.5rem;
}

.vx-ins-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--p-col);
  margin-bottom: 0.45rem;
}

.vx-ins-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.25rem;
  border: none !important;
  padding: 0 !important;
}

.vx-ins-en {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: #94a3b8;
  margin-bottom: 1rem;
}

.vx-ins-summary {
  font-size: 0.93rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0 0 1.25rem;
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
  margin-bottom: 1.25rem;
  padding: 0.8rem 0.95rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.36);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.vx-ins-spec code {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: var(--p-col);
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
  font-size: 0.86rem;
  font-weight: 500;
  text-decoration: none !important;
  transition: all 0.18s ease;
}

.vx-link:hover {
  border-color: var(--p-col);
  background: color-mix(in srgb, var(--p-col) 14%, transparent);
}

@media (max-width: 980px) {
  .vx-grid {
    grid-template-columns: 1fr;
  }
}
</style>
