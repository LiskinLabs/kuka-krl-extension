---
title: "История версий (v1.9.32 → v1.10.3) — KRL Engineering Toolkit"
description: "Полная история релизов KRL Engineering Toolkit от v1.9.32 до v1.10.3 со ссылками на новые команды, механизмы безопасности и визуальные доказательства."
---

# История версий (`v1.9.32 → v1.10.3`)

Актуальный список изменений по `extension/CHANGELOG.md`: усиление пути записи на контроллер, линтер границ ILF `PB15142`, защита системных файлов `SS9705`, скоринг полноты бэкапов и устойчивый чат поддержки на базе Cloudflare Relay.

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
