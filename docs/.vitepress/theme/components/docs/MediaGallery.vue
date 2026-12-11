<template>
  <div class="ll-gallery-page">
    <div class="ll-gallery-container">
      <DocsSectionTabs />

      <header class="ll-gallery-hero">
        <div class="ll-gallery-pill">
          v{{ catalog.summary.version }} · {{ catalog.summary.scenariosCount }} {{ isRu ? 'сценариев' : 'Scenarios' }} · {{ catalog.summary.mediaCount }} {{ isRu ? 'верифицированных медиафайлов' : 'Verified Media Assets' }}
        </div>
        <h1>{{ isRu ? 'Витрина сценариев и медиа-галерея (192 файла)' : 'Showcase & Complete Media Gallery (192 Assets)' }}</h1>
        <p>
          {{ isRu
            ? 'Все 55 студийных сценариев KRL Engineering Toolkit v1.10.3: 55 HD MP4 (1080p), 55 оптимизированных GIF и 82 PNG-скриншота из media-capture/. Ноль пропусков и ноль утечек.'
            : 'All 55 studio-verified workflows of KRL Engineering Toolkit v1.10.3: 55 HD MP4 (1080p), 55 optimized GIFs, and 82 crisp PNG screenshots synced from media-capture/.'
          }}
        </p>

        <div class="ll-gallery-stats">
          <div class="ll-stat-box"><strong>{{ catalog.summary.scenariosCount }}</strong><span>{{ isRu ? 'Сценариев' : 'Scenarios' }}</span></div>
          <div class="ll-stat-box"><strong>{{ catalog.summary.mp4Count }}</strong><span>MP4 (1080p)</span></div>
          <div class="ll-stat-box"><strong>{{ catalog.summary.gifCount }}</strong><span>GIF (1280px)</span></div>
          <div class="ll-stat-box"><strong>{{ catalog.summary.pngCount }}</strong><span>PNG (1920px)</span></div>
        </div>
      </header>

      <!-- Top-10 Showcase Pack -->
      <section class="ll-showcase-top10">
        <div class="ll-section-heading">
          <h2>{{ isRu ? 'Top-10 Showcase Pack (v1.10.3)' : 'Top-10 Showcase Pack (v1.10.3)' }}</h2>
          <p>{{ isRu ? 'Ключевые инженерные возможности для VS Code Marketplace и быстрого обзора.' : 'Curated highlight reel of the flagship capabilities in v1.10.3.' }}</p>
        </div>

        <div class="ll-top10-grid">
          <div v-for="item in top10" :key="item.rank" class="ll-top10-card">
            <div class="ll-top10-head">
              <span class="ll-top10-rank">#{{ item.rank }}</span>
              <span :class="['ll-badge', item.tier === 'PRO' ? 'is-pro' : 'is-free']">{{ item.tier }}</span>
              <span class="ll-badge is-neutral">{{ item.kind }}</span>
            </div>
            <h3>{{ isRu ? item.titleRu : item.titleEn }}</h3>
            <p>{{ isRu ? item.descRu : item.descEn }}</p>
            <img
              :src="withBase(item.url)"
              :alt="item.titleEn"
              loading="lazy"
              class="ll-top10-media"
            />
            <div class="ll-top10-footer">
              <a :href="withBase(isRu ? item.ruHref : item.enHref)" class="ll-top10-link">
                {{ isRu ? 'Открыть в документации →' : 'Open documentation →' }}
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Filter Bar for All 55 Scenarios -->
      <section class="ll-all-scenarios">
        <div class="ll-section-heading">
          <h2>{{ isRu ? 'Все 55 сценариев и 192 файла' : 'All 55 Scenarios & All 192 Media Files' }}</h2>
        </div>

        <div class="ll-gallery-filters">
          <input
            v-model="query"
            type="text"
            class="ll-gallery-search"
            :placeholder="isRu ? 'Поиск по сценарию, команде krl.* или имени файла...' : 'Filter by scenario, krl.* command ID, or filename...'"
          />
          <div class="ll-filter-pills">
            <button type="button" :class="['ll-pill-btn', { 'is-active': tier === 'all' }]" @click="tier = 'all'">
              {{ isRu ? 'Все' : 'All' }} ({{ ALL_SCENARIOS.length }})
            </button>
            <button type="button" :class="['ll-pill-btn', { 'is-active': tier === 'free' }]" @click="tier = 'free'">
              FREE ({{ freeCount }})
            </button>
            <button type="button" :class="['ll-pill-btn', { 'is-active': tier === 'pro' }]" @click="tier = 'pro'">
              PRO ({{ proCount }})
            </button>
          </div>
        </div>

        <div class="ll-scenarios-list">
          <article v-for="s in filteredScenarios" :key="s.key" :id="`gallery-${s.key.replace('/', '-')}`" class="ll-scenario-card">
            <div class="ll-scenario-head">
              <div>
                <div class="ll-scenario-meta">
                  <span :class="['ll-badge', s.tier === 'pro' ? 'is-pro' : 'is-free']">{{ s.tier.toUpperCase() }}</span>
                  <code class="ll-scenario-key">{{ s.key }}</code>
                  <span class="ll-scenario-count">{{ mediaFor(s.key).length }} {{ isRu ? 'файлов' : 'assets' }}</span>
                </div>
                <h3>{{ s.i18n[langKey].title }}</h3>
                <p>{{ s.i18n[langKey].summary }}</p>
              </div>
              <a :href="withBase(domainLinkFor(s.key))" class="ll-scenario-doc-link">
                {{ isRu ? 'Команды раздела →' : 'Domain Commands →' }}
              </a>
            </div>

            <ScenarioMediaViewer :scenario="s.key" />
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData, withBase } from 'vitepress'
import catalogData from '../../data/commands_catalog_v1103.json'
import { ALL_SCENARIOS, type LocaleKey } from '../../data/scenarios_index'
import DocsSectionTabs from './DocsSectionTabs.vue'
import ScenarioMediaViewer from './ScenarioMediaViewer.vue'

