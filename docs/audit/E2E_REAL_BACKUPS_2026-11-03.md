# E2E на VSIX 1.9.9 и реальных бэкапах

Дата: 2026-11-03. Все проверки — на локальной машине, без записи в
оригинальные архивы. Отчёт E2E: `docs/audit/e2e-vsix-1.9.9-report.json`.
Санитизированный отчёт по реальным ревизиям:
`docs/audit/real-backups-e2e-2026-11-03.json`.

## 1. Окружение

| Параметр | Значение |
|---|---|
| VS Code | 1.139.1 |
| Node | 24.20.0 |
| Electron | 43.6.0 |
| Platform | win32-x64 |
| Extension | `LiskinLabs.kuka-krl-extension` 1.9.9 |
| VSIX | `extension/kuka-krl-extension-1.9.9.vsix` |
| VSIX size | 10 406 903 bytes |
| VSIX SHA-256 | `248DEA7463CBE3BE4DDC4781324578375A965150C33B9A8EE6D376424A7E785E` |

## 2. Обязательные проверки

| Проверка | Результат |
|---|---|
| `npm test` | exit 0, все suite прошли (после финального build) |
| `npm run build:ts` | 0 errors |
| `node esbuild.js --production` | build + activation check + manifest |
| `npm audit --omit=dev` | 0 vulnerabilities (`extension/`) |
| integrity manifest | 8 files, 0 bad, HMAC signature OK |
| VSIX entries | 59 files, 9.92 MB |
| vendor DLL / `resources/system` | 0 hits |
| `node --check worker.js` | OK |
| installed package metadata | `__metadata` добавлен VS Code; integrity 8/8 |

## 3. VSIX E2E

Запуск:

```powershell
node tests/e2e-host/launch.js --mode=vsix `
  --vsix=.\kuka-krl-extension-1.9.9.vsix `
  --timeout=420000
```

Итог: **39 passed, 0 failed, 9 skipped** (48 тестов).

Skipped:
- trial/live/offline — opt-in, проверены отдельными запусками (см. §3.1);
- `code-mutating commands` — установленный extension host не маршрутизирует
  диалоговые стабы в код расширения; audit выполнен в dev-host (18/18);
- `krl.insertFold` и `krl.exportBackupZip` — в установленном extension host
  диалоговые API не подменяются из `extensionTestsPath`; обе команды проверены
  в dev-host и в node-интеграционных тестах.
- `local auxiliary commands` — по той же причине; проверены в dev-host.
- `live deactivation` — требует подтверждения в диалоге и выполняется
  в dev-host; в VSIX диалоговый стаб не маршрутизируется.

Проверено в VSIX:
- extension discover/activate;
- 124 declared commands зарегистрированы;
- `.src/.dat/.sub/.kfd` → languageId `krl` (включая реальное открытие `.sub` и `.kfd`);
- **22 бесплатные команды** выполнены в чистом профиле без лицензии:
  `validateWorkspace`, `foldAll`/`unfoldAll`, `sortDeclarations`,
  `cleanGitMetadata`, `unwrapFold`, I/O и fleet refresh, Control Center,
  calculator, MCP status, review accept/reject, Git commit message,
  symbol auto-select, safety lens, Error Lens actions, license status.
- diagnostics, symbols, hover, completion, folding, highlights, definition,
  code lens, code action, format, semantic tokens/inlay hints;
- F12 `BAS`, `$OV_PRO`, `MsgNotify` → clean-room `system://`;
- 5 публичных архивов через `krc-archive://` без изменения hash;
- реальные модули `Camera_Control.src/.dat` из каждого архива: `DEF/END`,
  `DEFDAT/ENDDAT`, 21/21 FOLD, 9 `E6POS`, SHA-256 архива не изменился;
- archive inspector открывается или корректно упирается в license gate;
- command sweep: 86 executed, 38 classified skip, 0 crashes.
- integrity manifest: 8/8 protected assets, 0 bad, включая `integrity.package.json`.

### 3.1 Лицензионные прогоны

| Сценарий | Режим | Результат |
|---|---|---|
| 14-day trial, первый и повторный запуск | VSIX | PASS: активирован один раз, второй заблокирован |
| Offline Ed25519: tampered + valid | VSIX | PASS: подделка отклонена, валидный сертификат принят, Pro разблокирован |
| Live activation | dev | PASS: ключ активирован, Pro разблокирован |
| Live deactivation + reactivation | dev | PASS: кэш очищен, Pro locked, затем ключ активирован снова |
| 18 code-mutating commands, syntax + FOLD | dev | PASS: 16 executed, 2 no-op, 0 syntax errors, 0 FOLD drift |
| Cache v3 migration | unit | PASS: v3 принят, новый v2 отклонён, старый v2 мигрирован |
| Trial profile reset | unit | PASS: сброс профиля не выдаёт второй trial |

Отчёты: `e2e-trial-1.9.9-report.json`, `e2e-offline-1.9.9-report.json`,
`e2e-live-1.9.9-report.json`, `e2e-mutation-1.9.9-report.json`.
Ключ и HWID не сохранены.

