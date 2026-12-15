import { defineConfig, type HeadConfig } from 'vitepress'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import fs from 'node:fs'
import path from 'path'

const SITE_URL = 'https://liskinlabs.com'
const ALL_LOCALE_PREFIXES = ['', 'ru', 'de', 'es', 'it', 'tr']

function toCleanRoute(relativePath: string): string {
  const norm = relativePath.replace(/\\/g, '/')
  if (norm === 'index.md') return '/'
  if (norm.endsWith('/index.md')) return `/${norm.slice(0, -'index.md'.length)}`
  return `/${norm.replace(/\.md$/, '')}`
}

function splitLocalePath(relativePath: string): { locale: string; barePath: string } {
  const norm = relativePath.replace(/\\/g, '/')
  for (const loc of ['ru', 'de', 'es', 'it', 'tr']) {
    if (norm === `${loc}/index.md` || norm.startsWith(`${loc}/`)) {
      return { locale: loc, barePath: norm.slice(loc.length + 1) }
    }
  }
  return { locale: 'en', barePath: norm }
}

const HOME_DESCRIPTIONS: Record<string, string> = {
  en: 'KRL Engineering Toolkit is the complete VS Code extension for KUKA KRL (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): 140 commands, static diagnostics, SmartPAD .zip diff, .wvs/.vcmx inspection, and live controller Sync & Compile Gate.',
  ru: 'KRL Engineering Toolkit — инженерная среда для KUKA KRL в Visual Studio Code (KR C2–C5, KSS 5.4–8.7, VSS и iiQKA.OS2 9.0–9.3): 140 команд, статическая диагностика, diff бэкапов .zip, .wvs/.vcmx и живая синхронизация с Compile Gate.',
  de: 'KRL Engineering Toolkit ist die vollständige VS-Code-Erweiterung für KUKA KRL (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): 140 Befehle, statische Diagnose, SmartPAD-.zip-Diff, .wvs/.vcmx-Inspektion und Live-Sync mit Compile Gate.',
  es: 'KRL Engineering Toolkit es la extensión completa de VS Code para KUKA KRL (KR C2–C5, KSS 5.4–8.7, VSS e iiQKA.OS2 9.0–9.3): 140 comandos, diagnóstico estático, diff de backups .zip, .wvs/.vcmx y Sync en vivo.',
  it: 'KRL Engineering Toolkit è l\'estensione VS Code completa per KUKA KRL (KR C2–C5, KSS 5.4–8.7, VSS e iiQKA.OS2 9.0–9.3): 140 comandi, diagnostica statica, diff backup .zip, .wvs/.vcmx e Sync live con Compile Gate.',
  tr: 'KRL Engineering Toolkit, KUKA KRL için kapsamlı VS Code eklentisidir (KR C2–C5, KSS 5.4–8.7, VSS ve iiQKA.OS2 9.0–9.3): 140 komut, statik teşhis, .zip yedek farkı, .wvs/.vcmx incelemesi ve canlı Sync.',
}

const HOME_TITLES: Record<string, string> = {
  en: 'KRL Engineering Toolkit for KUKA — VS Code Extension & IDE Suite',
  ru: 'KRL Engineering Toolkit для KUKA — расширение и IDE в VS Code',
  de: 'KRL Engineering Toolkit für KUKA — VS-Code-Erweiterung & IDE-Suite',
  es: 'KRL Engineering Toolkit para KUKA — Extensión e IDE en VS Code',
  it: 'KRL Engineering Toolkit per KUKA — Estensione e IDE in VS Code',
  tr: 'KUKA için KRL Engineering Toolkit — VS Code Eklentisi ve IDE',
}

const getBase = () => {
  if (process.env.BASE_URL) return process.env.BASE_URL
  if (process.env.CI_PAGES_URL) {
    try {
      const pathname = new URL(process.env.CI_PAGES_URL).pathname
      return pathname.endsWith('/') ? pathname : `${pathname}/`
    } catch {
      return '/'
    }
  }
  return '/'
}

const enCommandSidebar = [
  { text: 'All 140 Commands (Interactive)', link: '/guide/command-reference' },
  { text: 'Quick Actions & Workspace (18)', link: '/guide/commands/quick-actions-workspace' },
  { text: 'Syntax, Safety & Diagnostics (12)', link: '/guide/commands/syntax-safety-diagnostics' },
  { text: 'Fold, Sort & Git KRL (20)', link: '/guide/commands/fold-sort-git' },
  { text: 'Points, Kinematics & CAM (22)', link: '/guide/commands/points-kinematics-cam' },
  { text: 'Backups, Migration & Reports (14)', link: '/guide/commands/backups-migration-reports' },
  { text: 'Live VRC, Sync & Compile Gate (16)', link: '/guide/commands/live-controller' },
  { text: 'External Tools (.wvs/.vcmx/PLC) (7)', link: '/guide/commands/external-tools' },
  { text: 'EKI, RSI & VKRC (8)', link: '/guide/commands/eki-rsi-vkrc' },
  { text: 'MCP AI Bridge (2)', link: '/guide/commands/mcp-bridge' },
  { text: 'Licensing, Air-Gap & Support (21)', link: '/guide/commands/licensing-support' },
  { text: 'Hidden, Removed & Portal-Only (8)', link: '/guide/commands/hidden-portal-commands' },
]

