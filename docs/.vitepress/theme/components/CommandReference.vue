<template>
  <div class="krl-cmd-ref ll-page-bg min-h-screen font-sans selection:bg-kuka-orange selection:text-white pb-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      <DocsSectionTabs />
    </div>
    <!-- Top Bar & 6-Language Switcher -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-wrap justify-between items-center gap-3 text-xs font-mono">
      <div class="flex items-center gap-3">
        <a :href="withBase(localePrefix || '/')" class="inline-flex items-center gap-1.5 ll-text-3 hover:text-kuka-orange transition-colors">
          <span>←</span>
          <span>{{ ui.backHome }}</span>
        </a>
        <span class="ll-text-3">/</span>
        <a :href="withBase(`${localePrefix}/guide/installation`)" class="ll-text-3 hover:text-kuka-orange transition-colors">{{ ui.installLink }}</a>
      </div>

      <div class="inline-flex items-center gap-1 ll-sub-surface p-1 rounded-full border">
        <a v-for="loc in localesList" :key="loc.code" :href="withBase(loc.href)"
           :class="['px-2.5 py-0.5 rounded-full font-bold transition-all', langKey === loc.code ? 'bg-kuka-orange text-white shadow' : 'll-text-3 hover:text-kuka-orange']">
          {{ loc.label }}
        </a>
      </div>
    </div>

    <!-- Header -->
    <header class="pt-8 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full ll-tone-pro border text-xs font-mono font-bold mb-5">
        <span>v{{ catalog.summary.version }} · {{ catalog.summary.total }} {{ ui.statCommands }} · {{ catalog.summary.scenariosCount }} {{ ui.statSuites }}</span>
      </div>
      <h1 class="text-3xl sm:text-5xl font-black tracking-tight ll-text-1 mb-4">
        {{ ui.heroTitle }}
      </h1>
      <p class="max-w-3xl mx-auto text-sm sm:text-base ll-text-2 leading-relaxed mb-8">
        {{ ui.heroSubtitle }}
      </p>

      <!-- Stats strip -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto font-mono">
        <div class="p-3.5 rounded-xl ll-card-surface border">
          <div class="text-2xl font-black ll-text-1">{{ catalog.summary.total }}</div>
          <div class="text-[11px] ll-text-3 uppercase mt-0.5">{{ ui.statTotal }}</div>
        </div>
        <div class="p-3.5 rounded-xl ll-card-surface border border-emerald-500/30">
          <div class="text-2xl font-black text-emerald-500">{{ catalog.summary.free }}</div>
          <div class="text-[11px] ll-text-3 uppercase mt-0.5">{{ ui.statFree }}</div>
        </div>
        <div class="p-3.5 rounded-xl ll-card-surface border border-orange-500/30">
          <div class="text-2xl font-black text-kuka-orange">{{ catalog.summary.pro }}</div>
          <div class="text-[11px] ll-text-3 uppercase mt-0.5">{{ ui.statPro }}</div>
        </div>
        <div class="p-3.5 rounded-xl ll-card-surface border border-cyan-500/30">
          <div class="text-2xl font-black text-cyan-500">{{ catalog.summary.mediaCount }}</div>
          <div class="text-[11px] ll-text-3 uppercase mt-0.5">{{ ui.statMedia }}</div>
        </div>
      </div>
    </header>

    <!-- Filter Toolbar -->
    <div class="sticky top-0 lg:top-[var(--vp-nav-height,64px)] z-30 py-3.5 backdrop-blur-xl ll-sticky-bar border-y mb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <div class="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3">
          <div class="relative w-full xl:w-[340px] shrink-0 font-mono">
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="ui.searchPlaceholder"
              class="w-full ll-input-field text-xs rounded-xl px-4 py-2.5 pl-9 focus:outline-none focus:border-kuka-orange"
            />
            <span class="absolute left-3 top-2.5 ll-text-3 text-xs">⌕</span>
            <button v-if="searchQuery" @click="searchQuery = ''" class="absolute right-3 top-2 ll-text-3 hover:text-kuka-orange text-sm">&times;</button>
          </div>

          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button @click="tierFilter = 'all'" :class="btnClass(tierFilter === 'all')">{{ ui.filterAll }} ({{ ALL_SCENARIOS.length }})</button>
            <button @click="tierFilter = 'free'" :class="btnClass(tierFilter === 'free')">FREE ({{ freeSuiteCount }})</button>
            <button @click="tierFilter = 'pro'" :class="btnClass(tierFilter === 'pro')">PRO ({{ proSuiteCount }})</button>
            <button @click="onlyVideo = !onlyVideo" :class="btnClass(onlyVideo, 'cyan')">MP4 {{ ui.videoOnly }}</button>
            <span class="hidden sm:inline ll-text-3">|</span>
            <button @click="viewMode = 'cards'" :class="btnClass(viewMode === 'cards', 'orange')">{{ ui.viewCards }}</button>
            <button @click="viewMode = 'matrix'" :class="btnClass(viewMode === 'matrix', 'orange')">{{ ui.viewMatrix }} ({{ catalog.summary.total }})</button>
          </div>
        </div>

        <!-- Domain pills -->
        <div class="flex flex-wrap items-center gap-1.5 pb-1 font-mono text-[11px]">
          <button @click="activeDomain = 'all'" :class="domainBtnClass(activeDomain === 'all')">
            {{ ui.allDomains }}
          </button>
          <button v-for="dom in domains" :key="dom.id" @click="activeDomain = dom.id" :class="domainBtnClass(activeDomain === dom.id)">
            {{ dom.labels[langKey] }}
          </button>
        </div>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- MODE 1: DETAILED SUITE CARDS (55 SCENARIOS COVERING ALL 140 COMMANDS) -->
      <div v-if="viewMode === 'cards'" class="space-y-8">
        <div v-if="filteredScenarios.length === 0" class="text-center py-16 ll-card-surface rounded-2xl border">
          <p class="text-base font-bold ll-text-1 mb-2">{{ ui.emptyTitle }}</p>
          <button @click="resetFilters" class="px-4 py-2 rounded-lg bg-kuka-orange text-white text-xs font-bold">{{ ui.resetFilters }}</button>
        </div>

        <article
          v-for="s in filteredScenarios"
          :key="s.key"
          :id="'suite-' + s.key.replace('/', '-')"
          class="rounded-2xl border ll-card-surface overflow-hidden shadow-sm"
        >
          <div :class="['h-1.5 w-full', s.tier === 'pro' ? 'bg-gradient-to-r from-amber-500 via-kuka-orange to-orange-600' : 'bg-gradient-to-r from-emerald-500 to-teal-400']"></div>

          <div class="p-5 sm:p-7 space-y-6">
            <!-- Header row -->
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-2 font-mono text-[11px]">
                  <span :class="['px-2.5 py-0.5 rounded-full font-bold uppercase border', s.tier === 'pro' ? 'll-tone-pro' : 'll-tone-free']">
                    {{ s.tier.toUpperCase() }}
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full ll-sub-surface border ll-text-2">
                    {{ domainTitle(s.domain) }}
                  </span>
                  <span class="ll-text-3">{{ s.key }}</span>
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold ll-text-1 leading-snug">
                  {{ s.i18n[langKey].title }}
                </h2>
                <p class="text-sm ll-text-2 mt-1.5 leading-relaxed">
                  {{ s.i18n[langKey].summary }}
                </p>
              </div>
            </div>

            <!-- Commands table inside this suite -->
            <div class="rounded-xl ll-sub-surface border overflow-hidden">
              <div class="px-4 py-2.5 border-b ll-deep-surface flex items-center justify-between text-xs font-mono ll-text-3">
                <span class="font-bold ll-text-1 uppercase tracking-wider">{{ ui.includedCommands }} ({{ commandsForScenario(s.key).length }})</span>
                <span>{{ ui.clickIdToCopy }}</span>
              </div>
              <div class="divide-y divide-black/5 dark:divide-white/5">
                <div v-for="cmd in commandsForScenario(s.key)" :key="cmd.id" class="px-4 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
                  <div class="space-y-0.5">
                    <div class="flex flex-wrap items-center gap-2">
                      <button @click="copyText(cmd.id, cmd.id)" class="font-mono font-bold ll-tone-pro px-2 py-0.5 rounded border transition-colors">
                        <code>{{ cmd.id }}</code>
                        <span v-if="copiedId === cmd.id" class="ml-1 text-emerald-500">✓</span>
                      </button>
                      <a :href="withBase(commandPageHref(cmd))" class="text-[10px] px-2 py-0.5 rounded ll-card-surface border hover:border-kuka-orange ll-text-2 font-mono">
                        {{ ui.openGuideBtn }}
                      </a>
                      <span :class="['text-[10px] px-1.5 py-0.5 rounded font-mono uppercase border', tierBadgeClass(cmd.tier, cmd.visibility)]">{{ tierLabel(cmd.tier, cmd.visibility) }}</span>
                      <span v-if="cmd.isNewV1103" class="text-[10px] px-1.5 py-0.5 rounded ll-tone-cyan border font-mono">NEW v1.10.3</span>
                      <span v-if="cmd.shortcut" class="text-[10px] px-2 py-0.5 rounded ll-card-surface ll-tone-cyan border font-mono">⌨ {{ cmd.shortcut }}</span>
                    </div>
                    <div class="ll-text-1 font-medium">
                      {{ cmd.titles[langKey] }}
                      <span v-if="langKey !== 'en'" class="ll-text-3 text-[11px] ml-1">({{ cmd.titles.en }})</span>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1 font-mono text-[10px] shrink-0">
                    <span v-for="w in cmd.where" :key="w" class="px-2 py-0.5 rounded ll-card-surface ll-text-3 border">{{ w }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 2-col Grid: Mechanics & Shop-Floor Use Cases -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="p-4 rounded-xl ll-sub-surface border space-y-2.5">
                <div class="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">{{ ui.howItWorksLabel }}</div>
                <p class="text-xs sm:text-sm ll-text-2 leading-relaxed">{{ s.i18n[langKey].howItWorks }}</p>
              </div>
              <div class="p-4 rounded-xl ll-sub-surface border border-orange-500/25 space-y-2">
                <div class="text-xs font-mono font-bold uppercase tracking-wider text-kuka-orange">{{ ui.practiceLabel }}</div>
                <ul class="space-y-1.5 text-xs sm:text-sm ll-text-2 list-disc pl-4">
                  <li v-for="(uc, i) in s.i18n[langKey].useCases" :key="i">{{ uc }}</li>
                </ul>
              </div>
            </div>

            <!-- Before / After comparison (+ optional code blocks) -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div class="p-4 rounded-xl ll-tone-before border space-y-2">
                <div class="text-[11px] font-mono font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">{{ ui.beforeLabel }}</div>
                <p class="text-xs sm:text-sm ll-text-2">{{ s.i18n[langKey].beforeText }}</p>
                <pre v-if="s.codeBefore" class="mt-2 p-3 rounded-lg ll-code-pre text-[11px] font-mono overflow-x-auto"><code>{{ s.codeBefore }}</code></pre>
              </div>
              <div class="p-4 rounded-xl ll-tone-after border space-y-2">
                <div class="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">{{ ui.afterLabel }}</div>
                <p class="text-xs sm:text-sm ll-text-2">{{ s.i18n[langKey].afterText }}</p>
                <pre v-if="s.codeAfter" class="mt-2 p-3 rounded-lg ll-code-pre text-[11px] font-mono overflow-x-auto"><code>{{ s.codeAfter }}</code></pre>
              </div>
            </div>

            <!-- Interactive Media Gallery (MP4 + GIF + PNG Before/After/Result) -->
            <div v-if="mediaForScenario(s.key).length > 0" class="space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs font-mono font-bold uppercase tracking-wider ll-text-2">
                  {{ ui.mediaGalleryLabel }} ({{ mediaForScenario(s.key).length }})
                </div>
                <div class="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  <button
                    v-for="(mItem, idx) in mediaForScenario(s.key)"
                    :key="mItem.file"
                    @click="setSelectedMedia(s.key, idx)"
                    :class="[
                      'px-2.5 py-1 rounded-lg border transition-all',
                      selectedMediaIndex(s.key) === idx
                        ? 'bg-kuka-orange text-white border-kuka-orange'
                        : 'll-pill-inactive'
                    ]"
                  >
                    {{ mediaTabLabel(mItem) }}
                  </button>
                </div>
              </div>

              <!-- Active media viewer -->
              <div class="rounded-xl overflow-hidden border ll-deep-surface">
                <template v-for="(activeItem, _i) in [mediaForScenario(s.key)[selectedMediaIndex(s.key)]]" :key="activeItem.file">
                  <video
                    v-if="activeItem.type === 'mp4'"
                    :src="withBase(activeItem.url)"
                    controls
                    playsinline
                    preload="metadata"
                    class="w-full max-h-[540px] bg-black"
                  ></video>
                  <div v-else class="relative group cursor-pointer" @click="openLightbox(activeItem, s.i18n[langKey].title)">
                    <img
                      :src="withBase(activeItem.url)"
                      :alt="s.i18n[langKey].title + ' — ' + activeItem.file"
                      loading="lazy"
                      class="w-full max-h-[540px] object-contain mx-auto bg-[#07090e]"
                    />
                    <div class="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-mono opacity-85 group-hover:opacity-100 border border-white/15">
                      {{ ui.zoomMedia }}
                    </div>
                  </div>
                </template>
              </div>
            </div>

          </div>
        </article>
      </div>

      <!-- MODE 2: COMPLETE 140-COMMAND QUICK-LOOKUP MATRIX -->
      <div v-else class="rounded-2xl border ll-card-surface overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="ll-sub-surface border-b font-mono text-[11px] ll-text-3 uppercase">
                <th class="py-3 px-4">#</th>
                <th class="py-3 px-4">{{ ui.colId }}</th>
                <th class="py-3 px-4">{{ ui.colTitle }} ({{ langKey.toUpperCase() }})</th>
                <th class="py-3 px-4">{{ ui.colTier }}</th>
                <th class="py-3 px-4">{{ ui.colWhere }}</th>
                <th class="py-3 px-4">{{ ui.colGuide }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-black/5 dark:divide-white/5">
              <tr v-for="(cmd, idx) in filteredMatrixCommands" :key="cmd.id" class="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                <td class="py-2.5 px-4 font-mono ll-text-3">{{ idx + 1 }}</td>
                <td class="py-2.5 px-4 font-mono">
                  <button @click="copyText(cmd.id, cmd.id)" class="text-kuka-orange hover:underline font-bold">
                    <code>{{ cmd.id }}</code>
                    <span v-if="copiedId === cmd.id" class="ml-1 text-emerald-500">✓</span>
                  </button>
                </td>
                <td class="py-2.5 px-4 ll-text-1 font-medium">
                  <div>{{ cmd.titles[langKey] }}</div>
                  <div v-if="langKey !== 'en'" class="text-[11px] ll-text-3">{{ cmd.titles.en }}</div>
                </td>
                <td class="py-2.5 px-4 font-mono">
                  <span :class="['text-[10px] px-2 py-0.5 rounded uppercase border', tierBadgeClass(cmd.tier, cmd.visibility)]">{{ tierLabel(cmd.tier, cmd.visibility) }}</span>
                </td>
                <td class="py-2.5 px-4 font-mono text-[11px] ll-text-3">{{ cmd.where.join(' · ') }}</td>
                <td class="py-2.5 px-4 font-mono">
                  <a :href="withBase(commandPageHref(cmd))" class="inline-block px-2.5 py-1 rounded ll-sub-surface hover:bg-kuka-orange ll-text-1 hover:text-white border transition-colors mr-1">
                    {{ ui.openGuideBtn }}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div v-if="lightbox" @click="lightbox = null" class="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4">
        <div class="max-w-6xl w-full max-h-[92vh] flex flex-col gap-3" @click.stop>
          <div class="flex items-center justify-between text-white font-mono text-xs">
            <span class="font-bold text-kuka-orange">{{ lightbox.title }} — {{ lightbox.item.file }}</span>
            <button @click="lightbox = null" class="px-3 py-1 rounded bg-[#161f30] hover:bg-red-600 text-white font-bold">&times; {{ ui.closeBtn }}</button>
          </div>
          <img :src="withBase(lightbox.item.url)" class="max-w-full max-h-[84vh] object-contain rounded-xl border border-white/15 mx-auto" />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData, withBase } from 'vitepress'
