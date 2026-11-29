<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useRoute } from 'vitepress'
import { watch, onMounted } from 'vue'

const { Layout } = DefaultTheme
const route = useRoute()

function syncSubjectTheme(path: string) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (path.includes('/eei101')) {
    root.dataset.subject = 'eei101'
  } else if (path.includes('/mce201')) {
    root.dataset.subject = 'mce201'
  } else if (path.includes('/dic201')) {
    root.dataset.subject = 'dic201'
  } else if (path.includes('/aee301')) {
    root.dataset.subject = 'aee301'
  } else if (path.includes('/asi101')) {
    root.dataset.subject = 'asi101'
  } else {
    delete root.dataset.subject
  }
}

onMounted(() => syncSubjectTheme(route.path))
watch(() => route.path, (newPath) => syncSubjectTheme(newPath), { immediate: true })
</script>

<template>
  <Layout />
</template>
