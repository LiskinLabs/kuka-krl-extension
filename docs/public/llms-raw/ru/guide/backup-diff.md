---
title: "Бэкапы .ZIP, Diff и миграция SS9705 — KRL Engineering Toolkit"
description: "Обозреватель SmartPAD .zip без распаковки со скорингом полноты PASS/WARN, 6D-дельта точек, миграция KSS 8.x -> iiQKA.OS2 9.3 с SS9705 System File Guard, декодер .evt и отчёты приёмки."
---

# Бэкапы `.ZIP`, Diff и миграция `SS9705`

Открывайте 60 МБ архивы SmartPAD за миллисекунды без распаковки, оценивайте их полноту (`PASS`/`WARN`), сравнивайте смещения точек в 6D и мигрируйте проекты с KSS 8.x на `iiQKA.OS2 9.3`.

## 1. Инспектор `.ZIP` без распаковки и скоринг полноты (`v1.10.3`)

- **`krl.openBackupZipExplorer`** и **`krl.mountBackupZipAsProject`**: просмотр `.zip`, `.ibz`, `.tar`, `.tgz`, `.krcdiag` в памяти и монтирование через `krlzip://` с авто-синхронизацией (`krl.syncAllToBackupZip`).
- **Backup Completeness Score (`PB14657` стр. 207–208)**: классифицирует архив (`All`, `Applications`, `System data`, `Log data`, `KRCDiag`, `iiQKA Backup`, `Partial / Unknown`), выставляет балл `0–100` и статус `PASS` / `WARN` / `UNKNOWN` с перечнем отсутствующих каталогов (`R1/Mada`, `STEU/Mada`).

<ScenarioMediaViewer scenario="pro/backup-zip-explorer" initialTab="png" />

## 2. KRC Backup Diff и дельта-таблица точек (`PRO`)

`krl.compareKrcBackup` сравнивает текущий workspace с архивом SmartPAD и рассчитывает сдвиг (`ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC`) для `E6POS`, `POS`, `E6AXIS` и `AXIS` (с подсветкой дрейфа `±1.0 мм`).

<ScenarioMediaViewer scenario="pro/krc-backup-diff" />

## 3. Миграция KSS 8.x → `iiQKA.OS2 9.3` и `SS9705` System File Guard

- **`krl.convertLegacyToSpline` / `krl.convertToIiqkaFold` / `krl.insertSplineBlock`**: переводит классические `PTP`/`LIN`/`CIRC` в `SPTP`/`SLIN`/`SCIRC` и `SPLINE ... ENDSPLINE`.
- **System File Guard (`SS9705` стр. 12–14)**: запрещает слепую перезапись `R1/System/*`, `R1/Mada/$machine.dat`, `$robcor.dat`, `STEU/Mada/$machine.dat`, `$option.dat`, `$custom.dat`, `$config.dat` и `sps.sub`, формируя чек-лист ручного переноса `;FOLD USER GLOBALS`, `TOOL_DATA`/`BASE_DATA`/`LOAD_DATA`/`XHOME` и пользовательских фолдов `sps.sub`.

<ScenarioMediaViewer scenario="pro/kss-migration-and-splines" initialTab="png" />

## 4. Бинарные журналы `.evt` и фактологические отчёты приёмки

- **Инспектор `.evt` (`krl.openEventLog`, `krl.openAllEventLogs`)**: декодирует бинарные журналы контроллера в фильтруемую ленту событий.
- **Отчёты (`krl.generateReport`, `krl.generateAcceptanceReport`, `krl.generateSetupSheet`)**: извлекают серийные номера, Safety CRC (`SCTLCRC.XML`), Profinet I/O (`PNIODriver.xml`) и `$WORKSPACE` строго из файлов проекта без выдуманных значений.

<ScenarioMediaViewer scenario="pro/event-log-inspector" />

<ScenarioMediaViewer scenario="pro/reports-and-acceptance" initialTab="png" />

> Все 14 команд раздела — в [Справочнике по бэкапам, миграции и отчётам](/ru/guide/commands/backups-migration-reports).