import catalogData from '../data/commands_catalog_v1103.json'
import { ALL_SCENARIOS, type DomainId, type LocaleKey } from '../data/scenarios_index'
import DocsSectionTabs from './docs/DocsSectionTabs.vue'

interface MediaEntry {
  file: string
  type: 'mp4' | 'gif' | 'png'
  role: string
  url: string
}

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

const localePrefix = computed(() => (langKey.value === 'en' ? '' : `/${langKey.value}`))

const localesList: { code: LocaleKey; label: string; href: string }[] = [
  { code: 'en', label: 'EN', href: '/guide/command-reference' },
  { code: 'ru', label: 'RU', href: '/ru/guide/command-reference' },
  { code: 'de', label: 'DE', href: '/de/guide/command-reference' },
  { code: 'es', label: 'ES', href: '/es/guide/command-reference' },
  { code: 'it', label: 'IT', href: '/it/guide/command-reference' },
  { code: 'tr', label: 'TR', href: '/tr/guide/command-reference' },
]

const catalog = catalogData as {
  summary: { version: string; total: number; active: number; pro: number; free: number; hidden: number; portalOnly: number; removed: number; scenariosCount: number; mediaCount: number }
  scenarioMedia: Record<string, MediaEntry[]>
  commands: Array<{ id: string; category: string; tier: string; visibility: string; isNewV1103?: boolean; domainSlug: string; anchorId: string; shortcut: string | null; where: string[]; scenario: string | null; titles: Record<LocaleKey, string> }>
}

