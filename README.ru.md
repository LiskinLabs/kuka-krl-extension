<h1 align="center">KRL Engineering Toolkit для роботов KUKA®</h1>

<p align="center">
  Языковой сервер KRL, статический анализ безопасности, сравнение бэкапов без распаковки, инспектор WorkVisual (<code>.wvs</code>) и живая телеметрия контроллера в VS Code, Google Antigravity, Cursor и Windsurf.<br />
  Поддержка <b>KR C2, KR C4 и KR C5 (micro / -2)</b> · <code>KSS 5.4–8.7</code> · <code>VSS (VKRC) 8.3–8.7</code> · <code>iiQKA.OS2 9.0–9.4</code> · <b>100% локально в RAM · Без отправки кода в облако</b>
</p>

<p align="center">
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.md">English</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.ru.md"><b>Русский</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.de.md">Deutsch</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.tr.md">Türkçe</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.es.md">Español</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/version-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=VS%20Code%20Marketplace&color=FF6600" alt="VS Code Marketplace" /></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/installs-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=Marketplace%20Installs&color=2563EB" alt="Установки" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/v/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX" alt="Open VSX" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/dt/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX%20Downloads" alt="Скачивания Open VSX" /></a>
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/releases"><img src="https://img.shields.io/badge/Release-v1.12.9-FF6600?style=flat-square&logo=visualstudiocode&logoColor=white" alt="Release v1.12.9" /></a>
  <a href="https://secure.software/vscode/packages/liskinlabs/kuka-krl-extension"><img src="https://img.shields.io/badge/Spectra%20Assure-PASSED%20(0%20CVE)-10b981?style=flat-square&logo=shield&logoColor=white" alt="Spectra Assure Security Check" /></a>
  <a href="https://liskinlabs.com/"><img src="https://img.shields.io/badge/Fleet%20Audited-4.13M%2B%20LoC-10b981?style=flat-square" alt="Проверено 4.13M+ строк" /></a>
  <a href="https://liskinlabs.com/ru/guide/command-reference"><img src="https://img.shields.io/badge/Commands-132%20(51%20Free%20%7C%2081%20Pro)-0EA5E9?style=flat-square" alt="132 команды" /></a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><b>Установить из Marketplace</b></a> ·
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><b>Установить из Open VSX</b></a> ·
  <a href="https://liskinlabs.com/ru/"><b>Документация</b></a> ·
  <a href="https://liskinlabs.com/guide/vs-code-for-kuka-krl"><b>Гайд: VS Code для KUKA KRL</b></a> (<a href="https://liskinlabs.com/ru/guide/vs-code-for-kuka-krl"><b>RU</b></a>) ·
  <a href="https://liskinlabs.com/llms.txt"><b>llms.txt (AI Docs)</b></a> ·
  <a href="https://sim.liskinlabs.com/"><b>3D-симулятор</b></a> ·
  <a href="mailto:info@liskinlabs.com"><b>info@liskinlabs.com</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md"><b>Поддержка и Air-Gap</b></a>
</p>

> **Автоматический 14-дневный триал Pro (без банковской карты):** При первой установке все 77 Pro-модулей включаются автоматически на 14 дней, после чего расширение само переходит в бесплатный режим Free Community (`krl.openPricingPlans`). B2B-продажи, КП и официальные счета выставляет **Dodo Payments** (Merchant of Record).

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/free/control-center/control_center_teaser.gif" width="780" alt="Панель управления KRL Engineering Toolkit и живая телеметрия контроллера" />
</p>

---

## Типовые проблемы на контроллере, которые находятся до загрузки на пульт

