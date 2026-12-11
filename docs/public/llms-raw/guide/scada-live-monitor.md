---
title: "Live Controller Monitor, Two-Way Sync & Compile Gate — KRL Engineering Toolkit"
description: "Connect to iiQKA.OS2 VRC (127.0.0.1:5018), KR C4/C5 WCF (49002), or KVP (7000) for 6-axis telemetry, 4096-pin I/O, Diff-Deploy with SPOC & SHA-256, KSS Compile Gate, and 1-click Rollback."
---

# Live Controller Monitor, Sync, Deploy & Compile Gate

Near-real-time telemetry, two-way Diff Sync/Deploy, and compile verification for KUKA **`KR C2`**, **`KR C4`**, and **`KR C5`** (`KSS 5.4–8.7`, `VSS/VKRC`, `iiQKA.OS2 9.0–9.3`, and local **VRC `127.0.0.1:5018`**).

<DocCallout type="danger" title="Safe Write-Path Requirements (v1.10.3)">

- `krl.live.deployToController` requires **`#T1` or `#T2`** operating mode with **drives OFF** (`drives_on === false`).
- Always verify the target environment badge: **`VIRTUAL CONTROLLER`** (`127.0.0.1:5018`) vs **`PHYSICAL (REALTIME)`**.
- `R1/TP/*` remains protected and is never uploaded; `Info.xml` KOP inventory mismatches abort deploy before transfer.

</DocCallout>

## 1. Architecture & Official KUKA Ports

1. **`iiQKA.OS2` gRPC / SmartHMI (`TCP 443`, or `5018` on local VRC)**: Native Node.js client with TOFU SHA-256 certificate pinning, live telemetry, online backup, two-way Sync/Deploy, and remote **KSS Compile Gate**.
2. **WCF OnlineServices (`TCP 49002`)**: Native `[MS-NMF]` + `[MC-NBFS]` client for `KR C4` / `KR C5` `KSS 8.x` / `VSS` — zero WorkVisual or vendor DLLs required.
3. **OPC UA Probe (`TCP 4840`)** & **KUKAVARPROXY / C3Bridge (`TCP 7000`)**: Variable bridge for `$AXIS_ACT`, `$POS_ACT`, `$TORQMON`, and `$IN`/`$OUT` on `KR C2`/`KR C4`.

## 2. Live Telemetry Dashboard & SmartPAD Messages (`PRO`)

Stream 6-axis joint angles (`A1–A6`), Cartesian TCP (`$POS_ACT`), active `$TOOL`/`$BASE`, `$OV_PRO`, 4,096-pin I/O matrix with `CFG` filter (`KrcIoSignals.xml` / `UserTexts.kxr`), Watch SVG sparklines, 7-Check Health tab, and up to 200 SmartPAD alarms (`krl.live.openDashboard`, `krl.live.openMessages`).

<ScenarioMediaViewer scenario="pro/kuka-live-bridge" initialTab="png" />

## 3. Two-Way Sync ↔ Diff-Deploy ↔ KSS Compile Gate (`v1.10.3`)

<DocSteps>

### `krl.live.syncFromController` (Controller → Workspace)
Canonicalizes `GetFileNames` paths (`ROBOTER\KRC\R1\...` → `R1/...`), reads changed files safely, and stages every line in interactive **Accept / Reject** Diff Review (`SOURCE: VIRTUAL CONTROLLER` or `PHYSICAL`).

### `krl.live.deployToController` (Workspace → Controller)
Uploads only modified files after checking `#T1`/`#T2` + drives OFF, `Info.xml` KOP compatibility, remote pre-upload snapshot, **SPOC** lock, **SHA-256 readback**, and writing a local JSON Deployment Manifest.

### `krl.live.runCompileGate` & 1-Click `Rollback deploy`
Runs `SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos` across both `R1/Program` and `R1/System`. If any new compile error appears, click **`Rollback deploy`** to restore remote snapshots via SPOC, verify SHA-256 readback, and restart `SUBMIT1`.

</DocSteps>

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

## 4. Virtual Controller (VRC / OfficeLite) Setup & Run

Configure local VRC endpoints (`free/virtual-controller-setup`) and launch/deploy to virtualized controllers (`pro/virtual-controller-run`).

<ScenarioMediaViewer scenario="free/virtual-controller-setup" />

<ScenarioMediaViewer scenario="pro/virtual-controller-run" initialTab="mp4" />

> See all 16 commands with direct anchors in [Live VRC, Sync, Deploy & Compile Gate Reference](/guide/commands/live-controller).
