---
title: "История версий (v1.9.32 → v1.10.6) — KRL Engineering Toolkit"
description: "Полная история релизов KRL Engineering Toolkit от v1.9.32 до v1.10.6 со ссылками на новые команды, механизмы безопасности и визуальные доказательства."
---

# История версий (`v1.9.32 → v1.10.6`)

Актуальный список изменений по `extension/CHANGELOG.md`: автоматический 14-дневный Pro Trial без карты, B2B-запросы в Dodo Payments MoR, выровненная по KUKA Doc диагностика (`HALT`, `$OV_PRO`, `PB15142`), защита системных файлов `SS9705`, скоринг полноты бэкапов и устойчивый чат поддержки Cloudflare Relay.

---

## `v1.10.6` — Автоматический 14-дневный Pro Trial, B2B Dodo MoR и умные отзывы

<DocCallout type="tip" title="Главное в релизе v1.10.6">

При первой установке автоматически включается **подписанный 14-дневный Pro Trial** (все 71 Pro-инструмента без привязки карты и без checkout), который на 15-й день сам возвращается в бесплатный **Community (`61` активная команда)**; команда **`krl.requestCorporateInvoice`** (`B2B Quote (Dodo)`) открыта в VS Code, промокоды переведены в инвайт-режим, а отзывы направляются точно в VS Code Marketplace или Open VSX.

</DocCallout>

- **Автоматический 14-дневный Pro Trial (`license.ts`, `worker.js`, `controlCenter.ts`):**
  - Убран триал с картой в Dodo Checkout (`trial_period_days: 0` на тарифах Dodo): новые пользователи получают подписанный локальный 14-дневный Pro Trial (`trial-state.json` + monotonic time-lock) с автоматическим возвратом в Free Community на 15-й день.
  - Промо-скидки переведены в закрытый режим выдачи по приглашению через `/api/v1/promos/trial-offer` (`hasOffer: false` публично по умолчанию).
- **Корпоративные счета B2B через Dodo Payments MoR (`dodoB2BService.ts`, `commandVisibility.ts`):**
  - Команда `krl.requestCorporateInvoice` выведена из `PORTAL_ONLY_COMMAND_IDS` в Control Center и дерево команд: мастер формирует динамическую B2B Checkout-сессию Dodo Payments с названием компании, страной, валютой и Tax ID / EU VAT `0%`.
- **Отзывы по источнику установки и ASO (`telemetry.ts`, `package*.json`):**
  - Пользователи Open VSX направляются в Open VSX, а пользователи VS Code Marketplace — в Marketplace (только на реальных KRL-проектах при `launchCount >= 5`), плюс пассивная проверка GitHub-контекста без лишних запросов.

---

## `v1.10.5` — Точность KSS-диагностики, Safe Linter и аудит Hover-справок

- **Диагностика и граф управления (`diagnostics.ts`, `controlFlowAnalyzer.ts`):**
  - Инструкция `HALT` исключена из терминаторов CFG (`RETURN`/`EXIT` only): согласно документации KSS, `HALT` приостанавливает программу до нажатия Start и продолжает со следующей строки — устранены ложные предупреждения `"Unreachable code after HALT"`.
- **Точность Safety Linter и QuickFix:**
  - Записи `$OV_PRO` под защитой `IF ($MODE_OP == #AUT) OR ($MODE_OP == #EX)` больше не вызывают ложных `krl-hardcoded-override`; фоновые проверки `sps.sub` игнорируют диагностические хелперы без актуаторов; учтён `LOAD_DATA[i]` из `$config.dat`; в `krl-cont-subcall-stop` разделено поведение `PTP`/`LIN`/`CIRC` и сплайнов (`SLIN`/`SPTP`/`SCIRC`).
- **ErrorLens, отчёты, Hover-справки и сниппеты:**
  - Свёрнутые баблы `;FOLD` в ErrorLens теперь показывают фактический тег серьёзности (`[ERROR]`/`[WARN]`/`[INFO]`/`[HINT]`), скорректировано описание `path.longSegment` (`> 50 mm`), выровнены Hover-справки (`PTP`, `SPTP`, `SLIN`, `SCIRC`, `TRIGGER`, `ATAN2(Y, X)`, системные переменные) и исправлены 11 записей в `krl.code-snippets`.

---

## `v1.10.4` — Усиление серверного кэша лицензий и аудит приватности

- Усилена проверка подписанного кэша (`verifySignedCacheRecord`) и дедупликация событий биллинга в Cloudflare Worker (`tg_dedupe:lic:`).
- В `PRIVACY.md` задокументирована анонимная статистика `SESSION_SUMMARY` (`sessionDurationSec`, `activeKrlMinutes`, `installSource`) без передачи PII.

---

## `v1.10.3` — Безопасный деплой, линтер `PB15142` и защита `SS9705`

<DocCallout type="tip" title="Главное в релизе v1.10.3">

Релиз v1.10.3 завершает линейку из **140 команд**: добавлены `krl.live.syncFromController`, `krl.live.deployToController`, `krl.live.runCompileGate`, линтер `krl-ilf-param-range` (`PB15142`), защита системных файлов `SS9705`, индекс полноты бэкапа (`PASS`/`WARN`) и статусы доставки `Cloudflare Relay`.

</DocCallout>