const searchQuery = ref('')
const tierFilter = ref<'all' | 'free' | 'pro'>('all')
const activeDomain = ref<'all' | DomainId>('all')
const onlyVideo = ref(false)
const viewMode = ref<'cards' | 'matrix'>('cards')
const copiedId = ref<string | null>(null)
const mediaIdxByScenario = ref<Record<string, number>>({})
const lightbox = ref<{ item: MediaEntry; title: string } | null>(null)

const domains: { id: DomainId; labels: Record<LocaleKey, string> }[] = [
  { id: 'quick-actions', labels: { en: 'Quick Actions & Diagnostics', ru: 'Диагностика и отчёты', de: 'Schnellaktionen & Diagnose', es: 'Diagnóstico e Informes', it: 'Diagnostica e Report', tr: 'Hızlı Eylemler & Teşhis' } },
  { id: 'motion-splines', labels: { en: 'Motion, FOLD & Splines', ru: 'Движение, FOLD и сплайны', de: 'Bewegung, FOLD & Splines', es: 'Movimiento, FOLD y Splines', it: 'Movimento, FOLD e Spline', tr: 'Hareket, FOLD & Spline' } },
  { id: 'safety-hygiene', labels: { en: 'Workspace & Hygiene', ru: 'Порядок и сигналы I/O', de: 'Arbeitsbereich & Hygiene', es: 'Espacio y Señales E/S', it: 'Workspace e Segnali I/O', tr: 'Çalışma Alanı & Hijyen' } },
  { id: 'kinematics-cam', labels: { en: 'Points, Frames & CAM', ru: 'Точки, фреймы и CAM', de: 'Punkte, Frames & CAM', es: 'Puntos, Marcos y CAM', it: 'Punti, Frame e CAM', tr: 'Noktalar, Frame & CAM' } },
  { id: 'protocols-sim', labels: { en: 'PLC, EKI/RSI, VKRC & VCMX', ru: 'ПЛК, EKI/RSI, VKRC и VCMX', de: 'SPS, EKI/RSI, VKRC & VCMX', es: 'PLC, EKI/RSI, VKRC y VCMX', it: 'PLC, EKI/RSI, VKRC e VCMX', tr: 'PLC, EKI/RSI, VKRC & VCMX' } },
  { id: 'live-vrc', labels: { en: 'Live Bridge & Virtual KRC', ru: 'Онлайн KRC и OfficeLite', de: 'Live-Bridge & Virtuell', es: 'Puente Vivo y Control Virtual', it: 'Bridge Live e Virtual KRC', tr: 'Canlı Bağlantı & Sanal KRC' } },
  { id: 'backups-git', labels: { en: 'Backups .zip & Git KRL', ru: 'Бэкапы .zip и Git', de: 'Backups .zip & Git', es: 'Backups .zip y Git', it: 'Backup .zip e Git', tr: 'Yedekler .zip & Git' } },
  { id: 'licensing-ai-support', labels: { en: 'MCP AI, Air-Gap & Support', ru: 'MCP, Air-Gap и поддержка', de: 'MCP, Air-Gap & Support', es: 'MCP, Air-Gap y Soporte', it: 'MCP, Air-Gap e Supporto', tr: 'MCP, Air-Gap & Destek' } },
]

