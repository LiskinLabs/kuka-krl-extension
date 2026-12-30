<h1 align="center">KRL Engineering Toolkit for KUKA® Robotics</h1>

<p align="center">
  KRL language server, static safety diagnostics, zero-unpack backup diff, WorkVisual (<code>.wvs</code>) inspector, and live controller telemetry inside VS Code, Google Antigravity, Cursor &amp; Windsurf.<br />
  Supports <b>KR C2, KR C4 &amp; KR C5 (micro / -2)</b> · <code>KSS 5.4–8.7</code> · <code>VSS (VKRC) 8.3–8.7</code> · <code>iiQKA.OS2 9.0–9.4</code> · <b>100% Local Processing · Zero Cloud Code Uploads</b>
</p>

<p align="center">
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.md"><b>English</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.ru.md">Русский</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.de.md">Deutsch</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.tr.md">Türkçe</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.es.md">Español</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/version-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=VS%20Code%20Marketplace&color=FF6600" alt="VS Code Marketplace" /></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/installs-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=Marketplace%20Installs&color=2563EB" alt="Installs" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/v/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX" alt="Open VSX" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/dt/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX%20Downloads" alt="Open VSX Downloads" /></a>
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/releases"><img src="https://img.shields.io/badge/Release-v1.12.8-FF6600?style=flat-square&logo=visualstudiocode&logoColor=white" alt="Release v1.12.8" /></a>
  <a href="https://secure.software/vscode/packages/liskinlabs/kuka-krl-extension"><img src="https://img.shields.io/badge/Spectra%20Assure-PASSED%20(0%20CVE)-10b981?style=flat-square&logo=shield&logoColor=white" alt="Spectra Assure Security Check" /></a>
  <a href="https://liskinlabs.com/"><img src="https://img.shields.io/badge/Fleet%20Audited-4.13M%2B%20LoC-10b981?style=flat-square" alt="Fleet Audited 4.13M+ LoC" /></a>
  <a href="https://liskinlabs.com/guide/command-reference"><img src="https://img.shields.io/badge/Commands-132%20(51%20Free%20%7C%2081%20Pro)-0EA5E9?style=flat-square" alt="132 Commands" /></a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><b>Install from Marketplace</b></a> ·
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><b>Install from Open VSX</b></a> ·
  <a href="https://liskinlabs.com/"><b>Documentation</b></a> ·
  <a href="https://liskinlabs.com/guide/vs-code-for-kuka-krl"><b>VS Code for KUKA KRL Guide</b></a> ·
  <a href="https://liskinlabs.com/llms.txt"><b>llms.txt (AI Docs)</b></a> ·
  <a href="https://sim.liskinlabs.com/"><b>3D Simulator</b></a> ·
  <a href="mailto:info@liskinlabs.com"><b>info@liskinlabs.com</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md"><b>Support &amp; Air-Gap Licensing</b></a>
</p>

> **14-day automatic Pro trial (no card required):** All 77 Pro tools unlock automatically on first install for 14 days and cleanly switch back to Free Community Edition afterward (`krl.openPricingPlans`). B2B quotes & official VAT invoices are handled by **Dodo Payments** (Merchant of Record).

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/free/control-center/control_center_teaser.gif" width="780" alt="KRL Engineering Toolkit Control Center and Live Controller Telemetry" />
</p>

---

## Common Controller Issues Caught Before Commissioning

