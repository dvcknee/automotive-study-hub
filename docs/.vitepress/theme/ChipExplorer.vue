<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { withBase } from 'vitepress'

interface ScenarioStep {
  blockId: string
  title: string
  detail: string
  code: string
}

interface ChipScenario {
  id: string
  label: string
  accent: string
  desc: string
  steps: ScenarioStep[]
  chapters: { label: string; href: string }[]
}

const scenarios: ChipScenario[] = [
  {
    id: 'gpio',
    label: '1. Bật LED (PTD0 GPIO)',
    accent: '#F43F5E',
    desc: 'Luồng cấp xung và cấu hình thanh ghi chuẩn trên NXP S32K144 để nhấp nháy LED xanh PTD0 (Active-Low).',
    steps: [
      {
        blockId: 'scg',
        title: 'Bước 1 · SCG cấp xung hệ thống',
        detail: 'System Clock Generator tạo xung lõi SPLL / FIRC (48–80 MHz) cấp cho bus nội bộ.',
        code: '// FIRC = 48 MHz (mặc định sau Reset) hoặc SPLL = 80 MHz'
      },
      {
        blockId: 'pcc',
        title: 'Bước 2 · Bật Clock Gate tại PCC[PORTD]',
        detail: 'BẮT BUỘC mở bit CGC trong PCC trước khi đụng thanh ghi PORTD, nếu không MCU sẽ HardFault!',
        code: 'PCC->PCCn[PCC_PORTD_INDEX] |= PCC_PCCn_CGC_MASK;'
      },
      {
        blockId: 'port',
        title: 'Bước 3 · Chọn chức năng GPIO tại PORTD->PCR[0]',
        detail: 'Ghi trường MUX = 001 (ALT1) để nối chân vật lý PTD0 vào khối GPIO thay vì Analog/Timer.',
        code: 'PORTD->PCR[0] = PORT_PCR_MUX(1);'
      },
      {
        blockId: 'gpio',
        title: 'Bước 4 · Cấu hình hướng Output & Đảo trạng thái',
        detail: 'Đặt bit 0 của PDDR = 1 (Output), sau đó ghi PTOR để đảo trạng thái LED an toàn.',
        code: 'PTD->PDDR |= (1u << 0);\nPTD->PTOR |= (1u << 0); // Toggle PTD0 LED'
      }
    ],
    chapters: [
      { label: 'EBS211 Ch. 4 — S32K144 Clock System', href: '/ebs211/chuong-04' },
      { label: 'EBS211 Ch. 5 — GPIO & Basic I/O', href: '/ebs211/chuong-05' },
      { label: 'PEB301 Mod. 1 — MaaZEDU GPIO Lab', href: '/peb301/chuong-01' }
    ]
  },
  {
    id: 'timer_irq',
    label: '2. Timer LPIT0 + Ngắt NVIC',
    accent: '#F59E0B',
    desc: 'Tạo chu kỳ 1 ms chính xác bằng phần cứng mà không dùng vòng lặp delay chặn CPU.',
    steps: [
      {
        blockId: 'pcc',
        title: 'Bước 1 · Chọn nguồn xung & mở PCC[LPIT]',
        detail: 'Chọn nguồn PCS (SPLLDIV2 / SIRCDIV2) và bật bit CGC để cấp clock cho bộ đếm LPIT0.',
        code: 'PCC->PCCn[PCC_LPIT_INDEX] = PCC_PCCn_PCS(6) | PCC_PCCn_CGC_MASK;'
      },
      {
        blockId: 'lpit',
        title: 'Bước 2 · Nạp giá trị đếm ngược TVAL & bật ngắt TIE0',
        detail: 'LPIT0 đếm ngược từ TVAL về 0, tự động dựng cờ TIF0 và phát yêu cầu ngắt.',
        code: 'LPIT0->TMR[0].TVAL = 40000 - 1; // 1 ms @ 40 MHz\nLPIT0->MIER |= LPIT_MIER_TIE0_MASK;'
      },
      {
        blockId: 'nvic',
        title: 'Bước 3 · NVIC xét độ ưu tiên & chặn nhánh',
        detail: 'NVIC (16 mức ưu tiên trên S32K144) so sánh độ ưu tiên rồi chuyển vector ngắt tới CPU.',
        code: 'S32_NVIC->ISER[LPIT0_Ch0_IRQn / 32] = (1u << (LPIT0_Ch0_IRQn % 32));'
      },
      {
        blockId: 'core',
        title: 'Bước 4 · Cortex-M4F nhảy vào ISR & Xóa cờ W1C',
        detail: 'CPU lưu ngữ cảnh (stacking), chạy ISR ngắn gọn và ghi 1 vào TIF0 (Write-1-to-Clear).',
        code: 'void LPIT0_Ch0_IRQHandler(void) {\n  LPIT0->MSR = LPIT_MSR_TIF0_MASK; // W1C\n}'
      }
    ],
    chapters: [
      { label: 'EBS211 Ch. 6 — Timer & PWM', href: '/ebs211/chuong-06' },
      { label: 'EBS211 Ch. 7 — Interrupts & NVIC', href: '/ebs211/chuong-07' },
      { label: 'PEB301 Mod. 4 — LPIT0 Lab', href: '/peb301/chuong-04' }
    ]
  },
  {
    id: 'can',
    label: '3. Nhận Frame FlexCAN 500 kbps',
    accent: '#10B981',
    desc: 'Cách ECU nhận gói tin CAN từ bus ô tô (CAN_H/CAN_L) qua bộ lọc phần cứng Message Buffer vào ISR.',
    steps: [
      {
        blockId: 'flexcan',
        title: 'Bước 1 · Transceiver giải mã vi sai → FlexCAN0',
        detail: 'Tín hiệu vi sai CAN_H − CAN_L chuyển thành RXD nối vào FlexCAN0; khớp bộ lọc ID vào RX Message Buffer.',
        code: '// Bit timing 500 kbps, Freeze Mode → cấu hình CTRL1 & RXMB[4]'
      },
      {
        blockId: 'nvic',
        title: 'Bước 2 · Cờ IFLAG1 kích hoạt ngắt NVIC',
        detail: 'Khi nhận trọn vẹn frame hợp lệ (CRC đúng), FlexCAN dựng cờ IFLAG1 báo cho NVIC.',
        code: 'CAN0->IMASK1 |= (1u << 4); // Enable RX MB4 interrupt'
      },
      {
        blockId: 'core',
        title: 'Bước 3 · Cortex-M4F đọc Data & mở khóa MB',
        detail: 'Đọc thanh ghi CS/ID/WORD0/WORD1 rồi đọc CAN0->TIMER để mở khóa Message Buffer.',
        code: 'uint32_t data0 = CAN0->RAMn[4 * 4 + 2];\n(void)CAN0->TIMER; // Unlock MB'
      },
      {
        blockId: 'mem',
        title: 'Bước 4 · Đẩy gói tin vào SRAM Queue (FreeRTOS)',
        detail: 'ISR gửi frame vào hàng đợi FreeRTOS trên SRAM để Task xử lý logic AEB/FCW mà không chặn ISR.',
        code: 'xQueueSendFromISR(canRxQueue, &frame, &xHigherPriorityTaskWoken);'
      }
    ],
    chapters: [
      { label: 'EBS311 Ch. 11 — CAN / FlexCAN (CAN FD)', href: '/ebs311/chuong-11' },
      { label: 'EBS311 Ch. 12 — FreeRTOS Scheduling', href: '/ebs311/chuong-12' },
      { label: 'AEE301 Ch. 3 — Mạng CAN Bus Ô tô', href: '/aee301/chuong-03' }
    ]
  },
  {
    id: 'adc_uart',
    label: '4. Đọc ADC0 12-bit → Gửi LPUART1',
    accent: '#06B6D4',
    desc: 'Luồng chuyển đổi tín hiệu cảm biến analog (biến trở / nhiệt độ) thành số 12-bit rồi xuất log debug ra PC.',
    steps: [
      {
        blockId: 'adc',
        title: 'Bước 1 · ADC0 SAR chuyển đổi điện áp 0–3.3V',
        detail: 'Ghi kênh cảm biến vào SC1[0] kích hoạt chuyển đổi 12-bit (0..4095); chờ cờ COCO = 1.',
        code: 'ADC0->SC1[0] = ADC_SC1_ADCH(12);\nwhile (!(ADC0->SC1[0] & ADC_SC1_COCO_MASK));\nuint16_t raw = ADC0->R[0];'
      },
      {
        blockId: 'core',
        title: 'Bước 2 · Cortex-M4F quy đổi điện áp (FPU)',
        detail: 'Khối FPU phần cứng tính nhanh giá trị mV hoặc nhiệt độ từ mã số 12-bit.',
        code: 'float mv = (raw * 3300.0f) / 4095.0f;'
      },
      {
        blockId: 'serial',
        title: 'Bước 3 · Đẩy dữ liệu ra LPUART1 (115200 bps)',
        detail: 'Chờ cờ TDRE (Transmit Data Register Empty) rồi ghi từng byte vào LPUART1->DATA.',
        code: 'while (!(LPUART1->STAT & LPUART_STAT_TDRE_MASK));\nLPUART1->DATA = byte;'
      }
    ],
    chapters: [
      { label: 'EBS311 Ch. 6 — ADC Peripheral', href: '/ebs311/chuong-06' },
      { label: 'PEB301 Mod. 3 — ADC0 Lab', href: '/peb301/chuong-03' },
      { label: 'PEB301 Mod. 6 — LPUART1 CLI Lab', href: '/peb301/chuong-06' }
    ]
  }
]

