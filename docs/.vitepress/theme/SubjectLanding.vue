<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'
import {
  getSubjectFromPath,
  getSubjectProgress,
  normalizeAppPath,
  formatShortLabel,
  type SubjectProgress
} from './readingProgress'

export interface ChapterItem {
  num: string
  name: string
  link: string
}

export interface ModuleBlock {
  code: string
  title: string
  sub: string
  chapters: ChapterItem[]
}

const props = defineProps<{
  pill: string
  titlePrefix: string
  titleHighlight: string
  titleSuffix: string
  desc: string
  primaryCta: string
  primaryLink: string
  secondaryCta: string
  secondaryLink: string
  bg: string
  cardBg: string
  primary: string
  secondary: string
  diagramHead: string
  diagramTag: string
  diagramFootLeft: string
  diagramFootRight: string
  diagramType: 'ebs211' | 'ebs311' | 'peb301' | 'los201' | 'dgt302' | 'msa201' | 'ats301' | 'fsd201'
  blocks: ModuleBlock[]
}>()

const savedProgress = ref<SubjectProgress | null>(null)

function syncProgress() {
  const subject = getSubjectFromPath(props.primaryLink)
  savedProgress.value = subject ? getSubjectProgress(subject) : null
}

const activePrimaryLink = computed(() => savedProgress.value?.lastPath || props.primaryLink)
const activePrimaryCta = computed(() => {
  if (!savedProgress.value?.lastPath) return props.primaryCta
  const lbl = formatShortLabel(savedProgress.value.lastPath, savedProgress.value.lastTitle)
  const pct = savedProgress.value.scrollPct
  return pct > 0 ? `Tiếp tục ${lbl} (${pct}%)` : `Tiếp tục ${lbl}`
})

function isChapterRead(link: string): boolean {
  if (!savedProgress.value?.visited) return false
  return savedProgress.value.visited.includes(normalizeAppPath(link))
}

onMounted(() => {
  syncProgress()
  window.addEventListener('hub-progress-updated', syncProgress)
})

onUnmounted(() => {
  window.removeEventListener('hub-progress-updated', syncProgress)
})
</script>