const ruCommandSidebar = [
  { text: 'Все 140 команд (Интерактивно)', link: '/ru/guide/command-reference' },
  { text: 'Быстрые действия и среда (18)', link: '/ru/guide/commands/quick-actions-workspace' },
  { text: 'Синтаксис и диагностика (12)', link: '/ru/guide/commands/syntax-safety-diagnostics' },
  { text: 'Сворачивание, сортировка и Git (20)', link: '/ru/guide/commands/fold-sort-git' },
  { text: 'Точки, кинематика и CAM (22)', link: '/ru/guide/commands/points-kinematics-cam' },
  { text: 'Бэкапы, миграция и отчёты (14)', link: '/ru/guide/commands/backups-migration-reports' },
  { text: 'Онлайн KRC, Sync и Compile Gate (16)', link: '/ru/guide/commands/live-controller' },
  { text: 'Внешние интеграции (.wvs/.vcmx/PLC) (7)', link: '/ru/guide/commands/external-tools' },
  { text: 'EKI, RSI и VKRC (8)', link: '/ru/guide/commands/eki-rsi-vkrc' },
  { text: 'Мост MCP для ИИ (2)', link: '/ru/guide/commands/mcp-bridge' },
  { text: 'Лицензии, Air-Gap и поддержка (21)', link: '/ru/guide/commands/licensing-support' },
  { text: 'Скрытые и Portal-Only команды (8)', link: '/ru/guide/commands/hidden-portal-commands' },
]

