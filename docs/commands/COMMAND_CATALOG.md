# Liskin Labs — KUKA KRL Command Catalog

Версия: 1.9.9. Команд: **124**.
Free: **55**, Pro: **69**, намеренно скрытых из палитры: **12**.

Материалы для сайта: галерея (`index.html`), [VS Code workflow GIF](media/vscode-workflow-clean.gif), [Flowchart GIF](media/vscode-flowchart-clean.gif), [Backup GIF](media/vscode-backup-clean.gif), [Control Center PNG](media/vscode-control-center.png).

## Легенда

- **PALETTE** — доступна из Command Palette.
- **TREE** — доступна в дереве `KUKA Commands`.
- **CONTROL CENTER** — доступна в Control Center.
- **EDITOR / EXPLORER** — контекстное действие редактора/проводника.
- **PRO** — требуется Pro/trial; **FREE** — доступна без лицензии.

## Реальные демо в VS Code

| Сценарий | GIF | MP4 | Статичный кадр |
|---|---|---|---|
| Command Palette → Control Center → дерево KUKA Commands | [GIF](media/vscode-workflow-clean.gif) | [MP4](media/vscode-workflow-clean.mp4) | [Control Center](media/vscode-control-center.png) |
| Flowchart: выбор .src → граф CFG | [GIF](media/vscode-flowchart-clean.gif) | [MP4](media/vscode-flowchart-clean.mp4) | [PNG](media/vscode-flowchart.png) |
| Backup Archive Explorer: выбор .zip → инспектор | [GIF](media/vscode-backup-clean.gif) | [MP4](media/vscode-backup-clean.mp4) | [PNG](media/vscode-backup.png) |

## Категории

| Категория | Команд | Free | Pro |
|---|---:|---:|---:|
| KRL | 116 | 53 | 63 |
| KRL AI | 2 | 2 | 0 |
| KRL CAM | 6 | 0 | 6 |

## 12 команд вне палитры/дерева/Control Center

Подробный разбор: [HIDDEN_COMMANDS.md](HIDDEN_COMMANDS.md).

| Команда | Почему не в палитре | Где вызывается |
|---|---|---|
| `krl.errorLens.toggleInlineMessage` | Внутреннее действие Error Lens; вызывается из inline/code-action UI. | Internal / context-only |
| `krl.errorLens.searchForProblem` | Внутреннее действие Error Lens; открывает поиск по тексту проблемы. | Internal / context-only |
| `krl.errorLens.disableLine` | Внутреннее действие Error Lens; подавляет диагностику на строке. | Internal / context-only |
| `krl.errorLens.copyProblemCode` | Внутреннее действие Error Lens; копирует код диагностики. | Internal / context-only |
| `krl.errorLens.copyProblemMessage` | Внутреннее действие Error Lens; копирует текст диагностики из контекстного UI. | Internal / context-only |
| `krl.promptVkrcPro` | Маркетинговый VKRC-prompt из статус-бара/Control Center, не палитра. | Internal / context-only |
| `krl.openCustomerPortal` | Портал Dodo Payments. Открывается из лицензионной панели/Control Center, а не из палитры. | Internal / context-only |
| `krl.checkSupportStatus` | Внутренняя диагностика support gateway. Вызывается из support-панели. | Internal / context-only |
| `krl.copyCommitMessage` | Git-контекст: копирование сообщения коммита из GitLens-панели. | Internal / context-only |
| `krl.diffWithPrevious` | Git-контекст: сравнение строки с предыдущей ревизией из GitLens-панели. | Internal / context-only |
| `krl.manageSubscription` | Управление подпиской, отмена и возврат. Портал/лицензионная панель, не палитра. | Internal / context-only |
| `krl.manageInvoices` | B2B-счета и цитаты. Портал/продажи, намеренно не в палитре. | Internal / context-only |

## KRL

### `krl.live.openDashboard` — Открыть панель управления онлайн-контроллером KRC

**EN:** Open Live KRC Controller Dashboard

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Мониторинг KRC2/KRC4/KRC5 в реальном времени (только чтение): координаты, токи, сообщения SmartPAD, стек вызовов
- **Как работает:** Нужна активная Pro/trial лицензия. Использует WCF OnlineServices или KUKAVARPROXY в read-only режиме.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/kukaLiveBridge.ts
- **Карточка:** [SVG](cards/live-open-dashboard.svg)

### `krl.live.connect` — Подключиться к онлайн-контроллеру KRC

**EN:** Connect to Live KRC Controller

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Установить безопасное соединение телеметрии (только чтение) с физическим или виртуальным контроллером KRC
- **Как работает:** Нужна активная Pro/trial лицензия. Использует WCF OnlineServices или KUKAVARPROXY в read-only режиме.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/features/kukaLiveBridge.ts
- **Карточка:** [SVG](cards/live-connect.svg)

### `krl.openBackupZipExplorer` — Открыть и исследовать архив бэкапа KRC (.zip)

**EN:** Open & Inspect KRC Backup Archive (.zip)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Прямой просмотр и инспекция архивов бэкапов KRC и KRCDiag без распаковки
- **Как работает:** Нужна активная Pro/trial лицензия. Читает архив в памяти, без распаковки; оригинал не изменяется.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/open-backup-zip-explorer.svg)

### `krl.mountBackupZipAsProject` — Открыть бэкап .ZIP как проект (с авто-сохранением в архив)

**EN:** Open KRC Backup .ZIP as Live Project (Auto-Sync to Archive)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context, Explorer context
- **Когда доступна:** `resourceExtname == .zip || resourceExtname == .ZIP || resourceExtname == .vcmx || resourceExtname == .VCMX || resourceExtname == .wvs || resourceExtname == .WVS || resourceExtname == .wvps || resourceExtname == .WVPS || resourceExtname == .tar || resourceExtname == .TAR || resourceExtname == .tgz || resourceExtname == .TGZ || resourceExtname == .krcdiag || resourceExtname == .KRCDIAG`
- **Что делает:** Смонтировать архив в проект с прозрачным авто-сохранением в .ZIP по Ctrl+S
- **Как работает:** Нужна активная Pro/trial лицензия. Читает архив в памяти, без распаковки; оригинал не изменяется.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/features/krcZipMountService.ts
- **Карточка:** [SVG](cards/mount-backup-zip-as-project.svg)

### `krl.generateReport` — Сформировать отчёт качества кода

