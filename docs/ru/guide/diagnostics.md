---
title: "Диагностика, Error Lens и линтер PB15142 — KRL Engineering Toolkit"
description: "LSP-диагностики KRL в реальном времени, Error Lens, PRO Safety Lens, линтер границ ILF PB15142 (krl-ilf-param-range) и Safe Auto-Repair 7 угроз."
---

# Диагностика, Error Lens и линтер границ `PB15142`

Ловите синтаксические сбои, нарушения `Vorlaufstopp`, бесконечные циклы `STEP 0` и выход параметров Gripper/SPOT за пределы прямо во время набора кода — до загрузки программы на контроллер.

<DocCallout type="tip" title="Новое в v1.10.3 — Tech ILF Bounds Linter (krl-ilf-param-range)">

Проверяет числовые параметры Inline-форм по официальному стандарту KUKA **`PB15142`** (`KUKA.GripperSpotTech`): `Gripper SET` wait (`0..10 с`), `Gripper SYN` distance (`-2000..+2000 мм`) и delay (`-1000..+1000 мс`), `SPOT`/`RETRACT` gun (`1..5`), `PRESPOT` (`-1000..0 мс`), timer (`1..65535`), pressure (`1.0..9.9`), `Tool[0..16]` и `Base[0..32]` — без ложных срабатываний на символьные переменные KRL.

</DocCallout>

## 1. Синтаксис, LSP и галерея ошибок `PB15142`

- **Баланс блоков и грамматика KSS 5.4–9.3**: находит пропущенные `ENDIF`/`ENDFOR`/`ENDSWITCH`, несуществующую `CEILING()`, выход индекса `$OUT[9999]`, `FOR ... STEP 0` и `DECL` после исполняемых операторов.
- **Проверка всего проекта (`krl.validateWorkspace`)**: собирает все ошибки `.src`, `.dat` и `.sub` в панель Problems.

<ScenarioMediaViewer scenario="free/syntax-and-lsp" initialTab="png" />

<ScenarioMediaViewer scenario="free/workspace-validation" />

## 2. Error Lens и PRO Safety Lens

- **Error Lens (`FREE`)**: выводит текст ошибки прямо в строке редактора с командами копирования кода/текста, поиска и подавления через `; @krl-ignore` (`krl.errorLens.disableLine`).
- **Safety Lens (`PRO`)**: подсвечивает неэкранированные записи `$OV_PRO` / `$VEL.CP`, движения без `$TOOL`/`$BASE` и риски столкновений (`krl.safetyLens.toggle`).

<ScenarioMediaViewer scenario="free/error-lens" />

<ScenarioMediaViewer scenario="pro/safety-lens" />

## 3. Safe Auto-Repair (7 угроз) и очистка мёртвого кода (`PRO`)

- **`krl.fixAllSafeIssuesInFile`**: исправляет `FOR STEP 0 -> STEP 1`, переводит `CONT`-выходы перед движением в `TRIGGER WHEN DISTANCE/PATH`, добавляет ветку `SWITCH DEFAULT` и защищает `.sub` условием `IF ($MODE_OP == #AUT) OR ($MODE_OP == #EX)` через интерактивный Diff Review.
- **`krl.cleanupUnusedVariables`**: удаляет неиспользуемые переменные в `.dat`, сохраняя имена, переданные в `VARSTATE("name")`.

<ScenarioMediaViewer scenario="pro/safe-autorepair-and-cleanup" />

> Все 13 команд раздела — в [Справочнике по синтаксису и диагностике](/ru/guide/commands/syntax-safety-diagnostics).
