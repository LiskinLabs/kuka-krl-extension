# Donor Gap Analysis — Industrial Robotics Suite

Дата: 2026-11-03. Внутренний документ. Названия сторонних продуктов в файле
намеренно заменены на `Donor A` и `Donor B`.

## 1. Что измерено

| Параметр | Donor A (4.10 build) | Donor B (1.3 build) |
|---|---|---|
| Установленный build | 4.10.1.335 / 20250123.28 | 1.3.3.119 / 20260812.11 |
| 3D engine | 4.10.1 | 5.0.1 |
| Объём установки | 2 221.6 MB, 9 575 files | ~1 200 MB, Python 3.13 included |
| Скриптовый слой | Python 2 + code snippets + complete API | Python 3.13 + C# scripting API + headless runner |
| Форматы | `.vcmx` / `.vcm` / `.vcax` (ZIP), `layout.rsc`, `model.xml`, `component.dat`, `.bk0`, `.snippet` | `.vcmx`, `layout.rsc`, `component.rsc`, C# `.csx`, `SimScriptRunner`, `.wpsdf` |
| Интеграции | OPC UA, RCS, fieldbus catalogs, 3D/PDF report templates | RCS, OPC UA, online deployment, safety configuration, cell diagram |
| Документация | Public API CHM, Python API, shortcut map | Scripting API markdown + `ISimAutomation` contract |

Ключевой вывод: доноры — это не «редактор KRL», а **среда 3D-моделирования +
программный страницы + online deployment + scripting API**. Наше расширение
сильнее в статическом анализе, FOLD/.dat-целостности, backup-forensics и
отчётности, но слабее в 3D, интерактивной симуляции, каталоге компонентов и
операторском UX.

Дополнительные UX-факты из установленных профилей:
- 23 глобальных shortcut с контекстами `Author`, `Teach`, `Configure`, `All`;
  базовые действия (open/save/undo/redo/copy/paste/delete/select-all) совпадают
  с VS Code, но `Teach` добавляет `Ctrl+Q` (toggle statement) и `Back`
  (delete path teach point).
- Профиль системы содержит 1–6 внешних осей и пять уровней SafeOperation
  (`S`, `M`, `L`, `XL`, `XXL`) — это подтверждает, что external axes и
  safety envelope нужно проектировать как first-class сущности, а не как
  текстовые поля.

## 2. Таблица разрывов

Оценка: 10 — ежедневная полевая ценность; 1 — вспомогательная.
Сложность: S — до 1 недели, M — 2–4 недели, L — 1–2 месяца, XL — квартал+.

