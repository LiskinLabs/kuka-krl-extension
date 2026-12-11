---
title: "Введение — KRL Engineering Toolkit v1.10.3"
description: "Инженерная IDE для промышленной робототехники KUKA в VS Code (KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, iiQKA.OS2 9.0–9.3) — 140 команд, 55 сценариев и 192 верифицированных медиафайла."
---

# KRL Engineering Toolkit для KUKA

**Версия `1.10.3`** · **140 команд** (`131` активная field-UI · `9` скрытых/удалённых/portal-only) · **55 сценариев** · **192 верифицированных медиафайла**

KRL Engineering Toolkit превращает VS Code в детерминированную инженерную среду для контроллеров **KUKA KR C2, KR C4 и KR C5** под управлением **KSS 5.4–8.7**, **VSS (VKRC)** и **iiQKA.OS2 9.0–9.3** — без необходимости запускать WorkVisual, KUKA.Sim или сторонние DLL для статического анализа и телеметрии.

<DocCardGroup :cols="2">
  <DocCard
    title="VS Code для KUKA KRL (Гайд и сравнение)"
    description="Почему инженеры-робототехники выбирают KRL Engineering Toolkit в VS Code для анализа, бэкапов и работы с контроллером."
    href="/ru/guide/vs-code-for-kuka-krl"
    icon="zap"
    badge="НАЧАТЬ ЗДЕСЬ"
  />
  <DocCard
    title="Быстрый старт и Air-Gap"
    description="Установка из Marketplace или VSIX, переключение 6 языков интерфейса, 14-дневный Pro Trial и офлайн-активация .lic."
    href="/ru/guide/installation"
    icon="rocket"
    badge="FREE"
  />
  <DocCard
    title="Все 140 команд с якорями"
    description="Подробный справочник по каждой команде krl.* в 10 тематических разделах: способы вызова, механика, ограничения и медиа."
    href="/ru/guide/command-reference"
    icon="terminal"
    badge="140 КОМАНД"
  />
  <DocCard
    title="Live VRC Sync, Deploy & Compile Gate"
    description="Подключение к iiQKA.OS2 VRC (127.0.0.1:5018) и OfficeLite, двусторонний Diff Review, KOP/SPOC/SHA-256 и KSS Compile Gate."
    href="/ru/guide/scada-live-monitor"
    icon="radio"
    badge="NEW v1.10.3"
  />
  <DocCard
    title="Интеграции (.wvs, .vcmx, ПЛК, MCP)"
    description="Разбор шин WorkVisual (21 KOP), 3D-ячеек .vcmx (VCMX001–004), экспорт тегов TIA Portal / TwinCAT 3, EKI/RSI и мост MCP для ИИ."
    href="/ru/guide/wvs-and-vcmx"
    icon="layers"
    badge="PRO"
  />
</DocCardGroup>

<DocCallout type="warning" title="Модель безопасности контроллера">

Статический анализ, разбор архивов бэкапов (`.zip`/`.ibz`), WorkVisual (`.wvs`) и 3D-ячеек (`.vcmx`) по умолчанию работают **строго в режиме read-only**. Запись на живой контроллер (`krl.live.deployToController`) разрешается только в режиме `#T1`/`#T2` при **выключенных приводах**, после проверки KOP-пакетов в `Info.xml`, захвата SPOC, верификации SHA-256 и прохождения `KSS Compile Gate`. Офлайн-инструменты не заменяют проверку безопасности на реальном контроллере.

</DocCallout>

## Архитектура системы (v1.10.3)

<ArchitectureDiagram />

## Ключевые сценарии v1.10.3

### 1. Двусторонняя Live-синхронизация, Diff-деплой и KSS Compile Gate (`v1.10.3`)

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

### 2. Единый хаб KUKA Control Center (`11/11 Modules Active`, 6 языков)

<ScenarioMediaViewer scenario="free/control-center" initialTab="gif" />

## Карта возможностей

| Направление | Основные возможности | Раздел |
|---|---|---|
| **Синтаксис, LSP и безопасность** | Грамматика KSS 5.4–9.3, Error Lens, Safety Lens, линтер границ ILF `PB15142` (`krl-ilf-param-range`), Auto-Repair 7 угроз | [Диагностика и PB15142](/ru/guide/diagnostics) |
| **Онлайн-контроллер и VRC** | `iiQKA.OS2` gRPC (`443` / `5018`), OfficeLite WCF (`49002`), телеметрия 6 осей, матрица I/O 4096 пинов, Sync ↔ Deploy ↔ Compile Gate + откат | [Live Monitor и Sync](/ru/guide/scada-live-monitor) |
| **Бэкапы и миграция KSS** | Инспектор `.zip` без распаковки, скоринг полноты `PASS`/`WARN`, дельта-сравнение, миграция KSS 8.x → iiQKA 9.3 с `SS9705` System File Guard | [Бэкапы и миграция](/ru/guide/backup-diff) |
| **Кинематика и точки** | Таблица точек с аналитической FK/IK, контроль сингулярностей запястья, 6D-трансформации, `LIN→CIRC`, SVD-калибровка базы, 3-way `.src ↔ .dat` | [Точки и калибровка](/ru/guide/point-synchronizer) |
| **Внешняя экосистема** | WorkVisual `.wvs` (21 KOP), `.vcmx` (`VCMX001–004`), теги Siemens TIA Portal / TwinCAT 3, G-Code/SVG, EKI, RSI (4 мс), VKRC / VASS 5 & 6 | [Внешние инструменты](/ru/guide/wvs-and-vcmx) |
| **ИИ-мост и техподдержка** | Локальный MCP Bridge (`deep_audit`, `control_flow`, `live/telemetry`), Air-Gap `.lic`, Cloudflare Support Relay (`Online`/`Retry`) | [Мост MCP для ИИ](/ru/guide/mcp-ai-copilot) |
