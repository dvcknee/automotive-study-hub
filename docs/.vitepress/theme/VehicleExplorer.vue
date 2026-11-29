<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { withBase } from 'vitepress'

interface ChapterLink {
  label: string
  href: string
}

interface CadModelItem {
  id: string
  num: string
  name: string
  enName: string
  tag: string
  src: string
  license: string
  animated: boolean
  defaultOrbit: string
  cameraPresets: { label: string; orbit: string }[]
  summary: string
  internals: string[]
  keySpec: string
  chapters: ChapterLink[]
}

const ready = ref(false)
const activeModelId = ref<string>('ferrari')
const autoRotate = ref<boolean>(true)
const playAnim = ref<boolean>(true)
const currentOrbit = ref<string>('42deg 74deg auto')
const viewerRef = ref<HTMLElement | null>(null)

const models: CadModelItem[] = [
  {
    id: 'ferrari',
    num: '01',
    name: 'Ô tô 3D Thực tế (Ferrari 458 Italia)',
    enName: 'Real 3D Vehicle · Body, Brakes, Wheels & Cockpit',
    tag: 'VEHICLE 3D',
    src: '/models/ferrari.glb',
    license: 'Three.js Official Sample (MIT)',
    animated: false,
    defaultOrbit: '42deg 74deg auto',
    cameraPresets: [
      { label: 'Góc 3/4 chuẩn', orbit: '42deg 74deg auto' },
      { label: 'Mặt bên (Side)', orbit: '90deg 82deg auto' },
      { label: 'Cụm phanh & Bánh', orbit: '65deg 84deg 62%' },
      { label: 'Từ trên (Aero)', orbit: '0deg 16deg auto' }
    ],
    summary:
      'Mô hình 3D ô tô thực tế tỉ lệ chuẩn (Ferrari 458 Italia) với đầy đủ thân vỏ khí động học, cụm đĩa phanh – cùm phanh, lốp/mâm xe, khoang lái vô-lăng và kính chắn gió. Kéo chuột để xoay 360° hoặc cuộn để phóng to sát cụm phanh và nội thất.',
    internals: [
      'Thân xe khí động học 6 DoF (Yaw ψ, Pitch θ, Roll φ · sức cản hình dáng 85%)',
      'Cụm bánh xe, đĩa phanh thông gió & cùm phanh (ABS / ESP · Vòng tròn Kamm)',
      'Khoang lái trung tâm, vô-lăng & bố cục 4 bánh độc lập (14-DoF Twin Track)'
    ],
    keySpec: 'F_Wx = c_x·A_W·(ρ/2)·v²  |  √(F_x² + F_y²) ≤ μ_max·F_z',
    chapters: [
      { label: 'ASI101 Ch. 9–10 — Phanh & Kỹ thuật thân xe', href: '/asi101/chuong-10' },
      { label: 'MSA201 Ch. 5 — Động học thân xe 6 DoF', href: '/msa201/chuong-05' },
      { label: 'MSA201 Ch. 11 — Twin Track Model (14 DoF)', href: '/msa201/chuong-11' }
    ]
  },
  {
    id: 'engine',
    num: '02',
    name: 'Động cơ Đốt trong 2 Xi-lanh (CAD Động)',
    enName: '3D CAD 2-Cylinder Engine · Moving Pistons & Crankshaft',
    tag: 'ENGINE 3D',
    src: '/models/engine.glb',
    license: 'Khronos glTF Sample Assets (Open CAD)',
    animated: true,
    defaultOrbit: '42deg 68deg auto',
    cameraPresets: [
      { label: 'Góc 3/4 chuẩn', orbit: '42deg 68deg auto' },
      { label: 'Trục khuỷu (Front)', orbit: '0deg 80deg auto' },
      { label: 'Mặt cắt bên', orbit: '90deg 78deg auto' },
      { label: 'Cận cảnh xi-lanh', orbit: '28deg 55deg 68%' }
    ],
    summary:
      'Mô hình CAD 3D động cơ 2 xi-lanh có hoạt ảnh cơ khí thật: piston tịnh tiến, thanh truyền lắc và trục khuỷu quay liên tục — minh họa trực quan cơ cấu tay quay con trượt và dao động mô-men chu kỳ theo góc trục khuỷu φ_KW.',
    internals: [
      'Cơ cấu tay quay – thanh truyền – piston (Slider-Crank Mechanism)',
      'Trục khuỷu (Crankshaft), đối trọng và bánh đà tích trữ quán tính',
      'Xung mô-men động cơ xấp xỉ bằng chuỗi Fourier M_Mot(n, α*, φ_KW)'
    ],
    keySpec: 'M_Mot = M̄ + Σ [a_i·cos(i·z_p·φ_KW) + b_i·sin(i·z_p·φ_KW)]',
    chapters: [
      { label: 'ASI101 Ch. 3 — Động cơ ô tô', href: '/asi101/chuong-03' },
      { label: 'MSA201 Ch. 8 — Mô hình hóa Động cơ & Truyền lực', href: '/msa201/chuong-08' },
      { label: 'AEE301 Ch. 9 — Engine Management (EMS)', href: '/aee301/chuong-09' }
    ]
  },
  {
    id: 'gearbox',
    num: '03',
    name: 'Cụm Hộp số Cơ khí 3D (Gearbox Assembly)',
    enName: '3D CAD Gearbox Assembly · Gears, Shafts & Housing',
    tag: 'GEARBOX 3D',
    src: '/models/gearbox.glb',
    license: 'Khronos glTF Sample Assets (Open CAD)',
    animated: false,
    defaultOrbit: '48deg 66deg auto',
    cameraPresets: [
      { label: 'Góc 3/4 chuẩn', orbit: '48deg 66deg auto' },
      { label: 'Mặt ăn khớp bánh răng', orbit: '15deg 82deg auto' },
      { label: 'Từ trên xuống', orbit: '0deg 18deg auto' },
      { label: 'Cận cảnh trục truyền', orbit: '-40deg 70deg 70%' }
    ],
    summary:
      'Mô hình CAD 3D cụm hộp số cơ khí với hệ bánh răng ăn khớp, trục sơ cấp/thứ cấp và vỏ hộp số — giúp hình dung trực tiếp nguyên lý biến đổi tỉ số truyền i_G, khuếch đại mô-men và khớp động cao (Higher Kinematic Pairs).',
    internals: [
      'Cặp bánh răng ăn khớp theo đường/điểm (Higher Kinematic Pairs)',
      'Trục vào – trục trung gian – trục ra & ổ đỡ phản lực liên kết',
      'Tỉ số truyền hộp số i_G = ω_in / ω_out = M_out / (M_in · η)'
    ],
    keySpec: 'i_total = i_G · i_D  |  ω_M = i_D · i_G · ω_wheel',
    chapters: [
      { label: 'ASI101 Ch. 5 — Hộp số sàn & Transaxle', href: '/asi101/chuong-05' },
      { label: 'ASI101 Ch. 7 — Trục các-đăng & Vi sai', href: '/asi101/chuong-07' },
      { label: 'MSA201 Ch. 3 — Khớp động cao & Bậc tự do', href: '/msa201/chuong-03' }
    ]
  }
]

