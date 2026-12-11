---
title: "Changelog (v1.9.32 → v1.10.3) — KRL Engineering Toolkit"
description: "Release history of KRL Engineering Toolkit from v1.9.32 through v1.10.3 with links to new commands, safety gates, and studio media proofs."
---

# Changelog (`v1.9.32 → v1.10.3`)

Complete release notes from `extension/CHANGELOG.md` covering live controller write-path hardening, `PB15142` ILF bounds linting, `SS9705` System File Guard, Backup Completeness Scoring, and Cloudflare Support Relay resilience.

---

## `v1.10.3` — Safe Write Path, `PB15142` Bounds Linter & `SS9705` Guard

<DocCallout type="tip" title="Highlights in v1.10.3">

v1.10.3 completes the 140-command suite with `krl.live.syncFromController`, `krl.live.deployToController`, `krl.live.runCompileGate`, `krl-ilf-param-range` (`PB15142`), `SS9705` System File Guard, `PB14657` Backup Completeness Score (`PASS`/`WARN`), and `Cloudflare Relay` delivery tracking.

</DocCallout>

- **Safe Controller Write Path & Rollback Hardening:**
  - Manual **`Rollback deploy`** on `iiQKA.OS2` acquires SPOC (`restoreFilesSafely`), stops/deselects `SUBMIT1` when restoring `sps.sub`, verifies SHA-256 readback on every restored file, restarts `SUBMIT1`, and releases SPOC reliably even on failure.
  - Pre-deploy **KSS Compile Gate** aligns error baselines across both `R1/Program` and `R1/System` when system modules are deployed, and records local JSON Deployment Manifests (`SHA-256` hashes, controller version, Compile Gate summary, rollback state).
  - See [krl.live.deployToController](/guide/commands/live-controller#krl-live-deploytocontroller) and [krl.live.runCompileGate](/guide/commands/live-controller#krl-live-runcompilegate).
- **Tech Inline Form Bounds Linter (`krl-ilf-param-range`, `PB15142`):**
  - Validates literal numeric inline-form parameters against official `PB15142` (`KUKA.GripperSpotTech`) bounds: Gripper `SET` wait (`0..10 s`), Gripper `SYN` distance (`-2000..+2000 mm`) & delay (`-1000..+1000 ms`), `SPOT`/`RETRACT` gun (`1..5`), `PRESPOT` (`-1000..0 ms`), timer (`1..65535`), pressure (`1.0..9.9`), `Tool[0..16]`, `Base[0..32]` — skipping symbolic variables without false positives.
  - See [Diagnostics & PB15142](/guide/diagnostics).
- **KSS-to-iiQKA System File Guard (`SS9705` pp. 12–14):**
  - Refuses blind auto-overwrite of `R1/System/*`, `R1/Mada/$machine.dat`, `$robcor.dat`, `STEU/Mada/$machine.dat`, `$option.dat`, `$custom.dat`, `$config.dat`, and `sps.sub` during KSS 8.x → iiQKA.OS2 migration and emits a structured manual-transfer checklist.
- **Backup Completeness Score (`PB14657` pp. 207–208):**
  - Classifies backups (`All`, `Applications`, `System data`, `Log data`, `KRCDiag`, `iiQKA Backup`, `Partial / Unknown`) with a `0–100` score badge and `PASS` / `WARN` / `UNKNOWN` restore risk indicator.
- **Direct Engineering Support Resilience:**
  - Live `Cloudflare Relay` indicator (`Online` / `Offline` / `Standby` / `Disabled`), per-message states (`Sending`, `Delivered`, `Failed`), one-click `Retry`, and `15 s` / `30 s` retry-safe timeouts.
- **Security & KRL Tooling Fixes:**
  - Hardened IP validation, WCF canonicalization, SMB pre-deploy isolation outside `KRC\R1`, metadata blocking (`.vscode`, `.git`, `.devcontainer`, `.husky`) across ZIP/TAR/BTRFS extractors, EKI `RET.Msg_No <> 0`, RSI `<SENTYPE>` / `RSI_ACTIVATE`, and `B = +90°` gimbal-lock sign fix.

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

---

## `v1.10.2` — Live Deploy Diff & Inventory Integrity Gate

- Canonicalized `iiQKA FileHandling/GetFileNames` KRC-root-relative paths (`ROBOTER\KRC\R1\...`) to `R1/...` before diffing and download, preventing false `261 Deploy (new)` plans.
- Fixed silent empty-inventory guard (`GetFileNames` returning `[]` on KSS 9.x no longer triggers mass `Deploy (new)`) and aborts deploy if `>= 25%` of listed controller files are unreadable.
- Fixed `krl.live.syncFromController` inventory comparison completeness.

---

## `v1.10.1` — Cross-Project KOP Guard & Remote Snapshot Rollback

- Cross-project deploy to a controller missing the backup's `Info.xml` KOP packages (`iiQKA.GripperControl`, etc.) is blocked before upload.
- `R1/TP` remains protected and is never deployed; `sps.sub` / `TOOL_CHANGER` dependencies on `R1/TP/GripperControl` are surfaced pre-upload.
- Remote files are snapshotted before upload with automatic restore on upload failure and one-click `Rollback deploy` on Compile Gate errors.

---

## `v1.10.0` — Documentation-Aligned Diagnostics & SecretStorage Pins

- Aligned `krl-micro-apo-dist` (`APO_DIST = 5/10 mm` valid per `PB14656` p.458), `krl-turn-unwind-risk` (`Hint` on inline PTP), CP-CP `C_DIS C_DIS` preservation, `DEFDAT` without `PUBLIC`, `BAS(#VEL_PTP, 1..100)`, BOM support, and `VARSTATE("name")` dead-code protection.
- Added `KR20R1820-2 E` kinematics, moved TLS certificate pins to VS Code `SecretStorage`, and marked `/24` subnet discovery opt-in.

---

## `v1.9.34` — 100% Factual Engineering & Acceptance Reports

- Removed all synthetic defaults from `Acceptance Report` and `Engineer Report`, replacing them with verified extraction from `Info.xml`, `PNIODriver.xml`, `SCTLCRC.XML`, `active_safety_configuration.yml`, `$config.dat`, and `$custom.dat`.
- Added sticky TOC navigation, one-click copy (`Serial`, `IP`, `Safety CRC`), collapsible sections, and interactive punch-list status cycling.

---

## `v1.9.33` — Live Two-Way Sync Foundation & Industrial Safety Linter

- Added KSS version profiles (`supportsMsgLib`, `supportsTriggerWhenPath`, `supportsTriggerSubprogramPrio`), `krl-wait-blocking-ioctl`, `krl-continue-useless`, `krl-submit-unconditional-in-manual`, and `Exit Zone Clear -> CONT + TRIGGER` automation.
- Introduced initial two-way `Sync ← Robot` (`krl.live.syncFromController`) and `Deploy → Robot` (`krl.live.deployToController`) workflows with `KSS Compile Gate`.

---

## `v1.9.32` — Centralized Write Guard & Local VRC Discovery

- Centralized `&ACCESS R` and System/vendor write guards across fold tools, declaration sorter, unused cleanup, CAM transforms, KSS migration, G-code/SVG import, and workcell export.
- Probed local VRC `127.0.0.1:5018` first and gated `Safety Lens` (`krl.safetyLens.toggle`) to PRO.