### 3.2 UX / command surface

Измерено `tests/audit_ux_surface.js`:

- 124 команды;
- 78 видимы в Command Palette (было 60);
- 46 скрыты явно;
- дерево команд: 21 contributed / 17 фактических (было 83);
- 0 мутирующих команд без контекстного `when`;
- onboarding walkthrough `krl.gettingStarted` из 3 шагов.

Подробно: `docs/audit/UX_AUDIT_2026-11-03.md`.

## 4. Command sweep

`124` declared commands. Sweep выполняется с deterministic UI stubs, но
network/license/live/reload-команды не запускаются:

| Категория | Кол-во |
|---|---:|
| executed в sweep | 86 |
| dedicated dev tests (`insertFold`, `exportBackupZip`, local aux) | 3 |
| skipped: network/license/live/VM/reload/hidden | 38 |
| runtime crashes | 0 |

Полный per-command список — в `notes.commandSweepOutcomes` отчёта
`e2e-vsix-1.9.9-report.json`.

## 5. Публичные архивы

Проверены 5 архивов из `extension/tests/fixtures/vkrc_backups/`. Для каждого:
`am.ini`, `KRC/R1/Mada/$machine.dat`, `KRC/R1/System/$config.dat` читаются
через `krc-archive://`; SHA-256 до/после совпадает.

| Fixture | bytes | SIGNAL | hash prefix |
|---|---:|---:|---|
| public-1.zip | 7 320 720 | 42 | `cdf3610de913a0d0` |
| public-2.zip | 7 319 392 | 42 | `8075e8b7771d191d` |
| public-3.zip | 7 319 379 | 42 | `3f8661a388007584` |
| public-4.zip | 7 319 281 | 42 | `a11c2d1f81d1cd43` |
| public-5.zip | 7 327 459 | 42 | `14885480e424b56e` |

Дополнительно проверены:
- KSS exact: 8.5.4, 8.5.2, 8.3.17, 5.4.13, 8.6.0;
- VASS 26: Audi — 0 diagnostics, Porsche — 11 ожидаемых нарушений,
  VW/SEAT — 0 warnings/errors, Škoda — legacy VKRC2;
- FOLD vs DAT 3-way integrity;
- event logs: 7 `.evt` на архив;
- archive passport: robot name, serial, KSS, robot model.

## 6. Реальные ревизии

Найдена пара ревизий одного робота во внешнем каталоге `C:\Projects\бекапы`
(путь не коммитится). Обе ревизии:

| Параметр | Ревизия A | Ревизия B |
|---|---:|---:|
| size | 11 373 470 | 11 387 302 |
| entries | 404 | 404 |
| `.src` | 53 | 53 |
| `.dat` | 45 | 45 |
| `.evt` | 7 | 7 |
| SIGNAL | 44 | 44 |
| tools | 17 | 17 |
| bases | 33 | 33 |
| robot model | KR10R1100 2 C4SR | KR10R1100 2 C4SR |
| KSS | KSS V8.7.3 HF1 | KSS V8.7.3 HF1 |

Сравнение 22 общих модулей:
- 379 позиций;
- 140 изменённых;
- 116 critical drift (>5 mm или >2°);
- delta keys: `X`, `Y`, `Z`, `A`, `B`, `C`;
- S/T проверены controlled-тестом на реальном модуле с `S 6,T 51` →
  `S 5,T 50`: дельты `S=-1`, `T=-1` обнаружены.

Оригинальные архивы не изменялись. Отдельный тест
`test_v192_live_zip_mount_service.js` монтирует копию публичного архива,
патчит её и подтверждает: hash оригинала не изменился, hash копии изменился,
патченная запись читается.

## 7. Исправленные дефекты

### 7.1 Паспорт архива не читал фактический `am.ini`

- Было: `Name=` / `Serial=` regex; реальный формат —
  `RobName:...  IRSerialNr:...`.
- Эффект: на всех 5 публичных архивах `robotName=KUKA Robot`,
  `serialNumber=Unknown`.
- Исправление: `server/src/lib/archivePassport.ts`, использование в
  `krcArchiveExplorer.ts`.
- Regression: `tests/test_archive_passport.js`,
  `test_v192_backup_archive_explorer.js`.

### 7.2 F12 `MsgNotify` не открывал clean-room документ

- Было: definition возвращал `system://msglib.src`, таблица хранила
  `system://MsgLib.src`; case-sensitive lookup давал fallback.
- Исправление: case-insensitive `systemLookupKey` в
  `server/src/lib/systemLibraryDocuments.ts`.
- Regression: `test_system_library_documents.js`, VSIX E2E F12.

### 7.3 Богатый archive inspector был недоступен

- Было: `KrcBackupArchiveExplorerPanel` не инстанцировался;
  `krl.openBackupZipExplorer` монтировал архив и перезагружал окно.