const activeModel = computed(
  () => models.find((m) => m.id === activeModelId.value) || models[0]
)

function selectModel(id: string) {
  activeModelId.value = id
  const found = models.find((m) => m.id === id)
  if (found) {
    currentOrbit.value = found.defaultOrbit
  }
}

function setOrbit(orbit: string) {
  currentOrbit.value = orbit
  if (viewerRef.value) {
    viewerRef.value.setAttribute('camera-orbit', orbit)
  }
}

onMounted(async () => {
  const mod = await import('@google/model-viewer')
  if (mod?.ModelViewerElement) {
    ;(mod.ModelViewerElement as any).dracoDecoderLocation = withBase('/draco/')
  }
  ready.value = true
})
</script>

<template>
  <div class="m3d-wrap">
    <!-- Top Model Switcher -->
    <div class="m3d-toolbar">
      <div class="m3d-model-tabs">
        <button
          v-for="m in models"
          :key="m.id"
          type="button"
          class="m3d-tab"
          :class="{ active: activeModelId === m.id }"
          @click="selectModel(m.id)"
        >
          <span class="m3d-tab-num">{{ m.num }}</span>
          <span>{{ m.tag }}</span>
        </button>
      </div>

      <div class="m3d-controls">
        <button
          type="button"
          class="m3d-ctrl-btn"
          :class="{ active: autoRotate }"
          @click="autoRotate = !autoRotate"
        >
          {{ autoRotate ? '⟳ Đang tự xoay' : '⟳ Tắt tự xoay' }}
        </button>
        <button
          v-if="activeModel.animated"
          type="button"
          class="m3d-ctrl-btn"
          :class="{ active: playAnim }"
          @click="playAnim = !playAnim"
        >
          {{ playAnim ? '⏸ Dừng piston' : '▶ Chạy piston' }}
        </button>
      </div>
    </div>

    <!-- Main 3D Stage + Inspector -->
    <div class="m3d-grid">
      <div class="m3d-stage-card">
        <div class="m3d-stage-head">
          <span>REAL 3D CAD VIEWER · KÉO CHUỘT ĐỂ XOAY 360° · CUỘN ĐỂ ZOOM</span>
          <span class="m3d-license">{{ activeModel.license }}</span>
        </div>

        <div class="m3d-viewport">
          <ClientOnly>
            <model-viewer
              v-if="ready"
              :key="activeModel.id"
              ref="viewerRef"
              :src="withBase(activeModel.src)"
              :alt="activeModel.name"
              camera-controls
              touch-action="pan-y"
              :auto-rotate="autoRotate ? '' : null"
              :autoplay="activeModel.animated && playAnim ? '' : null"
              :camera-orbit="currentOrbit"
              shadow-intensity="1"
              exposure="1.15"
              environment-image="neutral"
              interaction-prompt="auto"
              class="m3d-viewer"
            ></model-viewer>
            <div v-else class="m3d-loading">Đang khởi tạo trình xem 3D WebGL...</div>
          </ClientOnly>
        </div>

        <!-- Camera Presets -->
        <div class="m3d-presets">
          <span class="m3d-preset-label">Góc nhìn nhanh:</span>
          <button
            v-for="preset in activeModel.cameraPresets"
            :key="preset.label"
            type="button"
            class="m3d-preset-btn"
            @click="setOrbit(preset.orbit)"
          >
            {{ preset.label }}
          </button>
        </div>
      </div>

      <!-- Technical Inspector -->
      <aside class="m3d-inspector">
        <div class="m3d-ins-tag">{{ activeModel.num }} · {{ activeModel.tag }}</div>
        <h3 class="m3d-ins-title">{{ activeModel.name }}</h3>
        <div class="m3d-ins-en">{{ activeModel.enName }}</div>
        <p class="m3d-ins-summary">{{ activeModel.summary }}</p>

        <div class="m3d-ins-block">
          <div class="m3d-ins-label">Chi tiết cơ khí quan sát được</div>
          <ul class="m3d-ins-list">
            <li v-for="item in activeModel.internals" :key="item">{{ item }}</li>
          </ul>
        </div>

        <div class="m3d-ins-spec">
          <div class="m3d-ins-label">Công thức cốt lõi</div>
          <code>{{ activeModel.keySpec }}</code>
        </div>

        <div class="m3d-ins-block">
          <div class="m3d-ins-label">Mở chương học tương ứng</div>
          <div class="m3d-links">
            <a
              v-for="ch in activeModel.chapters"
              :key="ch.href"
              :href="withBase(ch.href)"
              class="m3d-link"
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
.m3d-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.m3d-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.95rem 1.25rem;
  border-radius: 14px;
  background: rgba(15, 34, 46, 0.85);
  border: 1px solid rgba(96, 165, 250, 0.24);
}