<template>
  <div
    class="sub-page"
    :style="{
      '--sub-bg': props.bg,
      '--sub-card': props.cardBg,
      '--sub-primary': props.primary,
      '--sub-secondary': props.secondary
    }"
  >
    <div class="sub-glow sub-glow-1" aria-hidden="true"></div>
    <div class="sub-glow sub-glow-2" aria-hidden="true"></div>

    <header class="sub-hero">
      <div class="sub-hero-left">
        <div class="sub-pill">
          <span class="sub-dot"></span>
          <span>{{ props.pill }}</span>
        </div>

        <h1 class="sub-title">
          {{ props.titlePrefix }} <span class="sub-grad">{{ props.titleHighlight }}</span><br />
          {{ props.titleSuffix }}
        </h1>

        <p class="sub-desc">{{ props.desc }}</p>

        <div class="sub-actions">
          <a class="sub-btn-primary" :href="withBase(activePrimaryLink)">
            {{ activePrimaryCta }} →
          </a>
          <a class="sub-btn-ghost" :href="withBase(props.secondaryLink)">
            {{ props.secondaryCta }}
          </a>
        </div>
      </div>

      <div class="sub-scope-card" aria-hidden="true">
        <div class="sub-scope-head">
          <span>{{ props.diagramHead }}</span>
          <span class="sub-tag-live">{{ props.diagramTag }}</span>
        </div>

        <!-- EBS211: Cortex-M4F Core / Bus / PCC / NVIC -->
        <svg v-if="props.diagramType === 'ebs211'" viewBox="0 0 420 165" class="sub-svg" fill="none">
          <rect x="20" y="24" width="115" height="52" rx="8" stroke="#F43F5E" stroke-width="1.8" fill="rgba(244,63,94,0.1)" />
          <text x="77" y="46" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#FDA4AF">CORTEX-M4F</text>
          <text x="77" y="62" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#94A3B8">80/112 MHz · FPU</text>

          <rect x="160" y="24" width="100" height="52" rx="8" stroke="#FB923C" stroke-width="1.8" fill="rgba(251,146,60,0.1)" />
          <text x="210" y="46" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#FDBA74">NVIC / FPB</text>
          <text x="210" y="62" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#94A3B8">16 PRIO · 6 BP</text>

          <rect x="285" y="24" width="115" height="52" rx="8" stroke="#F43F5E" stroke-width="1.8" fill="rgba(244,63,94,0.1)" />
          <text x="342" y="46" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#FDA4AF">FLASH / SRAM</text>
          <text x="342" y="62" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#94A3B8">512 KB · 64 KB</text>

          <line x1="135" y1="50" x2="160" y2="50" stroke="#FB923C" stroke-width="1.8" />
          <line x1="260" y1="50" x2="285" y2="50" stroke="#FB923C" stroke-width="1.8" />

          <rect x="20" y="102" width="380" height="40" rx="8" stroke="rgba(244,63,94,0.5)" stroke-width="1.5" fill="rgba(255,255,255,0.03)" />
          <text x="210" y="126" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#F8FAFC">PCC → PORT/GPIO · ADC · FTM/LPIT · SWD (2-WIRE)</text>
        </svg>

        <!-- EBS311: Preemptive RTOS + FlexCAN Timeline -->
        <svg v-else-if="props.diagramType === 'ebs311'" viewBox="0 0 420 165" class="sub-svg" fill="none">
          <g font-family="JetBrains Mono" font-size="9.5" fill="#94A3B8">
            <text x="10" y="38">TASK_CAN (P3)</text>
            <text x="10" y="86">TASK_SPI (P2)</text>
            <text x="10" y="134">TASK_LED (P1)</text>
          </g>
          <line x1="108" y1="34" x2="405" y2="34" stroke="rgba(148,163,184,0.2)" />
          <line x1="108" y1="82" x2="405" y2="82" stroke="rgba(148,163,184,0.2)" />
          <line x1="108" y1="130" x2="405" y2="130" stroke="rgba(148,163,184,0.2)" />
          <rect x="112" y="118" width="54" height="22" rx="4" fill="rgba(56,189,248,0.35)" stroke="#38BDF8" />
          <rect x="166" y="70" width="52" height="22" rx="4" fill="rgba(16,185,129,0.35)" stroke="#10B981" />
          <rect x="218" y="22" width="68" height="22" rx="4" fill="rgba(16,185,129,0.75)" stroke="#34D399" />
          <rect x="286" y="70" width="44" height="22" rx="4" fill="rgba(16,185,129,0.35)" stroke="#10B981" />
          <rect x="330" y="118" width="66" height="22" rx="4" fill="rgba(56,189,248,0.35)" stroke="#38BDF8" />
          <text x="252" y="16" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#34D399">PREEMPT!</text>
        </svg>

        <!-- PEB301: MaaZEDU S32K144 4-Module Hardware Matrix -->
        <svg v-else-if="props.diagramType === 'peb301'" viewBox="0 0 420 165" class="sub-svg" fill="none">
          <rect x="145" y="42" width="130" height="80" rx="10" stroke="#06B6D4" stroke-width="2" fill="rgba(6,182,212,0.12)" />
          <text x="210" y="76" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#67E8F9">S32K144</text>
          <text x="210" y="96" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#94A3B8">MaaZEDU · J-Link</text>
          <g font-family="JetBrains Mono" font-size="9.5" fill="#FDBA74">
            <text x="16" y="56">PTD0/15/16 LED</text>
            <text x="16" y="114">ADC0 12-bit</text>
            <text x="295" y="56">PTA2/3 LPI2C0</text>
            <text x="295" y="114">PTC6/7 LPUART1</text>
          </g>
          <line x1="112" y1="53" x2="145" y2="62" stroke="#F97316" stroke-width="1.6" />
          <line x1="112" y1="111" x2="145" y2="102" stroke="#F97316" stroke-width="1.6" />
          <line x1="275" y1="62" x2="290" y2="53" stroke="#06B6D4" stroke-width="1.6" />
          <line x1="275" y1="102" x2="290" y2="111" stroke="#06B6D4" stroke-width="1.6" />
        </svg>

        <!-- LOS201: Embedded Linux Boot & Yocto Stack -->
        <svg v-else-if="props.diagramType === 'los201'" viewBox="0 0 420 165" class="sub-svg" fill="none">
          <rect x="28" y="16" width="364" height="28" rx="6" stroke="#84CC16" fill="rgba(132,204,22,0.14)" />
          <text x="210" y="34" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#D9F99D">USER SPACE · BusyBox / pthreads / ZeroMQ / GDB</text>
          <rect x="28" y="54" width="364" height="28" rx="6" stroke="#22D3EE" fill="rgba(34,211,238,0.12)" />
          <text x="210" y="72" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#A5F3FC">VFS / MTD / UBIFS · SquashFS · PREEMPT_RT</text>
          <rect x="28" y="92" width="364" height="28" rx="6" stroke="#84CC16" fill="rgba(132,204,22,0.1)" />
          <text x="210" y="110" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#BEF264">LINUX KERNEL · Device Tree (.dtb) · Yocto BitBake</text>
          <rect x="28" y="130" width="364" height="24" rx="6" stroke="rgba(148,163,184,0.45)" fill="rgba(255,255,255,0.03)" />
          <text x="210" y="146" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#CBD5E1">U-BOOT · TFTP / NFS · ARM / RISC-V HARDWARE</text>
        </svg>

        <!-- MSA201: 3D Vehicle Body Cardan Axes & 4-Wheel MBS -->
        <svg v-else-if="props.diagramType === 'msa201'" viewBox="0 0 420 165" class="sub-svg" fill="none">
          <!-- 4 Wheels -->
          <rect x="76" y="26" width="52" height="18" rx="4" stroke="#FACC15" stroke-width="1.8" fill="rgba(250,204,21,0.12)" />
          <rect x="292" y="26" width="52" height="18" rx="4" stroke="#FACC15" stroke-width="1.8" fill="rgba(250,204,21,0.12)" />
          <rect x="76" y="120" width="52" height="18" rx="4" stroke="#FACC15" stroke-width="1.8" fill="rgba(250,204,21,0.12)" />
          <rect x="292" y="120" width="52" height="18" rx="4" stroke="#FACC15" stroke-width="1.8" fill="rgba(250,204,21,0.12)" />
          <!-- Axles & Chassis -->
          <line x1="102" y1="44" x2="102" y2="120" stroke="rgba(96,165,250,0.6)" stroke-width="1.8" stroke-dasharray="4 3" />
          <line x1="318" y1="44" x2="318" y2="120" stroke="rgba(96,165,250,0.6)" stroke-width="1.8" stroke-dasharray="4 3" />
          <rect x="112" y="50" width="196" height="64" rx="10" stroke="#3B82F6" stroke-width="2" fill="rgba(59,130,246,0.12)" />
          <!-- CoG & Cardan Axes -->
          <circle cx="210" cy="82" r="6" fill="#FACC15" />
          <line x1="210" y1="82" x2="275" y2="82" stroke="#60A5FA" stroke-width="2" />
          <line x1="210" y1="82" x2="210" y2="54" stroke="#60A5FA" stroke-width="2" />
          <text x="282" y="85" font-family="JetBrains Mono" font-size="9.5" fill="#93C5FD">x_V (ROLL φ)</text>
          <text x="150" y="70" font-family="JetBrains Mono" font-size="9" fill="#FDE047">CoG · YAW ψ</text>
          <text x="210" y="104" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#CBD5E1">SINGLE / TWIN TRACK · 3D MBS</text>
          <text x="102" y="154" text-anchor="middle" font-family="JetBrains Mono" font-size="8.5" fill="#94A3B8">REAR AXLE (l_h)</text>
          <text x="318" y="154" text-anchor="middle" font-family="JetBrains Mono" font-size="8.5" fill="#94A3B8">FRONT AXLE (l_v)</text>
        </svg>

        <!-- ATS301: Classic AUTOSAR 3-Layer Stack -->
        <svg v-else-if="props.diagramType === 'ats301'" viewBox="0 0 420 165" class="sub-svg" fill="none">
          <rect x="24" y="12" width="112" height="32" rx="6" stroke="#8B5CF6" stroke-width="1.8" fill="rgba(139,92,246,0.16)" />
          <text x="80" y="32" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#DDD6FE">SWC · Sensor</text>
          <rect x="154" y="12" width="112" height="32" rx="6" stroke="#8B5CF6" stroke-width="1.8" fill="rgba(139,92,246,0.16)" />
          <text x="210" y="32" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#DDD6FE">SWC · Control</text>
          <rect x="284" y="12" width="112" height="32" rx="6" stroke="#8B5CF6" stroke-width="1.8" fill="rgba(139,92,246,0.16)" />
          <text x="340" y="32" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#DDD6FE">SWC · Monitor</text>

          <rect x="24" y="54" width="372" height="24" rx="6" stroke="#F59E0B" stroke-width="1.8" fill="rgba(245,158,11,0.16)" />
          <text x="210" y="70" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="#FDE68A">RUNTIME ENVIRONMENT (RTE) · Rte_Read / Write / Call</text>

          <rect x="24" y="88" width="280" height="26" rx="6" stroke="#A78BFA" fill="rgba(139,92,246,0.1)" />
          <text x="164" y="105" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#E9D5FF">BSW: OS · COM · DCM/DEM · NvM/FEE</text>
          <rect x="312" y="88" width="84" height="58" rx="6" stroke="#F59E0B" stroke-dasharray="4 2" fill="rgba(245,158,11,0.08)" />
          <text x="354" y="121" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#FCD34D">CDD</text>

          <rect x="24" y="122" width="280" height="24" rx="6" stroke="rgba(148,163,184,0.45)" fill="rgba(255,255,255,0.04)" />
          <text x="164" y="138" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#CBD5E1">EAL (IoHwAb/CanIf) · MCAL (Can/Adc/Fls)</text>
        </svg>

        <!-- FSD201: Autoware Sense -> Plan -> Act Pipeline -->
        <svg v-else-if="props.diagramType === 'fsd201'" viewBox="0 0 420 165" class="sub-svg" fill="none">
          <rect x="18" y="16" width="112" height="46" rx="7" stroke="#14B8A6" stroke-width="1.8" fill="rgba(20,184,166,0.14)" />
          <text x="74" y="36" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="#5EEAD4">SENSING</text>
          <text x="74" y="51" text-anchor="middle" font-family="JetBrains Mono" font-size="8.2" fill="#94A3B8">LiDAR·Cam·Radar</text>

          <rect x="154" y="16" width="112" height="46" rx="7" stroke="#38BDF8" stroke-width="1.8" fill="rgba(56,189,248,0.14)" />
          <text x="210" y="36" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="#7DD3FC">PERCEPTION</text>
          <text x="210" y="51" text-anchor="middle" font-family="JetBrains Mono" font-size="8.2" fill="#94A3B8">NDT·EKF·Lanelet2</text>

          <rect x="290" y="16" width="112" height="46" rx="7" stroke="#14B8A6" stroke-width="1.8" fill="rgba(20,184,166,0.14)" />
          <text x="346" y="36" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="#5EEAD4">PLANNING</text>
          <text x="346" y="51" text-anchor="middle" font-family="JetBrains Mono" font-size="8.2" fill="#94A3B8">Behavior·Motion</text>

          <line x1="130" y1="39" x2="154" y2="39" stroke="#38BDF8" stroke-width="1.8" />
          <line x1="266" y1="39" x2="290" y2="39" stroke="#38BDF8" stroke-width="1.8" />
          <line x1="346" y1="62" x2="346" y2="90" stroke="#14B8A6" stroke-width="1.8" />

          <rect x="218" y="90" width="184" height="52" rx="7" stroke="#38BDF8" stroke-width="1.8" fill="rgba(56,189,248,0.12)" />
          <text x="310" y="112" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="#BAE6FD">CONTROL &amp; CMD GATE</text>
          <text x="310" y="128" text-anchor="middle" font-family="JetBrains Mono" font-size="8.2" fill="#94A3B8">MPC · Pure Pursuit · PID · MRM</text>

          <rect x="18" y="90" width="176" height="52" rx="7" stroke="rgba(20,184,166,0.65)" stroke-width="1.6" fill="rgba(255,255,255,0.03)" />
          <text x="106" y="112" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="#99F6E4">VEHICLE INTERFACE</text>
          <text x="106" y="128" text-anchor="middle" font-family="JetBrains Mono" font-size="8.2" fill="#CBD5E1">ROS 2 → CAN → Drive-by-Wire</text>

          <line x1="218" y1="116" x2="194" y2="116" stroke="#14B8A6" stroke-width="1.8" />
        </svg>

        <!-- DGT302: FFT Spectrum & Pole-Zero Unit Circle -->
        <svg v-else viewBox="0 0 420 165" class="sub-svg" fill="none">
          <!-- Unit circle -->
          <circle cx="96" cy="82" r="50" stroke="rgba(236,72,153,0.45)" stroke-dasharray="4 4" stroke-width="1.5" />
          <line x1="34" y1="82" x2="158" y2="82" stroke="rgba(148,163,184,0.3)" />
          <line x1="96" y1="20" x2="96" y2="144" stroke="rgba(148,163,184,0.3)" />
          <text x="116" y="58" font-family="JetBrains Mono" font-size="13" font-weight="700" fill="#EC4899">×</text>
          <text x="116" y="114" font-family="JetBrains Mono" font-size="13" font-weight="700" fill="#EC4899">×</text>
          <circle cx="46" cy="82" r="4.5" stroke="#22D3EE" stroke-width="2" />
          <text x="96" y="156" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#94A3B8">z-PLANE (|z|=1)</text>
          <!-- Frequency response curve -->
          <path d="M196 128 Q228 126 244 82 T284 36 Q304 36 322 92 T398 130" stroke="#22D3EE" stroke-width="2.4" fill="none" />
          <line x1="192" y1="132" x2="404" y2="132" stroke="rgba(148,163,184,0.35)" />
          <text x="298" y="156" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#F472B6">|H(e^jω)| · RADIX-2 FFT</text>
        </svg>

        <div class="sub-scope-foot">
          <span>{{ props.diagramFootLeft }}</span>
          <span>{{ props.diagramFootRight }}</span>
        </div>
      </div>
    </header>

    <section class="sub-grid-wrap">
      <div class="sub-grid">
        <div v-for="b in props.blocks" :key="b.code" class="sub-card">
          <div class="sub-card-code">{{ b.code }}</div>
          <h2 class="sub-card-title">{{ b.title }}</h2>
          <p class="sub-card-sub">{{ b.sub }}</p>

          <div class="sub-ch-list">
            <a
              v-for="ch in b.chapters"
              :key="ch.num"
              :href="withBase(ch.link)"
              class="sub-ch"
              :class="{ 'is-read': isChapterRead(ch.link) }"
            >
              <span class="sub-ch-num">{{ ch.num }}</span>
              <span class="sub-ch-name">{{ ch.name }}</span>
              <span v-if="isChapterRead(ch.link)" class="sub-ch-read-dot" aria-label="Đã xem"></span>
              <span class="sub-ch-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.sub-page {
  position: relative;
  min-height: 100vh;
  background: var(--sub-bg);
  color: #f8fafc;
  padding: 5.5rem 2rem 6rem;
  overflow: hidden;
}

