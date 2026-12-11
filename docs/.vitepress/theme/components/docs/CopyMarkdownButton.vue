<template>
  <div class="ll-doc-actions">
    <button
      type="button"
      class="ll-doc-action-btn"
      @click="copyMarkdown"
      :title="isRu ? 'Скопировать страницу как Markdown' : 'Copy page as Markdown'"
    >
      <DocIcon :name="copied ? 'check' : 'copy'" :size="14" />
      <span>{{ copied ? (isRu ? 'Скопировано!' : 'Copied!') : (isRu ? 'Copy Markdown' : 'Copy Markdown') }}</span>
    </button>
    <a
      :href="withBase('/llms.txt')"
      target="_blank"
      rel="noopener"
      class="ll-doc-action-btn"
      title="Open /llms.txt for AI assistants"
    >
      <DocIcon name="external" :size="14" />
      <span>llms.txt</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import DocIcon from './DocIcon.vue'

const { lang, page } = useData()
const route = useRoute()
const copied = ref(false)
const isRu = computed(() => (lang.value || '').toLowerCase().startsWith('ru'))

async function copyMarkdown() {
  let content = ''
  const relPath = (page.value.relativePath || '').replace(/^\//, '')
  if (relPath && (relPath.startsWith('guide/') || relPath.startsWith('ru/guide/'))) {
    try {
      const resp = await fetch(withBase(`/llms-raw/${relPath}`))
      if (resp.ok) {
        content = await resp.text()
      }
    } catch {
      // fallback below
    }
  }

  if (!content) {
    const title = page.value.title || document.title
    const docEl = document.querySelector('.VPDoc .vp-doc')
    const bodyText = docEl ? docEl.textContent?.replace(/\n{3,}/g, '\n\n').trim() || '' : ''
    content = `# ${title}\n\nSource: ${window.location.origin}${route.path}\n\n${bodyText}`
  }

  try {
    await navigator.clipboard.writeText(content)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // ignore clipboard error in restricted context
  }
}
</script>
