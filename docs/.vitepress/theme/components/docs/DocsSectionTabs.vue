<template>
  <nav class="ll-section-tabs" aria-label="Documentation sections">
    <a
      v-for="tab in tabs"
      :key="tab.id"
      :href="withBase(tab.href)"
      :class="['ll-section-tab', { 'is-active': activeTab === tab.id }]"
    >
      <DocIcon :name="tab.icon" :size="15" />
      <span>{{ tab.label }}</span>
    </a>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import DocIcon from './DocIcon.vue'

const { lang } = useData()
const route = useRoute()

const isRu = computed(() => (lang.value || '').toLowerCase().startsWith('ru'))
const localePrefix = computed(() => {
  const l = (lang.value || 'en').toLowerCase()
  if (l.startsWith('ru')) return '/ru'
  if (l.startsWith('de')) return '/de'
  if (l.startsWith('es')) return '/es'
  if (l.startsWith('it')) return '/it'
  if (l.startsWith('tr')) return '/tr'
  return ''
})

const tabs = computed(() => {
  const p = localePrefix.value
  const ru = isRu.value
  const hasFullDocs = p === '' || p === '/ru'
  const basePrefix = hasFullDocs ? p : ''
  return [
    {
      id: 'guides',
      icon: 'book',
      label: ru ? 'Введение и гайды' : 'Introduction & Guides',
      href: p ? `${p}/guide/` : '/guide/',
    },
    {
      id: 'commands',
      icon: 'terminal',
      label: ru ? 'Справочник команд (140)' : 'Command Reference (140)',
      href: `${p}/guide/command-reference`,
    },
    {
      id: 'gallery',
      icon: 'film',
      label: ru ? 'Витрина и медиа (192)' : 'Showcase & Media Gallery',
      href: `${p}/guide/media-gallery`,
    },
    {
      id: 'changelog',
      icon: 'history',
      label: ru ? 'История версий' : 'Changelog',
      href: `${basePrefix}/guide/changelog`,
    },
  ]
})

const activeTab = computed(() => {
  const path = route.path.toLowerCase()
  if (path.includes('media-gallery')) return 'gallery'
  if (path.includes('changelog')) return 'changelog'
  if (path.includes('command-reference') || path.includes('/guide/commands/')) return 'commands'
  return 'guides'
})
</script>