| # | Функция | Донорский сценарий | Наша текущая поддержка | Пробел | Ценность | Сложность | Вердикт |
|---:|---|---|---|---|---:|---|---|
| 1 | 3D viewport ячейки | Интерактивная сцена, камера, выбор компонентов, drag/drop | 2D SVG/flowchart; standalone sim в docs; в extension 3D нет | Нет 3D webview, каталога моделей, выбора и синхронизации со строкой KRL | 10 | XL | **ADD** (MVP) |
| 2 | Program page | Постраничный редактор программы, inline forms, свойства | LSP, FOLD, snippets, point table, KFD forms, formatter | Нет графического program page и property panel | 9 | M | **STRENGTHEN** |
| 3 | `.src` ↔ `.dat` sync | Программная страница пишет точку и её DAT-структуры | `krl.syncPointsToDat`, 3-way integrity, smart duplicate, renumber, point table | Нет транзакционного batch-sync с conflict UI и автодополнением FDAT/PDAT | 10 | M | **STRENGTHEN** |
| 4 | Шаблоны и snippets | 21 KRL snippet, drawing/PDF templates, Python snippets | Snippets, scaffold, snippet generator | Нет версионируемого каталога motion/logic/safety-шаблонов и командных шаблонов | 8 | S–M | **STRENGTHEN** |
| 5 | Refactoring / rename | Переименование символов и точек в программе | Rename provider, references, workspace symbols, call hierarchy | Нет workspace-wide preview, rename сигналов/точек с `.dat` и FOLD | 8 | M | **STRENGTHEN** |
| 6 | Типы, единицы, write-access | Поля свойств с типами и единицами | Completion, hover, diagnostics, inlay hints | Нет unit-aware подсказок (mm/deg/%), read/write badge, range hints | 7 | M | **STRENGTHEN** |
| 7 | Live read-only dashboard | Online monitor: сигналы, состояние, logbook | WCF/KVP/iiQKA/OPC UA detection, telemetry, dashboard, hot backup | Нет профилей подключения, watchlists, live logbook и доказательства read-only | 10 | M | **STRENGTHEN** |
| 8 | Transport abstraction | Несколько connectivity add-on | WCF + KVP + iiQKA + OPC UA port detection; EKI validator/generator | Нет единого transport interface и полноценного OPC UA browse/read | 9 | L | **ADD** |
| 9 | Offline backup SCADA | Анализ проекта/бэкапа, топология, сигналы | Archive inspector, passport, I/O matrix, event logs, diff, interlock | Нет графа hardware topology, Profinet/EtherCAT tree, external axes | 10 | M–L | **STRENGTHEN** |
| 10 | I/O matrix + physical channels | Cell diagram / signal connection | I/O matrix, signal dictionary, EKI validator, PLC tag export | Нет привязки к физическим каналам и fieldbus-адресам из `.wvs` | 9 | M | **STRENGTHEN** |
| 11 | Event log triage | Logbook и event viewer | EVT/EVTX parser, KSS catalog, unified timeline, domain classification | Нет live logbook, правил эскалации и fleet-агрегации | 9 | S–M | **STRENGTHEN** |
| 12 | Revision timeline / diff | Сравнение версий проекта | Point deltas, interlock/tech diff, semantic diff, HTML report | Нет визуального timeline, module-level diff, rollback | 9 | M | **STRENGTHEN** |
| 13 | Cycle time | Симуляция времени цикла и stopping distance | Path length, motion stats, dynamic analysis, singularity, axis velocity | Нет полной модели ускорений/торможения, wait states, external axes | 9 | L | **STRENGTHEN** |
| 14 | Collision detection | PhysX collision, collision zones | CollisionGuard template, interlock path length, no mesh collision | Нет capsule/mesh collision, clearance map, collision report | 8 | XL | **ADD** (phase 2) |
| 15 | Reach / singularity | Reachability и singularity checks | Dynamic analysis, point-table singularity, reach checks, robot catalog | Нет полного path sampling и external-axis reach | 8 | M | **STRENGTHEN** |
| 16 | Tool/base management | Tool/base wizard, load data | Tool/base overview, recalculation, 3-point base, SVD calibration, load audit | Нет 3D tool/base editor и payload wizard | 9 | M | **STRENGTHEN** |
| 17 | Cell diagram / signal binding | Cell diagram, signal connection, flow groups | Flowchart CFG, I/O matrix, workcell layout parser, transport links | Нет редактируемого cell graph и signal bindings | 7 | L | **ADD** |
| 18 | Online deployment | Deploy to virtual/real controller | Virtual controller bridge, deploy to VM, real controller read-only | Нет staged deploy на реальный контроллер (сознательное ограничение) | 7 | L | **HIDE / owner decision** |
| 19 | Headless scripting | C# script runner, Python API, headless mode | MCP bridge (read-only commands), no public CLI | Нет стабильного automation API/CLI и JSON schema | 8 | M | **ADD** |
| 20 | Reports / acceptance | PDF/BOM/drawing templates | Acceptance protocol, setup sheet, quality report, superior engine, branding | Нет PDF export, drawing templates, BOM и template editor | 9 | M | **STRENGTHEN** |
| 21 | Component/model catalog | 3D eCatalog, robot models | Robot image catalog (SVG), KUKA robot JSON, no 3D assets | Нет license-safe 3D каталога и LOD | 8 | L | **ADD** |
| 22 | Safety configuration | Safety rule editor, PROFIsafe | Safety lens, ISO 13849 linter, SafeOperation artifacts in reports | Нет редактора правил и safety I/O mapping | 9 | XL | **ADD** |
| 23 | Operator UX | Ribbon, docked panels, property grid, context menus | Control Center, tree views, 124 commands, webviews | Нет единого workspace/project explorer и property inspector; перегрузка палитры | 10 | L | **STRENGTHEN** |
| 24 | i18n | Многоязычный UI | 6 locales, 248 manifest keys, report/acceptance i18n | Не все новые строки покрыты | 7 | S | **KEEP** |
| 25 | Telemetry/privacy | Vendor telemetry | Opt-in, no PII, org opt-in, retention | Нет критического пробела; сохранять текущую модель | 6 | S | **KEEP** |

## 3. Приоритеты 1–15

### P1. Read-only archive inspector + passport — **сделано в 1.9.9**

Донор: отдельный просмотр проекта/бэкапа без загрузки в 3D.

Было: панель `KrcBackupArchiveExplorerPanel` существовала, но не была
подключена; `krl.openBackupZipExplorer` монтировал архив и перезагружал окно.
Паспорт не читал фактический `am.ini` (`RobName:... IRSerialNr:...`).