**EN:** Generate Acceptance Report

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context, Explorer context
- **Когда доступна:** `view == krlCommands`; `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Сформировать итоговый отчёт качества кода для сдачи заказчику
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Формирует отчёт или документ и открывает результат в редакторе/webview.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/generate-report.svg)

### `krl.generateAcceptanceReport` — Сформировать протокол приёмки робота (Abnahmeprotokoll)

**EN:** Generate Robot Acceptance Protocol (Abnahmeprotokoll)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Формирование официального протокола сдачи-приёмки ячейки робота (ISO 10218-1/2)
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Формирует отчёт или документ и открывает результат в редакторе/webview.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/generate-acceptance-report.svg)

### `krl.showFlowchart` — Интерактивная блок-схема KRL (Flowchart)

**EN:** Show Control Flow Graph (Flowchart)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl && !krl.isReviewActive && !krl.hasActiveDiff`
- **Что делает:** Интерактивная блок-схема и граф логики KRL
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/show-flowchart.svg)

### `krl.showIoMatrix` — Матрица сигналов I/O и детектор коллизий

**EN:** Visual I/O Signal Matrix & Overlap Detector

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context, Explorer context
- **Когда доступна:** `resourceLangId == krl && !krl.isReviewActive && !krl.hasActiveDiff`; `resourceExtname == .src || resourceExtname == .SRC || resourceExtname == .dat || resourceExtname == .DAT || resourceExtname == .sub || resourceExtname == .SUB || resourceExtname == .zip || resourceExtname == .ZIP || explorerResourceIsFolder`
- **Что делает:** Матрица сигналов $IN/$OUT, расчет битовых диапазонов и детектор перекрывающихся адресов
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/show-io-matrix.svg)

### `krl.syncPointsToDat` — Авто-синхронизация недостающих точек и Inline Forms в .dat

**EN:** Auto-Sync Missing Points & Inline Forms to .dat

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Сканирует активный .src файл на команды движения и inline forms, автоматически генерируя недостающие точки в .dat
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/pointSyncSuite.ts
- **Карточка:** [SVG](cards/sync-points-to-dat.svg)

### `krl.convertLegacyToSpline` — Конвертировать в сплайны (KSS 8.6+ / 8.7)

**EN:** Convert Legacy Motions to Modern Splines (KSS 8.6+ / 8.7)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Обновить PTP/LIN/CIRC в современные SPTP/SLIN/SCIRC со сглаживанием
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/convert-legacy-to-spline.svg)

### `krl.openControlCenter` — Открыть KUKA Control Center

**EN:** Open KUKA Control Center

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Editor context
- **Когда доступна:** `resourceLangId == krl && !krl.isReviewActive && !krl.hasActiveDiff`
- **Что делает:** Открыть главную панель управления KUKA Control Center
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/controlCenter.ts
- **Карточка:** [SVG](cards/open-control-center.svg)

### `krl.errorLens.toggle` — Error Lens: Включить/выключить подсветку

**EN:** Error Lens: Toggle (Enable/Disable)

- **Доступ:** FREE
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Отображение ошибок компилятора в строках кода
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/errorLens.ts
- **Карточка:** [SVG](cards/error-lens-toggle.svg)

### `krl.errorLens.toggleInlineMessage` — Error Lens: Включить/выключить текст в строке

**EN:** Error Lens: Toggle Inline Message Text

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Внутреннее действие Error Lens; вызывается из inline/code-action UI.
- **Что делает:** Error Lens: Toggle Inline Message Text
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/errorLens.ts
- **Карточка:** [SVG](cards/error-lens-toggle-inline-message.svg)

### `krl.errorLens.searchForProblem` — Error Lens: Найти решение ошибки в интернете

**EN:** Error Lens: Search Problem on Web

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Внутреннее действие Error Lens; открывает поиск по тексту проблемы.
- **Что делает:** Error Lens: Search Problem on Web
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/errorLens.ts
- **Карточка:** [SVG](cards/error-lens-search-for-problem.svg)

### `krl.errorLens.disableLine` — Error Lens: Подавить предупреждение на текущей строке

**EN:** Error Lens: Suppress Diagnostic on Current Line

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Внутреннее действие Error Lens; подавляет диагностику на строке.
- **Что делает:** Error Lens: Suppress Diagnostic on Current Line
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/errorLens.ts
- **Карточка:** [SVG](cards/error-lens-disable-line.svg)

### `krl.errorLens.copyProblemCode` — Error Lens: Скопировать код ошибки

**EN:** Error Lens: Copy Problem Code

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Внутреннее действие Error Lens; копирует код диагностики.
- **Что делает:** Error Lens: Copy Problem Code
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/errorLens.ts
- **Карточка:** [SVG](cards/error-lens-copy-problem-code.svg)

### `krl.errorLens.copyProblemMessage` — Error Lens: Скопировать текст ошибки

**EN:** Error Lens: Copy Problem Message

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Внутреннее действие Error Lens; копирует текст диагностики из контекстного UI.
- **Что делает:** Error Lens: Copy Problem Message
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/errorLens.ts
- **Карточка:** [SVG](cards/error-lens-copy-problem-message.svg)

### `krl.live.fetchBackup` — Автономный горячий бэкап с KRC (.zip)

**EN:** Autonomous Online Backup from KRC (.zip)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Снятие полного архива резервной копии (.zip) напрямую с контроллера KRC в режиме только чтения
- **Как работает:** Нужна активная Pro/trial лицензия. Читает архив в памяти, без распаковки; оригинал не изменяется.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/features/kukaLiveBridge.ts
- **Карточка:** [SVG](cards/live-fetch-backup.svg)

### `krl.startTrial` — Активировать 14-дневный бесплатный Pro триал

**EN:** Start 14-Day Pro Free Trial

- **Доступ:** FREE
- **Где:** Command Palette, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Активация бесплатного ознакомительного периода Pro
- **Как работает:** Нужен активный KRL-файл. Читает архив в памяти, без распаковки; оригинал не изменяется.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/start-trial.svg)

### `krl.activateOfflineLicense` — Активировать Air-Gapped офлайн-лицензию

**EN:** Activate Air-Gapped Offline License

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Ввод офлайн-лицензии для изолированных производственных сетей
- **Как работает:** Нужен активный KRL-файл. Проверяет подпись/entitlement и не печатает ключи в UI.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/activate-offline-license.svg)

### `krl.activateLicense` — Активировать Pro-лицензию

**EN:** Activate Pro License

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Ввести лицензионный ключ KRL Pro
- **Как работает:** Нужен активный KRL-файл. Проверяет подпись/entitlement и не печатает ключи в UI.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/activate-license.svg)

### `krl.analyzePointDeviations` — Анализ отклонения точек от соседей (Излом и смещение шва)

