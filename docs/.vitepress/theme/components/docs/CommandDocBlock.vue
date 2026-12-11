<template>
  <article v-if="cmd" class="ll-cmd-block">
    <header class="ll-cmd-header">
      <div class="ll-cmd-id-row">
        <code class="ll-cmd-id">{{ cmd.id }}</code>
        <button
          type="button"
          class="ll-cmd-copy"
          @click="copyId"
          :title="isRu ? 'Скопировать ID команды' : 'Copy command ID'"
        >
          <DocIcon :name="copied ? 'check' : 'copy'" :size="13" />
          <span>{{ copied ? (isRu ? 'Скопировано' : 'Copied') : (isRu ? 'Copy' : 'Copy') }}</span>
        </button>
      </div>

      <div class="ll-cmd-badges">
        <span :class="['ll-badge', cmd.tier === 'PRO' ? 'is-pro' : 'is-free']">{{ cmd.tier }}</span>
        <span v-if="cmd.isNewV1103" class="ll-badge is-new">NEW v1.10.3</span>
        <span v-if="cmd.visibility !== 'active'" class="ll-badge is-warn">
          {{ visibilityLabel }}
        </span>
        <span v-if="cmd.shortcut" class="ll-badge is-neutral">⌨ {{ cmd.shortcut }}</span>
      </div>
    </header>

    <div class="ll-cmd-title">{{ localizedTitle }}</div>

    <div class="ll-cmd-grid">
      <div class="ll-cmd-meta-item">
        <div class="ll-cmd-meta-label">{{ isRu ? 'Способы вызова' : 'Where to Invoke' }}</div>
        <div class="ll-cmd-pills">
          <span v-for="w in cmd.whereToInvoke" :key="w" class="ll-cmd-pill">{{ w }}</span>
        </div>
      </div>

      <div class="ll-cmd-meta-item">
        <div class="ll-cmd-meta-label">{{ isRu ? 'Сценарий и категория' : 'Scenario & Domain' }}</div>
        <div class="ll-cmd-pills">
          <span class="ll-cmd-pill">{{ cmd.category }}</span>
          <span class="ll-cmd-pill is-mono">{{ cmd.scenario }}</span>
        </div>
      </div>
    </div>

    <div v-if="scenarioText" class="ll-cmd-section">
      <div class="ll-cmd-meta-label">{{ isRu ? 'Как работает под капотом' : 'How It Works Under the Hood' }}</div>
      <p class="ll-cmd-text">{{ scenarioText.howItWorks }}</p>
    </div>

    <div v-if="localizedPrerequisites.length || localizedSafetyNotes.length" class="ll-cmd-notes">
      <div v-if="localizedSafetyNotes.length" class="ll-cmd-safety">
        <DocIcon name="shield" :size="15" />
        <div>
          <strong>{{ isRu ? 'Ограничения и безопасность:' : 'Safety & Constraints:' }}</strong>
          <span>{{ ' ' + localizedSafetyNotes.join(' ') }}</span>
        </div>
      </div>
      <div v-if="localizedPrerequisites.length" class="ll-cmd-prereq">
        <strong>{{ isRu ? 'Предусловия:' : 'Prerequisites:' }}</strong>
        <ul>
          <li v-for="(p, idx) in localizedPrerequisites" :key="idx">{{ p }}</li>
        </ul>
      </div>
    </div>

    <div class="ll-cmd-media-wrap">
      <div v-if="compactMedia && !expandedMedia" class="ll-cmd-media-collapsed">
        <button type="button" class="ll-media-expand-btn" @click="expandedMedia = true">
          <DocIcon name="film" :size="15" />
          <span>
            {{ isRu ? `Показать медиа сценария (${mediaCount} файла: GIF / MP4 / PNG)` : `Show scenario media (${mediaCount} assets: GIF / MP4 / PNG)` }}
          </span>
        </button>
      </div>
      <ScenarioMediaViewer v-else :scenario="cmd.scenario" :compact="true" />
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'
import catalogData from '../../data/commands_catalog_v1103.json'
import { SCENARIO_BY_KEY, type LocaleKey } from '../../data/scenarios_index'
import DocIcon from './DocIcon.vue'
import ScenarioMediaViewer from './ScenarioMediaViewer.vue'

interface CatalogCommand {
  id: string
  titleEn: string
  titleRu: string
  titles: Record<LocaleKey, string>
  tier: 'FREE' | 'PRO'
  visibility: 'active' | 'removed' | 'portal-only' | 'hidden'
  isNewV1103?: boolean
  category: string
  domainSlug: string
  anchorId: string
  scenario: string
  shortcut: string | null
  whereToInvoke: string[]
  prerequisites?: string[]
  prerequisitesRu?: string[]
  safetyNotes?: string[]
  safetyNotesRu?: string[]
}

const props = withDefaults(
  defineProps<{
    id: string
    compactMedia?: boolean
  }>(),
  {
    compactMedia: false,
  },
)

const { lang } = useData()
const copied = ref(false)
const expandedMedia = ref(false)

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

const cmd = computed(() => {
  const list = (catalogData as { commands: CatalogCommand[] }).commands
  return list.find((c) => c.id === props.id) || null
})

const localizedTitle = computed(() => {
  if (!cmd.value) return ''
  return cmd.value.titles[langKey.value] || cmd.value.titleEn
})

const scenarioText = computed(() => {
  if (!cmd.value) return null
  const s = SCENARIO_BY_KEY[cmd.value.scenario]
  return s ? s.i18n[langKey.value] || s.i18n.en : null
})

const localizedPrerequisites = computed(() => {
  if (!cmd.value) return []
  return isRu.value ? (cmd.value.prerequisitesRu || cmd.value.prerequisites || []) : (cmd.value.prerequisites || [])
})

const localizedSafetyNotes = computed(() => {
  if (!cmd.value) return []
  return isRu.value ? (cmd.value.safetyNotesRu || cmd.value.safetyNotes || []) : (cmd.value.safetyNotes || [])
})

const mediaCount = computed(() => {
  if (!cmd.value) return 0
  const map = (catalogData as { scenarioMedia: Record<string, unknown[]> }).scenarioMedia
  return (map[cmd.value.scenario] || []).length
})

const visibilityLabel = computed(() => {
  if (!cmd.value) return ''
  if (cmd.value.visibility === 'portal-only') return isRu.value ? 'PORTAL-ONLY' : 'PORTAL-ONLY'
  if (cmd.value.visibility === 'removed') return isRu.value ? 'REMOVED FROM FIELD UI' : 'REMOVED FROM UI'
  if (cmd.value.visibility === 'hidden') return isRu.value ? 'HIDDEN (PRO GIT GRAPH)' : 'HIDDEN (GIT GRAPH)'
  return ''
})

async function copyId() {
  if (!cmd.value) return
  try {
    await navigator.clipboard.writeText(cmd.value.id)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    // ignore
  }
}
</script>
