<template>
  <Layout>
    <template #sidebar-nav-before>
      <div class="ll-sidebar-banner">
        <span class="ll-sidebar-ver">v1.10.3</span>
        <span class="ll-sidebar-meta">{{ isRu ? '140 команд · 192 медиа' : '140 Commands · 192 Media' }}</span>
        <a :href="withBase('/llms.txt')" target="_blank" rel="noopener" class="ll-sidebar-llms">llms.txt</a>
      </div>
    </template>

    <template #doc-before>
      <div class="ll-doc-topbar">
        <DocsSectionTabs />
        <CopyMarkdownButton />
      </div>
    </template>
  </Layout>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, withBase } from 'vitepress'
import DocsSectionTabs from './components/docs/DocsSectionTabs.vue'
import CopyMarkdownButton from './components/docs/CopyMarkdownButton.vue'

const { Layout } = DefaultTheme
const { lang, isDark } = useData()
const isRu = computed(() => (lang.value || '').toLowerCase().startsWith('ru'))

watch(
  isDark,
  (dark) => {
    if (typeof window === 'undefined') return
    const val = dark ? 'dark' : 'light'
    try {
      window.localStorage.setItem('krl-color-scheme', val)
      window.localStorage.setItem('vitepress-theme-appearance', val)
    } catch {
      // ignore
    }
  },
  { flush: 'post' },
)
</script>