const uiStrings: Record<LocaleKey, Record<string, string>> = {
  en: {
    backHome: 'Home',
    installLink: 'Installation',
    heroTitle: 'Complete Command Reference (140 Commands)',
    heroSubtitle: 'Detailed technical documentation for every KUKA KRL command in v1.10.3: mechanics, real shop-floor use cases, Before/After examples, entry points, plus 192 verified HD videos, GIF animations, and screenshots.',
    statCommands: 'Commands',
    statSuites: 'Suites',
    statTotal: 'Total Commands',
    statFree: 'Active Free',
    statPro: 'Pro Industrial',
    statMedia: 'Videos / GIF / PNG',
    searchPlaceholder: 'Search krl.*, title, scenario...',
    filterAll: 'All Suites',
    videoOnly: 'Video',
    viewCards: '55 Illustrated Guides',
    viewMatrix: '140-Command Index',
    allDomains: 'All Categories',
    includedCommands: 'Commands Covered',
    clickIdToCopy: 'Click ID to copy',
    howItWorksLabel: 'How It Works',
    practiceLabel: 'Where Engineers Use It in Practice',
    beforeLabel: 'Before (Manual / Risk)',
    afterLabel: 'After (With Command)',
    mediaGalleryLabel: 'Media Evidence (Video · GIF · Screenshots)',
    zoomMedia: 'Click to enlarge',
    emptyTitle: 'No matching commands or suites found',
    resetFilters: 'Reset Filters',
    colId: 'Command ID',
    colTitle: 'UI Title',
    colTier: 'Tier',
    colWhere: 'Where to Run',
    colGuide: 'Guide',
    openGuideBtn: 'Open Guide →',
    closeBtn: 'Close',
  },
  ru: {
    backHome: 'Главная',
    installLink: 'Установка',
    heroTitle: 'Полный справочник всех 140 команд',
    heroSubtitle: 'Подробная инженерная документация по каждой команде KRL Engineering Toolkit v1.10.3: принцип работы, реальные задачи пусконаладки, сравнение «До / После», точки запуска в IDE и 192 верифицированных видео MP4, GIF и скриншота.',
    statCommands: 'команд',
    statSuites: 'сценариев',
    statTotal: 'Всего команд',
    statFree: 'Активных FREE',
    statPro: 'Промышленных PRO',
    statMedia: 'Видео / GIF / PNG',
    searchPlaceholder: 'Поиск: krl.*, название, сценарий...',
    filterAll: 'Все сценарии',
    videoOnly: 'С видео',
    viewCards: '55 подробных гайдов',
    viewMatrix: 'Таблица 140 команд',
    allDomains: 'Все разделы',
    includedCommands: 'Входящие команды',
    clickIdToCopy: 'Клик по ID копирует в буфер',
    howItWorksLabel: 'Как это работает',
    practiceLabel: 'Где инженеры применяют на практике',
    beforeLabel: 'До применения',
    afterLabel: 'После применения',
    mediaGalleryLabel: 'Медиа-материалы (Видео · GIF · Скриншоты)',
    zoomMedia: 'Нажмите для увеличения',
    emptyTitle: 'Подходящих команд или сценариев не найдено',
    resetFilters: 'Сбросить фильтры',
    colId: 'ID команды',
    colTitle: 'Название в UI',
    colTier: 'Тариф',
    colWhere: 'Откуда запускается',
    colGuide: 'Гайд',
    openGuideBtn: 'Открыть гайд →',
    closeBtn: 'Закрыть',
  },
  de: {
    backHome: 'Startseite',
    installLink: 'Installation',
    heroTitle: 'Vollständige Befehlsreferenz (140 Befehle)',
    heroSubtitle: 'Ausführliche Engineering-Dokumentation aller KUKA-KRL-Befehle (v1.10.3): Funktionsweise, Praxisfälle, Vorher/Nachher-Vergleiche, Aufrufwege sowie 192 Videos, GIFs und Screenshots.',
    statCommands: 'Befehle',
    statSuites: 'Suites',
    statTotal: 'Befehle gesamt',
    statFree: 'Kostenlos (Free)',
    statPro: 'Pro Industrie',
    statMedia: 'Videos / GIF / PNG',
    searchPlaceholder: 'Nach Befehls-ID (krl.*), Titel oder Praxisfall suchen...',
    filterAll: 'Alle Suites',
    videoOnly: 'Mit Video',
    viewCards: '55 Detail-Leitfäden',
    viewMatrix: '140-Befehle-Index',
    allDomains: 'Alle Kategorien',
    includedCommands: 'Enthaltene Befehle',
    clickIdToCopy: 'Klick auf ID kopiert',
    howItWorksLabel: 'Funktionsweise',
    practiceLabel: 'Praxiseinsatz in der Inbetriebnahme',
    beforeLabel: 'Vorher (Manuell / Risiko)',
    afterLabel: 'Nachher (Mit Befehl)',
    mediaGalleryLabel: 'Medien (Video · GIF · Screenshots)',
    zoomMedia: 'Zum Vergrößern klicken',
    emptyTitle: 'Keine passenden Befehle gefunden',
    resetFilters: 'Filter zurücksetzen',
    colId: 'Befehls-ID',
    colTitle: 'UI-Titel',
    colTier: 'Lizenz',
    colWhere: 'Aufrufpfad',
    colGuide: 'Leitfaden',
    openGuideBtn: 'Zum Leitfaden →',
    closeBtn: 'Schließen',
  },
  es: {
    backHome: 'Inicio',
    installLink: 'Instalación',
    heroTitle: 'Referencia Completa de Comandos (140 Comandos)',
    heroSubtitle: 'Documentación técnica detallada de cada comando KRL v1.10.3: funcionamiento interno, casos reales en planta, comparativa Antes/Después, rutas en VS Code y 192 vídeos/GIF/PNG.',
    statCommands: 'Comandos',
    statSuites: 'Guías',
    statTotal: 'Total Comandos',
    statFree: 'Gratuitos (Free)',
    statPro: 'Pro Industrial',
    statMedia: 'Vídeos / GIF / PNG',
    searchPlaceholder: 'Buscar por ID (krl.*), título o caso práctico...',
    filterAll: 'Todas las guías',
    videoOnly: 'Con vídeo',
    viewCards: '55 Guías Ilustradas',
    viewMatrix: 'Índice 140 Comandos',
    allDomains: 'Todas las Categorías',
    includedCommands: 'Comandos Incluidos',
    clickIdToCopy: 'Clic en ID para copiar',
    howItWorksLabel: 'Cómo Funciona',
    practiceLabel: 'Casos Prácticos en Planta',
    beforeLabel: 'Antes (Manual / Riesgo)',
    afterLabel: 'Después (Con Comando)',
    mediaGalleryLabel: 'Galería Multimedia (Vídeo · GIF · Capturas)',
    zoomMedia: 'Ampliar imagen',
    emptyTitle: 'No se encontraron comandos coincidentes',
    resetFilters: 'Restablecer filtros',
    colId: 'ID de Comando',
    colTitle: 'Nombre en UI',
    colTier: 'Nivel',
    colWhere: 'Dónde Ejecutar',
    colGuide: 'Guía',
    openGuideBtn: 'Ver Guía →',
    closeBtn: 'Cerrar',
  },
  it: {
    backHome: 'Home',
    installLink: 'Installazione',
    heroTitle: 'Riferimento Completo Comandi (140 Comandi)',
    heroSubtitle: 'Documentazione tecnica dettagliata per ogni comando KUKA KRL v1.10.3: funzionamento, casi reali in stabilimento, confronti Prima/Dopo, punti di accesso e 192 video MP4, GIF e screenshot.',
    statCommands: 'Comandi',
    statSuites: 'Guide',
    statTotal: 'Comandi Totali',
    statFree: 'Gratuiti (Free)',
    statPro: 'Pro Industriale',
    statMedia: 'Video / GIF / PNG',
    searchPlaceholder: 'Cerca ID (krl.*), titolo o caso pratico...',
    filterAll: 'Tutte le guide',
    videoOnly: 'Con video',
    viewCards: '55 Guide Illustrate',
    viewMatrix: 'Indice 140 Comandi',
    allDomains: 'Tutte le Categorie',
    includedCommands: 'Comandi Inclusi',
    clickIdToCopy: 'Clic su ID per copiare',
    howItWorksLabel: 'Come Funziona',
    practiceLabel: 'Applicazioni Pratiche in Impianto',
    beforeLabel: 'Prima (Manuale / Rischio)',
    afterLabel: 'Dopo (Con Comando)',
    mediaGalleryLabel: 'Galleria Media (Video · GIF · Screenshot)',
    zoomMedia: 'Clicca per ingrandire',
    emptyTitle: 'Nessun comando corrispondente trovato',
    resetFilters: 'Ripristina filtri',
    colId: 'ID Comando',
    colTitle: 'Titolo UI',
    colTier: 'Piano',
    colWhere: 'Dove Eseguirlo',
    colGuide: 'Guida',
    openGuideBtn: 'Apri Guida →',
    closeBtn: 'Chiudi',
  },
  tr: {
    backHome: 'Ana Sayfa',
    installLink: 'Kurulum',
    heroTitle: 'Eksiksiz Komut Başvuru Kılavuzu (140 Komut)',
    heroSubtitle: 'Her KUKA KRL v1.10.3 komutu için ayrıntılı mühendislik belgeleri: çalışma mantığı, saha örnekleri, Önce/Sonra karşılaştırmaları, çalıştırma yolları ve 192 video/GIF/PNG galerisi.',
    statCommands: 'Komut',
    statSuites: 'Senaryo',
    statTotal: 'Toplam Komut',
    statFree: 'Ücretsiz (Free)',
    statPro: 'Pro Endüstriyel',
    statMedia: 'Video / GIF / PNG',
    searchPlaceholder: 'Komut ID (krl.*), ad veya saha senaryosu ara...',
    filterAll: 'Tüm Senaryolar',
    videoOnly: 'Videolu',
    viewCards: '55 Resimli Rehber',
    viewMatrix: '140 Komut Tablosu',
    allDomains: 'Tüm Kategoriler',
    includedCommands: 'Kapsanan Komutlar',
    clickIdToCopy: 'Kopyalamak için ID\'ye tıklayın',
    howItWorksLabel: 'Nasıl Çalışır',
    practiceLabel: 'Mühendislerin Sahadaki Kullanım Alanları',
    beforeLabel: 'Önce (Manuel / Risk)',
    afterLabel: 'Sonra (Komut ile)',
    mediaGalleryLabel: 'Medya Galerisi (Video · GIF · Ekran Görüntüleri)',
    zoomMedia: 'Büyütmek için tıklayın',
    emptyTitle: 'Eşleşen komut veya rehber bulunamadı',
    resetFilters: 'Filtreleri Sıfırla',
    colId: 'Komut ID',
    colTitle: 'Arayüz Başlığı',
    colTier: 'Paket',
    colWhere: 'Nerede Çalışır',
    colGuide: 'Rehber',
    openGuideBtn: 'Rehbere Git →',
    closeBtn: 'Kapat',
  },
}