.sub-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  pointer-events: none;
  opacity: 0.2;
}

.sub-glow-1 { width: 440px; height: 440px; top: -80px; right: 8%; background: var(--sub-primary); }
.sub-glow-2 { width: 360px; height: 360px; bottom: 6%; left: 4%; background: var(--sub-secondary); }

.sub-hero {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  margin: 0 auto 4rem;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 3rem;
  align-items: center;
}

.sub-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--sub-primary) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--sub-primary) 35%, transparent);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--sub-primary);
  margin-bottom: 1.4rem;
}

.sub-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sub-secondary);
  box-shadow: 0 0 10px var(--sub-secondary);
}

.sub-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.2rem, 4.5vw, 3.7rem);
  font-weight: 700;
  line-height: 1.12;
  margin: 0 0 1.3rem;
  letter-spacing: -0.02em;
}

.sub-grad {
  background: linear-gradient(90deg, var(--sub-primary), var(--sub-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.sub-desc {
  font-size: 1.03rem;
  line-height: 1.75;
  color: #cbd5e1;
  max-width: 580px;
  margin: 0 0 2rem;
}

.sub-actions { display: flex; flex-wrap: wrap; gap: 1rem; }

.sub-btn-primary {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.55rem;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--sub-primary), var(--sub-secondary));
  color: #080b10 !important;
  font-weight: 700;
  text-decoration: none !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.sub-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 26px color-mix(in srgb, var(--sub-primary) 35%, transparent);
}

.sub-btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.45rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid color-mix(in srgb, var(--sub-primary) 35%, transparent);
  color: #f8fafc !important;
  font-weight: 600;
  text-decoration: none !important;
  transition: background 0.2s ease;
}

