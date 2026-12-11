---
title: "Онлайн-монитор, двусторонний Sync и Compile Gate — KRL Engineering Toolkit"
description: "Подключение к iiQKA.OS2 VRC (127.0.0.1:5018), KR C4/C5 WCF (49002) и KVP (7000): телеметрия 6 осей, I/O 4096 пинов, Diff-деплой с SPOC и SHA-256, KSS Compile Gate и откат в 1 клик."
---

# Онлайн-монитор, Sync, Diff-деплой и Compile Gate

Живая телеметрия, двусторонняя синхронизация с контроллером и проверка компиляции на **`KR C2`**, **`KR C4`** и **`KR C5`** (`KSS 5.4–8.7`, `VSS/VKRC`, `iiQKA.OS2 9.0–9.3` и локальный **VRC `127.0.0.1:5018`**).

<DocCallout type="danger" title="Обязательные условия безопасной записи (v1.10.3)">

- `krl.live.deployToController` разрешён только в режиме **`#T1` или `#T2`** при **выключенных приводах** (`drives_on === false`).
- Всегда контролируйте маркер цели: **`VIRTUAL CONTROLLER`** (`127.0.0.1:5018`) vs **`PHYSICAL (REALTIME)`**.
- Каталог `R1/TP/*` защищён и никогда не перезаписывается; несовпадение KOP-пакетов по `Info.xml` прерывает загрузку.

</DocCallout>

## 1. Архитектура и порты KUKA

1. **`iiQKA.OS2` gRPC / SmartHMI (`TCP 443`, либо `5018` на локальном VRC)**: нативный клиент с TOFU SHA-256 привязкой сертификатов, живой телеметрией, горячим бэкапом, Sync/Deploy и **KSS Compile Gate**.
2. **WCF OnlineServices (`TCP 49002`)**: нативный транспорт `[MS-NMF]` + `[MC-NBFS]` для `KR C4` / `KR C5` (`KSS 8.x` / `VSS`) без WorkVisual и DLL.
3. **OPC UA Probe (`TCP 4840`)** и **KUKAVARPROXY / C3Bridge (`TCP 7000`)**: циклический опрос `$AXIS_ACT`, `$POS_ACT`, `$TORQMON` и `$IN`/`$OUT` для `KR C2`/`KR C4`.

## 2. SCADA-панель и поток сообщений SmartPAD (`PRO`)

Отслеживание 6 осей (`A1–A6`), декартовой позиции TCP (`$POS_ACT`), активных `$TOOL`/`$BASE`, `$OV_PRO`, матрицы 4096 входов/выходов с фильтром `CFG` (`KrcIoSignals.xml` / `UserTexts.kxr`), SVG-графиков Watch, 7-проверочного Health-экрана и до 200 сообщений SmartPAD (`krl.live.openDashboard`, `krl.live.openMessages`).

<ScenarioMediaViewer scenario="pro/kuka-live-bridge" initialTab="png" />

## 3. Двусторонний Sync ↔ Diff-Deploy ↔ KSS Compile Gate (`v1.10.3`)

<DocSteps>

### `krl.live.syncFromController` (Контроллер → Workspace)
Канонизирует пути `GetFileNames` (`ROBOTER\KRC\R1\...` → `R1/...`), безопасно вычитывает изменённые файлы и открывает интерактивный **Accept / Reject** Diff Review (`SOURCE: VIRTUAL CONTROLLER` или `PHYSICAL`).

### `krl.live.deployToController` (Workspace → Контроллер)
Загружает только изменённые файлы после проверки `#T1`/`#T2` + drives OFF, совместимости KOP по `Info.xml`, снятия удалённого снапшота, захвата **SPOC**, проверки **SHA-256 readback** и записи локального JSON Deployment Manifest.

### `krl.live.runCompileGate` и откат в 1 клик (`Rollback deploy`)
Запускает `SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos` по `R1/Program` и `R1/System`. При появлении новой ошибки компиляции кнопка **`Rollback deploy`** через SPOC восстанавливает снапшоты, проверяет SHA-256 и перезапускает `SUBMIT1`.

</DocSteps>

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

## 4. Настройка и запуск виртуального контроллера (VRC / OfficeLite)

Подготовка подключения (`free/virtual-controller-setup`) и запуск/деплой на виртуальный контроллер (`pro/virtual-controller-run`).

<ScenarioMediaViewer scenario="free/virtual-controller-setup" />

<ScenarioMediaViewer scenario="pro/virtual-controller-run" initialTab="mp4" />

> Все 16 команд с прямыми якорями — в [Справочнике команд Live Controller](/ru/guide/commands/live-controller).
