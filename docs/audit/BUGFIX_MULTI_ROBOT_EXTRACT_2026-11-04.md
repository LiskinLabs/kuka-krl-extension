# Bugfix — multi-robot backup extraction

Дата: 2026-11-04. Область: archive extraction / `.src`–`.dat` inspection.

## 1. Симптом

В бэкапе с несколькими контроллерами (`KRC/R1/...` и `KRC/R2/...`) запрос
файла `KRC/R2/System/$config.dat` возвращал содержимое **R1**. Это затрагивало
preview, diff, extract и любые отчёты, которые читают файл через
`extractFileFromBackup()`.

## 2. Воспроизведение до фикса

Синтетический ZIP:

```text
KRC/R1/System/$config.dat  -> "; R1 config"
KRC/R2/System/$config.dat  -> "; R2 config"
```

Запрос `KRC/R2/System/$config.dat` дал:

```json
{"target":"KRC/R2/System/$config.dat","found":true,"internal":"KRC/R1/System/$config.dat","firstLine":"; R1 config"}
```

Распакованный каталог дал обратную ошибку: запрос `KRC/R1/System/$config.dat`
вернул R2.

## 3. Корневая причина

`extension/server/src/lib/krcBackupDiff.ts`:

1. ZIP-поиск сначала матчил `normEntry.endsWith("/" + targetBase)`, где
   `targetBase` — только имя файла. Поэтому `$config.dat` из R2 совпадал с
   первым `$config.dat` в архиве (R1).
2. Каталог-поиск перезаписывал кандидата на каждом пути, содержащем `krc`,
   поэтому побеждал последний обойдённый робот.

## 4. Исправление

- Сначала ищется точный путь (`entryName === target` или
  `entryName.endsWith("/" + target)`).
- Fallback по basename разрешён только для неоднозначного bare filename
  (`$config.dat`). Если вызывающий передал путь контроллера, другой робот
  не является совпадением.
- Для каталога введён приоритет: exact path > suffix path > R1/roboter >
  прочий basename.
- `targetBase` вычисляется через `path.posix.basename(targetLower)`, чтобы
  одинаково работать на Windows и Linux.

## 5. Regression test

`extension/tests/test_multi_robot_archive_extract.js`:

- ZIP: R1 и R2 выбираются по полному пути, включая backslash-вариант.
- Каталог: R1 и R2 выбираются по полному пути.
- Bare `$config.dat` по-прежнему работает (обратная совместимость).
- Отсутствующий `KRC/R3/System/$config.dat` возвращает `found=false`, а не
  файл другого робота.

## 6. Проверки

- `node tests/test_multi_robot_archive_extract.js` — все проверки PASS.
- `npm test` — exit 0.
- `npx tsc -p server` — exit 0.
- `node esbuild.js --production` — OK, integrity manifest пересобран.

## 7. Остаточный риск

Bare basename в multi-robot архиве по-прежнему неоднозначен; для
детерминированного выбора контроллера вызывающий код должен передавать
полный `entryName`. Это зафиксировано тестом.