.sub-btn-ghost:hover { background: color-mix(in srgb, var(--sub-primary) 14%, transparent); }

.sub-scope-card {
  background: var(--sub-card);
  border: 1px solid color-mix(in srgb, var(--sub-primary) 28%, transparent);
  border-radius: 16px;
  padding: 1.25rem;
  box-shadow: 0 24px 55px rgba(0, 0, 0, 0.45);
}

.sub-scope-head,
.sub-scope-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
}

.sub-scope-head { margin-bottom: 0.85rem; }
.sub-scope-foot { margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid rgba(255, 255, 255, 0.08); }
.sub-tag-live { color: var(--sub-secondary); font-weight: 600; }
.sub-svg { width: 100%; height: auto; display: block; }

.sub-grid-wrap { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
.sub-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.75rem; }

.sub-card {
  background: var(--sub-card);
  border: 1px solid color-mix(in srgb, var(--sub-primary) 20%, transparent);
  border-radius: 16px;
  padding: 1.65rem;
  transition: border-color 0.22s ease, transform 0.22s ease;
}

.sub-card:hover {
  border-color: color-mix(in srgb, var(--sub-primary) 48%, transparent);
  transform: translateY(-2px);
}

.sub-card-code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--sub-primary);
  letter-spacing: 0.1em;
  margin-bottom: 0.55rem;
}

.sub-card-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.32rem;
  font-weight: 700;
  color: #f8fafc;
  margin: 0 0 0.4rem;
  border: none !important;
  padding: 0 !important;
}

.sub-card-sub { font-size: 0.9rem; color: #94a3b8; margin: 0 0 1.25rem; }
.sub-ch-list { display: flex; flex-direction: column; gap: 0.55rem; }

.sub-ch {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.32);
  border: 1px solid rgba(255, 255, 255, 0.06);
  text-decoration: none !important;
  color: #e2e8f0 !important;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.sub-ch:hover {
  border-color: color-mix(in srgb, var(--sub-primary) 48%, transparent);
  background: color-mix(in srgb, var(--sub-primary) 10%, transparent);
}

.sub-ch-num { font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; font-weight: 700; color: var(--sub-primary); min-width: 24px; }
.sub-ch-name { flex: 1; font-size: 0.92rem; font-weight: 500; }
.sub-ch-read-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--sub-primary); flex-shrink: 0; }
.sub-ch-arrow { color: var(--sub-secondary); font-weight: 700; }

@media (max-width: 960px) {
  .sub-hero,
  .sub-grid { grid-template-columns: 1fr; }
}
</style>
