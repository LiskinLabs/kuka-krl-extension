---
title: "Points, FK/IK Kinematics & SVD Calibration — KRL Engineering Toolkit"
description: "Analytical FK/IK Point Table, wrist singularity warnings, 6D trajectory transforms, LIN to CIRC arc fitting, SVD Kabsch Base calibration, Status/Turn editor, and 3-way .src ↔ .dat sync."
---

# Points, FK/IK Kinematics & SVD Calibration

Complete offline coordinate engineering: analytical forward/inverse kinematics, wrist singularity detection (`|A5| <= 5°`), 6D geometric transformations, SVD base calibration, and 3-way `.src ↔ .dat` synchronization.

## 1. Point Table Editor with Analytical FK/IK (`PRO`)

`krl.openPointTableEditor` displays `.src` motion references alongside `.dat` `E6POS` / `E6AXIS` coordinates, evaluates analytical `(A1..A6)` inverse kinematics in real time, warns on wrist singularities, and recalculates coordinates across `Tool` / `Base` frame switches without shifting the physical TCP.

<ScenarioMediaViewer scenario="pro/point-table-and-fk-ik" />

## 2. 3-Way `.SRC <-> .DAT` Integrity Sync & Smart Duplicate

- **`krl.syncPointsToDat` & `krl.resolveDataIntegrity3Way`**: Detects undeclared points in `.src`, preserves existing coordinates, resolves 3-way merge conflicts between `.src` calls, `.dat` declarations, and backups, and isolates orphan `.dat` entries.
- **`krl.smartDuplicateMotionFold`, `krl.insertPointOnPath`, `krl.analyzePointDeviations`**: Clones `;FOLD` motion blocks with clean point auto-incrementing, interpolates mid-path poses, and audits point deviations.

<ScenarioMediaViewer scenario="pro/data-integrity-sync" />

<ScenarioMediaViewer scenario="pro/smart-duplicate-and-path-point" />

## 3. SVD Base Calibration, Frame Calculator & `Status/Turn`

- **`krl.calibrateBaseNPointSvd` & `krl.toolBaseOverview`**: Computes `BASE_DATA` from N physical touch-up points using SVD Kabsch alignment with RMS residual diagnostics, plus full `TOOL_DATA`/`BASE_DATA`/`LOAD_DATA` inspection.
- **`krl.showCalculator` (`FREE`)**: 6D coordinate transformation calculator (`Frame1 : Frame2`, Euler `Z-Y'-X''`, `INV_POS`).
- **`krl.editStatusTurn` & `krl.arrayAssistant`**: Interactive binary `'B...'` Status/Turn bit editor (including 5-bit absolute-accuracy values `16..23`) and 1D/2D/3D KRL array declaration generator.

<ScenarioMediaViewer scenario="pro/tool-base-and-svd-calibration" />

<ScenarioMediaViewer scenario="pro/status-turn-and-arrays" />

<ScenarioMediaViewer scenario="free/frame-calculator" />

## 4. Trajectory Transforms, `LIN→CIRC` & Production Motion Automation

- **`krl.mirrorTrajectory`, `krl.batchShiftPoints`, `krl.reverseTrajectory`, `krl.renumberPoints`, `krl.adjustVelocities`**: Transform whole trajectories across planes or frames, reverse paths, and scale/strip `VEL` for KSS 9.x.
- **`krl.linToCircArcFitting`, `krl.splitProgram`, `krl.radiusCompensation`**: Fit dense `LIN` segments into smooth `CIRC` arcs and split oversized `.src` files cleanly.
- **`krl.productionMotionAutomation` & `krl.openKfdCommandDialog`**: Convert `Exit Zone Clear` calls into `CONT + TRIGGER WHEN PATH/DISTANCE` and insert option-package `.kfd` inline forms.

<ScenarioMediaViewer scenario="pro/cam-trajectory-transform" />

<ScenarioMediaViewer scenario="pro/cam-program-optimization" />

<ScenarioMediaViewer scenario="pro/production-motion-automation" />

> See all 16 commands in [Points, Kinematics & CAM Reference](/guide/commands/points-kinematics-cam).