| Проблема на ячейке | Что пропускает обычный редактор | Как помогает KRL Engineering Toolkit |
|---|---|---|
| **Пропуск `BRAKE` перед `RESUME`** | `RESUME` в прерывании без `BRAKE` вызывает останов предпросмотра (робот доезжает активный сегмент вместо немедленного торможения) и приводит к `KSS 1584` при несовпадении стека / `$ADVANCE=0` | Анализатор выявляет отсутствие `BRAKE` (или `INTERRUPT WITH BRAKE`), а `Ctrl+.` вставляет `BRAKE` с предпросмотром Diff |
| **Срыв Advance Run (`$OUT` / `WAIT`)** | Прямая запись `$OUT` внутри сглаживания `C_DIS` или сплайна вызывает Vorlaufstopp | Подсвечивает строки срыва предпросмотра и предлагает `TRIGGER WHEN DISTANCE=0 DELAY=0 DO $OUT[...] = TRUE` |
| **Смещение точек после смены** | Операторы правят `E6POS` на SmartPAD без фиксации отличий | Монтирует `.zip` / `.ibz` / `KRCDiag` в памяти (`< 80 мс`) и считает 6D-дельты (`ΔX, ΔY, ΔZ, A, B, C`) в стандартном Diff |
| **Рассинхрон `;FOLD`, `.dat` и версий** | Ручные правки меняют `;Params`, оставляют `PDAT.VEL` на KSS 9.x или ставят движение внутри `DRYRUN ... ENDDRYRUN` | Синхронизирует `;FOLD`, `.dat`, `SVEL_CP2` / `PDAT` / `LDAT` (`16` профилей `KSS 5.4–9.4`) и запрещает движение внутри `DRYRUN` |
| **UTF-8 BOM и кодировки файлов** | Неверная кодировка ломает кириллицу / умлауты, а неожиданный UTF-8 BOM `\xEF\xBB\xBF` мешает на ANSI-контроллерах KSS 8.x | Корректно работает с UTF-8 без BOM (`iiQKA.OS2`), `CP1251`, `Windows-1252` и `UTF-16LE` с обратной записью в `.dat` |
| **Разбор `.wvs` и I/O без тяжёлых IDE** | Нужен WorkVisual под Windows только для просмотра топологии шины или сигналов | Читает `.wvs` / `.vcmx` на Windows, macOS и Linux и работает по официальным портам KUKA (`49002`, `443`, `4840`, `7000`) |

---

## Проверенная база и безопасность

- **Проверено на 108 реальных бэкапах KUKA**: проанализировано `4,136,829` строк рабочего кода за `25.4 с`.
- **Справочник KSS**: `1,072` системных переменных (`989` KSS 8.7/iiQKA + `83` KSS 5.x legacy), `297` функций KRL / EKI 6.x / RSI 6.x, `151` структура, `131` перечисление, `1,561` код ошибок (`KSS00001–KSS39999`), `49` курируемых профилей роботов KUKA (+ динамический парсер `R(\d+)`) и `132` команды (`51` Free + `81` Pro).
- **Новое в v1.12.8**: строгое разделение live-контроллеров (`iiQKA.OS2` gRPC/SPOC vs `KSS Classic / OfficeLite` WCF/SMB) в тулбаре, статус-баре, палитре команд `F1` и на всех 6 языках (`en`, `ru`, `de`, `es`, `it`, `tr`); **кнопка Save / вращающийся спиннер Syncing / некликабельный Synced в `editor/title` и статус-баре при активном `Live Save`** + **безопасная двусторонняя синхронизация Робот ↔ VS Code** (автоподтягивание изменений и новых файлов с робота, защита грязных локальных правок через Diff при конфликтах, без автоудаления локальных файлов); автоматический холодный монтаж SMB (`Z:\R1`, без запроса пароля, защита от дублей в плоском `R1`, корректная кодировка OEM-ошибок Windows); безопасная двухшаговая подготовка KSS Restore (`D:\BackupAll.zip` + SHA-256) и отдельный диагностический пакет; KSS Compile Gate и прямое сохранение (`Live Save`, сначала VRC); единая дизайн-система и адаптивный логотип во всех 16 дашбордах с 6-язычными Hover-подсказками (`krl.ui.hoverTooltipsEnabled`); интерактивная вкладка **SCADA Health** (кликабельные `$STOPMESS` / `$MOVE_ENABLE` и коды ошибок); интерактивные дашборды **Инженерного отчёта** (PDF/Word/CSV/MD) и **Справочника ошибок KSS**; удалены 11 устаревших/дублирующих команд (включая старые UI-команды `.vcmx`).
- **Проверка на контроллерах**: протестировано на `KSS 8.6.2 (OfficeLite)`, `KSS 8.7 (KR C5)`, `iiQKA.OS2 9.2.3 (VRC)` и `iiQKA.OS2 9.3.4 (KR C5)`.
- **Безопасность и Air-Gap**: ReversingLabs Spectra Assure PASSED (`0 CVE`), `100%` локальная обработка в RAM, без выгрузки кода в облако, офлайн-лицензии Ed25519 `.lic`.

---

## Основные инженерные модули