- Исправление: `openKrcBackupArchiveExplorer()`; команда открывает read-only
  панель, mount остаётся отдельной командой.

### 7.4 Hardcoded webview colors

- Было: `rgba(...)`/white overlays в archive inspector.
- Исправление: `--vscode-*` theme variables; hardcoded colors — 0.

### 7.5 Dodo webhook не имел локального regression-теста

- Добавлен `tests/test_dodo_webhook_standard.js`: valid signature → 200,
  invalid → 401, stale timestamp → 401, tampered body → 401, duplicate
  `webhook-id` → idempotent 200.

### 7.6 Integrity manifest ломался после реальной установки VSIX

- Было: manifest хешировал `package.json`; VS Code при установке добавляет
  `__metadata`, хеш не совпадал, `verifyBundleIntegrity()` возвращал
  `intact: false`, anti-tamper переводил Pro в lockdown.
- Исправление: `esbuild.js` формирует стабильный `integrity.package.json`
  (name, publisher, version, engines, main, activationEvents, contributes,
  capabilities) и подписывает его вместо изменяемого `package.json`.
- Regression: `tests/test_integrity_install_metadata.js`; VSIX E2E
  `installed integrity manifest verifies every protected asset`.
- Проверено на реальной установке: `code --install-extension --force`,
  `integrity.manifest.json` — 8 files, 0 bad, при наличии `__metadata`.

### 7.7 F12 `BAS` мог уйти в `file://` вместо `system://`

- Было: `definition.ts` искал `BAS` в общем индексе workspace. Строка
  `EXT BAS` в `$config.dat` могла оказаться в индексе раньше clean-room
  сигнатуры, и F12 возвращал `file://` URI. В полном E2E это проявлялось
  как плавающий FAIL (grep-прогон проходил, полный — нет).
- Исправление: `SYSTEM_LIBRARY_FUNCTIONS` проверяется после локальной
  функции текущего документа, но до глобального индекса workspace.
- Regression: VSIX E2E `System F12 opens clean-room virtual library documents`;
  dev и VSIX прогоны — PASS.

### 7.8 Mutation audit не доказывал, что LSP реально валидирует

- Было: тест сравнивал диагностики, но не проверял, что LSP вообще
  способен выдать ошибку.
- Исправление: перед циклом создаётся заведомо битый модуль и
  ожидается error-диагностика (`mutationLspSanity=true`).
- Дополнительно: real-archive тест применяет `sortDeclarations` и
  `cleanGitMetadata` к `Camera_Control.src` из публичного архива и
  проверяет DEF/END, FOLD 21/21, отсутствие новых syntax errors и
  неизменность SHA-256 архива.

## 8. Остаточные риски

1. **License trust model.** Legacy HMAC entitlement остаётся ограниченным
   fallback; `KRL_STRICT_ENTITLEMENT=1` не включать без реального теста
   старого кэша на отдельном профиле.
2. **Worker deploy.** Изменения worker не деплоились в этой сессии; перед
   deploy — `node --check`, `wrangler deploy --dry-run`, затем deploy.
3. **Production Ed25519 key.** Не ротировать без новых доказательств
   компрометации; старые air-gap сертификаты должны продолжать работать.
4. **OEM fixtures/history.** 5 публичных архивов остаются в Git; удаление из
   истории — destructive rewrite, нужно решение владельца.
5. **Vendor DLL history.** Проверено: `git rev-list --objects --all` не
   содержит `kuka_wcf/*.dll` и `resources/system/*` (0 объектов). Повторный
   purge не требуется.
6. **Interactive VSIX tests.** `insertFold`/`exportBackupZip` проверены в
   dev-host; для installed-host нужен отдельный UI-driver (Playwright/WinAppDriver).
7. **Trial reset.** Закрыт machine-wide маркером; audit → `BLOCKED`.
8. **Cache forgery.** Закрыт v3-подписью; audit → `BLOCKED`.
   Остаточный риск: pepper извлекаем из бандла, поэтому серверный Ed25519
   остаётся главным trust anchor.
9. **Command palette / tree.** 78 команд в палитре, дерево сокращено до
   21 contributed / 17 фактических, 0 мутаций без контекста.

## 9. Артефакты

- `extension/kuka-krl-extension-1.9.9.vsix`
- `docs/audit/e2e-vsix-1.9.9-report.json`
- `docs/audit/e2e-trial-1.9.9-report.json`
- `docs/audit/e2e-offline-1.9.9-report.json`
- `docs/audit/e2e-live-1.9.9-report.json`
- `docs/audit/e2e-mutation-1.9.9-report.json`
- `docs/audit/real-backups-e2e-2026-11-03.json`
- `docs/audit/license_attack_surface_2026-11-03.json`
- `docs/audit/LICENSE_ATTACK_SURFACE_2026-11-03.md`
- `docs/audit/ux_surface_2026-11-03.json`
- `docs/audit/UX_AUDIT_2026-11-03.md`
- `docs/audit/3D_ROADMAP_2026-11-03.md`
- `extension/integrity.manifest.json`
