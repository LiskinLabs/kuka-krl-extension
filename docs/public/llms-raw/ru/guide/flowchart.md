---
title: "Блок-схема, Motion Stats, Матрица I/O и Git KRL — KRL Engineering Toolkit"
description: "Интерактивная блок-схема управления, расчёт длины траектории и времени цикла (Motion Stats), матрица 4096 пинов I/O, Inlay Hints и GitLens/Git Graph для KRL."
---

# Блок-схема, Motion Stats, Матрица I/O и Git KRL

Визуальный анализ логики программ, оценка времени цикла, перекрёстный аудит сигналов и история изменений в Git для проектов KRL.

## 1. Интерактивная блок-схема (`krl.showFlowchart`)

Преобразует вложенные `IF`, `SWITCH`, `LOOP`, диспетчер `CELL.src` и вызовы подпрограмм в интерактивный граф потока управления с экспортом в SVG и переходом к строке кода по клику.

<ScenarioMediaViewer scenario="pro/flowchart-viewer" />

## 2. Длина траектории и время цикла (`krl.estimateMotionStats`)

Рассчитывает суммарный путь TCP (например, `8.005 м`), время цикла (`8.6 с` при `$OV_PRO = 100%`) и построчную таблицу сегментов `PTP`/`LIN`/`CIRC`/`SPTP`/`SLIN`.

<ScenarioMediaViewer scenario="pro/motion-stats" />

## 3. Матрица I/O 4096 пинов и коллизии (`krl.showIoMatrix`)

Сопоставляет все обращения к `$IN`, `$OUT`, `$FLAG`, `$CYCFLAG` и `$TIMER` в `.src`, `.sub` и `$config.dat`, выявляя конфликты записи и неподписанные каналы.

<ScenarioMediaViewer scenario="pro/io-matrix" />

## 4. GitLens для KRL и визуальный Git Graph

- **`krl.viewLineHistory` и `krl.compareTwoRevisions` (`FREE`)**: история коммитов для конкретной строки и сравнение двух ревизий `.src`/`.dat`.
- **`krl.viewGitGraph`, `krl.viewFileHistory`, `krl.showLineBlameDetails` (`PRO`)**: граф веток KRL-репозитория и детальный blame по каждой точке.

<ScenarioMediaViewer scenario="free/gitlens-krl" />

<ScenarioMediaViewer scenario="pro/git-graph-and-blame" />