**EN:** Analyze Point Deviation from Neighbours (Seam Jitter & Deflection)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Анализ излома, смещения сварного шва и отклонения от соседних точек
- **Как работает:** Нужна активная Pro/trial лицензия. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/analyze-point-deviations.svg)

### `krl.validateWorkcellSimulation` — Аудит и авторемонт симуляции Workcell Simulator VCMX (VCMX001-VCMX004)

**EN:** Validate & Auto-Repair Workcell Simulator VCMX Simulation (VCMX001-VCMX004)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Детектирование и безопасный авторемонт 4 фатальных багов симуляции (VCMX001-VCMX004) с бэкапом .bk
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/workcellPackageSuite.ts
- **Карточка:** [SVG](cards/validate-workcell-simulation.svg)

### `krl.validateEkiXml` — Валидатор XML-схем EthernetKRL (EKI)

**EN:** Validate EthernetKRL (EKI) XML Schema

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Что делает:** Проверить XML-схемы обмена EthernetKRL
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/ekiValidator.ts
- **Карточка:** [SVG](cards/validate-eki-xml.svg)

### `krl.activateFileIcons` — Включить иконки файлов KRL (.src, .dat, .sub, .kfd)

**EN:** Activate KRL File Icons (.src, .dat, .sub, .kfd)

- **Доступ:** FREE
- **Где:** Command Palette, Control Center
- **Что делает:** Activate KRL File Icons (.src, .dat, .sub, .kfd)
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/activate-file-icons.svg)

### `krl.toggleGitLensInlineBlame` — Включить/выключить строку автора GitLens в коде

**EN:** Toggle GitLens Inline Blame Annotations

- **Доступ:** FREE
- **Где:** Control Center
- **Когда доступна:** `false`
- **Что делает:** Toggle GitLens Inline Blame Annotations
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/toggle-git-lens-inline-blame.svg)

### `krl.openAllEventLogs` — Все логи событий KUKA (Единый таймлайн)

**EN:** Open All KUKA Event Logs (Unified Timeline)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center, Editor context, Explorer context
- **Когда доступна:** `false`; `explorerResourceIsFolder || resourceExtname == .zip || resourceExtname == .ZIP || resourceExtname == .evt || resourceExtname == .EVT || resourceExtname == .vcmx || resourceExtname == .VCMX || resourceExtname == .wvs || resourceExtname == .WVS || resourceExtname == .wvps || resourceExtname == .WVPS || resourceExtname == .tar || resourceExtname == .TAR || resourceExtname == .tgz || resourceExtname == .TGZ`
- **Что делает:** Сканирование рабочей области и архивов KRCDiag для сводного анализа логов событий KUKA
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/open-all-event-logs.svg)

### `krl.openKfdCommandDialog` — Вставить / Редактировать KFD Inline-форму (Каталог команд KRL)

**EN:** Insert / Edit KFD Inline Command Form (KRL Command Catalog)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Открыть интерактивный мастер форм команд KFD и генератор синтаксиса
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/open-kfd-command-dialog.svg)

### `krl.insertFold` — Вставить FOLD-регион

**EN:** Insert FOLD Region

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Обернуть выделенный код в промышленный блок FOLD ... ENDFOLD
- **Как работает:** Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/insert-fold.svg)

### `krl.insertCollisionGuard` — Вставить защиту от коллизий (CollisionGuard)

**EN:** Insert CollisionGuard / Torque Envelope

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Обернуть движение в триггеры контроля момента $COLL_MON
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/insert-collision-guard.svg)

### `krl.insertPointOnPath` — Вставить точку на траектории на расстоянии (мм / %, LIN и CIRC SLERP)

**EN:** Insert Point on Path at Distance (mm / %, LIN & CIRC SLERP)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Вставить промежуточную точку на траектории (мм / %, LIN и CIRC SLERP)
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/insert-point-on-path.svg)

### `krl.exportBackupZip` — Выгрузить бэкап проекта KRL (.zip)

**EN:** Export Project KRL Backup (.zip)

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Упаковать весь открытый проект KRL в ZIP-архив
- **Как работает:** Читает архив в памяти, без распаковки; оригинал не изменяется.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/telegramService.ts
- **Карточка:** [SVG](cards/export-backup-zip.svg)

### `krl.generateEkiCode` — Генератор KRL-обработчика EthernetKRL