const ui = computed(() => uiStrings[langKey.value] || uiStrings.en)
const freeSuiteCount = ALL_SCENARIOS.filter(s => s.tier === 'free').length
const proSuiteCount = ALL_SCENARIOS.filter(s => s.tier === 'pro').length

const commandsForScenario = (scenarioKey: string) =>
  catalog.commands.filter(c => c.scenario === scenarioKey)

const mediaForScenario = (scenarioKey: string): MediaEntry[] =>
  catalog.scenarioMedia[scenarioKey] || []

const selectedMediaIndex = (scenarioKey: string) =>
  mediaIdxByScenario.value[scenarioKey] || 0

const setSelectedMedia = (scenarioKey: string, idx: number) => {
  mediaIdxByScenario.value = { ...mediaIdxByScenario.value, [scenarioKey]: idx }
}

const mediaTabLabel = (item: MediaEntry) => {
  if (item.type === 'mp4') return `▶ MP4 · ${item.file}`
  if (item.type === 'gif') return `GIF · ${item.file}`
  if (item.role === 'before') return `BEFORE · ${item.file}`
  if (item.role === 'after') return `AFTER · ${item.file}`
  return `PNG · ${item.file}`
}

const domainTitle = (id: DomainId) =>
  domains.find(d => d.id === id)?.labels[langKey.value] || id