| Controller Issue | Missed by Generic Editors | Handled by KRL Engineering Toolkit |
|---|---|---|
| **Missing `BRAKE` before `RESUME`** | `RESUME` in an interrupt without preceding `BRAKE` triggers an advance-run stop so the robot completes the active segment instead of braking immediately, and fails with `KSS 1584` on stack / `$ADVANCE=0` mismatch | Static analyzer flags missing `BRAKE` (or `INTERRUPT WITH BRAKE`), and `Ctrl+.` inserts `BRAKE` cleanly with Diff preview |
| **Advance Run Stops (`$OUT` / `WAIT`)** | Direct `$OUT` writes inside `C_DIS` / spline blending trigger a Vorlaufstopp | Detects advance-breaking statements and suggests `TRIGGER WHEN DISTANCE=0 DELAY=0 DO $OUT[...] = TRUE` |
| **SmartPAD Shift Point Drift** | Taught `E6POS` tweaks overwritten across shifts without change tracking | Mounts `.zip` / `.ibz` / `KRCDiag` archives in memory (`< 80 ms`) and computes 6D deltas (`ΔX, ΔY, ΔZ, A, B, C`) in standard Diff |
| **`;FOLD` / `.dat` / Version Mismatches** | Manual edits desync XML `;Params`, leave `PDAT.VEL` in KSS 9.x, or place motion inside `DRYRUN ... ENDDRYRUN` | Synchronizes `;FOLD`, `.dat`, `SVEL_CP2` / `PDAT` / `LDAT` across `KSS 5.4–9.4` (`16` profiles) and flags motion inside `DRYRUN` |
| **Encoding & UTF-8 BOM Mismatches** | Wrong codepage corrupts Cyrillic / German comments, or unexpected UTF-8 BOM `\xEF\xBB\xBF` causes issues on ANSI KSS 8.x targets | Preserves UTF-8 without BOM (`iiQKA.OS2`), `CP1251`, `Windows-1252`, and `UTF-16LE` with round-trip `.dat` sync |
| **Offline `.wvs` & I/O Inspection** | Booting heavy vendor suites on Windows just to inspect bus topology or signals | Opens `.wvs` / `.vcmx` on Windows, macOS, and Linux, or connects over official KUKA ports (`49002`, `443`, `4840`, `7000`) |

---

## Measured Scope & Security Baseline

- **Tested on 108 factory KUKA backups**: `4,136,829` lines of production KRL scanned end-to-end in `25.4 s`.
- **Built-in KSS reference**: `1,072` system variables (`989` KSS 8.7/iiQKA + `83` KSS 5.x legacy), `297` KRL / EKI 6.x / RSI 6.x functions, `151` structs, `131` enums, `1,561` KSS error codes (`KSS00001–KSS39999`), `49` curated KUKA robot reach/payload profiles (+ dynamic `R(\d+)` parser), and `132` declared commands (`51` Free + `81` Pro).
- **v1.12.8 Highlights**: Strict live-controller platform separation (`iiQKA.OS2` gRPC/SPOC vs `KSS Classic / OfficeLite` WCF/SMB) across Dashboard toolbar, status bar, `F1` Command Palette visibility, and all 6 locales (`en`, `ru`, `de`, `es`, `it`, `tr`); **Live Save editor Save / Syncing spinner / disabled Synced button** + companion status bar indicator and **safe bi-directional Robot ↔ VS Code sync** (auto-pulls clean remote edits & new files, conflict Diff protection, never auto-deletes local files); automatic cold-start SMB mounting (`Z:\R1`, zero prompts, flat-`R1` duplicate guard, OEM console error decoding); safe 2-step KSS Classic Restore staging (`D:\BackupAll.zip` + SHA-256 verification) & dedicated Diagnostic Package; KSS Compile Gate & Direct Online Save (`Live Save`, VRC-first); unified Design System & adaptive brand mark across all 16 Webview dashboards with 6-language Hover Tooltips (`krl.ui.hoverTooltipsEnabled`); interactive **SCADA Health** tab (`$STOPMESS` / `$MOVE_ENABLE` & error code links); interactive **Engineering Report** (PDF/Word/CSV/MD) & **KSS Error Reference** dashboards; removed 11 redundant/obsolete commands (incl. legacy `.vcmx` UI commands).
- **Controller-tested protocols**: `KSS 8.6.2 (OfficeLite)`, `KSS 8.7 (KR C5)`, `iiQKA.OS2 9.2.3 (VRC)`, and `iiQKA.OS2 9.3.4 (KR C5)`.
- **Security & Air-Gap**: ReversingLabs Spectra Assure PASSED (`0 CVE`), `100%` local RAM processing, zero cloud source uploads, offline Ed25519 `.lic` activation.

---

## Core Engineering Suites