Сделано:
- `server/src/lib/archivePassport.ts` — чистые парсеры `am.ini` и `$machine.dat`.
- `client/src/features/krcArchiveExplorer.ts` — паспорт, `openKrcBackupArchiveExplorer`, theme-only CSS.
- `client/src/main.ts` — `krl.openBackupZipExplorer` открывает инспектор, а не mount.
- `tests/test_archive_passport.js`, `test_v192_backup_archive_explorer.js`.

Осталось: кнопка «Mount as project» уже есть в панели; добавить явную кнопку
«Open read-only» в дереве Fleet и горячую клавишу.

### P2. Operator Console / единый Project Explorer

Донор: ribbon + docked tree + property grid + контекстные действия.

Сейчас: 124 команды, 45 скрытых, Control Center — веб-дашборд, а не рабочая
навигация. Инженеру приходится искать действие в палитре.

Добавить:
- `client/src/features/operatorConsole.ts` — 3-панельный webview: Project / Inspector / Actions.
- `client/src/features/projectModel.ts` — единая модель контроллера: KRC root, robot, programs, DAT, backups, event logs.
- `contributes.views` — `krl.projectExplorer`, `krl.inspector`, `krl.actions`.
- Команды `krl.project.open`, `krl.project.refresh`, `krl.project.reveal`.

Тесты: `tests/test_operator_console.js`, E2E: открыть 5 публичных архивов,
проверить дерево и контекстные действия.

### P3. 3D kinematic digital twin MVP

Донор: 3D viewport с роботом, камерой и синхронизацией со строкой программы.

Сейчас: 3D нет; есть FK/IK, point table, SVG.

MVP:
- `client/src/features/digitalTwinPanel.ts` — webview с Three.js (theme-agnostic, CSP nonce).
- `server/src/lib/robotMeshCatalog.ts` — оригинальные Liskin Labs примитивы (цилиндры/капсулы) по DH-параметрам, без vendor-мешей.
- IPC: `vscode.postMessage({type:'pose', joints})` ↔ `acquireVsCodeApi().postMessage({type:'seek', line})`.
- Синхронизация: `onDidChangeTextEditorSelection` → `solveForwardKinematics` → postMessage.
- Dispose: `renderer.dispose()`, `geometry.dispose()`, `material.dispose()`, `cancelAnimationFrame`.

Тесты: `test_digital_twin_geometry.js` (FK parity), E2E: панель открывается,
шлёт pose, закрывается без утечки WebGL (счётчик контекстов).

### P4. Interactive simulation stepper

Донор: пошаговое выполнение программы, пауза на `WAIT FOR`, `HALT`, `IF`.

Сейчас: динамический анализ считает, но не исполняет программу.

Добавить:
- `server/src/lib/krlInterpreter.ts` — безопасный интерпретатор подмножества KRL (motion, IF, FOR, WHILE, WAIT, HALT, I/O).
- `client/src/features/simulationStepper.ts` — панель Play/Pause/Step/Reset, подсветка строки.
- Контракт: `{type:'step'|'run'|'pause'|'reset', breakpoints}`.

Тесты: `test_krl_interpreter.js` на demo-workspace и 5 публичных архивах.

### P5. Cycle-time 2.0

Донор: время цикла с ускорениями, braking, stopping distance.

Сейчас: `motionStats` + `dynamicAnalysis` дают оценку пути и скоростей.

Добавить:
- `server/src/lib/cycleTimeEngine.ts` — trapezoidal/triangular profile, `$ACC`, `$APO`, `$VEL`, wait states.
- `client/src/features/cycleTimeReport.ts` — таблица по сегментам, узкие места, SVG.

Тесты: `test_cycle_time_engine.js` с эталонными профилями.

### P6. Collision preflight

Донор: PhysX collision.

Сейчас: статический CollisionGuard и interlock path length.

MVP без mesh:
- `server/src/lib/capsuleCollision.ts` — капсулы звеньев, AABB сцены, clearance.
- `client/src/features/collisionPreflight.ts` — отчёт «столкновение/зазор/не проверить».

Тесты: синтетические сцены + реальные траектории.

### P7. Tool/base graphical wizard

Донор: tool/base wizard с 3D.

Сейчас: 3-point calculator, SVD calibration, point table.

Добавить:
- `client/src/features/toolBaseWizard.ts` — 3 точки, live FK/IK, payload, preview.
- `server/src/lib/toolBaseValidation.ts` — проверка коллизий и лимитов.

Тесты: `test_tool_base_wizard.js`.

### P8. Live controller profiles + watchlists + logbook

Донор: online connection, signal monitor, logbook.

