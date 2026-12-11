---
title: "Diagnostics, Error Lens & PB15142 ILF Linter — KRL Engineering Toolkit"
description: "Real-time KRL LSP diagnostics, Error Lens, PRO Safety Lens, v1.10.3 Tech ILF Bounds Linter (PB15142 / krl-ilf-param-range), and 7-threat Safe Auto-Repair."
---

# Diagnostics, Error Lens & `PB15142` Bounds Linter

Catch syntax crashes, `Vorlaufstopp` hazards, illegal `STEP 0` loops, and out-of-range Gripper/SPOT inline-form parameters while you type — before uploading code to a KUKA controller.

<DocCallout type="tip" title="New in v1.10.3 — Tech ILF Bounds Linter (krl-ilf-param-range)">

Validates literal numeric inline-form parameters against official KUKA **`PB15142`** (`KUKA.GripperSpotTech`) bounds: Gripper `SET` wait (`0..10 s`), Gripper `SYN` distance (`-2000..+2000 mm`) & delay (`-1000..+1000 ms`), `SPOT`/`RETRACT` gun (`1..5`), `PRESPOT` (`-1000..0 ms`), timer (`1..65535`), pressure (`1.0..9.9`), `Tool[0..16]`, and `Base[0..32]` — skipping symbolic KRL variables without false positives.

</DocCallout>

## 1. Real-Time KRL Syntax, LSP & `PB15142` Gallery

- **Strict Block Balance & KSS 5.4–9.3 Grammar**: Detects missing `ENDIF`, `ENDFOR`, `ENDSWITCH`, invalid `CEILING()` calls, out-of-bounds `$OUT[9999]`, `FOR ... STEP 0`, and `DECL` after executable lines.
- **Workspace Validation (`krl.validateWorkspace`)**: Audits every `.src`, `.dat`, and `.sub` across the project into the VS Code Problems panel.

<ScenarioMediaViewer scenario="free/syntax-and-lsp" initialTab="png" />

<ScenarioMediaViewer scenario="free/workspace-validation" />

## 2. Inline Error Lens & Safety Lens

- **Error Lens (`FREE`)**: Mirrors LSP diagnostics inline with actions to copy message/code, search online, or suppress intentional lines with `; @krl-ignore` (`krl.errorLens.disableLine`).
- **Safety Lens (`PRO`)**: Highlights unguarded `$OV_PRO` / `$VEL.CP` overrides, missing `$TOOL`/`$BASE` initialization, and motion safety risks directly inline (`krl.safetyLens.toggle`).

<ScenarioMediaViewer scenario="free/error-lens" />

<ScenarioMediaViewer scenario="pro/safety-lens" />

## 3. Safe Auto-Repair (7 Threats) & Dead-Code Cleanup (`PRO`)

- **`krl.fixAllSafeIssuesInFile`**: Deterministically repairs `FOR STEP 0 -> STEP 1`, converts `CONT` outputs before motion to `TRIGGER WHEN DISTANCE/PATH`, adds `SWITCH DEFAULT` handlers, and guards `.sub` overrides with `IF ($MODE_OP == #AUT) OR ($MODE_OP == #EX)` — all staged via Diff Review.
- **`krl.cleanupUnusedVariables`**: Removes unused `.dat`/local declarations while protecting variables referenced via `VARSTATE("name")`.

<ScenarioMediaViewer scenario="pro/safe-autorepair-and-cleanup" />

> Explore all 13 commands in [Syntax, Safety & Diagnostics Reference](/guide/commands/syntax-safety-diagnostics).
