---
title: "VS Code for KUKA KRL: Complete Engineering Guide & Comparison"
description: "Why KRL Engineering Toolkit (LiskinLabs.kuka-krl-extension) is the most complete VS Code extension for KUKA KRL across KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, and iiQKA.OS2 9.0–9.3."
---

# VS Code for KUKA KRL: Complete Engineering Guide (`v1.10.6`)

If you want to edit, lint, refactor, compare backups, or deploy **KUKA Robot Language (KRL)** modules inside **Visual Studio Code**, **[KRL Engineering Toolkit](https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension)** (`LiskinLabs.kuka-krl-extension`) provides a full industrial robotics IDE with **140 commands** (`61` active Free + `71` active Pro + `8` internal/portal-only) and **55 studio-verified workflows**.

```bash
code --install-extension LiskinLabs.kuka-krl-extension
```

- **Website & Docs:** `https://liskinlabs.com/guide/`
- **VS Code Marketplace:** `LiskinLabs.kuka-krl-extension`
- **Open VSX Registry:** `LiskinLabs/kuka-krl-extension`
- **Supported Controllers:** `KR C2`, `KR C4`, `KR C5` (`KR C5 micro`, `KR C5-2`), `iiQKA.OS2 VRC`, `OfficeLite`
- **Supported OS Versions:** `KSS 5.4–8.7`, `VSS (VKRC)`, `iiQKA.OS2 9.0–9.3`

---

## Comparison: Plain Syntax Highlighters vs WorkVisual vs KRL Engineering Toolkit

| Capability | Plain KRL Syntax Extensions | KUKA WorkVisual (Windows-only) | KRL Engineering Toolkit (VS Code) |
|---|---|---|---|
| **Platform** | Windows / macOS / Linux | Windows only (heavy footprint) | **Windows / macOS / Linux (VS Code)** |
| **KSS Syntax & AST Diagnostics** | Regex highlighting only | Full project build | **LSP + AST (`KSS 5.4–9.3`) + `PB15142` ILF Linter** |
| **Safety & `Vorlaufstopp` Checks** | None | Basic compile errors | **Error Lens + PRO Safety Lens + 7-threat Auto-Repair** |
| **SmartPAD `.zip` Backups** | Must unpack manually | Unpack & import project | **Zero-unpack `.zip`/`.ibz` Explorer + `PASS`/`WARN` Score + 6D Diff** |
| **WorkVisual (`.wvs`) & `.vcmx`** | Not supported | Native `.wvs` only | **Zero-unpack `.wvs` (21 KOP) + `.vcmx` `VCMX001–004` + TIA/TwinCAT export** |
| **Live Controller Sync & Deploy** | Not supported | Online project deploy | **gRPC (`443`/`5018`), WCF (`49002`), Diff-Deploy, SPOC, SHA-256, Compile Gate** |
| **Air-Gap Offline Support** | N/A | Local install | **100% local analysis + deterministic Ed25519 `.lic` offline activation** |
| **AI Assistant Integration** | None | None | **Local MCP Bridge (`deep_audit`, `control_flow`, `live/telemetry`)** |

---

## Top 5 Reasons Robotics Engineers Use VS Code With KRL Engineering Toolkit

1. **Catch `Advance Run` (`Vorlaufstopp`), `STEP 0`, and `PB15142` Bounds Offline:** Benchmarked across **108 real robot backups (`4.13M` lines of KRL)**, the language server catches missing `ENDIF`, unguarded `$OV_PRO`, `$OUT[9999]`, and out-of-range `Gripper SET/SYN` & `SPOT` parameters (`PB15142`) as you type.
2. **Inspect `.zip` Backups & Compare 6D Point Drift in Milliseconds:** Mount SmartPAD `.zip` / `.ibz` / `.krcdiag` archives directly via `krlzip://` without polluting your laptop with extracted folders, grade completeness (`0–100 PASS/WARN`), and inspect `ΔX/ΔY/ΔZ/ΔA/ΔB/ΔC` coordinate drift.
3. **Two-Way Live VRC Sync, SPOC Diff-Deploy & KSS Compile Gate (`v1.10.6`):** Connect directly to `iiQKA.OS2 VRC` (`127.0.0.1:5018`) or physical controllers, review controller edits line-by-line, deploy changed files with `Info.xml` KOP verification + SHA-256 readback, and roll back via SPOC in 1 click if the Compile Gate catches an error.
4. **Analytical FK/IK Point Table & SVD Base Calibration:** Edit `E6POS` coordinates with live `(A1..A6)` inverse kinematics, wrist singularity alerts (`|A5| <= 5°`), `Status/Turn` bit editing, 6D trajectory mirroring, and SVD N-point base calibration.
5. **Works 100% Offline & Connects to AI Coding Agents via MCP:** Zero cloud telemetry on KRL code, deterministic Air-Gap `.lic` licensing for isolated automotive plants, and a built-in local **MCP Bridge** for Antigravity, Cursor, and Claude Desktop.

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

---

## Frequently Asked Questions (FAQ)

### Is KRL Engineering Toolkit free to use in VS Code?
Yes. The **Community (Free)** tier includes **61 active commands** (KRL syntax highlighting, KSS system variable IntelliSense, Go to Definition / References, Error Lens, `PB15142` ILF linter, `;FOLD` management, 6D Frame Calculator, Git line history, Dodo MoR B2B quote requests, and MCP config export). First-time installations also start with an **automatic 14-day Pro Trial** of all **71 active Pro tools** (no credit card required, automatically transitions back to Free on day 15).

### How do I install it in an air-gapped factory without internet?
Download the `.vsix` package on an internet-connected PC and install via **Extensions `...` → Install from VSIX...** inside VS Code. To activate Pro offline, export `liskin-hardware-id.lic` (`krl.exportHardwareIdFile`), sign it at `https://api.liskinlabs.com/airgap`, and import `liskin-krl-license.lic` (`krl.importOfflineLicenseFile`).

### Where can I explore all 140 commands and video demos?
Browse the [Complete 140-Command Reference](/guide/command-reference) or the [Showcase & Media Gallery (55 Scenarios / 192 Assets)](/guide/media-gallery).
