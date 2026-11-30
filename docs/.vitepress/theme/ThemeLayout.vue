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
  } else if (path.includes('/ebs211')) {
    root.dataset.subject = 'ebs211'
  } else if (path.includes('/ebs311')) {
    root.dataset.subject = 'ebs311'
  } else if (path.includes('/peb301')) {
    root.dataset.subject = 'peb301'
  } else if (path.includes('/los201')) {
    root.dataset.subject = 'los201'
  } else if (path.includes('/dgt302')) {
    root.dataset.subject = 'dgt302'
  } else if (path.includes('/msa201')) {
    root.dataset.subject = 'msa201'
  } else if (path.includes('/ats301')) {
    root.dataset.subject = 'ats301'
  } else if (path.includes('/fsd201')) {
    root.dataset.subject = 'fsd201'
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
