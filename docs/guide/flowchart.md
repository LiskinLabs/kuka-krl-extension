---
title: "Flowchart, Motion Stats, I/O Matrix & Git KRL — KRL Engineering Toolkit"
description: "Interactive KRL control-flow diagrams, cycle time and path length Motion Stats, 4096-pin I/O Matrix, real-time Inlay Hints, and GitLens/Git Graph for KRL."
---

# Flowchart, Motion Stats, I/O Matrix & Git KRL

Visual logic analysis, trajectory cycle estimation, signal cross-referencing, and Git revision tools tailored for KRL robotics repositories.

## 1. Interactive Control-Flow Diagram (`krl.showFlowchart`)

Turns nested `IF`, `SWITCH`, `LOOP`, `CELL.src` dispatchers, and subroutine calls into clickable control-flow diagrams with SVG export and bidirectional code navigation.

<ScenarioMediaViewer scenario="pro/flowchart-viewer" />

## 2. Trajectory Path & Cycle Time Stats (`krl.estimateMotionStats`)

Computes exact Cartesian path length (e.g., `8.005 meters`), cycle time estimation (`8.6 sec` at `$OV_PRO = 100%`), and per-line segment breakdowns across `PTP`/`LIN`/`CIRC`/`SPTP`/`SLIN` blocks.

<ScenarioMediaViewer scenario="pro/motion-stats" />

## 3. 4096-Pin I/O Matrix & Collision Check (`krl.showIoMatrix`)

Cross-references every `$IN`, `$OUT`, `$FLAG`, `$CYCFLAG`, and `$TIMER` across `.src`, `.sub`, and `$config.dat` to uncover read/write conflicts and unmapped signals.

<ScenarioMediaViewer scenario="pro/io-matrix" />

## 4. GitLens for KRL & Visual Git Graph

- **`krl.viewLineHistory` & `krl.compareTwoRevisions` (`FREE`)**: Inspect per-line commit history and compare two `.src`/`.dat` revisions side-by-side.
- **`krl.viewGitGraph`, `krl.viewFileHistory`, `krl.showLineBlameDetails` (`PRO`)**: Full KRL branch/commit timeline and point-level blame details.

<ScenarioMediaViewer scenario="free/gitlens-krl" />

<ScenarioMediaViewer scenario="pro/git-graph-and-blame" />
