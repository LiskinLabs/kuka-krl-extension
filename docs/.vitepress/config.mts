import { defineConfig } from 'vitepress'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import path from 'path'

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

export default defineConfig({
  title: "KRL Engineering Toolkit",
  appearance: 'dark',
  base: getBase(),
  outDir: '../public',
  srcExclude: ['audit/**', 'internal-media-briefs/**', 'commands/**', 'legal/**', 'IIQKA_*.md'],
  head: [
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['script', {}, `try{var s=localStorage.getItem('krl-color-scheme');if(s==='light'||s==='dark'){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;document.documentElement.classList.toggle('dark',s==='dark');}}catch(e){}`],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo-original.png' }],
    ['meta', { name: 'theme-color', content: '#FF5E00' }],
    ['meta', { name: 'keywords', content: 'KRL, KRC2, KRC4, KRC5, Robot, Robotics, Industrial Automation, WorkVisual, VS Code, Live Monitor, MCP' }],
    ['meta', { property: 'og:title', content: 'KRL Engineering Toolkit — Industrial Robotics IDE Suite' }],
    ['meta', { property: 'og:description', content: 'Engineering toolkit for KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): static diagnostics, SmartPAD backup diff, .wvs/.vcmx inspection, and live controller telemetry.' }],
    ['meta', { property: 'og:image', content: 'https://liskinlabs.com/logo-original.png' }],
    ['meta', { property: 'og:site_name', content: 'KRL Engineering Toolkit' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: 'KRL Engineering Toolkit — Industrial Robotics IDE Suite' }],
    ['meta', { name: 'twitter:description', content: 'Engineering toolkit for KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): static diagnostics, SmartPAD backup diff, .wvs/.vcmx inspection, and live controller telemetry.' }],
    ['meta', { name: 'twitter:image', content: 'https://liskinlabs.com/logo-original.png' }]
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
              path.resolve(__dirname, './**/*.{vue,ts,js}')
            ],
            darkMode: 'class',
            theme: {
              extend: {
                colors: {
                  'kuka-orange': '#FF5E00',
                  'kuka-dark': '#0D0F12',
                  'kuka-darker': '#0A0C0F',
                  'kuka-gray': '#13161B',
                  'kuka-border': '#262B33'
                },
                fontFamily: {
                  sans: ['Inter', 'IBM Plex Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                  mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
                }
              }
            }
          }),
          autoprefixer()
        ]
      }
    }
  },
  themeConfig: {
    logo: { light: '/sim/logo-light.svg', dark: '/sim/logo-dark.svg', alt: 'Liskin Labs' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/LiskinLabs/kuka-krl-extension' }
    ],
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      description: "Engineering toolkit for KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): static diagnostics, SmartPAD backup diff, .wvs/.vcmx inspection, and live telemetry.",
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Commands', link: '/guide/command-reference' },
          { text: 'Live Monitor', link: '/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/guide/features' },
          { text: 'Free', link: '/guide/community-features' },
          { text: 'Pro', link: '/guide/pro-features' },
          { text: 'Buy Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Den&singlePage=true&showDiscounts=true&discountCode=LAUNCH30' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' }
        ],
        sidebar: [
          {
            text: 'Getting Started',
            items: [
              { text: 'Installation & Setup', link: '/guide/installation' },
              { text: 'All 137 Commands & Media', link: '/guide/command-reference' }
            ]
          },
          {
            text: 'v1.9.33 Engineering Suites',
            items: [
              { text: 'Live Controller Monitor & Telemetry', link: '/guide/scada-live-monitor' },
              { text: 'Point Table & .DAT Synchronizer', link: '/guide/point-synchronizer' },
              { text: 'WorkVisual & KUKA.Sim (VCMX)', link: '/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI Real-Time & CAM Importer', link: '/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) Bridge', link: '/guide/mcp-ai-copilot' }
            ]
          },
          {
            text: 'Features Wiki',
            items: [
              { text: 'Full Features Wiki', link: '/guide/features' },
              { text: 'Community Features (Free)', link: '/guide/community-features' },
              { text: 'Pro & Industrial Features', link: '/guide/pro-features' }
            ]
          },
          {
            text: 'Pro Deep-Dives',
            items: [
              { text: 'Interactive Flowchart', link: '/guide/flowchart' },
              { text: 'Industrial Diagnostics & Safety', link: '/guide/diagnostics' },
              { text: 'Dead-Code Analysis', link: '/guide/dead-code' },
              { text: 'KRC Backup Diff & Delta Inspector', link: '/guide/backup-diff' },
              { text: 'Real-time Inlay Hints', link: '/guide/inlay-hints' }
            ]
          }
        ],
        footer: {
          message: 'Licensed under Proprietary EULA. Independent tool by Liskin Labs; not affiliated with KUKA AG. KUKA, KUKA.Sim and KRL are trademarks of KUKA Roboter GmbH. Offline engineering aids do not replace controller-side safety validation. Contact: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)'
        }
      }
    },
    ru: {
      label: 'Русский',
      lang: 'ru',
      link: '/ru/',
      description: "Инженерная среда для KUKA KRL в VS Code (KR C2–C5, KSS 5.4–8.7, VSS и iiQKA.OS2 9.0–9.3): статический анализ кода, diff бэкапов SmartPAD, разбор .wvs/.vcmx и телеметрия контроллера.",
      themeConfig: {
        nav: [
          { text: 'Главная', link: '/ru/' },
          { text: 'Команды', link: '/ru/guide/command-reference' },
          { text: 'Live Monitor', link: '/ru/guide/scada-live-monitor' },
          { text: 'Вики', link: '/ru/guide/features' },
          { text: 'Free', link: '/ru/guide/community-features' },
          { text: 'Pro', link: '/ru/guide/pro-features' },
          { text: 'Купить Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dru&singlePage=true&showDiscounts=true&discountCode=LAUNCH30' },
          { text: 'Портал', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' }
        ],
        sidebar: [
          {
            text: 'С чего начать',
            items: [
              { text: 'Установка и настройка', link: '/ru/guide/installation' },
              { text: 'Все 137 команд и видео', link: '/ru/guide/command-reference' }
            ]
          },
          {
            text: 'Инженерные комплексы v1.9.33',
            items: [
              { text: 'Live Controller Monitor реального времени', link: '/ru/guide/scada-live-monitor' },
              { text: 'Таблица точек и синхронизатор .DAT', link: '/ru/guide/point-synchronizer' },
              { text: 'WorkVisual и KUKA.Sim (VCMX)', link: '/ru/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI реального времени и CAM-импортер', link: '/ru/guide/rsi-and-cam' },
              { text: 'Мост Model Context Protocol (MCP) ИИ', link: '/ru/guide/mcp-ai-copilot' }
            ]
          },
          {
            text: 'База знаний (Wiki)',
            items: [
              { text: 'Полный справочник функций', link: '/ru/guide/features' },
              { text: 'Бесплатные функции (Community)', link: '/ru/guide/community-features' },
              { text: 'Промышленные Pro-функции', link: '/ru/guide/pro-features' }
            ]
          },
          {
            text: 'Обзор Pro-функций',
            items: [
              { text: 'Интерактивная блок-схема', link: '/ru/guide/flowchart' },
              { text: 'Диагностика и безопасность', link: '/ru/guide/diagnostics' },
              { text: 'Анализ неиспользуемого кода', link: '/ru/guide/dead-code' },
              { text: 'Сравнение бэкапов KRC Diff', link: '/ru/guide/backup-diff' },
              { text: 'Инлайн-подсказки сигналов', link: '/ru/guide/inlay-hints' }
            ]
          }
        ],
        footer: {
          message: 'Проприетарная лицензия (EULA). Независимая разработка Liskin Labs; не аффилировано с KUKA AG. KUKA, KUKA.Sim и KRL — товарные знаки KUKA Roboter GmbH. Инженерные офлайн-инструменты не заменяют проверку безопасности на контроллере. Связь: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)'
        }
      }
    },
    tr: {
      label: 'Türkçe',
      lang: 'tr',
      link: '/tr/',
      description: "VS Code için KUKA KRL mühendislik ortamı (KR C2–C5, KSS 5.4–8.7, VSS ve iiQKA.OS2 9.0–9.3): statik analiz, SmartPAD yedek diff, .wvs/.vcmx inceleme ve canlı telemetri.",
      themeConfig: {
        nav: [
          { text: 'Ana Sayfa', link: '/tr/' },
          { text: 'Komutlar', link: '/tr/guide/command-reference' },
          { text: 'Canlı Monitör', link: '/tr/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/tr/guide/features' },
          { text: 'Ücretsiz', link: '/tr/guide/community-features' },
          { text: 'Pro', link: '/tr/guide/pro-features' },
          { text: 'Pro Al', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dtr&singlePage=true&showDiscounts=true&discountCode=LAUNCH30' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' }
        ],
        sidebar: [
          {
            text: 'Başlangıç',
            items: [
              { text: 'Kurulum ve Ayarlar', link: '/tr/guide/installation' },
              { text: 'Tüm 137 Komut ve Medya', link: '/tr/guide/command-reference' }
            ]
          },
          {
            text: 'v1.9.33 Mühendislik Paketleri',
            items: [
              { text: 'Canlı Kontrolör İzleyici ve Telemetri', link: '/tr/guide/scada-live-monitor' },
              { text: 'Nokta Tablosu ve .DAT Senkronizasyonu', link: '/tr/guide/point-synchronizer' },
              { text: 'WorkVisual ve KUKA.Sim (VCMX)', link: '/tr/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI Gerçek Zamanlı ve CAM İçe Aktarıcı', link: '/tr/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) Yapay Zeka', link: '/tr/guide/mcp-ai-copilot' }
            ]
          },
          {
            text: 'Özellikler Wiki',
            items: [
              { text: 'Tüm Özellikler Listesi', link: '/tr/guide/features' },
              { text: 'Ücretsiz Topluluk Özellikleri', link: '/tr/guide/community-features' },
              { text: 'Pro ve Endüstriyel Özellikler', link: '/tr/guide/pro-features' }
            ]
          },
          {
            text: 'Pro Derinlemesine İncelemeler',
            items: [
              { text: 'Etkileşimli Akış Şeması', link: '/tr/guide/flowchart' },
              { text: 'Endüstriyel Güvenlik ve Teşhisler', link: '/tr/guide/diagnostics' },
              { text: 'Kullanılmayan Kod Analizi', link: '/tr/guide/dead-code' },
              { text: 'KRC Yedekleme Farkı ve Delta Denetçisi', link: '/tr/guide/backup-diff' },
              { text: 'Donanım Sinyali İpuçları (Inlay Hints)', link: '/tr/guide/inlay-hints' }
            ]
          }
        ],
        footer: {
          message: 'Özel EULA altında lisanslanmıştır. Liskin Labs bağımsız geliştirme; KUKA AG ile bağlantılı değildir. KUKA, KUKA.Sim ve KRL, KUKA Roboter GmbH tarafından tescillenmiş ticari markalardır. Mühendislik araçları denetleyici tarafındaki güvenlik doğrulamasının yerini almaz. İletişim: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)'
        }
      }
    },
    de: {
      label: 'Deutsch',
      lang: 'de',
      link: '/de/',
      description: "Engineering-Umgebung für KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS & iiQKA.OS2 9.0–9.3): statische Analyse, SmartPAD-Backup-Diff, .wvs/.vcmx-Inspektion und Live-Telemetrie.",
      themeConfig: {
        nav: [
          { text: 'Startseite', link: '/de/' },
          { text: 'Befehle', link: '/de/guide/command-reference' },
          { text: 'Live Monitor', link: '/de/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/de/guide/features' },
          { text: 'Free', link: '/de/guide/community-features' },
          { text: 'Pro', link: '/de/guide/pro-features' },
          { text: 'Pro kaufen', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dde&singlePage=true&showDiscounts=true&discountCode=LAUNCH30' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' }
        ],
        sidebar: [
          {
            text: 'Erste Schritte',
            items: [
              { text: 'Installation & Einrichtung', link: '/de/guide/installation' },
              { text: 'Alle 137 Befehle & Medien', link: '/de/guide/command-reference' }
            ]
          },
          {
            text: 'v1.9.33 Engineering Suites',
            items: [
              { text: 'Live Controller Monitor & Telemetrie', link: '/de/guide/scada-live-monitor' },
              { text: 'Punkttabelle & .DAT-Synchronisation', link: '/de/guide/point-synchronizer' },
              { text: 'WorkVisual & KUKA.Sim (VCMX)', link: '/de/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI Echtzeit & CAM-Importer', link: '/de/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) KI', link: '/de/guide/mcp-ai-copilot' }
            ]
          },
          {
            text: 'Features Wiki',
            items: [
              { text: 'Vollständige Funktionsübersicht', link: '/de/guide/features' },
              { text: 'Community-Funktionen (Kostenlos)', link: '/de/guide/community-features' },
              { text: 'Pro & Industrielle Funktionen', link: '/de/guide/pro-features' }
            ]
          },
          {
            text: 'Pro Detailansichten',
            items: [
              { text: 'Interaktiver Ablaufplan', link: '/de/guide/flowchart' },
              { text: 'Industrielle Diagnose & Sicherheit', link: '/de/guide/diagnostics' },
              { text: 'Totcode-Analyse', link: '/de/guide/dead-code' },
              { text: 'KRC Backup-Diff & Delta-Inspektor', link: '/de/guide/backup-diff' },
              { text: 'Echtzeit-Inlay-Hints', link: '/de/guide/inlay-hints' }
            ]
          }
        ],
        footer: {
          message: 'Proprietäre EULA-Lizenz. Unabhängige Entwicklung von Liskin Labs; nicht mit der KUKA AG verbunden. KUKA, KUKA.Sim und KRL sind Marken der KUKA Roboter GmbH. Offline-Engineering-Werkzeuge ersetzen keine sicherheitsgerichtete Prüfung auf der Steuerung. Kontakt: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)'
        }
      }
    },
    es: {
      label: 'Español',
      lang: 'es',
      link: '/es/',
      description: "Entorno de ingeniería para KUKA KRL en VS Code (KR C2–C5, KSS 5.4–8.7, VSS e iiQKA.OS2 9.0–9.3): análisis estático, diff de backups SmartPAD, inspección .wvs/.vcmx y telemetría en vivo.",
      themeConfig: {
        nav: [
          { text: 'Inicio', link: '/es/' },
          { text: 'Comandos', link: '/es/guide/command-reference' },
          { text: 'Monitor', link: '/es/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/es/guide/features' },
          { text: 'Gratis', link: '/es/guide/community-features' },
          { text: 'Pro', link: '/es/guide/pro-features' },
          { text: 'Comprar Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Des&singlePage=true&showDiscounts=true&discountCode=LAUNCH30' },
          { text: 'Portal', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' }
        ],
        sidebar: [
          {
            text: 'Primeros Pasos',
            items: [
              { text: 'Instalación y Configuración', link: '/es/guide/installation' },
              { text: 'Todos los 137 Comandos', link: '/es/guide/command-reference' }
            ]
          },
          {
            text: 'v1.9.33 Suites de Ingeniería',
            items: [
              { text: 'Monitor en Vivo y Telemetría', link: '/es/guide/scada-live-monitor' },
              { text: 'Tabla de Puntos y Sincronizador .DAT', link: '/es/guide/point-synchronizer' },
              { text: 'WorkVisual y KUKA.Sim (VCMX)', link: '/es/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI en Tiempo Real e Importador CAM', link: '/es/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) IA', link: '/es/guide/mcp-ai-copilot' }
            ]
          },
          {
            text: 'Wiki de Funciones',
            items: [
              { text: 'Catálogo Completo de Funciones', link: '/es/guide/features' },
              { text: 'Funciones Community (Gratis)', link: '/es/guide/community-features' },
              { text: 'Funciones Pro e Industriales', link: '/es/guide/pro-features' }
            ]
          },
          {
            text: 'Análisis Detallado Pro',
            items: [
              { text: 'Diagrama de Flujo Interactivo', link: '/es/guide/flowchart' },
              { text: 'Diagnóstico de Seguridad Industrial', link: '/es/guide/diagnostics' },
              { text: 'Análisis de Código Muerto', link: '/es/guide/dead-code' },
              { text: 'Diferencias de Backup KRC y Delta', link: '/es/guide/backup-diff' },
              { text: 'Pistas de Señales Inlay Hints', link: '/es/guide/inlay-hints' }
            ]
          }
        ],
        footer: {
          message: 'Licenciado bajo EULA propietaria. Desarrollo independiente de Liskin Labs; no afiliado a KUKA AG. KUKA, KUKA.Sim y KRL son marcas de KUKA Roboter GmbH. Las herramientas de ingeniería offline no sustituyen la validación de seguridad en el controlador. Contacto: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)'
        }
      }
    },
    it: {
      label: 'Italiano',
      lang: 'it',
      link: '/it/',
      description: "Ambiente di ingegneria per KUKA KRL in VS Code (KR C2–C5, KSS 5.4–8.7, VSS e iiQKA.OS2 9.0–9.3): analisi statica, diff backup SmartPAD, ispezione .wvs/.vcmx e telemetria live.",
      themeConfig: {
        nav: [
          { text: 'Home', link: '/it/' },
          { text: 'Comandi', link: '/it/guide/command-reference' },
          { text: 'Live Monitor', link: '/it/guide/scada-live-monitor' },
          { text: 'Wiki', link: '/it/guide/features' },
          { text: 'Gratis', link: '/it/guide/community-features' },
          { text: 'Pro', link: '/it/guide/pro-features' },
          { text: 'Acquista Pro', link: 'https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dit&singlePage=true&showDiscounts=true&discountCode=LAUNCH30' },
          { text: 'Portale', link: 'https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1' }
        ],
        sidebar: [
          {
            text: 'Guida Introduttiva',
            items: [
              { text: 'Installazione e Configurazione', link: '/it/guide/installation' },
              { text: 'Tutti i 137 Comandi e Media', link: '/it/guide/command-reference' }
            ]
          },
          {
            text: 'v1.9.33 Suite Ingegneristiche',
            items: [
              { text: 'Live Monitor e Telemetria', link: '/it/guide/scada-live-monitor' },
              { text: 'Tabella Punti e Sincronizzatore .DAT', link: '/it/guide/point-synchronizer' },
              { text: 'WorkVisual e KUKA.Sim (VCMX)', link: '/it/guide/wvs-and-vcmx' },
              { text: 'KUKA.RSI in Tempo Reale e Importatore CAM', link: '/it/guide/rsi-and-cam' },
              { text: 'Model Context Protocol (MCP) IA', link: '/it/guide/mcp-ai-copilot' }
            ]
          },
          {
            text: 'Wiki Funzioni',
            items: [
              { text: 'Indice Completo Funzionalità', link: '/it/guide/features' },
              { text: 'Funzioni Community (Gratis)', link: '/it/guide/community-features' },
              { text: 'Funzioni Pro e Industriali', link: '/it/guide/pro-features' }
            ]
          },
          {
            text: 'Approfondimenti Pro',
            items: [
              { text: 'Diagramma di Flusso Interattivo', link: '/it/guide/flowchart' },
              { text: 'Diagnostica e Sicurezza Industriale', link: '/it/guide/diagnostics' },
              { text: 'Analisi Codice Morto', link: '/it/guide/dead-code' },
              { text: 'Differenze Backup KRC e Ispettore Delta', link: '/it/guide/backup-diff' },
              { text: 'Suggerimenti Segnali Inlay Hints', link: '/it/guide/inlay-hints' }
            ]
          }
        ],
        footer: {
          message: 'Licenza proprietaria EULA. Sviluppo indipendente di Liskin Labs; non affiliato a KUKA AG. KUKA, KUKA.Sim e KRL sono marchi di KUKA Roboter GmbH. Gli strumenti di ingegneria offline non sostituiscono la validazione di sicurezza sul controllore. Contatti: <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>',
          copyright: 'Copyright © 2024-2026 LiskinLabs (Silvestr Liskin)'
        }
      }
    }
  }
})