const filteredScenarios = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  return ALL_SCENARIOS.filter(s => {
    if (tierFilter.value !== 'all' && s.tier !== tierFilter.value) return false
    if (activeDomain.value !== 'all' && s.domain !== activeDomain.value) return false
    if (onlyVideo.value && !mediaForScenario(s.key).some(m => m.type === 'mp4')) return false
    if (!q) return true
    const content = s.i18n[langKey.value]
    const cmds = commandsForScenario(s.key)
    const inScenario =
      s.key.toLowerCase().includes(q) ||
      content.title.toLowerCase().includes(q) ||
      content.summary.toLowerCase().includes(q) ||
      content.howItWorks.toLowerCase().includes(q) ||
      content.useCases.some(u => u.toLowerCase().includes(q))
    const inCmds = cmds.some(c =>
      c.id.toLowerCase().includes(q) ||
      Object.values(c.titles).some(t => t.toLowerCase().includes(q))
    )
    return inScenario || inCmds
  })
})

const filteredMatrixCommands = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  return catalog.commands.filter(c => {
    const t = c.tier.toLowerCase()
    if (tierFilter.value === 'free' && t !== 'free') return false
    if (tierFilter.value === 'pro' && t !== 'pro') return false
    if (activeDomain.value !== 'all') {
      const sc = ALL_SCENARIOS.find(s => s.key === c.scenario)
      if (!sc || sc.domain !== activeDomain.value) return false
    }
    if (!q) return true
    return c.id.toLowerCase().includes(q) || Object.values(c.titles).some(title => title.toLowerCase().includes(q))
  })
})