**EN:** Generate EthernetKRL Communication Handler

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`; `false`
- **Что делает:** Сгенерировать подпрограмму KRL для сетевого обмена EthernetKRL
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Формирует отчёт или документ и открывает результат в редакторе/webview.
- **Исходник:** client/src/features/ekiValidator.ts
- **Карточка:** [SVG](cards/generate-eki-code.svg)

### `krl.openSnippetGenerator` — Генератор сниппетов и траекторий KRL

**EN:** KRL Snippet & Motion Generator

- **Доступ:** FREE
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Интерактивные схемы траекторий и мастер сниппетов
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/open-snippet-generator.svg)

### `krl.deactivateLicense` — Деактивировать Pro-лицензию

**EN:** Deactivate Pro License

- **Доступ:** FREE
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Деактивировать текущую лицензию на этом компьютере
- **Как работает:** Проверяет подпись/entitlement и не печатает ключи в UI.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/deactivate-license.svg)

### `krl.promptVkrcPro` — Действия контроллера робота Volkswagen KUKA (VKRC)...

**EN:** Volkswagen KUKA Robot Controller (VKRC) Actions...

- **Доступ:** PRO
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Маркетинговый VKRC-prompt из статус-бара/Control Center, не палитра.
- **Что делает:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/vkrcService.ts
- **Карточка:** [SVG](cards/prompt-vkrc-pro.svg)

### `krl.openEventLog` — Декодер и просмотр логов KUKA (.evt)

**EN:** Decode & View KUKA Event Log (.evt)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context, Explorer context
- **Когда доступна:** `resourceExtname == .evt || resourceExtname == .EVT`
- **Что делает:** Декодирование бинарных логов KRC (.evt) с расшифровкой сообщений KSS (EN/RU)
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/open-event-log.svg)

### `krl.deployToVirtualController` — Деплой активной программы в виртуальный контроллер

**EN:** Deploy Active Program to Virtual Controller

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Копирование текущего .src/.dat в рабочую директорию KRC\R1\Program контроллера
- **Как работает:** Нужна активная Pro/trial лицензия. Использует WCF OnlineServices или KUKAVARPROXY в read-only режиме.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/deploy-to-virtual-controller.svg)

### `krl.showLineBlameDetails` — Детали автора строки KRL (Git Blame)

**EN:** Show KRL Line Git Blame Details

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Кто, когда и в каком коммите изменил текущую строку или точку
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/show-line-blame-details.svg)

### `krl.runDynamicAnalysis` — Динамический анализ траектории и сингулярностей

**EN:** Run Dynamic Trajectory & Singularity Analysis

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Анализ сингулярностей (A5 ≈ 0°, плечо, вылет), скоростей осей (KSS01123), гонок сигналов и блокировок
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/run-dynamic-analysis.svg)

### `krl.estimateMotionStats` — Длина траектории и статистика движений/сварки

**EN:** Trajectory Path Length & Motion Stats

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context, Explorer context
- **Когда доступна:** `resourceLangId == krl && !krl.isReviewActive && !krl.hasActiveDiff`; `resourceExtname == .src || resourceExtname == .SRC`
- **Что делает:** Расчет длины траектории в метрах, сегментация PTP/LIN/CIRC, длина сварных швов и время горения дуги
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/estimate-motion-stats.svg)

### `krl.importOfflineLicenseFile` — Загрузить файл офлайн-лицензии (.lic)

**EN:** Import Offline License File (.lic)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Выбрать и активировать файл криптографического сертификата офлайн-лицензии (.lic)
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Проверяет подпись/entitlement и не печатает ключи в UI.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/import-offline-license-file.svg)

### `krl.requestCorporateInvoice` — Запросить официальный B2B счет / Angebot (PDF & EU VAT 0%)

**EN:** Request Corporate Quote / Invoice (Angebot)

- **Доступ:** FREE
- **Где:** Control Center
- **Когда доступна:** `false`
- **Что делает:** Формирование коммерческого предложения и счета для компании
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/request-corporate-invoice.svg)

### `krl.launchVirtualController` — Запуск виртуального контроллера (VM)

**EN:** Launch Virtual Controller (VM)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Запуск виртуального контроллера KRC в VMware Workstation / Player
- **Как работает:** Нужна активная Pro/trial лицензия. Использует WCF OnlineServices или KUKAVARPROXY в read-only режиме.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/launch-virtual-controller.svg)

### `krl.mirrorTrajectory` — Зеркалирование траектории и координат (6D)

**EN:** Mirror Trajectory & Coordinates (6D Kinematics)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Зеркальное отражение точек по плоскостям X, Y или Z с инверсией битов Status/Turn
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/mirror-trajectory.svg)

### `krl.importGcodeToKrl` — Импорт CAM CNC G-Code (.nc/.gcode) и контуров SVG (.svg) в KRL

**EN:** Import CAM CNC G-Code (.nc/.gcode) or Vector SVG (.svg) to KRL

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Конвертация УП ЧПУ G-Code (.nc/.gcode) и векторных контуров (.svg) в модули .src + .dat
- **Как работает:** Нужна активная Pro/trial лицензия. Парсит траекторию/контур и генерирует KRL-код.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/gcodeSvgSuite.ts
- **Карточка:** [SVG](cards/import-gcode-to-krl.svg)

### `krl.scaffoldKrcFiles` — Инициализировать структуру проекта KRC

**EN:** Initialize KRC Workspace Structure

- **Доступ:** FREE
- **Где:** Command Palette, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Создать папки KRC/R1/System, Program и TP с clean-room заглушкой $config.dat, main.src, main.dat и cell.src
- **Как работает:** Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/scaffold-krc-files.svg)

### `krl.inspectWorkcellLayout` — Инспектор 3D-ячейки Workcell Simulator / Workcell Package (.vcmx / layout.rsc)

**EN:** Inspect Workcell Simulator / VCMX Simulation Workcell (.vcmx / layout.rsc)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Анализ узлов, сигналов, транспортных связей и подпрограмм робота в .vcmx / layout.rsc
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/workcellPackageSuite.ts
- **Карточка:** [SVG](cards/inspect-workcell-layout.svg)

### `krl.inspectFieldbusTopology` — Инспектор топологии шин и KOP опций Controller (.wvs)

**EN:** Inspect Controller (.wvs) Bus Topology & KOP Catalogs

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Анализ архивов проектов Controller .wvs/.wvps: каталог опций KOP, топология шин EtherCAT/Profinet и маппинг сигналов I/O
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/fieldbusTopologySuite.ts
- **Карточка:** [SVG](cards/inspect-fieldbus-topology.svg)

### `krl.fixAllSafeIssuesInFile` — Исправить все безопасные ошибки KRL в файле (с Diff Review)

**EN:** Fix All Safe KRL Issues in File (with Diff Review)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Пакетное детерминированное исправление безопасных огрехов (BRAKE, BAS payload, BOM, FOLD, STEP 0, C_DIS, trailing spaces) с Monaco Diff Review
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/fix-all-safe-issues-in-file.svg)

### `krl.viewLineHistory` — История изменений выделенных строк (git log -L)

**EN:** View Selected Lines History (git log -L)

- **Доступ:** FREE
- **Где:** Editor context
- **Когда доступна:** `editorHasSelection && resourceLangId == krl`; `false`
- **Что делает:** View Selected Lines History (git log -L)
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/view-line-history.svg)

### `krl.viewFileHistory` — История изменений файла и сравнение ревизий (Git)

**EN:** View KRL File History & Compare Revisions

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Пошаговый анализ истории коммитов открытого файла KRL
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/view-file-history.svg)

### `krl.calibrateBaseNPointSvd` — Калибровка базы по N реперным точкам (Лазерный трекер / SVD)

**EN:** Calibrate Base from N Reference Points (Laser Tracker SVD Solver)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Расчет оптимального Base-фрейма по методу Кабша (SVD) из N реперных точек
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/calibrate-base-npoint-svd.svg)

### `krl.showCalculator` — Калькулятор фреймов KUKA

**EN:** KRL Frame Calculator

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context, Explorer context
- **Когда доступна:** `view == krlCommands`; `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** KRL Frame Calculator
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/show-calculator.svg)

### `krl.convertKrcVkrc` — Конвертер программ KRC <-> Volkswagen VKRC (Folge / UP + FK)

**EN:** Convert Program KRC <-> Volkswagen VKRC (Folge / UP + FK)

- **Доступ:** PRO
- **Где:** Command Palette, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Конвертация программ между стандартами KRC и Volkswagen VKRC
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/convert-krc-vkrc.svg)

### `krl.convertToIiqkaFold` — Конвертировать в iiQKA Motion Fold

**EN:** Convert Selection to iiQKA Motion Fold

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Преобразовать команду движения в стандартный FOLD формата iiQKA / KSS
- **Как работает:** Нужна активная Pro/trial лицензия. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/convert-to-iiqka-fold.svg)

### `krl.openCustomerPortal` — Личный кабинет и инвойсы (Dodo Payments)