- **Усиление пути записи на контроллер и отката (`Rollback deploy`):**
  - Ручной откат на `iiQKA.OS2` захватывает SPOC (`restoreFilesSafely`), останавливает/снимает `SUBMIT1` при восстановлении `sps.sub`, проверяет SHA-256 readback для каждого файла, перезапускает `SUBMIT1` и гарантированно освобождает SPOC даже при сбое.
  - **KSS Compile Gate** перед деплоем сопоставляет базовый уровень ошибок в `R1/Program` и `R1/System` и записывает локальный JSON Deployment Manifest (хеши SHA-256, версия контроллера, итоги Compile Gate, состояние отката).
  - Подробнее: [krl.live.deployToController](/ru/guide/commands/live-controller#krl-live-deploytocontroller) и [krl.live.runCompileGate](/ru/guide/commands/live-controller#krl-live-runcompilegate).
- **Линтер границ технологических ILF (`krl-ilf-param-range`, `PB15142`):**
  - Проверяет числовые параметры Inline-форм против официальных границ `PB15142` (`KUKA.GripperSpotTech`): Gripper `SET` wait (`0..10 с`), Gripper `SYN` distance (`-2000..+2000 мм`) и delay (`-1000..+1000 мс`), `SPOT`/`RETRACT` gun (`1..5`), `PRESPOT` (`-1000..0 мс`), timer (`1..65535`), pressure (`1.0..9.9`), `Tool[0..16]`, `Base[0..32]` — без ложных срабатываний на символьные переменные.
  - Подробнее: [Диагностика и PB15142](/ru/guide/diagnostics).
- **Защита системных файлов при миграции (`SS9705` стр. 12–14):**
  - Блокирует слепую перезапись `R1/System/*`, `R1/Mada/$machine.dat`, `$robcor.dat`, `STEU/Mada/$machine.dat`, `$option.dat`, `$custom.dat`, `$config.dat` и `sps.sub` при переносе KSS 8.x → iiQKA.OS2 и выдаёт структурированный чек-лист ручного переноса.
- **Индекс полноты бэкапа (`PB14657` стр. 207–208):**
  - Классифицирует архивы (`All`, `Applications`, `System data`, `Log data`, `KRCDiag`, `iiQKA Backup`, `Partial / Unknown`), присваивает балл `0–100` и индикатор риска восстановления `PASS` / `WARN` / `UNKNOWN`.
- **Устойчивость чата поддержки (`Cloudflare Relay`):**
  - Живой индикатор `Cloudflare Relay` (`Online` / `Offline` / `Standby` / `Disabled`), статусы сообщений (`Sending`, `Delivered`, `Failed`), кнопка `Retry` и таймауты `15 с` / `30 с`.
- **Безопасность и исправления KRL-инструментов:**
  - Усилена валидация IP, канонизация путей WCF, изоляция временного бэкапа SMB вне `KRC\R1`, блокировка `.vscode`/`.git`/`.devcontainer`/`.husky` при распаковке ZIP/TAR/BTRFS, проверка `RET.Msg_No <> 0` в EKI, `<SENTYPE>` и `RSI_ACTIVATE` в RSI, а также знак gimbal-lock `B = +90°` в `rotationMatrixToEuler`.

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

---

## `v1.10.2` — Точность Live Deploy Diff и целостность инвентаря

- Канонизация путей `iiQKA FileHandling/GetFileNames` (`ROBOTER\KRC\R1\...` → `R1/...`), устранившая ложный план `261 Deploy (new)` на совпадающем бэкапе.
- Защита от пустого инвентаря `GetFileNames` (`[]` на KSS 9.x больше не вызывает массовый `Deploy (new)`), и прерывание деплоя при нечитаемости `>= 25%` файлов на контроллере.

---

## `v1.10.1` — Защита KOP-пакетов и удалённые снапшоты

- Блокировка кросс-проектного деплоя на контроллер без нужных KOP-пакетов по `Info.xml` (`iiQKA.GripperControl` и др.).
- Защита каталога `R1/TP`, автоматический снапшот удалённых файлов до загрузки и кнопка `Rollback deploy` при ошибках Compile Gate.

---

## `v1.10.0` — Выравнивание диагностик по документации и SecretStorage

- Актуализированы правила `krl-micro-apo-dist`, `krl-turn-unwind-risk`, сохранение `C_DIS C_DIS`, `DEFDAT` без `PUBLIC`, `BAS(#VEL_PTP, 1..100)`, BOM и защита `VARSTATE("name")` при очистке кода.
- Добавлена кинематика `KR20R1820-2 E`, перенос TLS-пинов в `SecretStorage` и opt-in сканирование `/24`.

---

## `v1.9.34` — 100% фактологические отчёты приёмки и инженера

- Удалены любые синтетические значения по умолчанию: извлечение строго из `Info.xml`, `PNIODriver.xml`, `SCTLCRC.XML`, `active_safety_configuration.yml`, `$config.dat` и `$custom.dat`.

---

## `v1.9.33` — Основа двусторонней синхронизации и Safety Linter

- Добавлены профили KSS (`supportsMsgLib`, `supportsTriggerWhenPath`), правила `krl-wait-blocking-ioctl`, `krl-continue-useless`, `krl-submit-unconditional-in-manual` и первые сценарии `Sync ← Robot` / `Deploy → Robot`.

---

## `v1.9.32` — Единая защита записи и локальный VRC

- Централизован write-guard для `&ACCESS R` и системных путей, добавлено автоопределение локального VRC `127.0.0.1:5018` и PRO-гейт для `Safety Lens`.