interface CatalogShape {
  summary: { version: string; scenariosCount: number; mediaCount: number; mp4Count: number; gifCount: number; pngCount: number }
  scenarioMedia: Record<string, Array<{ file: string; type: string; url: string }>>
  commands: Array<{ id: string; scenario: string; domainSlug: string; titles: Record<LocaleKey, string> }>
}

const catalog = catalogData as CatalogShape
const { lang } = useData()
const query = ref('')
const tier = ref<'all' | 'free' | 'pro'>('all')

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

const freeCount = ALL_SCENARIOS.filter((s) => s.tier === 'free').length
const proCount = ALL_SCENARIOS.filter((s) => s.tier === 'pro').length

const mediaFor = (key: string) => catalog.scenarioMedia[key] || []

const domainLinkFor = (key: string) => {
  const cmd = catalog.commands.find((c) => c.scenario === key)
  const slug = cmd?.domainSlug || 'quick-actions-workspace'
  return isRu.value ? `/ru/guide/commands/${slug}` : `/guide/commands/${slug}`
}

const filteredScenarios = computed(() => {
  const q = query.value.trim().toLowerCase()
  return ALL_SCENARIOS.filter((s) => {
    if (tier.value !== 'all' && s.tier !== tier.value) return false
    if (!q) return true
    const loc = s.i18n[langKey.value]
    const cmds = catalog.commands.filter((c) => c.scenario === s.key)
    const files = mediaFor(s.key)
    return (
      s.key.toLowerCase().includes(q) ||
      loc.title.toLowerCase().includes(q) ||
      loc.summary.toLowerCase().includes(q) ||
      cmds.some((c) => c.id.toLowerCase().includes(q)) ||
      files.some((f) => f.file.toLowerCase().includes(q))
    )
  })
})