**EN:** Open Customer Portal & Invoices (Dodo Payments)

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Портал Dodo Payments. Открывается из лицензионной панели/Control Center, а не из палитры.
- **Что делает:** Открыть портал биллинга и инвойсов Dodo Payments
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/open-customer-portal.svg)

### `krl.generateVisionCalibration` — Мастер калибровки технического зрения Hand-Eye (9 точек)

**EN:** Generate 2D/3D Vision Hand-Eye Calibration Grid (9-Pose Pyramid)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Генерация 9-точечной пирамиды калибровки камеры Eye-in-Hand / Eye-to-Hand с расчетом углов Эйлера
- **Как работает:** Нужна активная Pro/trial лицензия. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Формирует отчёт или документ и открывает результат в редакторе/webview.
- **Исходник:** client/src/features/visionAndPlcSuite.ts
- **Карточка:** [SVG](cards/generate-vision-calibration.svg)

### `krl.arrayAssistant` — Мастер создания массивов KRL (1D/2D/3D)

**EN:** KRL Array Assistant (1D/2D/3D Generator)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Генерация объявлений DECL и циклов инициализации 1D/2D/3D массивов KRL
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/array-assistant.svg)

### `krl.configureRobotImageCatalogPath` — Настроить путь к KUKA Controller...

**EN:** Configure KUKA Controller Path...

- **Доступ:** FREE
- **Где:** Control Center
- **Когда доступна:** `false`
- **Что делает:** Configure KUKA Controller Path...
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/robotImageCatalogService.ts
- **Карточка:** [SVG](cards/configure-robot-image-catalog-path.svg)

### `krl.configureVirtualController` — Настроить путь к виртуальному контроллеру...

**EN:** Configure Virtual Controller Path...

- **Доступ:** PRO
- **Где:** Control Center
- **Когда доступна:** `false`
- **Что делает:** Указать путь к виртуальной машине (.vmx) контроллера
- **Как работает:** Нужна активная Pro/trial лицензия. Использует WCF OnlineServices или KUKAVARPROXY в read-only режиме.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/configure-virtual-controller.svg)

### `krl.insertSplineBlock` — Обернуть в сплайн-блок (SPLINE Block)

**EN:** Wrap in Modern SPLINE Block

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Создать непрерывный блок сплайн-траектории SPLINE ... ENDSPLINE
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/insert-spline-block.svg)

### `krl.toolBaseOverview` — Обзор координат Tool и Base (TOOL/BASE_DATA)

**EN:** Tool & Base Coordinate Overview (TOOL/BASE_DATA)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Что делает:** Инспекция и экспорт кинематических фреймов TOOL_DATA[1..64] и BASE_DATA[1..32]
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/tool-base-overview.svg)

### `krl.fleetExplorer.refresh` — Обновить KUKA Fleet Robot Explorer

**EN:** Refresh KUKA Fleet Robot Explorer

- **Доступ:** FREE
- **Где:** Command Palette, Control Center
- **Что делает:** Refresh KUKA Fleet Robot Explorer
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/fleetRobotExplorer.ts
- **Карточка:** [SVG](cards/fleet-explorer-refresh.svg)

### `krl.refreshIOView` — Обновить панель I/O

**EN:** Refresh I/O View

- **Доступ:** FREE
- **Где:** Command Palette, Control Center, Explorer context
- **Когда доступна:** `view == krlIO`
- **Что делает:** Обновить дерево сигналов I/O
- **Как работает:** Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/refresh-ioview.svg)

### `krl.review.rejectAll` — Отклонить все изменения во всех документах

**EN:** Reject All Changes in All Files

- **Доступ:** FREE
- **Где:** Command Palette, Editor context
- **Когда доступна:** `krl.hasMultipleDiffs && (krl.hasActiveDiff || krl.isReviewActive)`
- **Что делает:** Reject All Changes in All Files
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/krlReviewService.ts
- **Карточка:** [SVG](cards/review-reject-all.svg)

### `krl.review.reject` — Отклонить изменение

**EN:** Reject Change

- **Доступ:** FREE
- **Где:** Command Palette, Editor context
- **Когда доступна:** `krl.hasActiveDiff || krl.isReviewActive`
- **Что делает:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/krlReviewService.ts
- **Карточка:** [SVG](cards/review-reject.svg)

### `krl.live.disconnect` — Отключить связь с контроллером KRC

**EN:** Disconnect Live KRC Controller

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Завершить сеанс онлайн-телеметрии с контроллером KRC
- **Как работает:** Нужна активная Pro/trial лицензия. Использует WCF OnlineServices или KUKAVARPROXY в read-only режиме.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/features/kukaLiveBridge.ts
- **Карточка:** [SVG](cards/live-disconnect.svg)

### `krl.viewGitGraph` — Открыть граф ревизий KRL и таймлайн точек

**EN:** Open KRL Revision Graph & Point Timeline

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Интерактивная шкала изменений логики и правок точек .DAT
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/view-git-graph.svg)

### `krl.openPointTableEditor` — Открыть таблицу точек KRL и FK/IK редактор (Пересчет Tool/Base)

**EN:** Open KRL Point Table & FK/IK Live Editor (Tool/Base Recalculation)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Открыть интерактивную таблицу точек KRL и пересчет Tool/Base
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/open-point-table-editor.svg)

### `krl.sendSelectionToChat` — Отправить выделенный фрагмент в KUKA AI Copilot

**EN:** Send Selection to KUKA AI Copilot

- **Доступ:** FREE
- **Где:** Editor context
- **Когда доступна:** `editorHasSelection`; `false`
- **Что делает:** Send Selection to KUKA AI Copilot
- **Как работает:** Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/send-selection-to-chat.svg)

### `krl.sendToDeveloper` — Отправить разработчику…

**EN:** Send to Developer…

- **Доступ:** FREE
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Отправить разработчику (Сильвестру) 3 отчета .md: паспорт робота, логи среды и аудит качества
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/telegramService.ts
- **Карточка:** [SVG](cards/send-to-developer.svg)

### `krl.cleanGitMetadata` — Очистка Git-метаданных Controller

**EN:** Clean Controller Git Metadata