### 1. Live-монитор контроллера, полевые шины I/O и диагностика `[PRO]`
Прямой обмен с контроллером на Node.js/TypeScript без WorkVisual, KUKA.Sim, Python и сторонних DLL:
- **Официальные порты KUKA (`GC464` / `GC855`)**: `WCF OnlineServices` (`TCP 49002`), `iiQKA.OS2` gRPC/TLS (`TCP 443`, авторизация Ory Kratos), диагностический зонд `OPC UA` (`TCP 4840`), `KUKAVARPROXY / C3Bridge` (`TCP 7000`), Ethernet KRL / RSI (`54600–54615`, `49152+` / `60809`).
- **Автопоиск и `SecretStorage`**: обнаружение роботов без зашитых IP и паролей по умолчанию, опциональный Cross-Subnet Scout (`krl.liveController.autoScanSubnets`) и хранение паролей по каждому хосту в VS Code `SecretStorage` (`krl.live.changeCredentials`).
- **Раздельные транспорты по платформам**:
  - **iiQKA.OS2 (KSS 9.x / VRC)**: gRPC/TLS + Ory Kratos, `Sync ← iiQKA`, `Deploy (SPOC)` с автоматическим **KSS Compile Gate**, прямое сохранение (`Live Save`, сначала VRC), онлайн-восстановление `.ibz` и команды `F1` только для iiQKA (`krl.live.runCompileGate`, `krl.live.writeVariable`, `krl.live.controlInterpreter`, `krl.live.checkDiskSpace`).
  - **KSS Classic / OfficeLite (KSS 5.x–8.x)**: `WCF OnlineServices` (`49002`/`49010`) + автоподключение SMB (`Z:\R1`), `Sync ← KSS`, `Deploy (SMB)` с защитой от дублей в `R1` и внешним бэкапом, безопасная двухшаговая подготовка **Restore (`D:\BackupAll.zip`)** с проверкой SHA-256 и отдельный **Диагностический пакет**.
- **4096 пинов I/O, фильтр `CFG` (`KrcIoSignals.xml`) и `UserTexts.kxr`**: загрузка `$config.dat`, `$machine.dat`, меток PROFINET/iiQWorks и описаний SmartPAD `UserTexts.kxr`; банки по 128 пинов, переход к `$IN[n]`, Watch SVG-тренды (пресеты `.vscode/krl-watch.json`), журнал сообщений SmartPAD (`krl.live.openMessages`) и интерактивная вкладка **SCADA Health** с фильтрами `Все/FAIL/WARN/PASS`.

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/kuka-live-bridge/live_telemetry.gif" width="760" alt="Инспектор сигналов ввода-вывода и встроенные подсказки" />
</p>

### 2. Статический аудит, безопасный авторемонт и миграция `[PRO]`
- **Детерминированный Diff-ремонт (`krl.fixAllSafeIssuesInFile`)**: исправляет пропуск `BRAKE` перед `RESUME`, не-ASCII в коде, `$LOAD` без `BAS(#TOOL)`, рассинхрон `;FOLD`/`;ENDFOLD`, `FOR STEP 0`, дубли сглаживания (`C_DIS`, `C_PTP`) и ;Params через VS Code Diff с откатом по AST и очисткой неиспользуемых переменных (`krl.cleanupUnusedVariables`).
- **Соответствие правилам KRL и `iiQKA.OS2`**: матрица аппроксимаций `KSS 5.4–8.7` / `iiQKA.OS2 9.0–9.4` (`C_APX`, `C_SPL`), `TRIGGER WHEN DISTANCE/PATH`, `SPLINE ... ENDSPLINE`, лимиты прерываний (`32/16` vs `64/32`), запрет движений в `DRYRUN ... ENDDRYRUN` (`krl-dryrun-motion`), сингулярность запястья (`|A5| <= 5°`), полная диагностика `SPS.SUB` и проверка зоны досягаемости `49` курируемых роботов (+ динамический парсер `R(\d+)`).
- **Двунаправленная миграция `KSS 5.4–9.4` (`krl.convertToIiqkaFold`)**: `16` профилей KSS (`PDAT`/`LDAT` без `VEL`, `SVEL_CP2`/`SACC_CP2`, `MotionParamSets.dat`), сохранение VKRC VASS-фолдов и линтер **Volkswagen VASS 26 / VKRC** (`Folge`, `UP`, `MakroSps`, `VW_USER 101..501`).

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/safe-autorepair-and-cleanup/safe_autorepair_diff.gif" width="760" alt="Статическая проверка безопасности и типов KRL" />
</p>