### 1. Live Controller Bridge, Fieldbus I/O & Health Check `[PRO]`
Direct Ethernet communication from Node.js/TypeScript without WorkVisual, KUKA.Sim, Python, or third-party vendor DLLs:
- **Official KUKA Ports (`GC464` / `GC855`)**: `WCF OnlineServices` (`TCP 49002`), `iiQKA.OS2` gRPC/TLS (`TCP 443`, Ory Kratos auth), read-only `OPC UA` probe (`TCP 4840`), `KUKAVARPROXY / C3Bridge` (`TCP 7000`), and Ethernet KRL / RSI descriptors (`54600–54615`, `49152+` / `60809`).
- **Zero-Config Discovery & `SecretStorage`**: Automatic controller discovery with no hardcoded IPs or default passwords, optional Cross-Subnet Scout (`krl.liveController.autoScanSubnets`), and per-host encrypted credentials in VS Code `SecretStorage` (`krl.live.changeCredentials`).
- **Platform-Separated Transports**:
  - **iiQKA.OS2 (KSS 9.x / VRC)**: gRPC/TLS + Ory Kratos auth, `Sync ← iiQKA`, `Deploy (SPOC)` with automatic **KSS Compile Gate**, Direct Online Save (`Live Save`, VRC-first), online `.ibz` Restore, and iiQKA-only `F1` commands (`krl.live.runCompileGate`, `krl.live.writeVariable`, `krl.live.controlInterpreter`, `krl.live.checkDiskSpace`).
  - **KSS Classic / OfficeLite (KSS 5.x–8.x)**: `WCF OnlineServices` (`49002`/`49010`) + automatic cold-start SMB mounting (`Z:\R1`), `Sync ← KSS`, `Deploy (SMB)` with flat-`R1` duplicate guard & external temp backup, safe 2-step **Stage Restore (`D:\BackupAll.zip`)** with SHA-256 verification, and dedicated **Diagnostic Package**.
- **4096-Pin I/O, `KrcIoSignals.xml` `CFG` Filter & `UserTexts.kxr`**: Reads `$config.dat`, `$machine.dat`, PROFINET/iiQWorks module labels, and SmartPAD `UserTexts.kxr` descriptions; supports 128-pin paging, direct `$IN[n]` jump, Watch SVG sparkline trends (`.vscode/krl-watch.json` presets), Logbook / SmartPAD Messages (`krl.live.openMessages`), and interactive **SCADA Health** tab with `All/FAIL/WARN/PASS` filters.

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/kuka-live-bridge/live_telemetry.gif" width="760" alt="Real-Time I/O Signal Inspector and Inlay Hints" />
</p>

### 2. Static Safety Diagnostics, Safe Auto-Repair & Migration `[PRO]`
- **Deterministic Diff Auto-Repair (`krl.fixAllSafeIssuesInFile`)**: Fixes missing `BRAKE` before `RESUME`, non-ASCII code artifacts, uncommitted `$LOAD` / `BAS(#TOOL)`, `;FOLD`/`;ENDFOLD` mismatches, `FOR STEP 0`, duplicate blending modifiers (`C_DIS`, `C_PTP`), and Inline-Form `;Params` drift inside VS Code Diff with AST rollback guard and unused variable cleanup (`krl.cleanupUnusedVariables`).
- **Documentation-Aligned KRL & `iiQKA.OS2` Parity**: Enforces `KSS 5.4–8.7` / `iiQKA.OS2 9.0–9.4` approximation matrix (`C_APX`, `C_SPL`), `TRIGGER WHEN DISTANCE/PATH`, `SPLINE ... ENDSPLINE`, interrupt limits (`32/16` vs `64/32`), `DRYRUN ... ENDDRYRUN` motion prohibition (`krl-dryrun-motion`), analytical wrist singularity (`|A5| <= 5°`), `SPS.SUB` diagnostics, and reach checks across `49` curated KUKA robots (+ dynamic `R(\d+)` parser).
- **Bidirectional `KSS 5.4–9.4` Migration (`krl.convertToIiqkaFold`)**: `15` KSS profiles covering `PDAT`/`LDAT` rules (`VEL` removal, `SVEL_CP2`/`SACC_CP2`, `MotionParamSets.dat`), VKRC VASS preservation, and **Volkswagen VASS 26 / VKRC** linting (`Folge`, `UP`, `MakroSps`, `VW_USER 101..501`).

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/safe-autorepair-and-cleanup/safe_autorepair_diff.gif" width="760" alt="KRL Static Safety Validation and Type Checking" />
</p>