const activeScenarioId = ref<string>('gpio')
const stepIdx = ref<number>(0)
const playing = ref<boolean>(false)
let timer: ReturnType<typeof setInterval> | null = null

const activeScenario = computed(
  () => scenarios.find((s) => s.id === activeScenarioId.value) || scenarios[0]
)

const currentStep = computed(() => activeScenario.value.steps[stepIdx.value] || activeScenario.value.steps[0])

const visitedBlocks = computed(() =>
  new Set(activeScenario.value.steps.slice(0, stepIdx.value + 1).map((s) => s.blockId))
)

function selectScenario(id: string) {
  stopAuto()
  activeScenarioId.value = id
  stepIdx.value = 0
}

function nextStep() {
  stepIdx.value = (stepIdx.value + 1) % activeScenario.value.steps.length
}

function prevStep() {
  stepIdx.value =
    (stepIdx.value - 1 + activeScenario.value.steps.length) % activeScenario.value.steps.length
}

function stopAuto() {
  playing.value = false
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function toggleAuto() {
  if (playing.value) {
    stopAuto()
    return
  }
  playing.value = true
  timer = setInterval(() => {
    nextStep()
  }, 1900)
}

function jumpToBlock(blockId: string) {
  const idx = activeScenario.value.steps.findIndex((s) => s.blockId === blockId)
  if (idx !== -1) {
    stopAuto()
    stepIdx.value = idx
  }
}

onUnmounted(() => stopAuto())
</script>

<template>
  <div class="cx-wrap" :style="{ '--cx-accent': activeScenario.accent }">
    <!-- Scenario Selector -->
    <div class="cx-tabs">
      <button
        v-for="sc in scenarios"
        :key="sc.id"
        type="button"
        class="cx-tab"
        :class="{ active: activeScenarioId === sc.id }"
        :style="{ '--tab-col': sc.accent }"
        @click="selectScenario(sc.id)"
      >
        {{ sc.label }}
      </button>
    </div>

    <div class="cx-grid">
      <!-- Chip Die Architecture SVG -->
      <div class="cx-die-card">
        <div class="cx-die-head">
          <span>NXP S32K144 · ARM CORTEX-M4F INTERNAL DIE MAP</span>
          <div class="cx-play-controls">
            <button type="button" @click="prevStep">← Bước trước</button>
            <button type="button" class="primary" @click="toggleAuto">
              {{ playing ? '⏸ Dừng' : '▶ Tự chạy luồng' }}
            </button>
            <button type="button" @click="nextStep">Bước sau →</button>
          </div>
        </div>

        <svg viewBox="0 0 700 410" class="cx-svg" role="img" aria-label="Sơ đồ cấu trúc bên trong vi điều khiển NXP S32K144">
          <!-- Outer IC Package -->
          <rect x="24" y="20" width="652" height="370" rx="18" fill="#07111a" stroke="rgba(148,163,184,0.28)" stroke-width="2" />
          <circle cx="52" cy="46" r="6" fill="rgba(148,163,184,0.35)" />
          <text x="72" y="50" font-family="JetBrains Mono" font-size="11" fill="#94A3B8">
            S32K144 · 32-BIT AUTOMOTIVE MCU (LQFP-100)
          </text>

          <!-- Internal AHB / Peripheral Bus Lines -->
          <path d="M195 110 L265 110 M435 110 L505 110 M350 155 L350 218 M120 218 L585 218" stroke="rgba(148,163,184,0.28)" stroke-width="2.5" fill="none" />
          <path d="M120 218 L120 250 M270 218 L270 250 M420 218 L420 250 M575 218 L575 250" stroke="rgba(148,163,184,0.28)" stroke-width="2" fill="none" />
          <text x="350" y="210" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#64748B">
            AHB-LITE / AIPS PERIPHERAL BUS
          </text>

          <!-- BLOCK: SCG (Clock Gen) -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'scg', visited: visitedBlocks.has('scg') }"
            @click="jumpToBlock('scg')"
          >
            <rect x="52" y="72" width="143" height="80" rx="10" />
            <text x="123" y="104" text-anchor="middle" class="cx-b-title">SCG CLOCK</text>
            <text x="123" y="124" text-anchor="middle" class="cx-b-sub">SOSC · FIRC · SPLL</text>
            <text x="123" y="140" text-anchor="middle" class="cx-b-sub">48 – 112 MHz</text>
          </g>

          <!-- BLOCK: CORTEX-M4F CORE -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'core', visited: visitedBlocks.has('core') }"
            @click="jumpToBlock('core')"
          >
            <rect x="265" y="68" width="170" height="88" rx="10" />
            <text x="350" y="100" text-anchor="middle" class="cx-b-title">CORTEX-M4F</text>
            <text x="350" y="120" text-anchor="middle" class="cx-b-sub">3-Stage Pipeline · FPU</text>
            <text x="350" y="138" text-anchor="middle" class="cx-b-sub">R0–R15 · Thumb-2</text>
          </g>

          <!-- BLOCK: MEMORY (FLASH + SRAM) -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'mem', visited: visitedBlocks.has('mem') }"
            @click="jumpToBlock('mem')"
          >
            <rect x="505" y="72" width="145" height="80" rx="10" />
            <text x="577" y="104" text-anchor="middle" class="cx-b-title">FLASH / SRAM</text>
            <text x="577" y="124" text-anchor="middle" class="cx-b-sub">512 KB P-Flash</text>
            <text x="577" y="140" text-anchor="middle" class="cx-b-sub">64 KB SRAM · FlexNVM</text>
          </g>

          <!-- BLOCK: PCC (Clock Gate) -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'pcc', visited: visitedBlocks.has('pcc') }"
            @click="jumpToBlock('pcc')"
          >
            <rect x="52" y="168" width="143" height="38" rx="8" />
            <text x="123" y="191" text-anchor="middle" class="cx-b-title">PCC CLOCK GATE</text>
          </g>

          <!-- BLOCK: NVIC -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'nvic', visited: visitedBlocks.has('nvic') }"
            @click="jumpToBlock('nvic')"
          >
            <rect x="505" y="168" width="145" height="38" rx="8" />
            <text x="577" y="191" text-anchor="middle" class="cx-b-title">NVIC (16 PRIO)</text>
          </g>

          <!-- BOTTOM PERIPHERALS ROW -->
          <!-- PORT / GPIO -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'port' || currentStep.blockId === 'gpio', visited: visitedBlocks.has('port') || visitedBlocks.has('gpio') }"
            @click="jumpToBlock(currentStep.blockId === 'port' ? 'gpio' : 'port')"
          >
            <rect x="52" y="250" width="136" height="104" rx="10" />
            <text x="120" y="282" text-anchor="middle" class="cx-b-title">PORT / GPIO</text>
            <text x="120" y="302" text-anchor="middle" class="cx-b-sub">PCR[n] MUX</text>
            <text x="120" y="320" text-anchor="middle" class="cx-b-sub">PDDR · PTOR · PDIR</text>
            <text x="120" y="338" text-anchor="middle" class="cx-b-sub">PTD0 / 15 / 16 LED</text>
          </g>

          <!-- LPIT0 / FTM -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'lpit', visited: visitedBlocks.has('lpit') }"
            @click="jumpToBlock('lpit')"
          >
            <rect x="204" y="250" width="136" height="104" rx="10" />
            <text x="272" y="282" text-anchor="middle" class="cx-b-title">LPIT0 / FTM</text>
            <text x="272" y="302" text-anchor="middle" class="cx-b-sub">32-bit Down Timer</text>
            <text x="272" y="320" text-anchor="middle" class="cx-b-sub">TVAL · TIF0 (W1C)</text>
            <text x="272" y="338" text-anchor="middle" class="cx-b-sub">PWM &amp; Input Capture</text>
          </g>

          <!-- ADC0 -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'adc', visited: visitedBlocks.has('adc') }"
            @click="jumpToBlock('adc')"
          >
            <rect x="356" y="250" width="136" height="104" rx="10" />
            <text x="424" y="282" text-anchor="middle" class="cx-b-title">ADC0 12-BIT</text>
            <text x="424" y="302" text-anchor="middle" class="cx-b-sub">SAR Converter</text>
            <text x="424" y="320" text-anchor="middle" class="cx-b-sub">SC1[0] · COCO · R[0]</text>
            <text x="424" y="338" text-anchor="middle" class="cx-b-sub">0 – 4095 (0–3.3V)</text>
          </g>

          <!-- FlexCAN / Serial -->
          <g
            class="cx-block"
            :class="{ active: currentStep.blockId === 'flexcan' || currentStep.blockId === 'serial', visited: visitedBlocks.has('flexcan') || visitedBlocks.has('serial') }"
            @click="jumpToBlock(activeScenarioId === 'can' ? 'flexcan' : 'serial')"
          >
            <rect x="508" y="250" width="142" height="104" rx="10" />
            <text x="579" y="282" text-anchor="middle" class="cx-b-title">FLEXCAN / COM</text>
            <text x="579" y="302" text-anchor="middle" class="cx-b-sub">CAN 2.0B / CAN FD</text>
            <text x="579" y="320" text-anchor="middle" class="cx-b-sub">LPUART1 · LPI2C0</text>
            <text x="579" y="338" text-anchor="middle" class="cx-b-sub">LPSPI · 500 kbps</text>
          </g>
        </svg>

        <!-- Step Timeline Indicators -->
        <div class="cx-step-bar">
          <button
            v-for="(st, i) in activeScenario.steps"
            :key="st.title"
            type="button"
            class="cx-step-pill"
            :class="{ active: i === stepIdx, done: i < stepIdx }"
            @click="stopAuto(); stepIdx = i"
          >
            {{ i + 1 }}. {{ st.blockId.toUpperCase() }}
          </button>
        </div>
      </div>

      <!-- Right Step & Register Inspector -->
      <aside class="cx-inspector">
        <div class="cx-ins-kicker">
          BƯỚC {{ stepIdx + 1 }} / {{ activeScenario.steps.length }} · {{ activeScenario.label }}
        </div>
        <h3 class="cx-ins-title">{{ currentStep.title }}</h3>
        <p class="cx-ins-desc">{{ currentStep.detail }}</p>

        <div class="cx-code-box">
          <div class="cx-code-label">Thanh ghi C thực tế (S32K144 Bare-Metal)</div>
          <pre><code>{{ currentStep.code }}</code></pre>
        </div>

        <p class="cx-sc-note">{{ activeScenario.desc }}</p>

        <div class="cx-links-wrap">
          <div class="cx-code-label">Chương học liên quan</div>
          <a
            v-for="ch in activeScenario.chapters"
            :key="ch.href"
            :href="withBase(ch.href)"
            class="cx-link"
          >
            <span>{{ ch.label }}</span>
            <span>→</span>
          </a>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.cx-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.cx-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.cx-tab {
  padding: 0.55rem 1rem;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(12, 27, 38, 0.8);
  color: #cbd5e1;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cx-tab.active,
.cx-tab:hover {
  border-color: var(--tab-col);
  background: color-mix(in srgb, var(--tab-col) 18%, transparent);
  color: #ffffff;
}

.cx-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 1.5rem;
  align-items: start;
}