### 3. Работа с архивами без распаковки, `.wvs` и `.vcmx` `[PRO]`
- **Монтирование `.zip` / `.ibz` / `KRCDiag`**: открытие архивов как проектов VS Code (`< 80 мс` на запись в RAM), 6D-сравнение точек `E6POS`, пакетные сдвиги/зеркалирование координат и офлайн-декодер бинарных логов `.evt` (EVTX) / `krc.log` на 6 языках.
- **Инспектор WorkVisual `.wvs` (`krl.inspectFieldbusTopology`)**: извлечение каталогов KOP, топологии EtherCAT/PROFINET и экспорт I/O в **Siemens TIA Portal**, **Beckhoff TwinCAT 3** и **EPLAN**.
- **Акты ISO и инженерные отчёты**: интерактивный дашборд **Инженерного отчёта** (PDF / Word `.docx` / CSV / Markdown) и печатные **акты приёмки ISO 10218-1/-2** (`krl.generateReport`, `krl.generateAcceptanceReport`).

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/krc-backup-diff/krc_backup_diff.gif" width="760" alt="Сравнение бэкапов SmartPAD и дельта координат" />
</p>

### 4. Блок-схемы, `iiQKA.RSI 6.x` / `EKI 6.x`, CAM G-Code и MCP `[PRO]`
- **SVG блок-схема (`krl.showFlowchart`)**: граф по `IF`, `SWITCH`, `LOOP`, `FOR` и подпрограммам с переходом к строке кода по клику и экспортом в SVG.
- **`KUKA.RSI` и `iiQKA.RSI 6.x` / `EKI 6.x` (`krl.validateRsiXml`, `krl.generateRsiCode`, `krl.generateEkiCode`)**: проверка XML-описателей и генерация кода как для классического API (`RSI_CREATE`/`RSI_ON`/`EKI_STATUS`), так и для `iiQKA 6.x` (`RSI_LOAD`/`RSI_ACTIVATE`/`RSI_PROCESS_ON()`/`EKI_Load`).
- **Импорт CNC G-Code / SVG (`krl.importGcodeToKrl`) и калибровка 9 поз (`krl.generateVisionCalibration`)**: преобразование траекторий `G0`–`G3` / SVG в KRL и расчёт Hand-Eye калибровки камеры.
- **Локальный MCP-шлюз (`127.0.0.1`)**: чтение диагностики, телеметрии и справочника переменных для Cursor, Claude Code и Windsurf.

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/flowchart-viewer/flowchart_viewer.gif" width="760" alt="Генератор интерактивных блок-схем KUKA KRL" />
</p>

### 5. Языковой сервер KRL — бесплатно для обучения и некоммерческих задач `[FREE CORE]`
- Навигация `F12` между `.src` и `.dat`, поиск ссылок, переименование с изоляцией локальных `.dat`, иерархия вызовов и структура модуля (`51` бесплатная команда).
- Автодополнение и справка по `1,072` системным переменным, `297` функциям, `151` структуре, `131` перечислению и `1,561` коду ошибок KSS и встроенные подсказки I/O.
- Сворачивание `;FOLD`, точное сохранение `;%{PE}` при форматировании, декодирование `CP1251`/`Windows-1252`, сортировка деклараций, баланс блоков и 6 цеховых цветовых тем.

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/free/syntax-and-lsp/syntax_and_lsp_demo.gif" width="760" alt="Умное автодополнение KRL и документация системных переменных" />
</p>

> **Честная граница:** KRL Engineering Toolkit дополняет, но **не заменяет** KUKA WorkVisual или iiQWorks.Sim при настройке полевых шин, SafeOperation и финальной заливке проекта на контроллер. Продукт **не является сертифицированным ПО безопасности (Non-SIL / Non-PL)**.

---

## Лицензирование и тарифы

**Community Edition:** бесплатна для личного обучения, преподавания и некоммерческих исследований ([LICENSE.txt](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/LICENSE.txt)). После первой установки автоматически включается **14-дневный бесплатный триал Pro** (карта не нужна), а на 15-й день расширение само возвращается в бесплатный режим Community Free.

