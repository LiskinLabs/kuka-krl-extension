# Bugfix — 1.9.9 live WCF bridge did not start

Дата: 2026-11-04. Область: Windows live SCADA / WCF OnlineServices.
Severity: P0 (блокер основного сценария 1.9.9).

## 1. Симптом

На реальном контроллере `192.168.11.120` панель SCADA в 1.9.9
оставалась в состоянии `CONNECTING...` без телеметрии и без ошибки.
В 1.9.8 тот же контроллер подключался: `ONLINE (EXT)`,
`WCF_OnlineServices`, `KR50R2500`, `SN 1429636`.

## 2. Корневая причина

В 1.9.9 в четырёх PowerShell-скриптах появился trailing comma в массиве
путей:

```powershell
$possiblePaths = @(
    ...
    (Join-Path $PSScriptRoot "resources\kuka_wcf"),


)
```

PowerShell не парсит такую конструкцию. Процесс завершался сразу:

```text
Missing expression after ','.
```

Дополнительно:

1. Из поиска WCF-сборок удалены локально установленные
   `WorkVisual 6.0/5.0/4.0`. На машине оператора
   `C:\Program Files (x86)\KUKA\WorkVisual 6.0` содержит все три нужные
   DLL, а `resources/kuka_wcf` в VSIX отсутствует.
2. Пустой `KRL_WCF_DIR` добавлял `$null` в массив и вызывал
   `Join-Path : Cannot bind argument to parameter 'Path' because it is null`.
3. При завершении bridge до первой телеметрии `connect()` не сбрасывал
   `isConnecting` и не показывал ошибку — отсюда вечный `CONNECTING...`.

## 3. Исправление

- Убран trailing comma во всех четырёх скриптах:
  `scripts/kuka_wcf_bridge.ps1`, `client/scripts/kuka_wcf_bridge.ps1`,
  `scripts/kuka_wcf_backup.ps1`, `client/scripts/kuka_wcf_backup.ps1`.
- Добавлено runtime-обнаружение локально установленного KUKA runtime:
  `Program Files (x86)\KUKA\*` и `Program Files\KUKA\*`, включая
  `WoV`-подкаталог (KUKA.Sim). Vendor DLL в VSIX не добавляются.
- Кандидат принимается только если присутствуют все три сборки:
  `KukaRoboter.Contracts.dll`, `KukaRoboter.CoreUtil.dll`,
  `KukaRoboter.OnlineServicesFacade.dll`.
- Пустые пути (`KRL_WCF_DIR`) пропускаются.
- `kukaLiveBridge.connect()` теперь:
  - сбрасывает `CONNECTING` при завершении процесса до телеметрии;
  - показывает причину из stderr;
  - имеет 20-секундный watchdog на отсутствие телеметрии.

## 4. Доказательство

Прямой read-only запуск исправленного bridge:

```text
-TargetHost 192.168.11.120 -SingleShot
status = 0
connected = true
protocol = WCF_OnlineServices
robot_model = KR50R2500
serial_number = 1429636
kss_version = V42.553.3.3/KUKA8.7
pos_act = X -223.975, Y -736.145, Z 1104.151
```

До фикса тот же запуск завершался parser error и не выдавал телеметрию.

## 5. Проверки

- PowerShell parser: 4/4 скрипта, 0 errors.
- `npm test`: exit 0.
- `npm run build:ts`: exit 0.
- `node esbuild.js --production`: OK, integrity manifest пересобран.
- VSIX: 59 files, 10 514 272 bytes,
  SHA-256 `841543947D6DE85F7215D9A71ED7C190BAB3886215F28E6D4A423E65ED5A3D4E`.
- Установлен `liskinlabs.kuka-krl-extension@1.9.9`; установленный
  `scripts/kuka_wcf_bridge.ps1` парсится, содержит runtime discovery.
- E2E installed integrity manifest: PASS.

## 6. Остаточное действие

Патч собран под версией 1.9.9 для локальной проверки. Для публикации
нужно выпустить 1.9.10 (или пересобрать 1.9.9 с явным указанием
патч-сборки), чтобы не смешивать артефакт с исходным 1.9.9
(`248DEA...`).
