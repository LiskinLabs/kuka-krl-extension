---
title: "WorkVisual (.wvs), KUKA.Sim (.vcmx) и теги ПЛК — KRL Engineering Toolkit"
description: "Разбор шин WorkVisual .wvs и 21 KOP без распаковки, аудит и починка 3D-ячеек .vcmx (VCMX001-004), а также экспорт тегов ПЛК в Siemens TIA Portal и Beckhoff TwinCAT 3."
---

# WorkVisual (`.wvs`), `.vcmx` и экспорт тегов ПЛК

Инспекция шин `.wvs`/`.wvps` в памяти, аудит 3D-симуляций `.vcmx` (`VCMX001–004`) и генерация таблиц тегов для Siemens TIA Portal и Beckhoff TwinCAT 3.

## 1. Топология шин WorkVisual (`.wvs` / `.wvps`) (`krl.inspectFieldbusTopology`)

- **Чтение без распаковки**: разбирает бинарные проекты `.wvs`/`.wvps` в памяти.
- **Аудит 21 KOP-каталога и шин**: извлекает установленные опции (`iiQKA.PROFINET MS`, `GripperControl`, `SafeOperation`, `UserTech`), слейвы EtherCAT и модули Profinet.

<ScenarioMediaViewer scenario="pro/fieldbus-topology-wvs" />

## 2. 3D-ячейка (`.vcmx` / `layout.rsc`) и автопочинка дедлоков

- **`krl.inspectWorkcellLayout`**: извлекает `rSimKinController`, `rSimBooleanSignal`, конвейеры и `ProgramData` прямо из архива `.vcmx`.
- **`krl.validateWorkcellSimulation`**: диагностирует и устраняет 4 класса зависаний симуляции (`VCMX001` Edge-Triggered Deadlock, `VCMX002` Timeout Fallthrough, `VCMX003` Product Leak, `VCMX004` Dangling Signal) с созданием бэкапов `.bk1`/`.bk2`.
- **`krl.exportWorkcellToKrl`**: транслирует логику симуляции (`LinMotion`, `PtpMotion`, `SetSignal`, `WaitSignal`, `Delay`) в готовые модули `.src`/`.dat`.

<ScenarioMediaViewer scenario="pro/workcell-simulator-vcmx" />

## 3. Экспорт тегов ПЛК и 9-точечная калибровка зрения

- **`krl.exportPlcTags`**: маппинг `$IN`/`$OUT` и `KrcIoSignals.xml` в **Siemens TIA Portal XML/SDF**, **Beckhoff TwinCAT 3 GVL** и **EPLAN CSV**.
- **`krl.generateVisionCalibration`**: генерация 9-позовой пирамиды калибровки `Eye-in-Hand` / `Eye-to-Hand`.

<ScenarioMediaViewer scenario="pro/vision-and-plc-export" />

> Все 7 команд раздела — в [Справочнике внешних интеграций](/ru/guide/commands/external-tools).