.cx-die-card {
  background: #08131c;
  border: 1px solid color-mix(in srgb, var(--cx-accent) 28%, transparent);
  border-radius: 16px;
  padding: 1.25rem;
}

.cx-die-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
  margin-bottom: 0.9rem;
}

.cx-play-controls {
  display: flex;
  gap: 0.4rem;
}

.cx-play-controls button {
  padding: 0.34rem 0.68rem;
  border-radius: 7px;
  border: 1px solid rgba(148, 163, 184, 0.26);
  background: rgba(255, 255, 255, 0.04);
  color: #e2e8f0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  cursor: pointer;
}

.cx-play-controls button.primary {
  background: var(--cx-accent);
  border-color: var(--cx-accent);
  color: #060d14;
  font-weight: 700;
}

.cx-svg {
  width: 100%;
  height: auto;
  display: block;
}

.cx-block {
  cursor: pointer;
  transition: all 0.25s ease;
}

.cx-block rect {
  fill: rgba(15, 34, 48, 0.85);
  stroke: rgba(148, 163, 184, 0.3);
  stroke-width: 1.6;
  transition: all 0.25s ease;
}

.cx-block.visited rect {
  stroke: color-mix(in srgb, var(--cx-accent) 55%, transparent);
  fill: color-mix(in srgb, var(--cx-accent) 10%, #0d202e);
}

.cx-block.active rect {
  stroke: var(--cx-accent);
  stroke-width: 2.8;
  fill: color-mix(in srgb, var(--cx-accent) 22%, #0d202e);
  filter: drop-shadow(0 0 12px color-mix(in srgb, var(--cx-accent) 55%, transparent));
}

.cx-b-title {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 700;
  fill: #f8fafc;
}

.cx-b-sub {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px;
  fill: #94a3b8;
}

.cx-block.active .cx-b-title {
  fill: var(--cx-accent);
}

.cx-step-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.cx-step-pill {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  background: rgba(255, 255, 255, 0.03);
  color: #94a3b8;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  cursor: pointer;
}

.cx-step-pill.done {
  color: #e2e8f0;
  border-color: color-mix(in srgb, var(--cx-accent) 45%, transparent);
}

.cx-step-pill.active {
  background: var(--cx-accent);
  border-color: var(--cx-accent);
  color: #060d14;
  font-weight: 700;
}

.cx-inspector {
  background: rgba(12, 27, 38, 0.92);
  border: 1px solid color-mix(in srgb, var(--cx-accent) 36%, transparent);
  border-top: 3px solid var(--cx-accent);
  border-radius: 16px;
  padding: 1.5rem;
}

.cx-ins-kicker {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--cx-accent);
  margin-bottom: 0.5rem;
}

.cx-ins-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.32rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.75rem;
  border: none !important;
  padding: 0 !important;
}

.cx-ins-desc {
  font-size: 0.92rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0 0 1.15rem;
}

.cx-code-box {
  background: #050b11;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  margin-bottom: 1.1rem;
}

.cx-code-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 0.5rem;
}

.cx-code-box pre {
  margin: 0;
  overflow-x: auto;
}

.cx-code-box code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  line-height: 1.6;
  color: #fde047;
  background: transparent !important;
  padding: 0 !important;
}

.cx-sc-note {
  font-size: 0.84rem;
  color: #94a3b8;
  line-height: 1.6;
  margin: 0 0 1.1rem;
}

.cx-links-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.cx-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.62rem 0.85rem;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #f1f5f9 !important;
  font-size: 0.85rem;
  text-decoration: none !important;
  transition: all 0.18s ease;
}

.cx-link:hover {
  border-color: var(--cx-accent);
  background: color-mix(in srgb, var(--cx-accent) 14%, transparent);
}

@media (max-width: 980px) {
  .cx-grid {
    grid-template-columns: 1fr;
  }
}
</style>