- **Доступ:** FREE
- **Где:** Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`; `false`
- **Что делает:** Очистить заголовки &ACCESS, &REL, &PARAM для чистых Git-коммитов
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/clean-git-metadata.svg)

### `krl.batchShiftPoints` — Пакетное смещение точек (Tool/Base/Vector)

**EN:** Batch Shift Points (Tool/Base/Vector)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Применить геометрический оператор (:) или дельта-сдвиг к точкам в .src и .dat
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/batch-shift-points.svg)

### `krl.renameSignal` — Переименовать сигнал (алиас)

**EN:** Rename Signal (Set Alias)

- **Доступ:** FREE
- **Где:** Command Palette, Control Center, Editor context
- **Что делает:** Присвоить или изменить псевдоним сигнала ввода-вывода $IN/$OUT
- **Как работает:** Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/rename-signal.svg)

### `krl.safetyLens.toggle` — Переключить KRL Inline Safety Lens

**EN:** Toggle KRL Inline Safety Lens

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Отображение диагностик безопасности прямо в редакторе
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/errorLens.ts
- **Карточка:** [SVG](cards/safety-lens-toggle.svg)

### `krl.toggleProtectFolds` — Переключить режим защиты фолдов (Protect Folds)

**EN:** Toggle Protect Folds Mode (Lock ;FOLD Interior)

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Блокировать или разблокировать тело ;FOLD от случайного изменения
- **Как работает:** Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/toggle-protect-folds.svg)

### `krl.toggleAutoSelectSymbol` — Переключить умное автовыделение символов (клик/ПКМ)

**EN:** Toggle Smart Symbol Auto-Selection (Click/Right-Click)

- **Доступ:** FREE
- **Где:** KUKA Commands tree
- **Когда доступна:** `false`
- **Что делает:** Автоматически выделять имя переменной или системного символа KRL при одиночном клике мыши
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/smartSymbolSelection.ts
- **Карточка:** [SVG](cards/toggle-auto-select-symbol.svg)

### `krl.renumberPoints` — Перенумерация точек и синхронизация .dat

**EN:** Renumber Points & Synchronize .dat

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Последовательная пакетная перенумерация точек в .src движениях, фолдах и .dat
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/renumber-points.svg)

### `krl.review.showPanel` — Показать все измененные файлы (KRL Review)

**EN:** Show All Changed Files (KRL Review)

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Editor context
- **Когда доступна:** `krl.hasMultipleDiffs && (krl.hasActiveDiff || krl.isReviewActive)`
- **Что делает:** Показать список измененных KRL-файлов и диффы изменений
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/krlReviewService.ts
- **Карточка:** [SVG](cards/review-show-panel.svg)

### `krl.review.acceptAll` — Принять все изменения во всех документах

**EN:** Accept All Changes in All Files

- **Доступ:** FREE
- **Где:** Command Palette, Editor context
- **Когда доступна:** `krl.hasMultipleDiffs && (krl.hasActiveDiff || krl.isReviewActive)`
- **Что делает:** Accept All Changes in All Files
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/krlReviewService.ts
- **Карточка:** [SVG](cards/review-accept-all.svg)

### `krl.review.accept` — Принять изменение

**EN:** Accept Change

- **Доступ:** FREE
- **Где:** Command Palette, Editor context
- **Когда доступна:** `krl.hasActiveDiff || krl.isReviewActive`
- **Что делает:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/krlReviewService.ts
- **Карточка:** [SVG](cards/review-accept.svg)

### `krl.validateRsiXml` — Проверить XML-конфигурацию KUKA.RobotSensorInterface (RSI)

**EN:** Validate KUKA.RobotSensorInterface (RSI) XML Configuration

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Валидация XML-схемы KUKA.RobotSensorInterface, IP/порта и непрерывности индексов INDX
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/rsiSuite.ts
- **Карточка:** [SVG](cards/validate-rsi-xml.svg)

### `krl.validateWorkspace` — Проверить все файлы

**EN:** Check All Files

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl && !krl.isReviewActive && !krl.hasActiveDiff`
- **Что делает:** Полный аудит синтаксиса, типов и скоростей во всем проекте
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/validate-workspace.svg)

### `krl.checkForUpdates` — Проверить обновления

**EN:** Check for Updates

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree
- **Что делает:** Проверить наличие свежих версий KUKA KRL и обновить в 1 клик
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/updateGuard.ts
- **Карточка:** [SVG](cards/check-for-updates.svg)

### `krl.checkVkrcStatus` — Проверить статус автомобильного окружения VKRC / VASS

**EN:** Check VKRC / VASS Automotive Environment Status

- **Доступ:** PRO
- **Где:** Control Center
- **Когда доступна:** `false`
- **Что делает:** Проверка соответствия стандарту VW VKRC VASS
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/vkrcService.ts
- **Карточка:** [SVG](cards/check-vkrc-status.svg)

### `krl.checkVirtualControllerStatus` — Проверить статус виртуального контроллера

**EN:** Check Virtual Controller Status

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Проверка состояния виртуальных машин KRC через vmrun CLI
- **Как работает:** Нужна активная Pro/trial лицензия. Использует WCF OnlineServices или KUKAVARPROXY в read-only режиме.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/check-virtual-controller-status.svg)

### `krl.checkLicenseStatus` — Проверить статус лицензии

**EN:** Check License Status

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Диагностика активной лицензии и привязки к оборудованию
- **Как работает:** Нужен активный KRL-файл. Проверяет подпись/entitlement и не печатает ключи в UI.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/check-license-status.svg)

### `krl.checkSupportStatus` — Проверить статус шлюза поддержки

**EN:** Check Support Gateway Status

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Внутренняя диагностика support gateway. Вызывается из support-панели.
- **Что делает:** Check Support Gateway Status
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Возвращает диагностику/отчёт без изменения исходников.
- **Исходник:** client/src/features/telegramService.ts
- **Карточка:** [SVG](cards/check-support-status.svg)

### `krl.vkrcIndustrialSuite` — Промышленный комбайн Volkswagen VKRC / VASS6 (A33 WPS, Sammelmerker, Longtext, Controller Data Audit)

**EN:** Volkswagen VKRC / VASS6 Industrial Automation Suite (WPS, Sammelmerker, Longtext, Controller Data Audit)

- **Доступ:** PRO
- **Где:** Command Palette, Control Center
- **Что делает:** Инструменты автоматизации Volkswagen Group и аудит стандарта VASS
- **Как работает:** Нужна активная Pro/trial лицензия. Проверяет подпись/entitlement и не печатает ключи в UI.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/vkrc-industrial-suite.svg)

### `krl.viewRobotImage` — Просмотр изображения модели робота KUKA (Controller)

**EN:** View KUKA Robot Model Image (Controller)

- **Доступ:** FREE
- **Где:** Control Center
- **Когда доступна:** `false`
- **Что делает:** Визуализация кинематики манипулятора по паспорту $machine.dat
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/robotImageCatalogService.ts
- **Карточка:** [SVG](cards/view-robot-image.svg)

### `krl.openTelegramChat` — Прямой чат с инженером-разработчиком

