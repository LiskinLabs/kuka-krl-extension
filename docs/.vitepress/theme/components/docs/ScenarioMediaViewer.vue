<template>
  <div v-if="mediaItems.length > 0" class="ll-media-viewer">
    <div class="ll-media-header">
      <div class="ll-media-tabs" role="tablist">
        <button
          v-if="gifItems.length > 0"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'gif'"
          :class="['ll-media-tab', { 'is-active': activeTab === 'gif' }]"
          @click="activeTab = 'gif'"
        >
          {{ isRu ? `Превью (GIF · ${gifItems.length})` : `Preview (GIF · ${gifItems.length})` }}
        </button>
        <button
          v-if="mp4Items.length > 0"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'mp4'"
          :class="['ll-media-tab', { 'is-active': activeTab === 'mp4' }]"
          @click="activeTab = 'mp4'"
        >
          {{ isRu ? `Видео 1080p (MP4 · ${mp4Items.length})` : `Full Video 1080p (MP4 · ${mp4Items.length})` }}
        </button>
        <button
          v-if="pngItems.length > 0"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'png'"
          :class="['ll-media-tab', { 'is-active': activeTab === 'png' }]"
          @click="activeTab = 'png'"
        >
          {{ isRu ? `Скриншоты (PNG · ${pngItems.length})` : `Screenshots (PNG · ${pngItems.length})` }}
        </button>
      </div>

      <span v-if="hasBeforeAfter" class="ll-ba-badge">
        {{ isRu ? 'До → После' : 'Before → After' }}
      </span>
    </div>

    <!-- GIF View -->
    <div v-if="activeTab === 'gif' && gifItems.length > 0" class="ll-media-stage">
      <div v-for="item in gifItems" :key="item.file" class="ll-media-frame">
        <img
          :src="withBase(item.url)"
          :alt="`${scenarioTitle} — ${item.caption}`"
          loading="lazy"
          decoding="async"
          class="ll-media-img"
          @click="openLightbox(item)"
        />
        <div class="ll-media-caption">
          <span>{{ item.caption }}</span>
          <span class="ll-media-meta">{{ formatSize(item.sizeBytes) }} · GIF</span>
        </div>
      </div>
    </div>

    <!-- MP4 View -->
    <div v-else-if="activeTab === 'mp4' && mp4Items.length > 0" class="ll-media-stage">
      <div v-for="item in mp4Items" :key="item.file" class="ll-media-frame">
        <video
          :src="withBase(item.url)"
          :poster="posterUrl ? withBase(posterUrl) : undefined"
          controls
          playsinline
          preload="metadata"
          class="ll-media-video"
        ></video>
        <div class="ll-media-caption">
          <span>{{ item.caption }}</span>
          <span class="ll-media-meta">{{ formatSize(item.sizeBytes) }} · MP4 1080p</span>
        </div>
      </div>
    </div>

    <!-- PNG Screenshots Grid -->
    <div v-else-if="activeTab === 'png' && pngItems.length > 0" :class="['ll-png-grid', pngItems.length === 1 ? 'single' : 'multi']">
      <figure v-for="item in pngItems" :key="item.file" class="ll-png-card" @click="openLightbox(item)">
        <img
          :src="withBase(item.url)"
          :alt="`${scenarioTitle} — ${item.caption}`"
          loading="lazy"
          decoding="async"
          class="ll-media-img"
        />
        <figcaption class="ll-media-caption">
          <span>{{ item.caption }}</span>
          <span class="ll-media-meta">{{ formatSize(item.sizeBytes) }} · PNG</span>
        </figcaption>
      </figure>
    </div>

    <!-- Optional Before -> After summary footer -->
    <div v-if="scenarioDoc && !compact" class="ll-ba-strip">
      <div class="ll-ba-cell is-before">
        <strong>{{ isRu ? 'До:' : 'Before:' }}</strong> {{ scenarioDoc.beforeText }}
      </div>
      <div class="ll-ba-cell is-after">
        <strong>{{ isRu ? 'После:' : 'After:' }}</strong> {{ scenarioDoc.afterText }}
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div v-if="lightbox" class="ll-lightbox" @click="lightbox = null">
        <div class="ll-lightbox-inner" @click.stop>
          <div class="ll-lightbox-bar">
            <span>{{ scenarioTitle }} — {{ lightbox.file }}</span>
            <button type="button" class="ll-lightbox-close" @click="lightbox = null">
              × {{ isRu ? 'Закрыть' : 'Close' }}
            </button>
          </div>
          <img :src="withBase(lightbox.url)" :alt="lightbox.caption" class="ll-lightbox-img" />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import catalogData from '../../data/commands_catalog_v1103.json'
import { SCENARIO_BY_KEY, type LocaleKey } from '../../data/scenarios_index'

interface MediaEntry {
  file: string
  type: 'mp4' | 'gif' | 'png'
  role: string
  sizeBytes?: number
  caption: string
  url: string
}

const props = withDefaults(
  defineProps<{
    scenario: string
    initialTab?: 'gif' | 'mp4' | 'png'
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const { lang } = useData()
const langKey = computed<LocaleKey>(() => {
  const v = (lang.value || 'en').toLowerCase()
  if (v.startsWith('ru')) return 'ru'
  if (v.startsWith('de')) return 'de'
  if (v.startsWith('es')) return 'es'
  if (v.startsWith('it')) return 'it'
  if (v.startsWith('tr')) return 'tr'
  return 'en'
})
const isRu = computed(() => langKey.value === 'ru')

const mediaItems = computed<MediaEntry[]>(() => {
  const map = (catalogData as { scenarioMedia: Record<string, MediaEntry[]> }).scenarioMedia
  return map[props.scenario] || []
})

const gifItems = computed(() => mediaItems.value.filter((m) => m.type === 'gif'))
const mp4Items = computed(() => mediaItems.value.filter((m) => m.type === 'mp4'))
const pngItems = computed(() => mediaItems.value.filter((m) => m.type === 'png'))
const posterUrl = computed(() => pngItems.value[0]?.url || '')

const defaultTab = (): 'gif' | 'mp4' | 'png' => {
  if (props.initialTab) {
    if (props.initialTab === 'gif' && gifItems.value.length > 0) return 'gif'
    if (props.initialTab === 'mp4' && mp4Items.value.length > 0) return 'mp4'
    if (props.initialTab === 'png' && pngItems.value.length > 0) return 'png'
  }
  if (gifItems.value.length > 0) return 'gif'
  if (pngItems.value.length > 0) return 'png'
  return 'mp4'
}

const activeTab = ref<'gif' | 'mp4' | 'png'>(defaultTab())
watch(() => props.scenario, () => {
  activeTab.value = defaultTab()
})

const scenarioDoc = computed(() => {
  const s = SCENARIO_BY_KEY[props.scenario]
  return s ? s.i18n[langKey.value] || s.i18n.en : null
})

const scenarioTitle = computed(() => scenarioDoc.value?.title || props.scenario)
const hasBeforeAfter = computed(
  () => Boolean(scenarioDoc.value?.beforeText && scenarioDoc.value?.afterText) || mediaItems.value.some((m) => /before|after/i.test(m.file)),
)

const lightbox = ref<MediaEntry | null>(null)
function openLightbox(item: MediaEntry) {
  lightbox.value = item
}

function formatSize(bytes?: number) {
  if (!bytes) return ''
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`
  return `${Math.round(bytes / 1024)} KiB`
}
</script>