| Тариф | Стандартная цена | Лимит и условия | Для кого | Оформление |
|---|---|---|---|---|
| **Community** | USD 0 | Обучение / некоммерч. · +14 дн. авто-триал Pro | Учёба и личные проекты | [Установить бесплатно](https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension) |
| **Pro Monthly** | USD 19 / мес | 1 ПК · Отмена в любой момент | Разовые выезды на объект | [Оформить на месяц](https://checkout.dodopayments.com/buy/pdt_0NmAUzwdbzeERSktsOLTp?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dru&singlePage=true&showDiscounts=true) |
| **Pro Annual** | USD 149 / год | 1 ПК · 1 год обновлений | Инженеры-пусконаладчики | [Оформить на год](https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dru&singlePage=true&showDiscounts=true) |
| **Pro Lifetime** | USD 699 разово | 1 ПК · Бессрочно | Независимые интеграторы | [Купить бессрочно](https://checkout.dodopayments.com/buy/pdt_0NmAcoqVCfuwQ6Xx7qyqr?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dru&singlePage=true&showDiscounts=true) |
| **Team** | USD 499 / год | 5 ПК · Единый счёт | Инженерные группы | [Купить Team](https://checkout.dodopayments.com/buy/pdt_0NnLCdgD69GiXDLRJ0K5v?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dru&singlePage=true&showDiscounts=true) |
| **Department** | USD 1,499 / год | 20 ПК · Поддержка Air-Gap | Системные интеграторы | [Купить Department](https://checkout.dodopayments.com/buy/pdt_0Nq5QVTrbkJbWAUf8qoyn?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dru&singlePage=true&showDiscounts=true) |
| **Enterprise** | USD 4,999 / год | 100 ПК · Договор / SLA | Заводы и OEM | [Закупка для юрлиц](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md#2-14-day-free-trial-upgrades--billing-dodo-payments-mor) |

<sub>Единая мировая цена в USD; все продажи, приём оплат, B2B-запросы (`krl.requestCorporateInvoice`), НДС / EU VIES 0% и PDF-инвойсы оформляет **Dodo Payments (Merchant of Record)**. Уже есть лицензия: <a href="https://api.liskinlabs.com/activate">Онлайн-активация</a> · <a href="https://api.liskinlabs.com/airgap">Создать Air-Gap .lic</a> · <a href="https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1">Кабинет клиента</a>.</sub>

---

## Быстрый старт и работа в режиме Air-Gap

**UI v1.12.8:** все дашборды используют единую дизайн-систему с интерактивными подсказками на 6 языках (EN/RU/DE/TR/ES/IT). Включение: настройка `krl.ui.hoverTooltipsEnabled` или мгновенный переключатель в Control Center («Фоновые службы и Мониторы»).

```bash
code --install-extension LiskinLabs.kuka-krl-extension
```

1. Откройте папку проекта KRL или архив (`.src`, `.dat`, `.sub`, `.zip`, `.ibz`, `.wvs`, `.vcmx`, `.evt`).
2. 14-дневный триал Pro включится автоматически без карты. Откройте иконку **KUKA** -> **Control Center** (`krl.openControlCenter`) или оформите корпоративный счёт через **`krl.requestCorporateInvoice`**.
3. Проверяйте код локально или подключайтесь к контроллеру (`49002` KSS 8.x WCF, `443` iiQKA.OS2 gRPC, `7000` KVP, `4840` OPC UA probe).

- **Данные остаются локально**: программы, бэкапы и логи не покидают рабочий ПК ([PRIVACY.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/PRIVACY.md)).
- **Офлайн-запас и Air-Gap `.lic`**: платная лицензия работает до 30 дней без интернета, а сертификат Ed25519 `.lic` (`krl.exportHardwareIdFile` / `krl.importOfflineLicenseFile`) — полностью автономно.
- **История изменений**: [CHANGELOG.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/CHANGELOG.md).

---

## Безопасность (ISO 10218-1/-2 / ISO 13849-1) и правовая информация

**KRL Engineering Toolkit** разрабатывается компанией **Liskin Labs** (`Non-SIL / Non-PL`). Офлайн-проверки не заменяют физическую отладку в ручном режиме `T1` (`$OV_PRO <= 30%`) на пульте KUKA SmartPAD и оценку рисков по **ISO 10218-1/-2** и **ISO 13849-1**.

KUKA®, WorkVisual®, iiQWorks®, KUKA.Sim®, SmartPAD® и KRL являются зарегистрированными товарными знаками KUKA Aktiengesellschaft / KUKA Roboter GmbH. KRL Engineering Toolkit является независимым программным продуктом и не связан с компанией KUKA.
