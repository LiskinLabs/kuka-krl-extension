---
title: "Backups .ZIP, Diff & SS9705 KSS Migration — KRL Engineering Toolkit"
description: "Zero-unpack SmartPAD .zip Explorer with v1.10.3 Completeness Score (PASS/WARN), 6D backup delta diff, KSS 8.x to iiQKA.OS2 9.3 SS9705 System File Guard, .evt Event Log Inspector, and Acceptance Reports."
---

# Backups `.ZIP`, Diff & `SS9705` KSS Migration

Inspect 60 MB SmartPAD backups in milliseconds without unpacking, grade archive completeness (`PASS`/`WARN`), compare 6D point drift across revisions, and migrate KSS 8.x cells safely to `iiQKA.OS2 9.3`.

## 1. Zero-Unpack `.ZIP` Explorer & Completeness Score (`v1.10.3`)

- **`krl.openBackupZipExplorer`** & **`krl.mountBackupZipAsProject`**: Open `.zip`, `.ibz`, `.tar`, `.tgz`, and `.krcdiag` archives in memory or mount them via `krlzip://` with `Ctrl+S` auto-sync (`krl.syncAllToBackupZip`).
- **Backup Completeness Score (`PB14657` pp. 207–208)**: Automatically classifies archives (`All`, `Applications`, `System data`, `Log data`, `KRCDiag`, `iiQKA Backup`, `Partial / Unknown`) with a `0–100` score badge and `PASS` / `WARN` / `UNKNOWN` restore risk indicator (e.g. flagging missing `R1/Mada` or `STEU/Mada`).

<ScenarioMediaViewer scenario="pro/backup-zip-explorer" initialTab="png" />

## 2. KRC Backup Diff & 6D Point Delta Inspector (`PRO`)

`krl.compareKrcBackup` compares the active workspace against any SmartPAD `.zip` archive and computes exact coordinate drift (`ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC`) for `E6POS`, `POS`, `E6AXIS`, and `AXIS` targets (`±1.0 mm` thresholds).

<ScenarioMediaViewer scenario="pro/krc-backup-diff" />

## 3. KSS 8.x → `iiQKA.OS2 9.3` Migration & System File Guard (`SS9705`)

- **`krl.convertLegacyToSpline` / `krl.convertToIiqkaFold` / `krl.insertSplineBlock`**: Converts legacy `PTP`/`LIN`/`CIRC` into `SPTP`/`SLIN`/`SCIRC` and `SPLINE ... ENDSPLINE` blocks.
- **System File Guard (`SS9705` pp. 12–14)**: Blocks blind auto-overwrite of `R1/System/*`, `R1/Mada/$machine.dat`, `$robcor.dat`, `STEU/Mada/$machine.dat`, `$option.dat`, `$custom.dat`, `$config.dat`, and `sps.sub`, emitting a structured manual-transfer checklist for `;FOLD USER GLOBALS`, `TOOL_DATA`/`BASE_DATA`/`LOAD_DATA`/`XHOME`, and `sps.sub` User Folds.

<ScenarioMediaViewer scenario="pro/kss-migration-and-splines" initialTab="png" />

## 4. Binary Event Logs (`.evt`) & Factual Acceptance Reports

- **Event Log Inspector (`krl.openEventLog`, `krl.openAllEventLogs`)**: Decodes binary SmartPAD `.evt` logs into searchable timelines.
- **Factual Acceptance & Engineer Reports (`krl.generateReport`, `krl.generateAcceptanceReport`, `krl.generateSetupSheet`)**: Extracts verified hardware serials, Safety CRC (`SCTLCRC.XML`), Profinet I/O (`PNIODriver.xml`), and `$WORKSPACE` without fabricated defaults.

<ScenarioMediaViewer scenario="pro/event-log-inspector" />

<ScenarioMediaViewer scenario="pro/reports-and-acceptance" initialTab="png" />

> See all 14 commands in [Backups, Migration & Reports Reference](/guide/commands/backups-migration-reports).
