---
title: "Точки, FK/IK-кинематика и SVD-калибровка — KRL Engineering Toolkit"
description: "Таблица точек с аналитической обратной кинематикой FK/IK, контроль сингулярностей запястья, 6D-трансформации траектории, LIN->CIRC, SVD-калибровка базы, Status/Turn и 3-way .src ↔ .dat."
---

# Точки, FK/IK-кинематика и SVD-калибровка

Полный набор офлайн-инструментов для работы с координатами: аналитическая прямая и обратная кинематика, предупреждение о сингулярности запястья (`|A5| <= 5°`), 6D-трансформации, калибровка базы SVD и 3-way синхронизация `.src ↔ .dat`.

## 1. Таблица точек с аналитической FK/IK (`PRO`)

`krl.openPointTableEditor` объединяет строки движений `.src` и векторы `E6POS` / `E6AXIS` из `.dat`, вычисляет углы осей `(A1..A6)`, предупреждает о сингулярности запястья и пересчитывает координаты при смене `Tool`/`Base` без смещения физического TCP в мире.

<ScenarioMediaViewer scenario="pro/point-table-and-fk-ik" />

## 2. 3-Way синхронизация `.SRC <-> .DAT` и Smart Duplicate

- **`krl.syncPointsToDat` и `krl.resolveDataIntegrity3Way`**: находит необъявленные точки в `.src`, бережно сохраняет существующие координаты, решает 3-сторонние конфликты между `.src`, `.dat` и бэкапом и выделяет осиротевшие записи в `.dat`.
- **`krl.smartDuplicateMotionFold`, `krl.insertPointOnPath`, `krl.analyzePointDeviations`**: дублирует `;FOLD` блоки с автонумерацией точек, вставляет промежуточные точки на траектории и анализирует отклонения.

<ScenarioMediaViewer scenario="pro/data-integrity-sync" />

<ScenarioMediaViewer scenario="pro/smart-duplicate-and-path-point" />

## 3. SVD-калибровка базы, 6D-калькулятор и `Status/Turn`

- **`krl.calibrateBaseNPointSvd` и `krl.toolBaseOverview`**: рассчитывает `BASE_DATA` по N точкам методом SVD Кабша с оценкой ошибки RMS и сводной таблицей всех `TOOL_DATA`/`BASE_DATA`/`LOAD_DATA`.
- **`krl.showCalculator` (`FREE`)**: 6D-калькулятор фреймов (`Frame1 : Frame2`, Эйлер `Z-Y'-X''`, `INV_POS`).
- **`krl.editStatusTurn` и `krl.arrayAssistant`**: визуальный редактор битовых масок `'B...'` Status/Turn (включая 5-битные значения абсолютной точности `16..23`) и генератор 1D/2D/3D массивов KRL.

<ScenarioMediaViewer scenario="pro/tool-base-and-svd-calibration" />

<ScenarioMediaViewer scenario="pro/status-turn-and-arrays" />

<ScenarioMediaViewer scenario="free/frame-calculator" />

## 4. Трансформации траекторий, `LIN→CIRC` и автоматизация циклов

- **`krl.mirrorTrajectory`, `krl.batchShiftPoints`, `krl.reverseTrajectory`, `krl.renumberPoints`, `krl.adjustVelocities`**: зеркалирование траекторий с пересчётом Turn, сдвиг, разворот и масштабирование (удаление устаревшего `VEL` для KSS 9.x).
- **`krl.linToCircArcFitting`, `krl.splitProgram`, `krl.radiusCompensation`**: аппроксимация `LIN`-сегментов в гладкие дуги `CIRC` и нарезка крупных модулей.
- **`krl.productionMotionAutomation` и `krl.openKfdCommandDialog`**: перенос `Exit Zone Clear` в `CONT + TRIGGER WHEN PATH/DISTANCE` и каталог технологических KFD-команд.

<ScenarioMediaViewer scenario="pro/cam-trajectory-transform" />

<ScenarioMediaViewer scenario="pro/cam-program-optimization" />

<ScenarioMediaViewer scenario="pro/production-motion-automation" />

> Все 16 команд раздела — в [Справочнике по точкам, кинематике и CAM](/ru/guide/commands/points-kinematics-cam).