**EN:** Direct Engineering Support

- **Доступ:** FREE
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Прямой чат и консультации с ведущим разработчиком в VS Code
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Открывает панель, редактор или webview с данными.
- **Исходник:** client/src/features/telegramService.ts
- **Карточка:** [SVG](cards/open-telegram-chat.svg)

### `krl.unwrapFold` — Развернуть / Очистить FOLD-оболочки

**EN:** Unwrap / Strip FOLD Envelopes

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Удалить границы ;FOLD и ;ENDFOLD с сохранением исходного кода
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/unwrap-fold.svg)

### `krl.unfoldAll` — Развернуть всё

**EN:** Unfold All

- **Доступ:** FREE
- **Где:** Command Palette, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl && !krl.isReviewActive && !krl.hasActiveDiff`
- **Что делает:** Развернуть все блоки ;FOLD
- **Как работает:** Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/unfold-all.svg)

### `krl.reverseTrajectory` — Реверс траектории движения

**EN:** Reverse Motion Trajectory (Path Inversion)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Инвертировать порядок точек движения вспять с поддержкой дуг CIRC и FOLD
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/reverse-trajectory.svg)

### `krl.semanticInterlockDiff` — Сверка зон блокировок (длина в мм) и тех-точек с бэкапом

**EN:** Compare Backup Interlock Zones (mm Path Length) & Tech Points

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Что делает:** Сравнение 3D-длин траекторий зон взаимных блокировок и тех-точек с бэкапом
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/semantic-interlock-diff.svg)

### `krl.foldAll` — Свернуть всё

**EN:** Fold All

- **Доступ:** FREE
- **Где:** Command Palette, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl && !krl.isReviewActive && !krl.hasActiveDiff`
- **Что делает:** Свернуть все блоки ;FOLD
- **Как работает:** Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/fold-all.svg)

### `krl.generateRsiCode` — Сгенерировать 4 мс KRL-драйвер и XML для KUKA.RSI

**EN:** Generate KUKA.RSI 4ms Real-Time KRL Driver & XML

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Генерация 4 мс (#IPO_FAST) или 12 мс (#IPO) шаблона KUKA.RSI (.src + .xml)
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Формирует отчёт или документ и открывает результат в редакторе/webview.
- **Исходник:** client/src/features/rsiSuite.ts
- **Карточка:** [SVG](cards/generate-rsi-code.svg)

### `krl.syncAllToBackupZip` — Синхронизировать все изменения проекта с .ZIP архивом

**EN:** Sync All Workspace Changes to Original Backup .ZIP

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Синхронизировать все измененные файлы проекта напрямую в исходный архив .ZIP
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Читает архив в памяти, без распаковки; оригинал не изменяется.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/krcZipMountService.ts
- **Карточка:** [SVG](cards/sync-all-to-backup-zip.svg)

### `krl.downloadLatestInvoice` — Скачать последний официальный B2B инвойс Dodo (PDF)

**EN:** Download Latest Dodo Corporate Invoice (PDF)

- **Доступ:** FREE
- **Где:** Control Center
- **Когда доступна:** `false`
- **Что делает:** Загрузка сгенерированного PDF счета
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/download-latest-invoice.svg)

### `krl.copyMachineFingerprint` — Скопировать Hardware ID (отпечаток ПК)

**EN:** Copy Machine Fingerprint (Hardware ID)

- **Доступ:** FREE
- **Где:** Command Palette, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Копирование HWID для привязки офлайн-лицензии
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/copy-machine-fingerprint.svg)

### `krl.copyCommitMessage` — Скопировать сообщение коммита

**EN:** Copy Commit Message

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Git-контекст: копирование сообщения коммита из GitLens-панели.
- **Что делает:** Copy Commit Message
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/copy-commit-message.svg)

### `krl.switchLanguage` — Сменить язык интерфейса

**EN:** Switch Interface Language

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree
- **Что делает:** Переключение языка интерфейса расширения KUKA KRL и отчетов
- **Как работает:** Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/switch-language.svg)

### `krl.sortDeclarations` — Сортировать объявления

**EN:** Sort Declarations

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Сортировать объявления по типам данных
- **Как работает:** Нужен активный KRL-файл. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/sort-declarations.svg)

### `krl.compareTwoRevisions` — Сравнить две любые ревизии файла (Diff)

**EN:** Compare Any Two Commit Revisions (Diff)

- **Доступ:** PRO
- **Где:** Editor context
- **Когда доступна:** `false`
- **Что делает:** Compare Any Two Commit Revisions (Diff)
- **Как работает:** Нужна активная Pro/trial лицензия. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/compare-two-revisions.svg)

### `krl.diffWithPrevious` — Сравнить строку с предыдущей ревизией коммита (Diff)

**EN:** Compare Line with Previous Commit Revision (Diff)

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Git-контекст: сравнение строки с предыдущей ревизией из GitLens-панели.
- **Что делает:** Compare Line with Previous Commit Revision (Diff)
- **Как работает:** Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/gitLensKrl.ts
- **Карточка:** [SVG](cards/diff-with-previous.svg)

### `krl.compareKrcBackup` — Сравнить файлы и координаты с бэкапом KRC (.zip)

**EN:** Compare File & Point Deltas with KRC Backup Archive (.zip)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Что делает:** Сравнить код и дельты точек E6POS с ZIP-бэкапом KRC
- **Как работает:** Нужна активная Pro/trial лицензия. Читает архив в памяти, без распаковки; оригинал не изменяется.
- **Результат:** Работает с контроллером/архивом; результат зависит от доступности KRC.
- **Исходник:** client/src/features/krcBackupDiff.ts
- **Карточка:** [SVG](cards/compare-krc-backup.svg)

### `krl.resolveDataIntegrity3Way` — Трехсторонняя синхронизация целостности точек (Fold <-> .DAT)

**EN:** Synchronize 3-Way Motion Data Integrity (Fold <-> .DAT)

- **Доступ:** PRO
- **Где:** Command Palette, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Синхронизация заголовков FOLD, внутренних параметров и .dat объявлений
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/resolve-data-integrity3-way.svg)

### `krl.cleanupUnusedVariables` — Удалить неиспользуемые переменные

**EN:** Clean Up Unused Variables

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Безопасное обнаружение и удаление неиспользуемых объявлений переменных
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/cleanup-unused-variables.svg)

### `krl.setOrganization` — Указать организацию для аналитики

**EN:** Set Organization for Usage Analytics

- **Доступ:** FREE
- **Где:** Command Palette
- **Что делает:** Set Organization for Usage Analytics
- **Как работает:** Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/set-organization.svg)

