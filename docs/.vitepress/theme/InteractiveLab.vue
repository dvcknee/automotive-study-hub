<script setup lang="ts">
import { ref } from 'vue'
import VehicleExplorer from './VehicleExplorer.vue'
import ChipExplorer from './ChipExplorer.vue'

const activeLab = ref<'vehicle' | 'chip'>('vehicle')
</script>

<template>
  <div class="lab-page">
    <div class="lab-inner">
      <header class="lab-header">
        <div class="lab-kicker">
          <span class="lab-line"></span>
          <span>SEE THE BIG PICTURE · INTERACTIVE ENGINEERING LAB</span>
        </div>
        <h1 class="lab-title">3D CAD Ô tô &amp; Luồng Thanh ghi Vi điều khiển</h1>
        <p class="lab-sub">
          Xoay 360° và phóng to trực tiếp <strong>3 mô hình CAD 3D cơ khí thật</strong> (Khung gầm &amp; Treo,
          Động cơ 2 xi-lanh chạy piston, Hộp số bánh răng) bằng <code>@google/model-viewer</code>, kèm mô phỏng
          luồng thanh ghi trên <strong>NXP S32K144</strong>.
        </p>

        <div class="lab-switcher" role="tablist">
          <button
            type="button"
            class="lab-switch-btn"
            :class="{ active: activeLab === 'vehicle' }"
            @click="activeLab = 'vehicle'"
          >
            <span class="lab-sw-num">01</span>
            <span>
              <strong>3D CAD Automotive Viewer (.glb)</strong>
              <small>Vehicle Chassis · Animated Engine · Gearbox</small>
            </span>
          </button>

          <button
            type="button"
            class="lab-switch-btn"
            :class="{ active: activeLab === 'chip' }"
            @click="activeLab = 'chip'"
          >
            <span class="lab-sw-num">02</span>
            <span>
              <strong>NXP S32K144 Chip Explorer</strong>
              <small>EBS211 · EBS311 · PEB301 · DIC201</small>
            </span>
          </button>
        </div>
      </header>

      <section class="lab-stage">
        <VehicleExplorer v-if="activeLab === 'vehicle'" />
        <ChipExplorer v-else />
      </section>

      <footer class="lab-roadmap">
        <span class="lab-rm-label">MỞ RỘNG GIAI ĐOẠN 2:</span>
        <span class="lab-rm-pill">MCE201 · PID Step Response Simulator</span>
        <span class="lab-rm-pill">DGT302 · Sampling &amp; Aliasing Visualizer</span>
        <span class="lab-rm-pill">LOS201 · Embedded Linux Boot Stack</span>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.lab-page {
  min-height: 100vh;
  background: #0b1d26;
  background-image:
    radial-gradient(circle at 80% 10%, rgba(59, 130, 246, 0.12), transparent 42%),
    radial-gradient(circle at 12% 85%, rgba(251, 215, 132, 0.08), transparent 38%);
  color: #ffffff;
  padding: 5.5rem 2rem 5.5rem;
}

.lab-inner {
  max-width: 1220px;
  margin: 0 auto;
}

.lab-header {
  margin-bottom: 2.25rem;
}

.lab-kicker {
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  color: #fbd784;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  margin-bottom: 1rem;
}

.lab-line {
  display: inline-block;
  width: 44px;
  height: 2px;
  background: #fbd784;
}

.lab-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2rem, 4.2vw, 3.25rem);
  font-weight: 600;
  line-height: 1.15;
  margin: 0 0 1rem;
  color: #ffffff;
}

.lab-sub {
  max-width: 740px;
  font-size: 1rem;
  line-height: 1.75;
  color: #cbd5e1;
  margin: 0 0 1.8rem;
}

.lab-switcher {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  max-width: 760px;
}

.lab-switch-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
  padding: 1rem 1.2rem;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(12, 27, 38, 0.75);
  color: #cbd5e1;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lab-switch-btn strong {
  display: block;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1rem;
  color: #ffffff;
  margin-bottom: 0.2rem;
}

.lab-switch-btn small {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
}

.lab-sw-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.1rem;
  font-weight: 700;
  color: #fbd784;
  padding: 0.45rem 0.65rem;
  border-radius: 8px;
  background: rgba(251, 215, 132, 0.12);
}

.lab-switch-btn.active {
  border-color: #fbd784;
  background: rgba(251, 215, 132, 0.1);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
}

.lab-roadmap {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.lab-rm-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: #fbd784;
  letter-spacing: 0.08em;
}

.lab-rm-pill {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px dashed rgba(148, 163, 184, 0.28);
}

@media (max-width: 720px) {
  .lab-switcher {
    grid-template-columns: 1fr;
  }
}
</style>