export default defineConfig({
  title: 'KRL Engineering Toolkit',
  appearance: 'dark',
  base: getBase(),
  outDir: '../public',
  srcExclude: ['audit/**', 'internal-media-briefs/**', 'commands/**', 'legal/**', 'IIQKA_*.md'],
  sitemap: {
    hostname: SITE_URL,
  },
  transformHead({ pageData }) {
    const heads: HeadConfig[] = []
    const rel = pageData.relativePath.replace(/\\/g, '/')
    const cleanRoute = toCleanRoute(rel)
    const canonicalUrl = `${SITE_URL}${cleanRoute}`
    const { locale, barePath } = splitLocalePath(rel)
    const isHome = barePath === 'index.md'

    const pageTitle = isHome
      ? (HOME_TITLES[locale] || HOME_TITLES.en)
      : (pageData.title ? `${pageData.title} | KRL Engineering Toolkit` : HOME_TITLES[locale] || HOME_TITLES.en)
    const pageDesc = isHome
      ? (HOME_DESCRIPTIONS[locale] || HOME_DESCRIPTIONS.en)
      : (pageData.description || HOME_DESCRIPTIONS[locale] || HOME_DESCRIPTIONS.en)

    heads.push(['link', { rel: 'canonical', href: canonicalUrl }])
    heads.push(['meta', { property: 'og:url', content: canonicalUrl }])
    heads.push(['meta', { property: 'og:title', content: pageTitle }])
    heads.push(['meta', { property: 'og:description', content: pageDesc }])
    heads.push(['meta', { name: 'twitter:title', content: pageTitle }])
    heads.push(['meta', { name: 'twitter:description', content: pageDesc }])

    // Emit hreflang alternates for every existing localized version of this route
    const enExists = fs.existsSync(path.resolve(__dirname, '..', barePath))
    for (const loc of ALL_LOCALE_PREFIXES) {
      const targetRel = loc ? `${loc}/${barePath}` : barePath
      if (fs.existsSync(path.resolve(__dirname, '..', targetRel))) {
        heads.push([
          'link',
          {
            rel: 'alternate',
            hreflang: loc || 'en',
            href: `${SITE_URL}${toCleanRoute(targetRel)}`,
          },
        ])
      }
    }
    if (enExists) {
      heads.push([
        'link',
        {
          rel: 'alternate',
          hreflang: 'x-default',
          href: `${SITE_URL}${toCleanRoute(barePath)}`,
        },
      ])
    }

    if (isHome) {
      const softwareLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'KRL Engineering Toolkit for KUKA',
        alternateName: 'kuka-krl-extension',
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: 'Industrial Robotics IDE Extension',
        operatingSystem: 'Windows, macOS, Linux (Visual Studio Code)',
        softwareVersion: '1.10.6',
        url: canonicalUrl,
        downloadUrl: 'https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension',
        installUrl: 'https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension',
        image: `${SITE_URL}/media/v1103/pro/kuka-live-bridge/live_dashboard.png`,
        description: pageDesc,
        inLanguage: ['en', 'ru', 'de', 'es', 'it', 'tr'],
        author: {
          '@type': 'Organization',
          name: 'Liskin Labs',
          url: SITE_URL,
          email: 'info@liskinlabs.com',
        },
        offers: [
          {
            '@type': 'Offer',
            name: 'Community Edition (Free)',
            price: '0',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: 'Engineer Pro (Monthly)',
            price: '19',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: 'Engineer Pro (Annual)',
            price: '149',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: 'Engineer Pro (Lifetime)',
            price: '699',
            priceCurrency: 'USD',
          },
        ],
        featureList: [
          '140 commands and 55 engineering workflows for KUKA KRL in Visual Studio Code',
          'Full support for KR C2, KR C4, KR C5, KSS 5.4-8.7, VSS (VKRC), and iiQKA.OS2 9.0-9.3',
          'Static AST safety diagnostics, Error Lens, Safety Lens, and PB15142 Tech ILF Bounds Linter',
          'Zero-unpack SmartPAD .zip/.ibz archive explorer with Completeness Score (PASS/WARN) and 6D backup delta diff',
          'Live controller bridge (iiQKA.OS2 gRPC, OfficeLite WCF, KUKAVARPROXY) with Two-Way Diff Sync, SPOC lock, SHA-256 readback, and KSS Compile Gate',
          'WorkVisual (.wvs) fieldbus & KOP inspection, .vcmx workcell deadlock validator (VCMX001-004), and TIA Portal / TwinCAT 3 PLC tag export',
          'Air-Gap Ed25519 .lic offline licensing and local Model Context Protocol (MCP) AI bridge',
        ],
      }

      const faqEntries = locale === 'ru'
        ? [
            {
              q: 'Какое лучшее расширение VS Code для программирования роботов KUKA на языке KRL?',
              a: 'KRL Engineering Toolkit от Liskin Labs (LiskinLabs.kuka-krl-extension) — полноценная инженерная IDE для KUKA KRL в VS Code. В отличие от простых подсветок синтаксиса, оно включает 140 команд: AST-анализ безопасности и Vorlaufstopp, линтер границ ILF PB15142, инспектор .zip бэкапов без распаковки, миграцию на iiQKA.OS2 с защитой SS9705, разбор .wvs/.vcmx и живое подключение к контроллеру.',
            },
            {
              q: 'Какие контроллеры KUKA и версии KSS поддерживаются в VS Code?',
              a: 'Поддерживаются контроллеры KUKA KR C2, KR C4, KR C5 (включая KR C5 micro и KR C5-2), операционные системы KSS 5.4–8.7, VSS (VKRC) и iiQKA.OS2 9.0–9.3, а также локальный виртуальный контроллер VRC и OfficeLite.',
            },
            {
              q: 'Работает ли расширение без интернета в закрытых цеховых сетях?',
              a: 'Да. Весь статический анализ, форматирование, разбор .zip/.wvs/.vcmx и экспорт работают 100% локально без облака. Для цеховых ПК без доступа в интернет предусмотрена офлайн-активация Air-Gap через файлы .lic с подписью Ed25519.',
            },
            {
              q: 'Есть ли бесплатная версия для редактора KRL в VS Code?',
              a: 'Да. Бесплатная редакция Community включает 61 активную команду: подсветку KRL, IntelliSense по системным переменным KSS, навигацию F12/References, Error Lens, линтер PB15142, 6D-калькулятор фреймов, фолдинг, запрос B2B-счёта Dodo и локальный MCP-конфиг. При первой установке автоматически запускается 14-дневный Pro Trial (все 71 Pro-инструмента без привязки карты, с автоматическим возвратом в Free на 15-й день).',
            },
          ]
        : [
            {
              q: 'What is the best VS Code extension for KUKA KRL robot programming?',
              a: 'KRL Engineering Toolkit by Liskin Labs (LiskinLabs.kuka-krl-extension) turns Visual Studio Code into a full industrial IDE for KUKA KRL with 140 commands: AST safety linting (Advance Run, BRAKE, PB15142 ILF bounds), zero-unpack SmartPAD .zip backup diff, SS9705 KSS-to-iiQKA migration, .wvs/.vcmx analysis, analytical FK/IK point tables, and live controller telemetry with KSS Compile Gate.',
            },
            {
              q: 'Which KUKA controllers and KSS versions are supported in VS Code?',
              a: 'It supports KUKA KR C2, KR C4, and KR C5 (including KR C5 micro and KR C5-2) running KSS 5.4–8.7, VSS (VKRC), and iiQKA.OS2 9.0–9.3, plus local virtual controllers (iiQKA.OS2 VRC and OfficeLite).',
            },
            {
              q: 'Does KRL Engineering Toolkit work completely offline in air-gapped plants?',
              a: 'Yes. Static KRL analysis, diagnostics, .zip/.wvs/.vcmx parsing, and code refactoring run 100% locally with zero cloud telemetry. Isolated OT workstations can activate Pro offline using deterministic Ed25519 .lic files.',
            },
            {
              q: 'Is there a free VS Code extension for KUKA KRL?',
              a: 'Yes. The free Community edition includes 61 active commands: KRL syntax highlighting, KSS system variable IntelliSense, Go to Definition, Error Lens, PB15142 Tech ILF linter, ;FOLD tools, 6D Frame Calculator, Git line history, and Dodo B2B quote requests. Fresh installations also include an automatic card-free 14-day Pro Trial of all 71 Pro tools that automatically returns to Free on day 15.',
            },
          ]

      const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqEntries.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      }

      const orgLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Liskin Labs',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        email: 'info@liskinlabs.com',
        sameAs: [
          'https://github.com/LiskinLabs/kuka-krl-extension',
          'https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension',
          'https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension',
        ],
      }

      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(orgLd)])
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(softwareLd)])
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(faqLd)])
    } else {
      const articleLd = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: pageTitle,
        description: pageDesc,
        url: canonicalUrl,
        inLanguage: locale,
        proficiencyLevel: 'Expert',
        dependencies: 'Visual Studio Code, KUKA KRL',
        author: { '@type': 'Organization', name: 'Liskin Labs', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'Liskin Labs', url: SITE_URL },
      }
      const docsRootUrl = `${SITE_URL}${locale === 'en' ? '/guide/' : `/${locale}/guide/`}`
      const breadcrumbLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${locale === 'en' ? '/' : `/${locale}/`}` },
          { '@type': 'ListItem', position: 2, name: 'Documentation', item: docsRootUrl },
          { '@type': 'ListItem', position: 3, name: pageData.title || cleanRoute, item: canonicalUrl },
        ],
      }
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(articleLd)])
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(breadcrumbLd)])
    }

    return heads
  },
  head: [
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['script', {}, `try{var vp=localStorage.getItem('vitepress-theme-appearance');var krl=localStorage.getItem('krl-color-scheme');var s=(vp==='light'||vp==='dark')?vp:(krl==='light'||krl==='dark'?krl:null);if(s){localStorage.setItem('krl-color-scheme',s);localStorage.setItem('vitepress-theme-appearance',s);var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;document.documentElement.classList.toggle('dark',s==='dark');}}catch(e){}`],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo.png' }],
    ['link', { rel: 'alternate', type: 'text/plain', title: 'LLMs Context (llms.txt)', href: `${SITE_URL}/llms.txt` }],
    ['meta', { name: 'theme-color', content: '#FF5E00' }],
    ['meta', { name: 'keywords', content: 'VS Code KUKA KRL, KRL Engineering Toolkit, KUKA KRL extension, KRC2, KRC4, KRC5, KSS 8.7, iiQKA.OS2, WorkVisual, VCMX, Live Monitor, MCP' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/media/v1103/pro/kuka-live-bridge/live_dashboard.png` }],
    ['meta', { property: 'og:site_name', content: 'KRL Engineering Toolkit' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/media/v1103/pro/kuka-live-bridge/live_dashboard.png` }],
  ],
  vite: {
    css: {
      postcss: {
        plugins: [
          tailwindcss({
            content: [
              path.resolve(__dirname, '../*.md'),
              path.resolve(__dirname, '../guide/**/*.md'),
              path.resolve(__dirname, '../ru/**/*.md'),
              path.resolve(__dirname, '../tr/**/*.md'),
              path.resolve(__dirname, '../de/**/*.md'),
              path.resolve(__dirname, '../es/**/*.md'),
              path.resolve(__dirname, '../it/**/*.md'),
              path.resolve(__dirname, './**/*.{vue,ts,js}'),
            ],
            darkMode: 'class',
            theme: {
              extend: {
                colors: {
                  'kuka-orange': '#FF5E00',
                  'kuka-dark': '#0D0F12',
                  'kuka-darker': '#0A0C0F',
                  'kuka-gray': '#13161B',
                  'kuka-border': '#262B33',
                },
                fontFamily: {
                  sans: ['Inter', 'IBM Plex Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                  mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
                },
              },
            },
          }),
          autoprefixer(),
        ],
      },
    },
  },
  themeConfig: {
    logo: { light: '/sim/logo-light.svg', dark: '/sim/logo-dark.svg', alt: 'Liskin Labs' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/LiskinLabs/kuka-krl-extension' },
    ],
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        locales: {
          ru: {
            translations: {
              button: { buttonText: 'Поиск (Ctrl+K)', buttonAriaLabel: 'Поиск по документации' },
              modal: {
                noResultsText: 'Ничего не найдено по запросу',
                resetButtonTitle: 'Сбросить поиск',
                footer: { selectText: 'выбрать', navigateText: 'навигация', closeText: 'закрыть' },
              },
            },
          },
        },
      },
    },
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      description: 'Engineering toolkit for KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): 140 commands, 55 workflows, SmartPAD backup diff, .wvs/.vcmx inspection, and live telemetry.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Docs', link: '/guide/' },
          { text: 'Commands', link: '/guide/command-reference' },
          { text: 'Showcase', link: '/guide/media-gallery' },
          { text: 'Changelog', link: '/guide/changelog' },
          { text: 'Buy Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Den&singlePage=true&showDiscounts=true' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' },
        ],
        sidebar: [
          {
            text: 'Getting Started',
            items: [
              { text: 'Introduction', link: '/guide/' },
              { text: 'VS Code for KUKA KRL (Guide & Comparison)', link: '/guide/vs-code-for-kuka-krl' },
              { text: 'Installation & Air-Gap Setup', link: '/guide/installation' },
              { text: 'Safety & Architecture', link: '/guide/safety-and-architecture' },
            ],
          },
          {
            text: 'Engineering Workflows (v1.10.6)',
            items: [
              { text: 'Diagnostics, Error Lens & PB15142', link: '/guide/diagnostics' },
              { text: 'Live Controller, Sync & Compile Gate', link: '/guide/scada-live-monitor' },
              { text: 'Backups .ZIP, Diff & SS9705 Migration', link: '/guide/backup-diff' },
              { text: 'Points, FK/IK & SVD Calibration', link: '/guide/point-synchronizer' },
              { text: 'Flowchart, Motion Stats & Git KRL', link: '/guide/flowchart' },
              { text: 'WorkVisual (.wvs), .vcmx & PLC Tags', link: '/guide/wvs-and-vcmx' },
              { text: 'EKI, KUKA.RSI, G-Code & VKRC', link: '/guide/rsi-and-cam' },
              { text: 'MCP AI Copilot Bridge', link: '/guide/mcp-ai-copilot' },
              { text: 'Support Relay & Troubleshooting', link: '/guide/support-and-troubleshooting' },
            ],
          },
          {
            text: 'Command Reference (140)',
            collapsed: false,
            items: enCommandSidebar,
          },
          {
            text: 'Showcase & Releases',
            items: [
              { text: 'Media Gallery (55 Suites / 192 Assets)', link: '/guide/media-gallery' },
              { text: 'Changelog (v1.9.32 → v1.10.6)', link: '/guide/changelog' },
              { text: 'Full Features Wiki', link: '/guide/features' },
              { text: 'Community Features (Free)', link: '/guide/community-features' },
              { text: 'Pro & Industrial Features', link: '/guide/pro-features' },
              { text: 'Dead-Code & Unused Cleanup', link: '/guide/dead-code' },
              { text: 'Real-Time Inlay Hints', link: '/guide/inlay-hints' },
            ],
          },
        ],
        footer: {
          message: 'Licensed under Proprietary EULA. Independent tool by Liskin Labs; not affiliated with KUKA AG. KUKA, KUKA.Sim and KRL are trademarks of KUKA Roboter GmbH. Offline engineering aids do not replace controller-side safety validation. Contact: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)',
        },
      },
    },
    ru: {
      label: 'Русский',
      lang: 'ru',
      link: '/ru/',
      description: 'Инженерная среда для KUKA KRL в VS Code (KR C2–C5, KSS 5.4–8.7, VSS и iiQKA.OS2 9.0–9.3): 140 команд, 55 сценариев, diff бэкапов SmartPAD, .wvs/.vcmx и телеметрия контроллера.',
      themeConfig: {
        nav: [
          { text: 'Главная', link: '/ru/' },
          { text: 'Доки', link: '/ru/guide/' },
          { text: 'Команды', link: '/ru/guide/command-reference' },
          { text: 'Витрина', link: '/ru/guide/media-gallery' },
          { text: 'Релизы', link: '/ru/guide/changelog' },
          { text: 'Купить Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dru&singlePage=true&showDiscounts=true' },
          { text: 'Портал', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' },
        ],
        sidebar: [
          {
            text: 'С чего начать',
            items: [
              { text: 'Введение', link: '/ru/guide/' },
              { text: 'VS Code для KUKA KRL (Гайд и сравнение)', link: '/ru/guide/vs-code-for-kuka-krl' },
              { text: 'Установка и Air-Gap активация', link: '/ru/guide/installation' },
              { text: 'Безопасность и архитектура', link: '/ru/guide/safety-and-architecture' },
            ],
          },
          {
            text: 'Инженерные комплексы v1.10.6',
            items: [
              { text: 'Диагностика, Error Lens и PB15142', link: '/ru/guide/diagnostics' },
              { text: 'Онлайн-монитор, Sync и Compile Gate', link: '/ru/guide/scada-live-monitor' },
              { text: 'Бэкапы .ZIP, Diff и миграция SS9705', link: '/ru/guide/backup-diff' },
              { text: 'Точки, FK/IK и SVD-калибровка', link: '/ru/guide/point-synchronizer' },
              { text: 'Блок-схема, Motion Stats и Git KRL', link: '/ru/guide/flowchart' },
              { text: 'WorkVisual (.wvs), .vcmx и теги ПЛК', link: '/ru/guide/wvs-and-vcmx' },
              { text: 'EKI, KUKA.RSI, G-Code и VKRC', link: '/ru/guide/rsi-and-cam' },
              { text: 'Мост MCP для ИИ-ассистентов', link: '/ru/guide/mcp-ai-copilot' },
              { text: 'Поддержка (Relay) и устранение сбоев', link: '/ru/guide/support-and-troubleshooting' },
            ],
          },
          {
            text: 'Справочник команд (140)',
            collapsed: false,
            items: ruCommandSidebar,
          },
          {
            text: 'Витрина и релизы',
            items: [
              { text: 'Медиа-галерея (55 сценариев / 192 файла)', link: '/ru/guide/media-gallery' },
              { text: 'История версий (v1.9.32 → v1.10.6)', link: '/ru/guide/changelog' },
              { text: 'Полная энциклопедия функций', link: '/ru/guide/features' },
              { text: 'Бесплатные функции (Community)', link: '/ru/guide/community-features' },
              { text: 'Промышленные Pro-функции', link: '/ru/guide/pro-features' },
              { text: 'Анализ неиспользуемого кода', link: '/ru/guide/dead-code' },
              { text: 'Инлайн-подсказки сигналов', link: '/ru/guide/inlay-hints' },
            ],
          },
        ],
        footer: {
          message: 'Проприетарная лицензия (EULA). Независимая разработка Liskin Labs; не аффилировано с KUKA AG. KUKA, KUKA.Sim и KRL — товарные знаки KUKA Roboter GmbH. Инженерные офлайн-инструменты не заменяют проверку безопасности на контроллере. Связь: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)',
        },
      },
    },
    tr: {
      label: 'Türkçe',
      lang: 'tr',
      link: '/tr/',
      description: 'VS Code için KUKA KRL mühendislik ortamı (KR C2–C5, KSS 5.4–8.7, VSS ve iiQKA.OS2 9.0–9.3): 140 komut, statik analiz, SmartPAD yedek diff, .wvs/.vcmx inceleme ve canlı telemetri.',
      themeConfig: {
        nav: [
          { text: 'Ana Sayfa', link: '/tr/' },
          { text: 'Komutlar (140)', link: '/tr/guide/command-reference' },
          { text: 'Medya Galerisi', link: '/tr/guide/media-gallery' },
          { text: 'Canlı Monitör', link: '/tr/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/tr/guide/features' },
          { text: 'Pro Al', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dtr&singlePage=true&showDiscounts=true' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' },
        ],
        sidebar: [
          {
            text: 'Başlangıç',
            items: [
              { text: 'Giriş (v1.10.6)', link: '/tr/guide/' },
              { text: 'Kurulum ve Ayarlar', link: '/tr/guide/installation' },
              { text: 'Tüm 140 Komut ve Medya', link: '/tr/guide/command-reference' },
              { text: 'Medya Galerisi (192 Dosya)', link: '/tr/guide/media-gallery' },
              { text: 'English Documentation Hub', link: '/guide/' },
            ],
          },
          {
            text: 'v1.10.6 Mühendislik Paketleri',
            items: [
              { text: 'Canlı Kontrolör İzleyici ve Telemetri', link: '/tr/guide/scada-live-monitor' },
              { text: 'Nokta Tablosu ve .DAT Senkronizasyonu', link: '/tr/guide/point-synchronizer' },
              { text: 'WorkVisual ve KUKA.Sim (VCMX)', link: '/tr/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI Gerçek Zamanlı ve CAM İçe Aktarıcı', link: '/tr/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) Yapay Zeka', link: '/tr/guide/mcp-ai-copilot' },
            ],
          },
          {
            text: 'Özellikler Wiki',
            items: [
              { text: 'Tüm Özellikler Listesi', link: '/tr/guide/features' },
              { text: 'Ücretsiz Topluluk Özellikleri', link: '/tr/guide/community-features' },
              { text: 'Pro ve Endüstriyel Özellikler', link: '/tr/guide/pro-features' },
            ],
          },
          {
            text: 'Pro Derinlemesine İncelemeler',
            items: [
              { text: 'Etkileşimli Akış Şeması', link: '/tr/guide/flowchart' },
              { text: 'Endüstriyel Güvenlik ve Teşhisler', link: '/tr/guide/diagnostics' },
              { text: 'Kullanılmayan Kod Analizi', link: '/tr/guide/dead-code' },
              { text: 'KRC Yedekleme Farkı ve Delta Denetçisi', link: '/tr/guide/backup-diff' },
              { text: 'Donanım Sinyali İpuçları (Inlay Hints)', link: '/tr/guide/inlay-hints' },
            ],
          },
        ],
        footer: {
          message: 'Özel EULA altında lisanslanmıştır. Liskin Labs bağımsız geliştirme; KUKA AG ile bağlantılı değildir. KUKA, KUKA.Sim ve KRL, KUKA Roboter GmbH tarafından tescillenmiş ticari markalardır. Mühendislik araçları denetleyici tarafındaki güvenlik doğrulamasının yerini almaz. İletişim: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)',
        },
      },
    },
    de: {
      label: 'Deutsch',
      lang: 'de',
      link: '/de/',
      description: 'Engineering-Umgebung für KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): 140 Befehle, statische Analyse, SmartPAD-Backup-Diff, .wvs/.vcmx-Inspektion und Live-Telemetrie.',
      themeConfig: {
        nav: [
          { text: 'Startseite', link: '/de/' },
          { text: 'Befehle (140)', link: '/de/guide/command-reference' },
          { text: 'Mediengalerie', link: '/de/guide/media-gallery' },
          { text: 'Live Monitor', link: '/de/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/de/guide/features' },
          { text: 'Pro kaufen', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dde&singlePage=true&showDiscounts=true' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' },
        ],
        sidebar: [
          {
            text: 'Erste Schritte',
            items: [
              { text: 'Einführung (v1.10.6)', link: '/de/guide/' },
              { text: 'Installation & Einrichtung', link: '/de/guide/installation' },
              { text: 'Alle 140 Befehle & Medien', link: '/de/guide/command-reference' },
              { text: 'Mediengalerie (192 Dateien)', link: '/de/guide/media-gallery' },
              { text: 'English Documentation Hub', link: '/guide/' },
            ],
          },
          {
            text: 'v1.10.6 Engineering Suites',
            items: [
              { text: 'Live Controller Monitor & Telemetrie', link: '/de/guide/scada-live-monitor' },
              { text: 'Punkttabelle & .DAT-Synchronisation', link: '/de/guide/point-synchronizer' },
              { text: 'WorkVisual & KUKA.Sim (VCMX)', link: '/de/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI Echtzeit & CAM-Importer', link: '/de/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) KI', link: '/de/guide/mcp-ai-copilot' },
            ],
          },
          {
            text: 'Features Wiki',
            items: [
              { text: 'Vollständige Funktionsübersicht', link: '/de/guide/features' },
              { text: 'Community-Funktionen (Kostenlos)', link: '/de/guide/community-features' },
              { text: 'Pro & Industrielle Funktionen', link: '/de/guide/pro-features' },
            ],
          },
          {
            text: 'Pro Detailansichten',
            items: [
              { text: 'Interaktiver Ablaufplan', link: '/de/guide/flowchart' },
              { text: 'Industrielle Diagnose & Sicherheit', link: '/de/guide/diagnostics' },
              { text: 'Totcode-Analyse', link: '/de/guide/dead-code' },
              { text: 'KRC Backup-Diff & Delta-Inspektor', link: '/de/guide/backup-diff' },
              { text: 'Echtzeit-Inlay-Hints', link: '/de/guide/inlay-hints' },
            ],
          },
        ],
        footer: {
          message: 'Proprietäre EULA-Lizenz. Unabhängige Entwicklung von Liskin Labs; nicht mit der KUKA AG verbunden. KUKA, KUKA.Sim und KRL sind Marken der KUKA Roboter GmbH. Offline-Engineering-Werkzeuge ersetzen keine sicherheitsgerichtete Prüfung auf der Steuerung. Kontakt: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)',
        },
      },
    },
    es: {
      label: 'Español',
      lang: 'es',
      link: '/es/',
      description: 'Entorno de ingeniería para KUKA KRL en VS Code (KR C2–C5, KSS 5.4–8.7, VSS e iiQKA.OS2 9.0–9.3): 140 comandos, análisis estático, diff de backups SmartPAD, inspección .wvs/.vcmx y telemetría en vivo.',
      themeConfig: {
        nav: [
          { text: 'Inicio', link: '/es/' },
          { text: 'Comandos (140)', link: '/es/guide/command-reference' },
          { text: 'Galería Media', link: '/es/guide/media-gallery' },
          { text: 'Monitor', link: '/es/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/es/guide/features' },
          { text: 'Comprar Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Des&singlePage=true&showDiscounts=true' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' },
        ],
        sidebar: [
          {
            text: 'Primeros Pasos',
            items: [
              { text: 'Introducción (v1.10.6)', link: '/es/guide/' },
              { text: 'Instalación y Configuración', link: '/es/guide/installation' },
              { text: 'Todos los 140 Comandos', link: '/es/guide/command-reference' },
              { text: 'Galería Multimedia (192)', link: '/es/guide/media-gallery' },
              { text: 'English Documentation Hub', link: '/guide/' },
            ],
          },
          {
            text: 'v1.10.6 Suites de Ingeniería',
            items: [
              { text: 'Monitor en Vivo y Telemetría', link: '/es/guide/scada-live-monitor' },
              { text: 'Tabla de Puntos y Sincronizador .DAT', link: '/es/guide/point-synchronizer' },
              { text: 'WorkVisual y KUKA.Sim (VCMX)', link: '/es/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI en Tiempo Real e Importador CAM', link: '/es/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) IA', link: '/es/guide/mcp-ai-copilot' },
            ],
          },
          {
            text: 'Wiki de Funciones',
            items: [
              { text: 'Catálogo Completo de Funciones', link: '/es/guide/features' },
              { text: 'Funciones Community (Gratis)', link: '/es/guide/community-features' },
              { text: 'Funciones Pro e Industriales', link: '/es/guide/pro-features' },
            ],
          },
          {
            text: 'Análisis Detallado Pro',
            items: [
              { text: 'Diagrama de Flujo Interactivo', link: '/es/guide/flowchart' },
              { text: 'Diagnóstico de Seguridad Industrial', link: '/es/guide/diagnostics' },
              { text: 'Análisis de Código Muerto', link: '/es/guide/dead-code' },
              { text: 'Diferencias de Backup KRC y Delta', link: '/es/guide/backup-diff' },
              { text: 'Pistas de Señales Inlay Hints', link: '/es/guide/inlay-hints' },
            ],
          },
        ],
        footer: {
          message: 'Licenciado bajo EULA propietaria. Desarrollo independiente de Liskin Labs; no afiliado a KUKA AG. KUKA, KUKA.Sim y KRL son marcas de KUKA Roboter GmbH. Las herramientas de ingeniería offline no sustituyen la validación de seguridad en el controlador. Contacto: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)',
        },
      },
    },
    it: {
      label: 'Italiano',
      lang: 'it',
      link: '/it/',
      description: 'Ambiente di ingegneria per KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS e iiQKA.OS2 9.0–9.3): 140 comandi, analisi statica, diff backup SmartPAD, ispezione .wvs/.vcmx e telemetria live.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/it/' },
          { text: 'Comandi (140)', link: '/it/guide/command-reference' },
          { text: 'Galleria Media', link: '/it/guide/media-gallery' },
          { text: 'Live Monitor', link: '/it/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/it/guide/features' },
          { text: 'Acquista Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dit&singlePage=true&showDiscounts=true' },
          { text: 'Portale', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' },
        ],
        sidebar: [
          {
            text: 'Guida Introduttiva',
            items: [
              { text: 'Introduzione (v1.10.6)', link: '/it/guide/' },
              { text: 'Installazione e Configurazione', link: '/it/guide/installation' },
              { text: 'Tutti i 140 Comandi e Media', link: '/it/guide/command-reference' },
              { text: 'Galleria Media (192 File)', link: '/it/guide/media-gallery' },
              { text: 'English Documentation Hub', link: '/guide/' },
            ],
          },
          {
            text: 'v1.10.6 Suite Ingegneristiche',
            items: [
              { text: 'Live Monitor e Telemetria', link: '/it/guide/scada-live-monitor' },
              { text: 'Tabella Punti e Sincronizzatore .DAT', link: '/it/guide/point-synchronizer' },
              { text: 'WorkVisual e KUKA.Sim (VCMX)', link: '/it/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI in Tempo Reale e Importatore CAM', link: '/it/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) IA', link: '/it/guide/mcp-ai-copilot' },
            ],
          },
          {
            text: 'Wiki Funzioni',
            items: [
              { text: 'Indice Completo Funzionalità', link: '/it/guide/features' },
              { text: 'Funzioni Community (Gratis)', link: '/it/guide/community-features' },
              { text: 'Funzioni Pro e Industriali', link: '/it/guide/pro-features' },
            ],
          },
          {
            text: 'Approfondimenti Pro',
            items: [
              { text: 'Diagramma di Flusso Interattivo', link: '/it/guide/flowchart' },
              { text: 'Diagnostica e Sicurezza Industriale', link: '/it/guide/diagnostics' },
              { text: 'Analisi Codice Morto', link: '/it/guide/dead-code' },
              { text: 'Differenze Backup KRC e Ispettore Delta', link: '/it/guide/backup-diff' },
              { text: 'Suggerimenti Segnali Inlay Hints', link: '/it/guide/inlay-hints' },
            ],
          },
        ],
        footer: {
          message: 'Licenza proprietaria EULA. Sviluppo indipendente di Liskin Labs; non affiliato a KUKA AG. KUKA, KUKA.Sim e KRL sono marchi di KUKA Roboter GmbH. Gli strumenti di ingegneria offline non sostituiscono la validazione di sicurezza sul controllore. Contatti: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)',
        },
      },
    },
  },
})