### `krl.smartDuplicateMotionFold` — Умное дублирование фолда движения (Авто-создание новой точки в .dat)

**EN:** Smart Duplicate Motion Fold (Auto-Create New Point in .dat)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Дублировать фолд движения с авто-созданием следующей точки в .dat
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Анализирует FOLD/SPLINE-структуры и сохраняет баланс регионов.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/advancedEngineeringSuite.ts
- **Карточка:** [SVG](cards/smart-duplicate-motion-fold.svg)

### `krl.manageSubscription` — Управление подпиской и поддержка (Отмена / Возврат / Инвойсы)

**EN:** Manage Subscription / Support (Cancel / Refund / Invoices)

- **Доступ:** FREE
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** Управление подпиской, отмена и возврат. Портал/лицензионная панель, не палитра.
- **Что делает:** 1-Click отмена подписки, безусловный возврат средств, инвойсы и прямая связь с автором
- **Как работает:** Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/manage-subscription.svg)

### `krl.manageInvoices` — Управление счетами и коммерческими предложениями (B2B)

**EN:** Corporate Invoices & Quotes

- **Доступ:** PRO
- **Где:** Internal / context-only
- **Когда доступна:** `false`
- **Почему скрыта:** B2B-счета и цитаты. Портал/продажи, намеренно не в палитре.
- **Что делает:** Управление корпоративными счетами, КП и закрывающими актами
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Работает с лицензией/порталом; состояние фиксируется в защищённом хранилище.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/manage-invoices.svg)

### `krl.exportPlcTags` — Экспорт тегов ПЛК (Siemens TIA Portal XML / TwinCAT 3 GVL / CSV)

**EN:** Export PLC Fieldbus Tags (Siemens TIA Portal XML / TwinCAT 3 GVL / CSV)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center
- **Когда доступна:** `false`
- **Что делает:** Экспорт сигналов SIGNAL и $IN/$OUT в Siemens TIA Portal XML/SDF, Beckhoff TwinCAT 3 GVL и CSV
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/visionAndPlcSuite.ts
- **Карточка:** [SVG](cards/export-plc-tags.svg)

### `krl.exportWorkcellToKrl` — Экспорт траекторий Workcell Simulator VCMX в KUKA KRL (.src/.dat)

**EN:** Export Workcell Simulator VCMX Trajectories to KUKA KRL (.src/.dat)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Экспорт траекторий и логики из .vcmx / layout.rsc напрямую в модули .src и .dat
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/workcellPackageSuite.ts
- **Карточка:** [SVG](cards/export-workcell-to-krl.svg)

### `krl.exportHardwareIdFile` — Экспортировать запрос Hardware ID в файл (.lic)

**EN:** Export Machine Hardware ID Request File (.lic)

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Сохранить аппаратный Hardware ID в файл запроса (.lic) для переноса на флешке
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/features/license.ts
- **Карточка:** [SVG](cards/export-hardware-id-file.svg)

## KRL AI

### `krl.mcp.copyConfig` — Копировать конфигурацию MCP (Cursor, Claude, Antigravity)

**EN:** Copy MCP Configuration (Cursor, Claude, Antigravity)

- **Доступ:** FREE
- **Где:** Command Palette, KUKA Commands tree, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Скопировать конфиг MCP-сервера для AI Pair-Programmer
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/mcpBridgeServer.ts
- **Карточка:** [SVG](cards/mcp-copy-config.svg)

### `krl.mcp.status` — Показать статус локального моста MCP

**EN:** Show MCP Bridge Status

- **Доступ:** FREE
- **Где:** Command Palette, Control Center
- **Когда доступна:** `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Проверить статус работы сервера Model Context Protocol
- **Как работает:** Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/features/mcpBridgeServer.ts
- **Карточка:** [SVG](cards/mcp-status.svg)

## KRL CAM

### `krl.splitProgram` — Разделить большую CAM-программу на подпрограммы

**EN:** Split Large CAM Program into Subprograms

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Разбиение больших траекторий на подпрограммы с сохранением целостности FOLD и инициализаций
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Изменяет KRL-код или companion-файл; используйте review/diff и Undo.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/split-program.svg)

### `krl.linToCircArcFitting` — Аппроксимация полилиний LIN → дуги CIRC (3D)

**EN:** LIN → CIRC 3D Arc Fitting (Chordal Tolerance)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Замена густых цепочек LIN/SLIN на гладкие 3D-дуги CIRC/SCIRC с заданным допуском хорды
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/lin-to-circ-arc-fitting.svg)

### `krl.editStatusTurn` — Визуальный редактор битов Status (S) и Turn (T)

**EN:** Visual Status (S) & Turn (T) Bitmask Editor

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`
- **Что делает:** Декодирование и пакетное редактирование битовых масок конфигурации осей S и T
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/edit-status-turn.svg)

### `krl.radiusCompensation` — Коррекция 2D-контура на радиус инструмента (G41/G42)

**EN:** 2D Contour Tool Radius Compensation (G41/G42)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Эквидистантное смещение 2D-контура в плоскости XY с подрезкой углов по биссектрисе
- **Как работает:** Нужна активная Pro/trial лицензия. Работает с $IN/$OUT, сигналами и топологией шины.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/radius-compensation.svg)

### `krl.adjustVelocities` — Пакетное масштабирование скоростей (.src/.dat)

**EN:** Batch Scale & Cap Program Velocities (.src/.dat)

- **Доступ:** PRO
- **Где:** KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `false`
- **Что делает:** Синхронное масштабирование $VEL.CP, inline-форм Vel= и LDAT/PDAT в .src и .dat
- **Как работает:** Нужна активная Pro/trial лицензия. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Выполняет профильную операцию расширения и показывает результат в VS Code.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/adjust-velocities.svg)

### `krl.generateSetupSheet` — Сформировать карту наладки (Setup Sheet / Rüstplan)

**EN:** Generate Robot Setup Sheet (Rüstplan)

- **Доступ:** PRO
- **Где:** Command Palette, KUKA Commands tree, Control Center, Editor context
- **Когда доступна:** `resourceLangId == krl`; `resourceLangId == krl || workspaceFolderCount > 0`
- **Что делает:** Генерация печатной карты наладки: паспорт программы, TOOL_DATA, BASE_DATA, сигналы I/O
- **Как работает:** Нужна активная Pro/trial лицензия. Нужен активный KRL-файл. Использует открытый модуль, LSP-парсер и companion .dat.
- **Результат:** Формирует отчёт или документ и открывает результат в редакторе/webview.
- **Исходник:** client/src/main.ts
- **Карточка:** [SVG](cards/generate-setup-sheet.svg)