### 3. Zero-Unpack Archives, `.wvs` Fieldbus Export & `.vcmx` `[PRO]`
- **In-Memory `.zip` / `.ibz` / `KRCDiag` Mount**: Open archives as VS Code workspaces (`< 80 ms` save sync), diff 6D `E6POS` point deltas, run batch frame shifts/mirroring, and decode binary Windows `.evt` (EVTX) / `krc.log` event logs offline across 6 languages.
- **WorkVisual `.wvs` Inspector (`krl.inspectFieldbusTopology`)**: Parses KOP catalogs and EtherCAT/PROFINET I/O tables and exports directly to **Siemens TIA Portal**, **Beckhoff TwinCAT 3**, and **EPLAN**.
- **ISO Acceptance Protocols & Engineering Reports**: Generates interactive **Engineering Report Dashboards** (PDF / Word `.docx` / CSV / Markdown) and printable **ISO 10218-1/-2 Commissioning Acceptance Reports** (`krl.generateReport`, `krl.generateAcceptanceReport`).

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/krc-backup-diff/krc_backup_diff.gif" width="760" alt="KRC SmartPAD Backup Diff and Point Delta Inspector" />
</p>

### 4. Flowcharts, `iiQKA.RSI 6.x` / `EKI 6.x`, CAM G-Code & MCP `[PRO]`
- **SVG Control Flow Graph (`krl.showFlowchart`)**: Interactive diagram for `IF`, `SWITCH`, `LOOP`, `FOR`, and subprograms with click-to-line navigation and SVG export.
- **`KUKA.RSI` & `iiQKA.RSI 6.x` / `EKI 6.x` (`krl.validateRsiXml`, `krl.generateRsiCode`, `krl.generateEkiCode`)**: Validates XML descriptors and generates both classic (`RSI_CREATE`/`RSI_ON`/`EKI_STATUS`) and `iiQKA 6.x` (`RSI_LOAD`/`RSI_ACTIVATE`/`RSI_PROCESS_ON()`/`EKI_Load`) code.
- **CAM G-Code / SVG Importer (`krl.importGcodeToKrl`) & Hand-Eye Calibration (`krl.generateVisionCalibration`)**: Converts CNC `G0`–`G3` / SVG contours to KRL and generates 9-pose vision calibration routines.
- **Local MCP Bridge (`127.0.0.1`)**: Exposes read-only diagnostics, telemetry, and variable lookups locally to Cursor, Claude Code, and Windsurf.

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/pro/flowchart-viewer/flowchart_viewer.gif" width="760" alt="KUKA Interactive Control Flow Graph Generator" />
</p>

### 5. KRL Language Server — Free for Personal & Academic Use `[FREE CORE]`
- `F12` Go-to-Definition (`.src` <-> `.dat`), Find References, module-isolated Rename Symbol, Call Hierarchy, and Document Outline (`51` Free Commands).
- Autocomplete and hover documentation for `1,072` system variables, `297` functions, `151` structs, `131` enums, and `1,561` KSS error codes, and inline I/O signal hints.
- `;FOLD` folding, verbatim `;%{PE}` ILF formatting, `CP1251`/`Windows-1252` decoding, declaration sorter, block balance checks, and 6 shop-floor color themes.

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/free/syntax-and-lsp/syntax_and_lsp_demo.gif" width="760" alt="Smart KRL Autocomplete and System Variable Documentation" />
</p>

> **Engineering Boundary:** KRL Engineering Toolkit complements — and does not replace — **KUKA WorkVisual** or **iiQWorks.Sim** for fieldbus hardware configuration, SafeOperation setup, and final controller deployment. It is **not safety-certified software (Non-SIL / Non-PL)**.

---

## Licensing & Pricing

**Community Edition:** Free for personal learning, academic teaching, and non-commercial research ([LICENSE.txt](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/LICENSE.txt)). New installations receive an **automatic 14-day Pro trial** (no credit card required), then automatically transition to Community Free mode unless licensed commercially.

