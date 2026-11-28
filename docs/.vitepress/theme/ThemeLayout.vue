<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useRoute } from 'vitepress'
import { watchEffect, onMounted } from 'vue'

const { Layout } = DefaultTheme
const route = useRoute()

function syncSubjectTheme(path: string) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (path.includes('/eei101')) {
    root.dataset.subject = 'eei101'
  } else if (path.includes('/asi101')) {
    root.dataset.subject = 'asi101'
  } else {
    delete root.dataset.subject
  }
}

onMounted(() => syncSubjectTheme(route.path))
watchEffect(() => syncSubjectTheme(route.path))
</script>

<template>
  <Layout />
</template>