const top10 = [
  {
    rank: 1,
    tier: 'PRO',
    kind: 'GIF · 13.0s',
    url: '/media/v1103/pro/live-sync-deploy-compile-gate/live_sync_deploy_compile_gate.gif',
    titleEn: 'Two-Way Sync ↔ Diff-Deploy ↔ KSS Compile Gate',
    titleRu: 'Двусторонний Sync ↔ Diff-Deploy ↔ KSS Compile Gate',
    descEn: 'VIRTUAL CONTROLLER badge, KOP & SPOC lock, SHA-256 readback, Compile Gate PASS, and 1-click Rollback.',
    descRu: 'Бейдж VIRTUAL CONTROLLER, проверка KOP и SPOC, SHA-256 readback, KSS Compile Gate и откат в 1 клик.',
    enHref: '/guide/commands/live-controller#krl-live-deploytocontroller',
    ruHref: '/ru/guide/commands/live-controller#krl-live-deploytocontroller',
  },
  {
    rank: 2,
    tier: 'PRO',
    kind: 'PNG · 1080p',
    url: '/media/v1103/pro/kuka-live-bridge/live_dashboard.png',
    titleEn: 'Live Telemetry Dashboard (iiQKA.OS2 VRC)',
    titleRu: 'Живая телеметрия (iiQKA.OS2 VRC)',
    descEn: '6-axis A1–A6 coordinates, Cartesian TCP, $OV_PRO, drives status, and SmartPAD alarms inside VS Code.',
    descRu: 'Координаты A1–A6, декартова поза TCP, $OV_PRO, статус приводов и сообщения SmartPAD в VS Code.',
    enHref: '/guide/scada-live-monitor',
    ruHref: '/ru/guide/scada-live-monitor',
  },
  {
    rank: 3,
    tier: 'PRO',
    kind: 'PNG · 1080p',
    url: '/media/v1103/pro/backup-zip-explorer/backup_completeness_pass_vs_warn.png',
    titleEn: 'Zero-Unpack .ZIP Explorer & Completeness Score',
    titleRu: 'Инспектор .zip без распаковки + Completeness Score',
    descEn: 'Instant PASS (100/100) vs WARN (40/100 missing R1/Mada, STEU/Mada) archive grading and live mount.',
    descRu: 'Моментальный вердикт PASS (100/100) vs WARN (40/100) с поиском пропущенных каталогов и монтированием.',
    enHref: '/guide/backup-diff',
    ruHref: '/ru/guide/backup-diff',
  },
  {
    rank: 4,
    tier: 'FREE',
    kind: 'PNG · 1080p',
    url: '/media/v1103/free/syntax-and-lsp/ilf_param_range_linter.png',
    titleEn: 'Tech ILF Bounds Linter (PB15142)',
    titleRu: 'Линтер границ ILF (krl-ilf-param-range, PB15142)',
    descEn: 'Catches out-of-range Gripper SET/SYN and SPOT inline-form parameters with inline Error Lens.',
    descRu: 'Мгновенный отлов выхода параметров Gripper SET/SYN и SPOT за пределы PB15142 прямо в строке.',
    enHref: '/guide/diagnostics',
    ruHref: '/ru/guide/diagnostics',
  },
  {
    rank: 5,
    tier: 'FREE',
    kind: 'GIF · 12.5s',
    url: '/media/v1103/free/control-center/control_center_teaser.gif',
    titleEn: 'Control Center v1.10.3 Industrial Edition',
    titleRu: 'Control Center v1.10.3 Industrial Edition',
    descEn: 'Unified launchpad (11/11 Modules Active), 4 tabs, 6-language switcher, and 1-click tool launchers.',
    descRu: 'Единый хаб (11/11 активных модулей), 4 вкладки, мгновенный выбор из 6 языков и запуск утилит.',
    enHref: '/guide/installation',
    ruHref: '/ru/guide/installation',
  },
  {
    rank: 6,
    tier: 'PRO',
    kind: 'PNG · 1080p',
    url: '/media/v1103/pro/point-table-and-fk-ik/point_table_ui.png',
    titleEn: 'Point Table & Analytical FK/IK Inspector',
    titleRu: 'Таблица точек и аналитический FK/IK-инспектор',
    descEn: 'E6POS table with analytical A1–A6 IK solver, wrist singularity alerts, and Tool/Base re-referencing.',
    descRu: 'Таблица E6POS с обратной кинематикой A1–A6, контролем сингулярностей и пересчётом Tool/Base.',
    enHref: '/guide/point-synchronizer',
    ruHref: '/ru/guide/point-synchronizer',
  },
  {
    rank: 7,
    tier: 'PRO',
    kind: 'PNG · 1080p',
    url: '/media/v1103/pro/motion-stats/motion_stats_summary.png',
    titleEn: 'Trajectory Path & Cycle Time Stats',
    titleRu: 'Длина траектории и оценка времени цикла',
    descEn: 'Exact path length (8.005 m), cycle time estimate (8.6 s at $OV_PRO=100%), and per-segment breakdown.',
    descRu: 'Точная длина пути (8.005 м), расчёт цикла (8.6 с при $OV_PRO=100%) и таблица по строкам кода.',
    enHref: '/guide/flowchart',
    ruHref: '/ru/guide/flowchart',
  },
  {
    rank: 8,
    tier: 'PRO',
    kind: 'GIF · 12.0s',
    url: '/media/v1103/pro/fieldbus-topology-wvs/fieldbus_topology_wvs.gif',
    titleEn: 'WorkVisual (.wvs) & PLC Tag Ecosystem',
    titleRu: 'WorkVisual (.wvs) и экспорт тегов ПЛК',
    descEn: 'Audits 21 KOP catalogs, PROFINET fieldbus topology, and exports Siemens TIA Portal XML / TwinCAT 3 GVL.',
    descRu: 'Аудит 21 KOP-каталога, топология шин и экспорт тегов в Siemens TIA Portal XML / TwinCAT 3 GVL.',
    enHref: '/guide/wvs-and-vcmx',
    ruHref: '/ru/guide/wvs-and-vcmx',
  },
  {
    rank: 9,
    tier: 'PRO',
    kind: 'PNG · 1080p',
    url: '/media/v1103/pro/kss-migration-and-splines/kss_system_file_guard.png',
    titleEn: 'KSS 8.x → iiQKA.OS2 System File Guard (SS9705)',
    titleRu: 'KSS 8.x → iiQKA.OS2 System File Guard (SS9705)',
    descEn: 'Blocks blind overwrite of $machine.dat / STEU/Mada/* and emits a manual-transfer checklist.',
    descRu: 'Блокирует перезапись $machine.dat / STEU/Mada/* и формирует чек-лист ручного переноса.',
    enHref: '/guide/backup-diff',
    ruHref: '/ru/guide/backup-diff',
  },
  {
    rank: 10,
    tier: 'FREE',
    kind: 'PNG · 1080p',
    url: '/media/v1103/free/support-and-telegram/support_relay_delivery_states.png',
    titleEn: 'Direct Engineering Support (Cloudflare Relay)',
    titleRu: 'Прямая техподдержка (Cloudflare Relay v1.10.3)',
    descEn: 'Live Cloudflare Relay: Online status, Delivered/Failed delivery badges, and 1-click Retry.',
    descRu: 'Живой индикатор Cloudflare Relay: Online, статусы доставки Delivered/Failed и кнопка Retry.',
    enHref: '/guide/support-and-troubleshooting',
    ruHref: '/ru/guide/support-and-troubleshooting',
  },
]
</script>