| Tier | Standard Price | Seats & Terms | Intended For | Checkout |
|---|---|---|---|---|
| **Community** | USD 0 | Personal / Academic · +14-day auto Pro trial | Learning & non-commercial work | [Install Free](https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension) |
| **Pro Monthly** | USD 19 / mo | 1 workstation · Cancel anytime | Short commissioning trips | [Subscribe Monthly](https://checkout.dodopayments.com/buy/pdt_0NmAUzwdbzeERSktsOLTp?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Den&singlePage=true&showDiscounts=true) |
| **Pro Annual** | USD 149 / yr | 1 workstation · 1 year updates | Full-time KUKA engineers | [Buy Annual](https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Den&singlePage=true&showDiscounts=true) |
| **Pro Lifetime** | USD 699 once | 1 workstation · Perpetual | Independent consultants | [Buy Lifetime](https://checkout.dodopayments.com/buy/pdt_0NmAcoqVCfuwQ6Xx7qyqr?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Den&singlePage=true&showDiscounts=true) |
| **Team** | USD 499 / yr | 5 workstations · Single invoice | Engineering teams | [Buy Team](https://checkout.dodopayments.com/buy/pdt_0NnLCdgD69GiXDLRJ0K5v?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Den&singlePage=true&showDiscounts=true) |
| **Department** | USD 1,499 / yr | 20 workstations · Air-Gap support | System integrators | [Buy Department](https://checkout.dodopayments.com/buy/pdt_0Nq5QVTrbkJbWAUf8qoyn?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Den&singlePage=true&showDiscounts=true) |
| **Enterprise** | USD 4,999 / yr | 100 workstations · PO & SLA | Plants & OEMs | [B2B Procurement](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md#2-14-day-free-trial-upgrades--billing-dodo-payments-mor) |

<sub>Unified global USD pricing; all checkouts, EU VAT/VIES 0% Reverse Charge, Tax IDs, and B2B quotes (`krl.requestCorporateInvoice`) are sold and invoiced by **Dodo Payments (Merchant of Record)**. Already licensed: <a href="https://api.liskinlabs.com/activate">Activate Online</a> · <a href="https://api.liskinlabs.com/airgap">Generate Air-Gap .lic</a> · <a href="https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1">Customer Portal</a> · <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>.</sub>

---

## Quick Start & Air-Gap Operation

**v1.12.8 UI:** all dashboards share one design system with interactive hover tooltips in 6 languages (EN/RU/DE/TR/ES/IT). Toggle them with `krl.ui.hoverTooltipsEnabled` or instantly from Control Center (Background Services & Monitors).

```bash
code --install-extension LiskinLabs.kuka-krl-extension
```

1. Open a KRL workspace or archive (`.src`, `.dat`, `.sub`, `.zip`, `.ibz`, `.wvs`, `.vcmx`, `.evt`).
2. Your 14-day Pro trial activates automatically on first install (no card needed). Open the **KUKA** Activity Bar icon -> **Control Center** (`krl.openControlCenter`) or run **`KRL: Request Corporate Quote / Invoice (Dodo Payments)`** (`krl.requestCorporateInvoice`) for company procurement.
3. Audit code offline or connect live over Ethernet (`49002` KSS 8.x WCF, `443` iiQKA.OS2 gRPC, `7000` KVP, `4840` OPC UA probe).

- **Local Storage Only**: Robot code, archives, and logs stay on your workstation ([PRIVACY.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/PRIVACY.md)).
- **Paid Offline Grace & Air-Gap `.lic`**: Activated commercial seats operate offline for 30 days between checks, or permanently via Ed25519 `.lic` certificates (`krl.exportHardwareIdFile` / `krl.importOfflineLicenseFile`).
- **Release History**: [CHANGELOG.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/CHANGELOG.md).

---

## Safety Compliance & Legal Notices

**KRL Engineering Toolkit** is developed by **Liskin Labs** (`Non-SIL / Non-PL`). Offline diagnostics do not replace physical controller verification, reduced-speed `T1` testing (`$OV_PRO <= 30%`) on the KUKA SmartPAD, or safety risk assessment under **ISO 10218-1/-2** and **ISO 13849-1**.

KUKA®, WorkVisual®, iiQWorks®, KUKA.Sim®, SmartPAD®, and KRL are registered trademarks of KUKA Aktiengesellschaft / KUKA Roboter GmbH. KRL Engineering Toolkit is an independent software product and is not affiliated with, endorsed by, or sponsored by KUKA.
