<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  url: string
  title?: string
}>()

const expanded = ref(true)

const safeExternalUrl = computed(() => {
  try {
    const parsed = new URL(props.url)
    if (parsed.protocol === 'https:' && parsed.hostname === 'docs.google.com') {
      return parsed.toString()
    }
  } catch {
    // Reject malformed or non-HTTPS URLs
  }
  return ''
})

const embedUrl = computed(() => {
  if (!safeExternalUrl.value) return ''
  const m = safeExternalUrl.value.match(/\/presentation\/d\/([a-zA-Z0-9_-]+)/)
  if (m) {
    return `https://docs.google.com/presentation/d/${m[1]}/preview`
  }
  return ''
})
</script>

<template>
  <div class="slide-viewer">
    <div class="slide-bar">
      <div class="slide-bar-left">
        <span class="slide-dot"></span>
        <span class="slide-label">{{ title || 'Google Slides — Bài giảng chi tiết' }}</span>
      </div>
      <div class="slide-bar-actions">
        <button type="button" class="slide-btn" @click="expanded = !expanded">
          {{ expanded ? 'Thu gọn Slide' : 'Mở khung Slide' }}
        </button>
        <a
          v-if="safeExternalUrl"
          :href="safeExternalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="slide-btn primary"
        >
          Mở toàn màn hình ↗
        </a>
      </div>
    </div>

    <div v-if="expanded && embedUrl" class="slide-frame-wrap">
      <iframe
        :src="embedUrl"
        title="Google Slides Viewer"
        frameborder="0"
        allowfullscreen="true"
        sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
        referrerpolicy="no-referrer"
        loading="lazy"
      ></iframe>
    </div>
  </div>
</template>

<style scoped>
.slide-viewer {
  margin: 1.5rem 0 2rem;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(129, 140, 248, 0.28);
  background: #101223;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45);
}

.slide-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.1rem;
  background: rgba(129, 140, 248, 0.08);
  border-bottom: 1px solid rgba(129, 140, 248, 0.18);
}

.slide-bar-left {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.slide-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #c084fc;
  box-shadow: 0 0 10px #c084fc;
}

.slide-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  color: #e0e7ff;
}

.slide-bar-actions {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.slide-btn {
  padding: 0.38rem 0.8rem;
  border-radius: 7px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(192, 132, 252, 0.28);
  color: #e2e8f0 !important;
  text-decoration: none !important;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.slide-btn:hover {
  background: rgba(129, 140, 248, 0.18);
  border-color: #818cf8;
}

.slide-btn.primary {
  background: linear-gradient(135deg, #818cf8, #a855f7);
  border-color: transparent;
  color: #ffffff !important;
}

.slide-btn.primary:hover {
  filter: brightness(1.08);
}

.slide-frame-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9.5;
  background: #070812;
}

.slide-frame-wrap iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
</style>