Сейчас: WCF/KVP/iiQKA/OPC UA detection, dashboard, hot backup; read-only.

Добавить:
- `client/src/features/liveProfiles.ts` — профили контроллеров, read-only policy.
- `client/src/features/signalWatchlist.ts` — `$IN/$OUT/$FLAG/$TIMER/$CYCFLAG/$POS_ACT/$AXIS_ACT`.
- `client/src/features/liveLogbook.ts` — поток `KrcLog`.

Тесты: mock WCF/KVP/OPC UA серверы, E2E без реального контроллера.

### P9. Transport abstraction (OPC UA / EKI)

Донор: несколько connectivity add-on.

Сейчас: WCF + KVP + iiQKA, OPC UA только port detection.

Добавить:
- `server/src/lib/transport.ts` — `IControllerTransport` с `connect/read/watch/disconnect`.
- `server/src/lib/opcUaTransport.ts` — browse/read, certificate trust.
- `server/src/lib/ekiTransport.ts` — EKI XML channel.

Тесты: `test_transport_contract.js`, mock OPC UA server.

### P10. Backup revision timeline + fleet dashboard

Донор: project versions и сравнение.

Сейчас: diff и fleet explorer есть.

Добавить:
- `client/src/features/revisionTimeline.ts` — timeline по датам, KSS, robot serial, event logs.
- `client/src/features/fleetDashboard.ts` — агрегация по цеху, KSS, моделям, ошибкам.

Тесты: 5 публичных архивов + 2 реальные ревизии.

### P11. Report pipeline consolidation

Донор: PDF/BOM/drawing templates.

Сейчас: три отчёта и superior engine.

Добавить:
- `server/src/lib/reportTemplate.ts` — единый шаблон (HTML/PDF/CSV), sections, branding.
- `client/src/features/reportStudio.ts` — выбор секций, preview, export.
- PDF через `pdfkit`/`playwright` (или существующий `PdfSharp` не использовать — лицензия).

Тесты: snapshot HTML, PDF header, CSV columns.

### P12. Automation API / headless CLI

Донор: script runner и Python API.

Сейчас: MCP bridge (read-only), no CLI.

Добавить:
- `cli/liskin-krl.js` — `analyze`, `diff`, `report`, `io`, `validate`.
- JSON schema и exit codes.
- MCP tools: `krl.analyze`, `krl.diff`, `krl.report`.

Тесты: CLI на 5 архивах, schema validation.

### P13. Safety rule editor

Донор: safety configuration.

Сейчас: safety lens, linter, SafeOperation artifacts в отчётах.

Добавить:
- `client/src/features/safetyRuleEditor.ts` — rules, zones, PROFIsafe mapping.
- `server/src/lib/safetyRuleValidator.ts` — проверка дубликатов, coverage, ISO 13849.

Тесты: synthetic rule sets + acceptance report.

### P14. License-safe 3D model catalog

Донор: eCatalog.

Сейчас: SVG silhouettes.

Добавить:
- `media/models/*.glb` — оригинальные Liskin Labs модели (low-poly).
- `server/src/lib/modelCatalog.ts` — metadata, LOD, collision proxies.

Тесты: glTF validation, размер, отсутствие vendor assets.

### P15. Workspace-wide refactor/rename preview

Донор: rename в program page.

Сейчас: rename provider, references.

Добавить:
- `server/src/features/renamePreview.ts` — workspace edit + конфликты.
- `client/src/features/refactorPreview.ts` — diff по всем файлам.

Тесты: 5 архивов, конфликтующие имена, `.dat` sync.

## 4. Clean-room правила

- Не копировать vendor-код, ресурсы, шаблоны, 3D-меши, имена продуктов.
- Не читать vendor installation paths в runtime.
- Все алгоритмы — оригинальная реализация Liskin Labs по публичным стандартам
  (KRL, KSS, DH, ISO 9409-1, ISO 13849-1, Profinet, EtherCAT, OPC UA).
- Новые файлы и UI — только Liskin Labs naming.
- Для каждого нового модуля — provenance-запись: автор, дата, источник
  (публичный стандарт/собственная реализация).

## 5. Acceptance

- 5 публичных архивов открываются read-only, hash не меняется.
- 2 реальные ревизии дают дельты X/Y/Z/A/B/C и S/T (S/T — controlled test).
- 124 команды: 86 в sweep + 2 dedicated в dev + 36 классифицированных skip.
- `npm test` — 0 failed.
- `npm audit --omit=dev` — 0 vulnerabilities.
- integrity manifest — 8 files, 0 bad.
- VSIX — без vendor DLL и `resources/system`.