const commandPageHref = (c: { domainSlug: string; anchorId: string }) => {
  const prefix = langKey.value === 'ru' ? '/ru' : ''
  return `${prefix}/guide/commands/${c.domainSlug}#${c.anchorId}`
}

const copyText = async (txt: string, id: string) => {
  try {
    await navigator.clipboard.writeText(txt)
  } catch {}
  copiedId.value = id
  setTimeout(() => { if (copiedId.value === id) copiedId.value = null }, 2000)
}

const openLightbox = (item: MediaEntry, title: string) => {
  lightbox.value = { item, title }
}

const jumpToScenario = (scenarioKey: string) => {
  viewMode.value = 'cards'
  tierFilter.value = 'all'
  activeDomain.value = 'all'
  onlyVideo.value = false
  searchQuery.value = ''
  setTimeout(() => {
    const el = document.getElementById('suite-' + scenarioKey.replace('/', '-'))
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 60)
}

const resetFilters = () => {
  searchQuery.value = ''
  tierFilter.value = 'all'
  activeDomain.value = 'all'
  onlyVideo.value = false
}

const btnClass = (active: boolean, tone = 'orange') => {
  if (!active) return 'px-3 py-1.5 rounded-lg border ll-pill-inactive transition-colors'
  if (tone === 'cyan') return 'px-3 py-1.5 rounded-lg border ll-tone-cyan font-bold'
  return 'px-3 py-1.5 rounded-lg border border-kuka-orange bg-kuka-orange text-white font-bold'
}

const domainBtnClass = (active: boolean) =>
  active
    ? 'px-3 py-1 rounded-full ll-pill-active-dark font-bold shrink-0 border transition-colors'
    : 'px-3 py-1 rounded-full ll-pill-inactive border shrink-0 transition-colors'

const tierBadgeClass = (tier: string, visibility?: string) => {
  if (visibility && visibility !== 'active') return 'll-sub-surface ll-text-3'
  if (tier.toLowerCase() === 'pro') return 'll-tone-pro'
  if (tier.toLowerCase() === 'free') return 'll-tone-free'
  return 'll-sub-surface ll-text-3'
}

const tierLabel = (tier: string, visibility?: string) => {
  if (visibility === 'portal-only') return 'PORTAL'
  if (visibility === 'removed') return 'REMOVED'
  if (visibility === 'hidden') return 'HIDDEN'
  return tier.toUpperCase()
}
</script>

<style scoped>
.scrollbar-none::-webkit-scrollbar { display: none; }
.scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
</style>
