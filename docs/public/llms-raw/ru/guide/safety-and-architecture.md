---
title: "Безопасность и архитектура — KRL Engineering Toolkit"
description: "Промышленная модель безопасности v1.10.3: read-only по умолчанию, DiffPreviewService, SPOC-блокировка, SHA-256 readback, KSS Compile Gate, System File Guard (SS9705) и скоринг полноты бэкапов."
---

# Безопасность и архитектура

Каждая операция в **KRL Engineering Toolkit v1.10.3** подчиняется строгим правилам защиты кода и контроллера, чтобы исключить случайную порчу рабочего бэкапа или перезапись системных файлов робота.

<DocCallout type="danger" title="Базовые правила пусконаладки">

1. Запрещён деплой при включённых приводах или в режиме `#AUT`/`#EXT` — команда `krl.live.deployToController` требует режим `#T1`/`#T2` и `drives_on === false`.
2. Всегда проверяйте баннер целевого узла: **`VIRTUAL CONTROLLER`** (`127.0.0.1:5018`) vs **`PHYSICAL (REALTIME)`**.
3. Системные пути (`R1/TP/*`, `R1/Mada/$machine.dat`, `STEU/Mada/*`, `$config.dat`, `sps.sub`) защищены правилами **`SS9705`** и глобальной защитой от перезаписи.

</DocCallout>

## 1. Read-Only анализ и `DiffPreviewService`

- **Парсеры архивов (`.zip`, `.ibz`, `.wvs`, `.vcmx`)**: читают содержимое строго в памяти без изменения исходного файла на диске.
- **Защита `&ACCESS R` и системных файлов**: форматирование, сортировка объявлений, работа с `;FOLD`, очистка неиспользуемых переменных и чистка Git-заголовков пропускают файлы с `&ACCESS R` и каталоги `System`/`TP`.
- **Интерактивный Diff Review**: все массовые изменения проходят через `DiffPreviewService` (`krl.review.accept`, `krl.review.reject`, `krl.review.acceptAll`, `krl.review.rejectAll`).

<ScenarioMediaViewer scenario="free/inline-diff-review" />

## 2. Безопасный путь записи на контроллер (`v1.10.1–v1.10.3`)

При загрузке правок на `iiQKA.OS2` или локальный VRC (`127.0.0.1:5018`) `deployFilesSafely` выполняет 5-этапный контролируемый цикл:

<DocSteps>

### Preflight-проверка режима и инвентаря
Проверяет режим `#T1`/`#T2`, `drives_on === false`, канонизирует пути `GetFileNames` к виду `R1/...` и прерывает деплой, если список пуст или не читается `>= 25%` файлов.

### Проверка KOP по `Info.xml`
Сверяет технологические пакеты проекта (`iiQKA.GripperControl` и др.) с установленными опциями на контроллере, блокируя несовместимый перенос.

### Снапшот удалённых файлов и захват SPOC
Сохраняет резервную копию всех заменяемых файлов до записи, захватывает SPOC (`Single Point of Control`) и корректно останавливает `SUBMIT1` при восстановлении `sps.sub`.

### Точечная загрузка и SHA-256 Readback
Загружает только изменённые файлы, вычитывает каждый файл обратно для проверки контрольной суммы **SHA-256** и сохраняет локальный JSON Deployment Manifest.

### KSS Compile Gate и откат в 1 клик
Запускает `SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos` по обоим каталогам `R1/Program` и `R1/System`. При появлении новой ошибки кнопка **`Rollback deploy`** восстанавливает исходные файлы через SPOC с SHA-256 проверкой и перезапуском `SUBMIT1`.

</DocSteps>

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="png" />

## 3. System File Guard (`SS9705`) и скоринг полноты бэкапов (`PB14657`)

- **System File Guard (`SS9705` стр. 12–14)**: запрещает слепую перезапись `R1/System/*`, `R1/Mada/$machine.dat`, `$robcor.dat`, `STEU/Mada/$machine.dat`, `$option.dat`, `$custom.dat`, `$config.dat` и `sps.sub` при миграции KSS 8.x → iiQKA.OS2, формируя чек-лист ручного переноса `;FOLD USER GLOBALS`, `TOOL_DATA`/`BASE_DATA`/`LOAD_DATA`/`XHOME` и пользовательских фолдов `sps.sub`.
- **Backup Completeness Score (`PB14657` стр. 207–208)**: классифицирует архив (`All`, `Applications`, `System data`, `Log data`, `KRCDiag`, `iiQKA Backup`, `Partial / Unknown`) и выставляет индекс `0–100` (`PASS` / `WARN` / `UNKNOWN`).

<ScenarioMediaViewer scenario="pro/kss-migration-and-splines" initialTab="png" />

## 4. Учётные данные и TLS-пины

- Пароли контроллеров хранятся для каждого хоста в VS Code `SecretStorage` — без зашитых паролей по умолчанию.
- Для физических контроллеров действует привязка сертификатов TOFU (SHA-256 pin; сброс через `krl.live.clearTrustedCertificates`).
- Распаковщики архивов блокируют служебные каталоги `.vscode`, `.git`, `.devcontainer`, `.husky` и ограничивают объём распаковки 4 GiB.