.m3d-model-tabs,
.m3d-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.m3d-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.95rem;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: rgba(8, 19, 26, 0.78);
  color: #cbd5e1;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.m3d-tab-num {
  color: #fbd784;
}

.m3d-tab.active,
.m3d-tab:hover {
  border-color: #fbd784;
  background: rgba(251, 215, 132, 0.14);
  color: #ffffff;
}

.m3d-ctrl-btn {
  padding: 0.45rem 0.85rem;
  border-radius: 9px;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(8, 19, 26, 0.75);
  color: #cbd5e1;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  cursor: pointer;
  transition: all 0.18s ease;
}

.m3d-ctrl-btn.active {
  background: #fbd784;
  border-color: #fbd784;
  color: #08131a;
  font-weight: 700;
}

.m3d-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 1.5rem;
  align-items: start;
}

.m3d-stage-card {
  background: #0a1822;
  border: 1px solid rgba(96, 165, 250, 0.25);
  border-radius: 16px;
  padding: 1.15rem;
}

.m3d-stage-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  color: #94a3b8;
  margin-bottom: 0.85rem;
}

.m3d-license {
  color: #60a5fa;
}

.m3d-viewport {
  position: relative;
  width: 100%;
  height: 460px;
  border-radius: 12px;
  overflow: hidden;
  background: radial-gradient(circle at 50% 42%, #1e293b 0%, #09131c 78%);
  border: 1px solid rgba(148, 163, 184, 0.16);
}

.m3d-viewer {
  width: 100%;
  height: 100%;
  display: block;
  --poster-color: transparent;
}

.m3d-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: #94a3b8;
}

.m3d-presets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.95rem;
}

.m3d-preset-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
}

.m3d-preset-btn {
  padding: 0.36rem 0.72rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  color: #e2e8f0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.18s ease;
}

.m3d-preset-btn:hover {
  border-color: #fbd784;
  color: #fbd784;
}

.m3d-inspector {
  background: rgba(12, 27, 38, 0.94);
  border: 1px solid rgba(251, 215, 132, 0.28);
  border-top: 3px solid #fbd784;
  border-radius: 16px;
  padding: 1.5rem;
}

.m3d-ins-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #fbd784;
  margin-bottom: 0.45rem;
}

.m3d-ins-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.25rem;
  border: none !important;
  padding: 0 !important;
}

.m3d-ins-en {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: #94a3b8;
  margin-bottom: 1rem;
}

.m3d-ins-summary {
  font-size: 0.92rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0 0 1.2rem;
}

.m3d-ins-block {
  margin-bottom: 1.2rem;
}

.m3d-ins-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 0.55rem;
}

.m3d-ins-list {
  margin: 0;
  padding-left: 1.15rem;
  color: #e2e8f0;
  font-size: 0.88rem;
  line-height: 1.65;
}

.m3d-ins-spec {
  margin-bottom: 1.2rem;
  padding: 0.8rem 0.95rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.36);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.m3d-ins-spec code {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: #fde047;
  background: transparent !important;
  padding: 0 !important;
  word-break: break-word;
}

.m3d-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.m3d-link {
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

.m3d-link:hover {
  border-color: #fbd784;
  background: rgba(251, 215, 132, 0.12);
}

@media (max-width: 980px) {
  .m3d-grid {
    grid-template-columns: 1fr;
  }

  .m3d-viewport {
    height: 360px;
  }
}
</style>
