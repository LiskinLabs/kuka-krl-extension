---
title: "Safety & Architecture — KRL Engineering Toolkit"
description: "Security-by-design architecture: read-only defaults, DiffPreviewService, SPOC lock, SHA-256 readback, KSS Compile Gate, SS9705 System File Guard, and Backup Completeness Score."
---

# Safety & Architecture

Every feature in **KRL Engineering Toolkit v1.10.3** follows strict industrial write-safety rules so commissioning engineers never corrupt a working robot backup or overwrite controller system files blindly.

<DocCallout type="danger" title="Golden Commissioning Rules">

1. Never deploy to a physical cell with drives ON or in `#AUT`/`#EXT` mode — `krl.live.deployToController` requires `#T1`/`#T2` and `drives_on === false`.
2. Always confirm the target environment banner: **`VIRTUAL CONTROLLER`** (`127.0.0.1:5018`) vs **`PHYSICAL (REALTIME)`**.
3. Protected system paths (`R1/TP/*`, `R1/Mada/$machine.dat`, `STEU/Mada/*`, `$config.dat`, `sps.sub`) are guarded by **`SS9705`** and write-protection policies.

</DocCallout>

## 1. Read-Only Analysis & `DiffPreviewService`

- **Archive Parsers (`.zip`, `.ibz`, `.wvs`, `.vcmx`)**: Parsed strictly in memory without mutating source archives on disk.
- **`&ACCESS R` & System File Write Guard**: Formatting, declaration sorting, fold wrappers, unused-variable cleanup, and Git metadata cleaners skip `&ACCESS R` read-only and system/vendor files.
- **Interactive Diff Preview**: Refactoring commands stage edits through `DiffPreviewService` (`krl.review.accept`, `krl.review.reject`, `krl.review.acceptAll`, `krl.review.rejectAll`) so engineers review every modified line before disk persistence.

<ScenarioMediaViewer scenario="free/inline-diff-review" />

## 2. Live Controller Write Path (`v1.10.1–v1.10.3`)

When deploying changes from VS Code to an iiQKA.OS2 controller or VRC (`127.0.0.1:5018`), `deployFilesSafely` executes a deterministic 7-stage pipeline:

<DocSteps>

### Preflight & Mode Gate
Verifies controller operating mode (`#T1` or `#T2`), `drives_on === false`, non-empty controller file inventory (`GetFileNames` canonicalized to `R1/...`), and aborts if `>= 25%` of listed files are unreadable.

### KOP Inventory Check (`Info.xml`)
Cross-checks local `Info.xml` technology packages (`iiQKA.GripperControl`, etc.) against the target controller inventory to block cross-project mismatches before upload.

### Remote Snapshot & SPOC Lock
Snapshots every target remote file before uploading, acquires SPOC (`Single Point of Control`), and stops/deselects `SUBMIT1` if restoring `sps.sub`.

### Changed-Only Upload & SHA-256 Readback
Uploads only modified files, reads back each uploaded file, verifies exact **SHA-256** digest equality, and writes a local JSON Deployment Manifest.

### KSS Compile Gate & 1-Click Rollback
Runs `SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos` across both `R1/Program` and `R1/System`. Any newly introduced compile error triggers a one-click **`Rollback deploy`** button that restores snapshots via SPOC, verifies SHA-256 readback, restarts `SUBMIT1`, and releases SPOC reliably even on failure.

</DocSteps>

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="png" />

## 3. System File Guard (`SS9705`) & Backup Completeness (`PB14657`)

- **System File Guard (`SS9705` pp. 12–14)**: Blocks blind overwrite of `R1/System/*`, `R1/Mada/$machine.dat`, `$robcor.dat`, `STEU/Mada/$machine.dat`, `$option.dat`, `$custom.dat`, `$config.dat`, and `sps.sub` during KSS 8.x → iiQKA.OS2 migration, outputting a manual-transfer checklist for `;FOLD USER GLOBALS`, `TOOL_DATA`/`BASE_DATA`/`LOAD_DATA`/`XHOME`, and `sps.sub` User Folds.
- **Backup Completeness Score (`PB14657` pp. 207–208)**: Classifies archives (`All`, `Applications`, `System data`, `Log data`, `KRCDiag`, `iiQKA Backup`, `Partial / Unknown`) and emits a `0–100` score badge (`PASS` / `WARN` / `UNKNOWN`) before mounting or comparing.

<ScenarioMediaViewer scenario="pro/kss-migration-and-splines" initialTab="png" />

## 4. Credential & Certificate Hardening

- Controller credentials are stored per-host in VS Code `SecretStorage` — zero hardcoded passwords.
- Non-loopback TLS connections enforce Trust-On-First-Use (TOFU) SHA-256 certificate pinning (`krl.live.clearTrustedCertificates` revokes pins).
- Archive extractors block `.vscode`, `.git`, `.devcontainer`, `.husky` metadata and enforce a 4 GiB decompression ceiling.
