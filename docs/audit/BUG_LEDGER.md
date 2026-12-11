# Bug Ledger — KUKA KRL Extension

Обновлено: 2026-11-04. Ветка: `main`. Базовая версия: 1.9.9.

Правило: строка закрывается только после воспроизведения, фикса и
подтверждённого изменения поведения. Гипотезы без воспроизведения
находятся в разделе «Кандидаты» и не считаются закрытыми багами.

## Закрытые

| ID | Severity | Status | Область | Симптом | Причина | Fix | Test | Commit |
|---|---|---|---|---|---|---|---|---|
| BUG-2026-11-04-01 | P1 | FIXED | Archive extraction / multi-robot | Запрос `KRC/R2/System/$config.dat` возвращал содержимое R1; для распакованного каталога запрос R1 возвращал R2 | ZIP-экстрактор матчил по basename раньше полного пути; каталог-экстрактор перезаписывал кандидата на каждом пути с `krc` | Сначала точный путь; basename-fallback только для bare filename; приоритет exact > suffix > R1/roboter | `extension/tests/test_multi_robot_archive_extract.js`; `npm test` exit 0 | `1ca922f` |
| BUG-2026-11-04-02 | P0 | FIXED | Live SCADA / Windows WCF | 1.9.9 навсегда остаётся в `CONNECTING...`; 1.9.8 подключается к тому же KRC (`WCF_OnlineServices`, KR50R2500, SN 1429636) | Trailing comma в PowerShell-массивах `kuka_wcf_bridge.ps1` и `kuka_wcf_backup.ps1` → parser error; удалён поиск локального WorkVisual; пустой `KRL_WCF_DIR` даёт `Join-Path $null`; завершение bridge до телеметрии не сбрасывало `isConnecting` | Убран trailing comma; runtime-discovery локального WorkVisual/KUKA.Sim без vendor DLL; проверка трёх WCF-сборок; пропуск пустых путей; watchdog 20 с и сообщение об ошибке | `extension/tests/test_powershell_bridge_syntax.js`; прямой `-SingleShot` вернул `connected:true`; `npm test` exit 0; E2E integrity PASS | `32fb370` |
| UX-2026-11-04-01 | P2 | FIXED | Commands tree | После 1.9.9 в дереве только 2 категории и 17 команд; отчёты, motion, CAM, quality, support не находятся | `getCategories()` возвращал только `virtualControllerTools` и `backupTools`; Workcell/Fieldbus остались в `REMOVED_COMMAND_IDS` | Возвращены 7 категорий и 82 команды; object navigator первый; Workcell/Fieldbus снова видимы | `extension/tests/test_commands_tree_split.js`; `npm test` exit 0 | `720d83b` |
| BUG-2026-11-04-03 | P1 | FIXED | `syncPointsToDat` / dirty buffer | Открытый `.dat` с несохранёнными правками перезаписывался на диске; следующий save терял синхронизацию | Команда читала и писала `.dat` через `fs` без проверки `document.isDirty` | Dirty-guard с явным `Save and Continue`; сохранение буфера до чтения/записи | E2E `krl.syncPointsToDat never overwrites an open dirty .dat`: abort + save path, marker сохранён, `XP_DIRTY` добавлен | `2c814e2` |
| BUG-2026-11-04-04 | P2 | FIXED | `openKfdCommandDialog` | Падение `TextEditor#edit not possible on closed editors` после асинхронных QuickPick | Сохранялась ссылка на `TextEditor` через диалоги | Повторный захват активного редактора + понятный warning при закрытом/отсутствующем | E2E command sweep: 0 crashes/blocked-context | `2c814e2` |
| BUG-2026-11-04-05 | P2 | FIXED | `convertKrcVkrc` | При активном виртуальном документе попытка открыть `file:///UP1.src`, ошибка `Unable to read file '\UP1.src'` | Не проверялись `uri.scheme`, каталог и имя выходного модуля | Проверка file-scheme, абсолютного существующего каталога и KRL-идентификатора (path traversal guard) | E2E command sweep: 0 crashes/blocked-context | `2c814e2` |
| UX-2026-11-05-01 | P2 | OPEN | Command surface / hidden commands | 12 команд не имеют статического placement в палитре/дереве/Control Center; `manageInvoices`, `checkSupportStatus` и Error Lens/Git-команды не имеют найденного caller-а | Часть команд — portal/status-bar/internal; часть осталась зарегистрированной без UI-точки входа | Полный разбор и рекомендации: `docs/commands/HIDDEN_COMMANDS.md`. Кандидаты: вынести orphan-команды в Control Center/editor context или удалить | `node tests/audit_ux_surface.js`; `docs/commands/HIDDEN_COMMANDS.md` | `020a331` |

Доказательство: `docs/audit/BUGFIX_MULTI_ROBOT_EXTRACT_2026-11-04.md`.
Доказательство: `docs/audit/BUGFIX_LIVE_BRIDGE_2026-11-04.md`.
Доказательство: `docs/audit/UX_TREE_RESTORE_2026-11-04.md`.
Доказательство: `docs/audit/E2E_FULL_2026-11-05.md`.

## Кандидаты (не подтверждены в этой сессии)

| ID | Severity | Status | Область | Симптом | Причина | Следующий шаг |
|---|---|---|---|---|---|---|
| CAND-2026-11-04-01 | P1 | OPEN | `syncPointsToDat` / editor state | Команда пишет `.dat` через `fs.writeFileSync`, не проверяя открытый dirty-документ. Несохранённые правки могут быть перезаписаны на диске, а буфер останется старым | Прямая запись в файл в обход `WorkspaceEdit` | E2E: открыть `.dat`, изменить без save, выполнить sync, проверить диск и буфер; затем фикс через dirty-guard + `WorkspaceEdit` |
| CAND-2026-11-04-02 | P2 | OPEN | Archive extract / binary files | «Извлечь файл» пишет содержимое как UTF-8 строку; PNG/PDF/бинарь повреждается | `extractFileToDisk` использует `extractFileFromBackup`, который возвращает `buffer.toString("utf8")` | Unit: ZIP с PNG, извлечь и сравнить SHA-256; добавить binary-extract API |
| CAND-2026-11-04-03 | P2 | OPEN | `extractAllToFolder` | Распаковка всех файлов не ограничена общим бюджетом байт, в отличие от `SimpleZipReader.extractAll` | Отдельная реализация в `krcArchiveExplorer.ts` без `MAX_ZIP_TOTAL_BYTES` | Unit: ZIP с превышением бюджета; вернуть контролируемую ошибку |
| CAND-2026-11-04-04 | P2 | OPEN | `validateFoldBalance` | Строка `FOLD ...` без `;` даёт diagnostic range с `character = -1` | `lines[i].indexOf(";")` без `Math.max(0, ...)` | Unit: TextDocument с `FOLD`/`ENDFOLD` без `;`, проверить неотрицательные range |
| CAND-2026-11-04-05 | P2 | OPEN | UX / onboarding | В пустом окне команда `krl.scaffoldKrcFiles` скрыта из палитры (`when: resourceLangId == krl`), хотя это первый шаг onboarding «создать пример» | Контекстный guard не учитывает сценарий «нет KRL-файла» | Проверить walkthrough в чистом профиле; при необходимости `workspaceFolderCount == 0` или отдельный `when` |
