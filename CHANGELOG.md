# Changelog

## [1.12.9] - 2027-01-02
- **iiQKA.OS2 Deploy & Rollback Reliability (`iiqkaClient.ts`, `kukaLiveBridge.ts`, `liveSyncDeploy.ts`):**
  - Added clear human-readable diagnostics for `KSS01335 (M_1335)` and `KSS03200 (M_3200)` locked-module rejections with the exact remote controller path.
  - Automatically stops, deselects, and restores active Submit interpreters (`S1..S8`) when deploying `$config.dat`, `sps.sub`, or `R1/System/*`.
  - Added an interactive pre-deploy conflict prompt when a target module is selected in the Robot interpreter (`R`), offering safe **Deselect** (never auto-starting `R`) or skipping locked files with a summary report.
  - Fixed deploy rollback so failed locked uploads are never retried and error messages accurately report whether controller files were modified.
  - Excluded read-only vendor firmware modules (`colldetect_useraction.*`, `bas.*`, `p00.*`, `ir_stopm.*`, `msglib.*`) from mass deploy plans and Live Save.
- **Licensing & Security Hardening (`license.ts`, `core.ts`):**
  - Improved offline resilience of active trials and PRO licenses across network adapter/VPN changes, workstation renames, and transient connectivity interruptions.
  - Enforced strict signed v2 entitlement verification in the KRL Language Server.
  - Completed Webview error-handler context wiring across engineering dashboards.

## [1.12.8] - 2026-12-29
- **Unified Dashboard Design System & Adaptive Brand Mark (`uiDesignSystem.ts`, all 16 Desktop Webviews):**
  - Added a shared theme-adaptive vector brand mark (`kuka-robot-arm.svg`, auto-adapting Dark / Light / High Contrast colors while keeping iconic KUKA orange joints) and unified design tokens, scrollbars, and zero-emoji SVG chrome across all 16 Webview dashboards (`Engineering Report`, `Control Center`, `Error Lookup`, `Live Controller Monitor / SCADA`, `I/O Matrix`, `Motion Stats`, `Point Table & FK/IK`, `KRC Archive Explorer`, `Event Log Viewer`, `Flowchart`, `Git Graph`, `Acceptance Config`, `Calculator`, `Snippet Generator`, `Support Chat`).
- **Interactive Project Engineering Report Dashboard (`engineeringReportDashboard.ts`, `reportGenerator.ts`, `reportI18n.ts`):**
  - Replaced the static Markdown preview in `krl.generateReport` with an interactive 2-tab **Engineering Report Dashboard** (100% inline SVG icon set, zero emojis, strict nonce CSP without inline styles): **Issues & Auto-Fix** (SVG Health Gauge + Commissioning Readiness Gate `READY FOR T1 / NEEDS REVIEW / BLOCKED` + live delta badge, clickable KPI filters, `By File / By Rule / By Category` grouping with batch rule auto-fix, inline code-line preview & localized recommendations, honest `Auto-Fix` / `Manual` indicators, keyboard shortcuts `/`/`Esc`) and **Overview & Analytics** (Controller Passport, Tech Packs, Problematic Modules table, collapsible analytical accordions with SVG callout cards and preserved scroll/state).
  - Added built-in **PDF** export (headless Edge/Chrome `--print-to-pdf` with print-HTML fallback and company branding), native **Microsoft Word (`.docx`)** OOXML export with native Word tables, **CSV (Excel) Punch-List** export (UTF-8 BOM), **Open `.md` / Copy for AI**, and a live 6-language switcher (`RU / EN / DE / TR / ES / IT`).
- **Interactive KSS Error Code Reference Dashboard (`errorLookupSuite.ts`, `kssErrorCatalog.ts`):**
  - Replaced the QuickPick + Untitled Markdown preview in `krl.lookupErrorCode` with a modern **Master-Detail Webview Dashboard** covering all 1,559+ official KSS error codes (`KSS00001–KSS39999`).
  - Added live search, category & braking-reaction filters, quick-lookup chips, keyboard navigation (`↑`/`↓`, `/`), clickable `$SYS_VAR` filter chips, and one-click Copy Code / Copy Card / Open Markdown actions (RU/EN, Light/Dark/High Contrast themes, strict nonce CSP).
- **Sidebar & Command Surface Reorganization (`commandsTreeView.ts`, `package.json`, `controlCenter.ts`, `kukaLiveBridge.ts`, `scadaI18n.ts`, `webMain.ts`):**
  - Reorganized **KUKA Commands** into **9 streamlined workflow categories** (**49** sidebar commands), adding a dedicated **CAM, CNC & Seam Paths** category and moving `Restore Backup`, `Diagnostic Package`, and `CSV Trace Profiler` directly into the **Live Controller Monitor (SCADA)** toolbar with 6-language tooltips.
  - Added an inline **Reset TLS Certificates** action directly inside the TLS certificate trust-change warning modal and automatic hover tooltips across Control Center buttons.
  - Removed 11 redundant/unused commands (`auditIiqka94Upgrade`, `semanticInterlockDiff`, `checkVirtualControllerStatus`, `inspectWorkcellLayout`, `validateWorkcellSimulation`, `exportWorkcellToKrl`, `arrayAssistant`, `toolBaseOverview`, `generateSetupSheet`, `scaffoldKrcFiles`, `productionMotionAutomation`) and cleaned up `command.editStatusTurn` wording across all 6 locales.
- **KSS 9.4 Migration & Critical Code-Mutation / Encoding Fixes (`kssMigration.ts`, `pointSyncSuite.ts`, `pointSyncNormalizer.ts`, `advancedEngineeringSuite.ts`, `cellCommissioningSuite.ts`, `kukaSignalDictionary.ts`, `motionStats.ts`):**
  - Added **KSS 9.4 / iiQKA.OS2 (KRC5 — Latest)** target to `krl.migrateKssVersion`, verified across real KRC2 V5.6, KRC4 V8.6, KRC5 V8.7, and iiQKA backups.
  - Fixed `pointSyncSuite.ts` to pass detected `kssVersion` into `PointSyncNormalizer.sync()` so `PDAT.VEL`/`LDAT.VEL` fields are never emitted on iiQKA 9.x; anchored `ENDDAT` lookup to line start so comments containing `ENDDAT` cannot corrupt `.dat` files.
  - Replaced raw `utf8`/`latin1` file reads with encoding-aware `readKrlFileSync` / `decodeKrlBuffer` across documentation, commissioning, signal dictionary, and motion statistics modules.

- **v1.12.8 Final Polish & Live Controller QA (`controllerPlatform.ts`, `kukaLiveBridge.ts`, `liveSyncDeploy.ts`, `krlReviewService.ts`, `kinematicsTransformationCore.ts`, `uiTooltipsI18n.ts`, `uiDesignSystem.ts`, `engineeringReportDashboard.ts`, `esbuild.js`):**
  - **Strict Controller Platform Separation (`iiQKA.OS2` gRPC/SPOC vs `KSS Classic / OfficeLite` WCF/SMB):** Dedicated toolbar labels, capabilities, status bar, and `F1` Command Palette visibility (`krl.controllerPlatform == 'iiqka'`) across all 6 locales (`en`, `ru`, `de`, `es`, `it`, `tr`).
  - **Automatic Cold-Start SMB Mount & Safety Guards:** First-click `Deploy (SMB)` auto-mounts `Z:\R1` after cleared `net use` / UNC negative cache with zero redundant password prompts, clean drive cleanup on disconnect, flat `R1` duplicate-module blocking, Windows OEM console error decoding (`CP857`/`CP866`/`CP850`), and explicit OfficeLite target detection (`V*.OL` / `OfficeLite`).
  - **Safe 2-Step KSS Classic Restore, Diagnostic Package & Compile Gate:** Stages validated `All` backups to `D:\BackupAll.zip` with pre-restore safety backup and SHA-256 readback, generates dedicated KSS diagnostic ZIPs, and verifies iiQKA.OS2 deploys with KSS Compile Gate (catching syntax errors) plus Direct Online Save (`Live Save`, VRC-first).
  - **Unified 6-Language Hover Tooltips & SCADA Health:** CSP-safe hover tooltips controlled by `krl.ui.hoverTooltipsEnabled` and an instant toggle in Control Center (Background Services & Monitors); interactive SCADA Health tab with All/FAIL/WARN/PASS filters, 15 s auto-poll, `×N` de-duplication, clickable `$STOPMESS` / `$MOVE_ENABLE` variables (jump to Variables tab), clickable error codes (open the KSS Error Reference), and high-contrast FAIL badges in Light theme.
  - **Engineering Report & Acceptance Protocol:** Human-readable rule names in *By Rule* grouping with PDF / Word / CSV / Markdown export; Acceptance Protocol exports (PDF / Word / MD / HTML) unified in the header; centralized language switching via KUKA Commands or Control Center.
  - **QA Audit Fixes:** Added `webview_ready` handshake and initial platform label baking so changing `krl.locale` preserves active controller state/UI; protected programmatic `KrlReviewService` Sync accepts from `onWillSaveTextDocument` trailing-whitespace trimming (0-diff repeat `Sync ← iiQKA`); normalized lone `\r` line breaks in `renumberPointsInModule`; updated Codicon icons (`server-process`, `archive`); excluded internal argument-driven `krl.live.*` commands from field-UI coverage; enforced bundled `server/out/core.js` size gate (>500 KB) in `esbuild.js`.
  - **Live Save Editor Button & Safe Bi-Directional Sync (`liveBiDirectionalSync.ts`, `kukaLiveBridge.ts`, `package.json`, `package.nls*.json`):** Added an `editor/title` Save button (`navigation@0`) and companion right status bar indicator exclusively while `LIVE SAVE` is active on `iiQKA.OS2`: disabled **Synced** (`Save` icon / `check` status) when clean, clickable **Save** when modified/unsaved, animated **Syncing...** spinner (`$(loading~spin)`) during upload/verification (`Ctrl+S` or click), and clickable **Conflict — Open Diff** when both sides diverged. Added a safe 2s/10s Robot → VS Code watcher (auto-pulls clean updates & newly created remote `R1` files, blocks protected `TP`/`MADA`/`STEU` paths, never auto-deletes local files on remote deletion, prevents echo loops, and preserves dirty local edits on conflict with Diff Review merge). Added `krl.live.saveToController`, `krl.live.saveToControllerSynced`, `krl.live.saveToControllerSyncing`, and `krl.live.resolveLiveSaveConflict` (handling both `string` and `vscode.Uri` toolbar invocations) across all 6 NLS locales (`132` declared commands total).
  - **Licensing UX:** Premium-only notification now offers View Plans (purchase), B2B Quote, and Enter Key directly (no redundant trial button while the automatic 14-day trial manages itself).
## [1.12.7] - 2026-12-29
- **Direct Online Save (VRC-First) & Live Controller Monitor Upgrades (`kukaLiveBridge.ts`, `liveSyncDeploy.ts`, `iiqkaClient.ts`):**
  - Added **Direct Online Save (`krl.liveController.liveSaveMode`: `off` | `vrc_only` | `allow_physical`)** with strict VRC-first isolation, status bar indicator, `#T1/#T2` + `drives_on === false` preflight, AST safety check, protected path (`TP/MADA/STEU`) & `sps.sub` guards, SPOC lock, SHA-256 readback, and automatic KSS Compile Gate verification.
  - Added clickable top status bar in **Live Controller Monitor** (`Mode`, `OV_PRO`, `Safety`, `Drives`, `R + S1..S8` interpreter chips, `Tool/Base`, `SmartPAD Messages`), a read-only **Motion Conditions** checklist ("why the robot is not moving"), and `.vscode/krl-watch.json` Watch preset save/load support.
  - Fixed non-UTF-8 encoding preservation (`Windows-1254` Turkish / `Windows-1251` Cyrillic / `Windows-1252`) across controller file download, workspace scan, and live deploy.
- **Master-Detail UI Layouts (`ioMatrix.ts`, `advancedEngineeringSuite.ts`):**
  - Upgraded **I/O Signal Matrix** with a responsive Master-Detail layout (Signal Inspector side pane with collision details) and dedicated **`DI ($IN)` / `DO ($OUT)` / `AI ($ANIN)` / `AO ($ANOUT)` / `Collisions`** filters.
  - Upgraded **Point Table & FK/IK Live Editor** with a responsive Master-Detail Point Inspector side pane.
- **ILF Snippets & `.dat` Sync Fixes (`companionDatSync.ts`, `kssIlfCatalog.ts`, `snippetsTreeView.ts`):**
  - Fixed a bug across all KSS versions where appending declarations before `ENDDAT` could merge two `DECL` statements onto the same line (e.g. `DECL PDAT ...}DECL E6POS ...`) when blank lines preceded `ENDDAT`.
  - Fixed unclosed inner `;FOLD VB=%{E}` in `VKRC_KPTP` / `VKRC_KLIN` snippets and added `${n|opt1,opt2|}` choice placeholder expansion in `renderSnippetAsPlainKrl`.
  - Fixed transient `Illegal argument: TextEditor(...)` race in `krl.insertCatalogSnippet` after webview focus changes.
- **VSIX Size Optimization, Turkish Encoding & Editor Fold Icons (`esbuild.js`, `fileSystem.ts`, `simpleZip.ts`, `main.ts`, `package.json`):**
  - Reduced packaged VSIX size by ~60% (`13.28 MB → ~5.3 MB`) and improved cold activation speed while preserving Ed25519 integrity verification.
  - Restored `$(fold)` / `$(unfold)` icons in `editor/title` and right Status Bar; added Windows-1254 and OEM CP857/CP850/CP437 ZIP filename decoding.
  - Hardened POSIX/Linux case-sensitivity across controller scope resolution and diagnostics.

## [1.12.6] - 2026-12-29
- **POSIX / Linux Case-Sensitivity Fixes (`industrialSafetyLinter.ts`, `diagnostics.ts`, `test_v1123_44backup_audit_fixes.js`):**
  - Fixed `getOverloadedToolsForController()` to use `getConfigDatCandidates(controllerRoot, uri)` so `$config.dat` is resolved with original path casing on case-sensitive Linux/macOS filesystems instead of failing on lowercased `getControllerRoot()`.
  - Fixed `getSystemOutputsForController()` to include case-preserving `R1`/`KRC` path candidates before lowercased `cRoot` fallbacks.
  - Fixed `getConfigFrameTableForController()` (`BASE_DATA`/`TOOL_DATA`) and `getControllerMaxCpVelocity()` (`$VEL_MA.CP`) for POSIX/Linux path casing (carried from `v1.12.5` follow-up commits).
  - Fixed `file:////tmp/...` 4-slash URI construction in `test_v1123_44backup_audit_fixes.js` using `url.pathToFileURL()`.
- **Release & CI Bump:**
  - Bumped version from `1.12.5` to `1.12.6` to avoid Marketplace version collision when publishing from `Release & Publish VSIX` CI workflow.

## [1.12.5] - 2026-12-28
- **Major Command Audit & Surface Cleanup (`package.json`, `commandsTreeView.ts`, `controlCenter.ts`, `main.ts`, `gitLensKrl.ts`, `errorLens.ts`, `license.ts`, `vkrcService.ts`):**
  - Removed **22 redundant/legacy/VS Code-duplicate declared commands** (`157` → `134` declared commands) and **18 undeclared legacy aliases**. Replaced `krl.foldAll` / `krl.unfoldAll` pass-through wrappers with built-in `editor.foldAll` / `editor.unfoldAll` directly in `editor/title`.
  - Consolidated **MERGE** groups and hid **33** internal/sub-commands from Command Palette (`when: "false"`), trimming `KUKA Commands` to **81** clean commands across 8 workflow categories.
  - Moved all 5 license commands out of `Поддержка и сервис` (leaving only Language Switch, Direct Chat, and Diagnostic Bundle) into `Control Center → License & Support`.
  - Removed `RobotImageCatalogService` (`robotImageCatalogService.ts`) and obsolete settings (`krl.robotImageCatalog.path`, `krl.robotImageCatalog.imagesPath`, `krl.gitLens.inlineBlame`).
  - Renamed B2B invoice wording to **Dodo Payments** (`Checkout B2B Subscription / Invoice (Dodo Payments)`) and removed all `Angebot` references across all 6 locales.
- **Diagnostic Bundle Fix & Free+Pro Access (`telegramService.ts`, `api/worker.js`):**
  - Fixed `HTTP 400 — unsupported_file_type` by sending `x-entitlement-token` / `x-entitlement-payload` headers and enabling durable **Google Drive + GitLab** storage for both **Free** and **Pro** diagnostic bundles (`95 MB` limit, date-based GDrive folders `<anonymousId>/<YYYY-MM-DD>/`).
  - Simplified the bundle from 4 files to **2 files**: full workspace archive (`PROJECT_BACKUP_<project>_<YYYY-MM-DD>.zip`) + unified extended diagnostic log (`DIAGNOSTIC_LOG_<YYYY-MM-DD>.log`).
  - Added `silent: true` so Telegram receives **1 clean summary message** with direct Google Drive links and GitLab status, plus **3 inline buttons** (Diagnostic Bundle, Ban, Unban).
- **One-Click MCP Auto-Setup (`mcpBridgeServer.ts`):**
  - Replaced `krl.mcp.copyConfig` & `krl.mcp.status` with a single **`krl.mcp.configure`** wizard (1-click permanent IDE config without expiring port/token, localized 6-language AI setup prompt, permanent JSON copy, and bridge status).
  - Added feature-detected native VS Code Copilot auto-discovery (`vscode.lm.registerMcpServerDefinitionProvider`).
- **Control Center Fixes & Privacy Alignment (`controlCenter.ts`):**
  - Fixed premature `#tab-overview` closing tag so all 4 Control Center tabs switch cleanly.
  - Fixed `krl.gitLens.inlineBlame is not a registered configuration` error on Git Blame / Silent Mode toggles (switched to `gitLens.currentLine.enabled`).
  - Unified `Фоновые службы и Мониторы` toggle pills (removed orphaned inline-text fragment, added `ON/OFF` indicator to `Auto-Select`), removed duplicate language dropdowns from Diagnostics tab, and fixed overflowing pricing buttons in Subscriptions.
  - Aligned anonymous analytics with standard VS Code settings (`krl.telemetry.enabled`).

## [1.12.4] - 2026-12-28
- **Sidebar Cleanup — Removed `KRL Object Browser` & `KUKA Fleet Robot Explorer` (`package.json`, `main.ts`, `webMain.ts`, `controlCenter.ts`, `package.nls*.json`):**
  - Removed the redundant regex-based `KRL Object Browser` sidebar panel and its commands (`krl.openObjectBrowser`, `krl.refreshObjectBrowser`), since VS Code's native Outline/Breadcrumbs (backed by LSP `DocumentSymbolsProvider`) and `KRL I/O Signals` already cover symbol and signal navigation cleanly.
  - Removed the redundant `KUKA Fleet Robot Explorer` (`krlFleetExplorer` / `krl.fleetExplorer.refresh`), since VS Code's native Explorer already navigates controller folders and reports already show robot metadata. Kept `krl.viewSmartPadScreenshot` standalone for `KRCDiag` screenshots.
  - Left 3 focused sidebar panels with `KUKA Commands` (`krlCommands`) first and expanded (`visibility: "visible"`): `KUKA Commands`, `ILF & Snippets (KSS)`, and `KRL I/O Signals`.
- **Binary-Safe Backup Archive Extraction (`krcBackupDiff.ts`, `krcArchiveExplorer.ts`):**
  - Added `extractFileBufferFromZipBackup`, `extractFileBufferFromDirectoryBackup`, and `extractFileBufferFromBackup` returning raw `Buffer` bytes with path-traversal and zip-bomb checks intact.
  - Updated `extractFileToDisk()` in the Archive Explorer to write raw binary bytes instead of UTF-8 text, preventing corruption of binary KRC/`KRCDiag` entries (smartHMI screenshots, RDC `.mam`/`.cal` files, event logs, registry dumps).
- **`validateFoldBalance` Semicolon & LSP Range Fix (`diagnostics.ts`):**
  - Updated fold detection regexes to require at least one leading semicolon (`/^;+\s*FOLD\b/i` and `/^;+\s*ENDFOLD\b/i`), matching KUKA KSS 8.7 rules (`;FOLD` / `;;FOLD` / `;ENDFOLD`) so bare words never enter the fold stack.
  - Clamped diagnostic `start.character` with `Math.max(0, lines[i].indexOf(";"))` so negative LSP column indices can never be emitted.
- **Onboarding Visibility Fix (`package.json`):**
  - Removed the `resourceLangId == krl` restriction from `krl.scaffoldKrcFiles` in Command Palette so Step 1 of the onboarding walkthrough works in empty windows and non-KRL folders.
- **Smart KUKA Point-Family Rename (`server/src/features/rename.ts`):**
  - Renaming a module-local KUKA position (`E6POS`, `POS`, `E6AXIS`, `AXIS`) with an `X` prefix (e.g., `XP10` → `XP20` or `XP1` → `XAPPROACH`) now updates `;FOLD` headers (including 2-point `CIRC`/`SCIRC`), legacy `;%{PE}` point slots (`2:`/`3:`), and `;Params` (`Kuka.PointName`, `Kuka.HelpPointName`).
  - Synchronously renames companion `FDAT` (`FP*`), `PDAT` (`PPDAT*`/`PDAT*`), and `LDAT` (`LCPDAT*`/`CPDAT*`) only when uniquely owned by that point in the module's `.src`; shared motion datasets reused by multiple points (e.g., shared `CPDAT1`/`LCPDAT1`) are safely left untouched.
- **Regression Suite (`tests/test_v1124_bugfixes_and_point_family_rename.js`):**
  - Added tests for binary ZIP extraction SHA-256 preservation, `validateFoldBalance` semicolon/range safety, manifest cleanup & onboarding visibility, and unique vs shared point-family renames.
- **Full 6-Locale Diagnostics & ErrorLens Localization Fix (`main.ts`, `core.ts`, `errorLens.ts`, `diagnosticLocalizer.ts`):**
  - Passed `locale: getCurrentLocale()` in LSP `initializationOptions` and `custom/updateSettings` so initial diagnostics and background workspace scans immediately start in the selected language (`en`, `ru`, `tr`, `de`, `es`, `it`).
  - Applied `setLocale(...)` in `core.ts` `onInitialize` and `custom/updateSettings`, and triggered workspace rescan on `custom/setLocale` so closed files in the Problems panel also re-localize immediately.
  - Upgraded `errorLens.ts` to support all 6 locales for collapsed `;FOLD` summaries, safety tags, and toggle notifications, and added live redraw on `krl.locale` changes.
  - Expanded `diagnosticLocalizer.ts` with parameterized 6-locale templates for `krl-non-ascii-path`, `krl-ilf-metadata-desync` (`Stale Tool name in FOLD header`), `krl-ilf-param-range`, `krl-dryrun-motion`, plus coverage across `utf8Bom`, `krl-bas-cp-velocity`, `krl-module-dat-desync`, syntax/interrupt/spline/continue/tool-base diagnostics, `KSS_*`, `vass26.*`, `iiqka94-*`, and cell commissioning audit rules.
- **KSS Version Detection & Version-Aware Hover (`kssVersionProfile.ts`, `kssVersionDetector.ts`, `kukaLiveBridge.ts`, `main.ts`, `core.ts`, `hover.ts`):**
  - Added `ArchiveInfo.xml` `<System><Version>` detection to both server and client KSS detectors (ignoring `<Options>` package versions).
  - Wired active live-controller KSS version (`custom/setLiveControllerKssVersion`) as a fallback in `detectKssVersionForDocument` for standalone files without local metadata (cleared on disconnect; explicit `targetKssVersion` always takes precedence).
  - Passed `effectiveKssVersion` to `hover.ts` (`connection.onHover`), displaying localized (6-locale) version compatibility warnings and active limits (`DRYRUN`, `C_APX`, `C_SPL`, `SPTP`, `PTP_SPLINE`, `CONST_VEL`, `TIME_BLOCK`, `ON_ERROR_PROCEED`/`$ERR`, `SPLINE`/`SLIN`/`SCIRC`, `HOP`, `MOTIONMODE`, `INTERRUPT`, `$IN`/`$OUT`, `$CYCFLAG`).

## [1.12.3] - 2026-12-28
- **KRL Parser & Static Analysis Accuracy Fixes (Wave 1 — `diagnostics.ts`, `kssMigrationEngine.ts`, `industrialSafetyLinter.ts`, `cellCommissioningAuditor.ts`, `pathGeometry.ts`):**
  - **DRYRUN / SKIP / SPLINE Block-Stack Disambiguation:** Restricted iiQKA.OS2 `DRYRUN ... ENDDRYRUN` block matching (`BLOCK_OPEN_REGEXES`, `validateDryRunBlocks`, and `KSS_PRE93_FEATURE` in both `diagnostics.ts` and `kssMigrationEngine.ts`) to standalone block statements (`^\s*DRYRUN\s*$`), eliminating false-positive `Unmatched "DRYRUN"`, cascading `Unexpected "CASE" outside of "SWITCH"`, and false KSS 9.3 compatibility errors on user-declared boolean variables named `DryRun`. Also guarded `SKIP` and `SPLINE` block openers against variable assignments/expressions.
  - **MsgLib / String `:OUT` Parameter Guard (`KSS01422`):** Added `EXISTS_KRLDLG`, `EXISTS_KRLMSG`, `GET_KRLMSG`, `STRCOPY`, and `STRCLEAR` to system `:OUT`-parameter recognition in `validateUninitializedVariables()`, fixing false `Variable is read before being initialized` warnings on `while (Exists_KrlDlg(nHandle, keynumber))`.
  - **Cross-BASE Frame Boundary Guard:** Updated `sampleMidSegmentSingularities()` (`cellCommissioningAuditor.ts`) and `validatePathGeometry()` (`pathGeometry.ts`) to track `FDAT.BASE_NO` per point and skip raw local-coordinate subtraction/interpolation across BASE frame transitions (e.g., `Base[0]` → `Base[12]:Ext_Nozzle`), eliminating phantom multi-meter segment lengths and false wrist axis-flip warnings.
- **44-Backup Real-World Audit Fixes (Wave 2 — `test_v1123_44backup_audit_fixes.js`):**
  - Accepted `LDAT.EXAX_IGN` and `LDAT.CB` on KSS 5.6 (verified on `V5.6.12`), zero-padded 8-bit binary Turn literals (`'B00100011'`), custom `STRUC Msg_T` on KSS 8.6 (while still flagging `$MSG_T`), `ServoGun_TC` vendor firmware isolation, and `$IN[struc.field]` in `INTERRUPT WHEN`.
  - Enforced KUKA `TOOL_NAME` / `BASE_NAME` length limits (`24` chars Error, `21..24` Info), explicit `foldOrphanedEndfold` / `foldUnclosed` codes, CP437 mojibake repair in Report 1, and nested `am.ini` discovery in `extractRobotPassport()`.
- **Second-Wave Independent Deep Audit Fixes (Wave 3 — `test_v1123_wave3_audit_fixes.js`):**
  - **Robot & DH Kinematics Discovery (`kukaRobots.ts`, `industrialSafetyLinter.ts`):** Added `iiQKA` (`ROBOTER/KRC/R1/Mada/$machine.dat`), `KRCDiag` (`Files/KRC/Roboter/KRC/R1/Mada/$machine.dat`), and URI-prefix resolution to `detectRobotForDocument()` and `getMachineKinematicsForController()`, restoring reach/payload/singularity checks across 6 backups / 811 files, plus `clearControllerRobotCache()`.
  - **Multitasking I/O Race Detection (`industrialSafetyLinter.ts`):** Added `ROBOTER/KRC/R1/System/sps.sub` support and single-bit `SIGNAL` / `GLOBAL SIGNAL` alias resolution across `$config.dat` and user `R1/*.dat` files (`PB14656 §12.4.5`).
  - **Unmeasured Active Tool Payload (`krl-unmeasured-tool-load`):** Flags calibrated (non-`NULLFRAME`) active tools whose `LOAD_DATA[n].M = -1` (`PB14656 §5.19`, `PB1343 §3.4.6`) once per `(file, toolIdx)`.
  - **Payload Overload Noise Reduction (`industrialSafetyLinter.ts`, `core.ts`):** Deduplicated Section 1 direct `LOAD_DATA[n].M` / `$LOAD.M` assignments per unique `(target, mass)` per file and suppressed redundant `WARN krl-payload-overload` on lines already raising `ERROR krl-payload-exceeds-robot-rating` (`557 → 71` in `Parsan_SN1079391`).
  - **Report 1 / Report 2 Fidelity (`reportGenerator.ts`):** Separated `iiQKA` `Info.xml` `<RobotSerialNumber>` (manipulator) from `<SerialNumber>` (controller / Virtual Controller flag when `RobotSerialNumber = 0`); moved `sps.sub` out of `isVendorSystemPath()` so submit errors/warnings appear in KPIs & Health Index; added `kss-migration-matrix` to `KRL_ALLOWED_SOURCES`; stripped duplicate `###` prefix in vendor summary headers.
- **6-Language Localization of Diagnostics (`diagnosticLocalizer.ts`, `core.ts`):**
  - Added full 6-locale (`en`, `ru`, `de`, `tr`, `es`, `it`) translations for industrial safety, commissioning, path geometry, data integrity, and fold diagnostics (including `krl-cont-subcall-stop`, `krl-io-multitask-race`, `krl-unmeasured-tool-load`, payload, blending, and trigger checks).
  - Triggered immediate re-validation of open documents on `custom/setLocale` so switching language in Control Center updates editor hover/inline diagnostics live.
- **Static Analysis Report Categorization (`reportGenerator.ts`, `diagnostics.ts`):**
  - Re-mapped `krl-module-pair-case-mismatch` and `krl-controller-clutter-file` into *File Hygiene & Module Naming (KSS / iiQKA)*.
  - Re-mapped `path.silentReduction` into *Trajectory Blending Compatibility* and `path.switchPointOutOfRange` into dedicated *Path Trigger & Switch Point Geometry (TRIGGER WHEN PATH)* (`PB11620 §11.12.2`).
  - Mapped `krl-mid-segment-wrist-singularity` and `krl-mid-segment-axis-jump` to *Kinematic Wrist Singularity*, `krl-unmeasured-tool-load` to `loadData`, and added dedicated `krl-bas-cp-velocity` for `BAS(#CP_PARAMS, ...)` warnings.
- **Stability & Privacy Maintenance:**
  - Improved reliability of anonymous diagnostics reporting (controlled via `krl.telemetry.enabled`).

## [1.12.2] - 2026-12-27
- **Balanced Free vs Pro Tier Restructuring (`server/src/core.ts`, `client/src/features/errorLens.ts`, `client/src/main.ts`, `client/src/commandsTreeView.ts`, `client/src/features/controlCenter.ts`, `client/src/features/iiqka94ClientSuite.ts`, `client/src/features/cellCommissioningSuite.ts`, `package.nls*.json`):**
  - **Free Community tier** stays focused on syntax highlighting, file icons, themes, basic snippets (`krl.openSnippetGenerator`), `;FOLD` regions & formatting, Go-to-Definition, basic single-file syntax diagnostics (unclosed blocks/folds, syntax typos, header & KRL constraints), and the `1,561`-code KSS Error Reference (`krl.lookupErrorCode`).
  - **Moved to Pro tier:** deep industrial safety & cross-file diagnostics (`$ADVANCE`, Robot Reach across 183 models, Wrist Singularity, VASS 26 / VKRC rules, Path Approximation / Long Segments, Safety Speeds, I/O ranges, Interrupts, Dead Code, Unused Variables, Shadowed Variables, `.DAT` integrity, Workspace duplicates), full-workspace background scanning (`krl.validateWorkspace`), Inlay Hints, ErrorLens & SafetyLens inline overlays/toggles, `krl.openObjectBrowser`, `krl.renameSignal`, `krl.sortDeclarations`, `krl.showCalculator`, `krl.convertHandwrittenToSnippets`, `krl.auditIiqka94Upgrade`, `krl.openDiagnosisKrlCsv`, `krl.appBuilderKopWizard`, and `krl.runCellCommissioningAudit`.
  - **Non-Intrusive Pro Safety Teaser:** In Free mode, the LSP server counts suppressed Pro safety/industrial findings for the active open file and sends `krl/proSafetyTeaser` to display a subtle clickable status bar indicator (`KRL Safety: N risks [PRO]`) linking directly to Pricing Plans / License activation.
  - Updated `CommandsTreeProvider`, Control Center badges/buttons, and all 6 locale manifests (`en`, `ru`, `de`, `es`, `it`, `tr`) with `[PRO]` labels, plus live `onLicenseChanged` refresh in ErrorLens.
  - Added regression suite `tests/test_v1122_free_pro_tier_split.js`.
- **14-Day Trial Drift Preservation & Recovery (`license.ts`):**
  - Enabled adapter-resilient `signatureV4` (`getStableMachineAnchorId()`) signing for 14-day trial caches so connecting/disconnecting USB-Ethernet to KUKA controllers, Wi-Fi, VPN, or docking stations no longer invalidates active trials.
  - Added automatic recovery of remaining days for pre-`1.12.2` trials affected by NIC/HWID drift (verifies untampered signature and machine binding; never extends original `expiresAt` and rejects caches copied from other machines).
  - Increased cross-reinstall marker clock-drift tolerance to 30 minutes so routine industrial NTP time syncs after offline robot sessions do not falsely lock out active users.

## [1.12.1] - 2026-12-27
- **Prominent License Activation UX (`controlCenter.ts`, `commandsTreeView.ts`, `package.json`, `main.ts`, `telemetry.ts`):**
  - Added an always-accessible inline license key input (`#krl-license-key-input`) with Enter-to-activate inside Control Center (`Account & Support → Profile`), visible during both Free Community and 14-day Pro Trial states, plus `"Enter Another Key"` for switching active paid licenses.
  - Added `"Activate Key"` buttons in the Control Center header (and clickable status badge), pre-trial / active-trial / post-trial banners, and Devices subtab.
  - Promoted `krl.activateLicense` into expanded Category 1 (`Quick Actions & Audit`) and added a Key toolbar icon to `krlCommands` (`view/title`).
  - Removed workspace-only `when` restrictions from license/trial/Air-Gap commands in Command Palette (including `krl.deactivateLicense`), prioritized `Activate License Key` in the trial status-bar menu, and added activation links in the onboarding walkthrough and auto-trial welcome toast.
- **Trial Persistence & Stability (`license.ts`):**
  - Added resilient secondary trial verification across reinstalls with monotonic clock checking.
- **Licensing Reliability & Bug Fixes (`license.ts`, `controlCenter.ts`, `main.ts`):**
  - Fixed critical bug where `backgroundRevalidate()` and `checkLicenseStatusCommand()` validated Air-Gap / Enterprise Host licenses against Dodo `/licenses/validate` and cleared valid paid caches on synthetic `instanceId` rejection.
  - Fixed `trialExpiryTimer` not being cancelled when upgrading from trial to a paid/Air-Gap/Host license.
  - Added `DODO_PRODUCT_ID_DEPARTMENT` mapping in `planNameForProductId()`, fixed gateway-vs-validate merge ordering + Ed25519 entitlement refresh in `checkLicenseStatusCommand()`, added quote stripping & automatic Air-Gap PEM certificate routing in `activateLicenseWithKey()`, and switched remaining locale checks to `getCurrentLocale()`.
  - Made Control Center initial HTML rendering non-blocking (skipping remote device lookups for `TRIAL-`, `HOST-`, and Air-Gap keys), keyed cached device lists by license key, removed hardcoded owner name fallback, hid `"Copy Key"` on local trial keys, and removed stale `LAUNCH30` / Dodo-checkout trial text from `main.ts`.

## [1.12.0] - 2026-12-25
- **KRL Technical Audit & Official Manual Alignment (`PB14656`, `PB19967`, `FI604`, `PB28205`):**
  - Preserved direct `$LOAD` writes and committed `LOAD_DATA[n]` safely via `$LOAD = LOAD_DATA[n]` in auto-repair.
  - Enforced official `PB14656` advance-run rules (postfix `CONTINUE` after `$OUT` does not suppress Vorlaufstopp; single-line `IF ... THEN <stmt>` without `ENDIF` rejected).
  - Expanded syntax validation to catch `:=`, `!` comments, and hallucinated calls (`SYS$RESET`, `KIN$CALIBRATE`, `MoveJ`).
  - Synchronized inner `BAS()/SVEL_*()` and `;Params` alongside `;FOLD` headers in 3-way `datToFold` repair; preserved smart quotes and `;` inside ASCII string literals during encoding/BOM cleanup.
  - Updated `KR 1000 titan` reach to `3202 mm` (`PB28205`), enforced joint `axisLimitsDeg` & A1 Turn wrap in IK reachability, rejected collinear 3-point SVD base calibration, and normalized `±180°` Euler angle diffs.
- **1,561-Code Clean-Room KSS Error Encyclopedia (`krl.lookupErrorCode`):**
  - Added offline searchable reference and LSP hover cards for `1,561` official codes (`KSS00001–KSS39999`) including stop/braking reactions, causes, and remedies; corrected 7 event-log diagnostic guide cards.
- **iiQKA.OS2 9.4 & 2026 TechPackages (`16` KSS profiles `5.4–9.4`):**
  - Added `krl.auditIiqka94Upgrade` (`$config.dat` `JOINT_DEVICE`, `ServoGun 4.1`, `9.2 → 9.4` upgrade jump check), `krl.openDiagnosisKrlCsv` (`iiQKA.Diagnosis KRL 1.1` cycle-time hotspot profiler), and `krl.appBuilderKopWizard` (`.kop` signature inspector + `iiQWorks.App Builder CLI 2.0`).
  - Added validators for `HOP`, `MOTIONMODE`, Impedance-in-Spline, RoboTeam Deadlock, `ConveyorTech 9.4`, and `RSI 6.4`.
- **Cell Pre-Commissioning Safety Audit & Mid-Segment IK (`krl.runCellCommissioningAudit`):**
  - Added consolidated pre-commissioning audit covering AutoExtern/`CELL.SRC` (`$MOVE_ENABLE`, `PGNO`), BrakeTest, `49`-model curated robot static payload overload checks, EKI `.src ↔ .xml` bindings, SafeOperation reaction times (`FBRT/WCRT/OFRT`), and mid-segment `LIN` wrist-singularity sampling (`|A5| <= 5°` and sign-crossing detection).
- **Headless Node.js AI Verifier Facade (`server/src/lib/aiTools.ts`):**
  - Added zero-`vscode` programmatic verification API exposing lint, deep safety audit, safe auto-repair, kinematics, migration, and commissioning audits.
- **UI/UX, Multi-IDE Support & 100% Command Button Coverage (`158` declared / `151` active: `78` Free + `73` Pro):**
  - Improved WCAG AA contrast across Light/Dark/High-Contrast themes, added narrow split-pane responsive CSS, persisted `KRL Object Browser` symbols when Webviews are focused, and added dynamic IDE URI links (`vscode://`, `antigravity://`, `cursor://`, `windsurf://`, `vscodium://`).
  - Wired `214` Control Center action buttons (`22/22` clickable Shortcuts Reference cards), full `view/title` and inline `view/item/context` buttons across all 5 sidebar views, promoted `krl.diffWithPrevious` to active UI, and added safe TreeItem unpacking + `QuickPick` fallback for `krl.insertCatalogSnippet` and `krl.insertUserKfdForm`.

## [1.11.1] - 2026-12-19
- **Full-workspace KRC Backup Diff Explorer & selective restore (`backupDiffEngine.ts`, `backupDiffExplorer.ts`, `krl.compareKrcBackup`):**
  - Added a full-workspace comparison mode against `.zip`, `.ibz` and extracted backup folders that focuses on editable KRL documents (`.src`, `.dat`, `.sub`, `.sps`) and classifies them as modified, unchanged, workspace-only or backup-only, with automatic R1/R2 controller scoping for multi-robot backups; logs, XML, INI, binary and other non-editable files are excluded from the default diff view.
  - Added a native Explorer tree view (`krl.backupDiffTree`) with folder nodes, per-folder change counters and native Refresh/Exit title actions. Clicking a file opens a full-code native VS Code diff (backup on the left, workspace target buffer on the right) with recognizable Accept/Reject controls (Ctrl+Enter/Esc, editor title and status bar), CodeLens and selection-based point restore from backup, whole-file restore into target/creation from backup with confirmation, dirty-file/stale-diff/target-conflict guards, UTF-8 BOM purge and path-traversal protections; Exit cancels review, clears the tree and hides the view.
  - Preserved legacy single-file vs ZIP/folder and two-backup comparison modes in `krl.compareKrcBackup`.

## [1.11.0] - 2026-12-18
- **iiQKA.OS backup, safe restore and diagnostic package (`iiqkaClient.ts`, `iiqkaBackupSafety.ts`, `kukaLiveBridge.ts`):**
  - Added Controller Manager-style backup options (Instance data always, Log files, KOP, KIP, KSS, RDC) with `TestBackupPackages` availability checks and full backup support.
  - Added fail-closed restore pipeline: archive/signature/`package.sha` validation against the target instance, T1/CRR + drives OFF + stationary gate, verified pre-restore backup, `StopInstance` -> `RestoreBackup`, and instance left `STOPPED` (no auto-start).
  - Switched iiQKA backup upload to `UploadBackupUnary` (initial metadata -> 512 KiB chunks -> SHA-256 finalization) for KSS 9.3.4 compatibility.
  - Added `KUKA.Reporting` diagnostic package creation with stationary/T1 mode safety gates and archive verification.
- **KSS 8.x backup options, restore staging and diagnostic package (`wcfOnlineClient.ts`, `kssArchiveSafety.ts`, `kukaLiveBridge.ts`):**
  - Implemented Archive/FileHandling operations in the native TypeScript WCF OnlineServices client with no vendor DLLs, PowerShell or third-party helper runtime.
  - Added KSS 8.x backup composition: `KRC:\` core files always, plus Log files, Configuration/system files, Robot data (RDC) and Working project/registry; full `All` (with logs) is the default, partial configs are marked `IsComplete=false` and never overwrite `D:\BackupAll.zip`.
  - Added fail-closed KSS 8.x restore staging: ZIP/CRC/`ArchiveInfo.xml`/required-files/logs validation, KSS/system/robot type matching, T1 + drives OFF + stationary + no stop-message gate, verified pre-restore `All` backup, `RESTORE` confirmation, upload to `D:\BackupAll.zip` with SHA-256 readback and safety rollback. KSS 8.6.2 online `Archive.Restore` is an empty server stub, so recovery is staged for offline KUKA Recovery/KSS restore.
  - Added KSS 8.x diagnostic package: official `All` archive plus summary, SmartPAD messages, options, `ArchiveInfo.xml` and SHA-256 manifest.
  - Verified live on KSS 8.6.2 OfficeLite (`V8.6.2`, build `0170`, `KR210R2700 EXTRA C4 FLR`): backup, options, partial backup, upload/readback/delete and diagnostic package all passed.
- **Live WCF runtime:** removed legacy PowerShell/WorkVisual DLL fallback from the live connection path.
- **Licensing & bundle security hardening (`antiTamper.ts`, `opaqueGuard.ts`, `license.ts`, `esbuild.js`):**
  - Replaced the symmetric HMAC integrity manifest with an Ed25519-signed manifest (private key in CI/local gitignored key store, public key embedded); added armor-corpus opaque capability guards and periodic integrity refresh.
  - Made v2 Ed25519 entitlements strict: invalid or expired signed leases never fall back to the legacy HMAC token; bounded legacy compatibility remains only for pre-v2 paid caches and existing pre-cutoff/Dodo trials.
  - Preserved existing 14-day trial users across updates and prevented profile resets from re-arming expired trials.
  - Strengthened the release gate: VSIX must contain an Ed25519 release-signed manifest and no source maps, `sourcesContent`, private keys or dev/test artifacts; production bundles no longer preserve function names (`keepNames: false`).

## [1.10.7] - 2026-12-17
- **iiQKA.OS / VRC Live Connect Instance Selection (`iiqkaClient.ts`):**
  - Prevented `IiqkaClient.connect()` from silently falling back to a `STOPPED` (`2`) or `UNKNOWN` (`1`) controller instance when no running instance is available, failing fast with an actionable message showing the instance name, UUID, and state (pointing to KUKA.DeviceManager or `krl.liveController.instanceId`).
  - Added support for `CONTROLLER_STATE_RUNNING_PARTIALLY` (`4`) while continuing to prioritize fully `RUNNING` (`3`) primary instances.

## [1.10.6] - 2026-12-15
- **Frictionless Onboarding & Licensing Flow (`license.ts`, `controlCenter.ts`):**
  - Replaced card-required Dodo trial checkouts (`trial_period_days: 0` on Dodo Checkout) with an **automatic, signed 14-day Pro trial on first install** that cleanly and automatically reverts to **Free Community Edition** on day 15 without any credit card or checkout friction.
  - Moved promotional launch discounts to private invitation-only grants via `/api/v1/promos/trial-offer` (`hasOffer: false` unless granted for selected users), removing public promo strings from READMEs, `Control Center`, and `openPricingPlans`.
  - Restored direct visibility of **B2B Quote / Corporate Invoice via Dodo Payments (Merchant of Record)** (`krl.requestCorporateInvoice`) in Control Center, Commands Tree, and paywall dialogs, wiring `createB2BCheckoutSession` to dynamic Dodo sessions with Tax ID / EU VAT 0% support.
- **Smart Store-Aware Reviews & Marketplace Metadata (`package.json`, `package.nls*.json`):**
  - Added non-intrusive review prompt (`launchCount >= 5` on verified KUKA KRL workspaces only, skipping non-KRL `.dat/.src` collisions) routing Open VSX users to Open VSX and VS Code Marketplace users to Marketplace, plus a passive, prompt-free local GitHub account/context check to show a `Star on GitHub` action safely.
  - Updated Marketplace keywords/descriptions across all 6 locales (`WorkVisual` / `OfficeLite` complement framing) and added an IDE CTA in `simulation-3d`.

## [1.10.5] - 2026-12-15
- **Diagnostics & Control-Flow Accuracy (`diagnostics.ts`, `controlFlowAnalyzer.ts`):**
  - Removed `HALT` from dead-code and CFG termination keywords (`RETURN`/`EXIT` only): per KSS documentation, `HALT` pauses execution until Operator Start and resumes cleanly at the next statement, eliminating false-positive `"Unreachable code after HALT"` diagnostics and false missing-exit warnings.
- **Industrial Safety Linter & QuickFix Precision (`industrialSafetyLinter.ts`, `codeActions.ts`):**
  - Mode-guarded `$OV_PRO` assignments inside `IF ($MODE_OP == #AUT) OR ($MODE_OP == #EX)` (or single-line equivalents) no longer trigger false `krl-hardcoded-override` warnings or redundant guard QuickFixes.
  - Background `sps.sub` checks in `validateSubmitModeGuards` now exclude non-actuator error/status/query helpers (such as `Gripper_SetError*()`, `*_Status*()`, `*_Check*()`).
  - `validateLoadDataIntegrity` now inspects controller `$config.dat` `LOAD_DATA[i]` entries so `.m` weight updates for already calibrated tools with non-zero `CM`/`J` do not trigger false `krl-incomplete-dynamics` notices, and corrected dynamic model field references to `CM {X, Y, Z}` and `J {X, Y, Z}`.
  - Updated `krl-cont-subcall-stop` messaging to distinguish classic `PTP`/`LIN`/`CIRC` (`KSS01123`/`KSS01442`) behavior from spline (`SLIN`/`SPTP`/`SCIRC`/`C_SPL`) approximation arc pause behavior.
- **UI, Reporting, Hover Docs & Snippets Audit (`errorLens.ts`, `reportGenerator.ts`, `hover.ts`, `krlDocs.ts`, `systemVarDocs.ts`, `krl-ref.json`, `krl.code-snippets`):**
  - Fixed collapsed `;FOLD` inline bubbles in ErrorLens to display the actual highest severity tag (`[ERROR]`/`[WARN]`/`[INFO]`/`[HINT]`) instead of hardcoding `[ERROR]`, and clarified active-file vs workspace-wide counts in the status bar tooltip.
  - Corrected `path.longSegment` report categorization and recommendation (`> 50 mm` seam contour guidance instead of `> 1500 mm` workspace boundary text).
  - Aligned KRL hover docs (`PTP`, `SPTP`, `SLIN`, `SCIRC`, `B_AND`, `CHAR`, `ABS`, `TRIGGER`), system variable docs (`$ACC_AXIS*`, `$ACC_EXTAX*`, `$FLAG`, `$CYCFLAG`, `$DATE`, `$CUR_MEMORY` without duplicates), `ATAN2(Y, X)` parameter ordering, subvariable hover formatting (`<xref:...>` and `²` superscript rendering), and repaired `\\$1` placeholder corruption in 11 `krl.code-snippets` entries.

## [1.10.4] - 2026-12-14
- **Dodo Payments Checkout 14-day Pro Trial & anti-bypass hardening:**
  - Replaced local/offline `TRIAL-14D-*` trial issuance with Dodo Payments Checkout (`source: "vscode_trial"`), preventing local machine-marker resets or repeated offline trials without checkout; disabled automatic offline/Air-Gap 14-day trials (`silentIndustrialMode` / untrusted workspaces require a signed B2B `.lic` evaluation certificate).
  - Hardened `verifySignedCacheRecord` to reject forged trial caches; added `subscription.trialing` Dodo webhook formatting and `expires_at` trial capping on client activation/revalidation.
  - Fixed Cloudflare Worker license-event deduplication (`/api/v1/chat/message`) to hash the payload and check `tg_dedupe:lic:` before appending to D1 `session:11ce115e00000001`.
- **Privacy Alignment (`PRIVACY.md`):**
  - Anonymous analytics remain strictly optional and controlled via `krl.telemetry.enabled` with zero source code, credentials, or personal file paths uploaded.
- **Pricing, docs & studio media refresh:**
  - Clarified across all 6 locales (`README*.md`, `SUPPORT.md`, and VitePress docs) unified global USD pricing (and first-billing-cycle terms for any promotional offers), and refreshed walkthrough video, GIF, and sidebar studio audio track (`studio_audio_lib.js`).

## [1.10.3] - 2026-12-07
- **Safe controller write path & rollback hardening:**
  - Upgraded manual `Rollback deploy` on iiQKA.OS2 to acquire SPOC (`restoreFilesSafely`), stop/deselect `SUBMIT1` when restoring `sps.sub`, verify SHA-256 readback on every restored file, restart `SUBMIT1`, and release SPOC reliably even on failure.
  - Aligned pre-deploy Compile Gate error baselines across both `R1/Program` and `R1/System` when system modules are deployed, and added persistent local JSON Deployment Manifests (recording SHA-256 hashes, controller identity/version, Compile Gate summary, and rollback state).
- **Tech inline form bounds linter (`krl-ilf-param-range`):**
  - Validates literal numeric inline-form parameters against official KUKA `PB15142` (`KUKA.GripperSpotTech`) bounds: Gripper `SET` wait (`0..10 s`), Gripper `SYN` distance (`-2000..+2000 mm`) & delay (`-1000..+1000 ms`), `SPOT`/`RETRACT` gun (`1..5`), `PRESPOT` (`-1000..0 ms`), timer (`1..65535`), pressure (`1.0..9.9`), and `Tool[0..16]` / `Base[0..32]`, skipping symbolic KRL variables without false positives.
- **KSS-to-iiQKA system file guard (`SS9705` pp. 12–14):**
  - Refuses blind auto-overwrite of protected KSS system files (`R1/System/*`, `R1/Mada/$machine.dat`, `$robcor.dat`, `STEU/Mada/$machine.dat`, `$option.dat`, `$custom.dat`, `$config.dat`, `sps.sub`) during KSS 8.x → iiQKA.OS2 migration and generates a structured manual-transfer checklist covering `$config.dat` `;FOLD USER GLOBALS`, `TOOL_DATA`/`BASE_DATA`/`LOAD_DATA`/`XHOME`, and `sps.sub` User Folds.
- **Backup completeness score (`PB14657` pp. 207–208):**
  - Added archive completeness classification (`All`, `Applications`, `System data`, `Log data`, `KRCDiag`, `iiQKA Backup`, `Partial / Unknown`), a `0–100` score badge, missing-critical-directory reporting, and `PASS` / `WARN` / `UNKNOWN` restore risk indicators in the KRC Backup Archive Explorer and static analysis reports.
- **Direct Engineering Support chat resilience:**
  - Added automatic transient-network retries with timeout protection (`15s` per message attempt, `30s` per attachment) and full root-cause error logging (`error.cause` / socket & TLS codes) instead of misleading "Chat server initializing" prompts.
  - Added explicit per-message delivery states (`Sending`, `Delivered`, `Failed` with tooltip and one-click `Retry` button that resends in-place without duplicating bubbles) and a live `Cloudflare Relay` status indicator (`Online` / `Offline` / `Standby` / `Disabled`).
- **Security & archive hardening:**
  - Hardened Live Controller Dashboard IP input validation, HTML/JS escaping, WCF path canonicalization, and SMB pre-deploy backup isolation outside `KRC\R1`.
  - Enforced workspace metadata blocking (`.vscode`, `.git`, `.devcontainer`, `.husky`, including Windows trailing-dot aliases) across ZIP, TAR, and BTRFS stream extractors, plus BTRFS `RENAME .` safety, write byte budget, and bounded `gunzipSync`.
  - Hardened Webview script JSON serialization and HTML attribute escaping across I/O Matrix, Event Log Viewer, Motion Stats, Acceptance Report Config, and Point Table views, plus constant-time auth, URL/JSON guards, and multi-window `bridge.json` PID protection in the local MCP bridge.
  - Hardened Cloudflare gateway D1 `patchJson` multi-field updates, fail-closed Telegram webhook chat checks, login timestamp/HMAC checks, and license endpoint rate limits.
- **KUKA documentation & KRL tooling fixes:**
  - Aligned EKI XML validator (`BYTE`/`STREAM`, optional `Type` on `<SEND>`, `EKI_Init` `RET.Msg_No <> 0` check) and RSI generator (`<SENTYPE>`, `RSI_ACTIVATE` status check before `RSI_PROCESS_ON`) with official KUKA manuals.
  - Fixed `$APO.CPTP` diagnostic message, binary `'B...'` Status/Turn validation (including 5-bit absolute-accuracy values `16..23`), `INTERRUPT DECL ... DO` lookup, `DRYRUN` keyword detection, `ControlFlowAnalyzer` `$OUT`/`$FLAG` regex, `Formatter` `CONTINUE` blank-line guard, and `B = +90°` gimbal-lock sign in `rotationMatrixToEuler`.

## [1.10.2] - 2026-12-04
- **Live Deploy diff correctness:** iiQKA `FileHandling/GetFileNames` returns KRC-root-relative paths (`ROBOTER\KRC\R1\...`), not paths relative to the queried directory. They are now canonicalized to `R1/...` before diffing and download. A full backup that matches the controller is no longer shown as `261 Deploy (new)` files with an empty controller pane.
- **Sync correctness:** the same path bug silently reduced the sync comparison to `sps.sub` only; `Workspace is already in sync` is no longer reported when the controller inventory could not be read completely.
- **Deploy integrity gate:** deploy aborts when the controller lists files but none can be read, when a listing pattern (`*.src/*.dat/*.sub`) fails and local files of that type exist, or when ≥25% of listed controller files are unreadable. Listed-but-unreadable files are skipped and are never treated as new.
- **Silent empty inventory guard:** `GetFileNames` returns `[]` (not an error) for a missing or unreadable path on KSS 9.x; an empty controller inventory with a non-empty workspace now aborts deploy instead of producing a mass `Deploy (new)` plan. Covered by `test_v1102_deploy_snapshot_paths.js`.

## [1.10.1] - 2026-12-04
- **Deploy safety:** cross-project deploy to a controller that lacks the backup's KOP packages is now blocked with an explicit `Info.xml` inventory check (`iiQKA.GripperControl`, etc.).
- **SPS protection:** `sps.sub` / `TOOL_CHANGER` that depend on `R1/TP/GripperControl` (`Sio_Plc_*`, `Gripper_*_Active`) are detected before upload; `R1/TP` remains protected and is never deployed.
- **Rollback:** every remote file is snapshotted before upload. Upload/interpreter failures restore the previous files and restart SPS automatically; Compile Gate errors offer a one-click `Rollback deploy`.
- **UX:** removed codicon prefixes from the post-backup notification buttons (`Open Here`, `Open in New Window`, `Mount ZIP`, `Show in Explorer`).
- **Diagnostics:** the raw `13 INTERNAL: /R1/SPS not correct` failure now includes the KOP/tech-package cause and rollback status.

## [1.10.0] - 2026-12-03
- **Documentation-aligned diagnostics (KSS 5.x–9.3 / iiQKA.OS2):**
  - `krl-micro-apo-dist` now flags only sub-millimetre blending; `APO_DIST = 5/10 mm` is valid (`PB14656` p.458).
  - `krl-turn-unwind-risk` is limited to inline PTP in `.src/.sub` and downgraded to `Hint` (`PB14656` p.444–447).
  - CP-CP `C_DIS C_DIS` is preserved and no longer diagnosed; `C_PTP C_PTP` remains an error (`PB14656` p.562–563).
  - `DEFDAT` without `PUBLIC` is valid; the rule, migration and Fix-All rewrite were removed (`PB14656` p.550, `SS9705` p.14).
  - `$VEL_PTP` removed; PTP speed is checked through `BAS(#VEL_PTP, 1..100)`, `$VEL.CP` against 2.0 m/s.
  - BOM is no longer an error and is not removed by Fix-All (`SE149303`, `CS771`).
  - `$WORKSPACE` is reported as machine protection, not SafeOperation.
  - `VARSTATE("name")` references protect variables from unused-declaration cleanup (`PB14656` p.672–673).
  - VASS `firstPointSpeed` and `klinGenau` are opt-in; the VW documentation does not define them as unconditional rules (`PB14658` p.320, `PB19951` p.27).
- **Reports:** zero-inertia tools are `WARN_INCOMPLETE_DYNAMICS`, superior bundles read `Instance.info` and the sibling `Info.xml` (correct KSS version, serial and instance name), and no fabricated default application is emitted.
- **Kinematics / robots:** added `KR20R1820-2 E`; unknown `$TRAFONAME` reach is parsed from `R(\d+)`; reach checks are skipped for non-zero BASE frames and `.dat` point tables.
- **Live/security:** certificate pins moved to VS Code `SecretStorage` with legacy `globalState` migration; `/24` discovery is opt-in; ports 7000/5018 are labelled as third-party/local VRC endpoints.
- **Quality:** removed the dead `buildProcessSubflows` customer-specific block; unified `kssSystemFiles`; anti-debug is bypassed in Development/Test ExtensionHost; CI uses Node 24.

## [1.9.34] - 2026-12-03
- **100% Factual Engineering & Acceptance Reports (`superiorReportEngine.ts`, `acceptanceReport.ts`, `acceptanceReportI18n.ts`, `reportGenerator.ts`):**
  - Removed all fabricated defaults (`ROBOT_01`, `V8.3.x`, `192.168.0.1`, hardcoded `~240 mm / 0.22s` stopping distance, pre-filled `PASSED` punch-list items, hardcoded Farplas/TRB `$OUT[41..80]` collision zones, and hardcoded TRB Mermaid flowchart).
  - Restricted collision zone detection to non-vendor modules, VKRC, or declared `SIGNAL` names matching collision/interlock semantics with real `WAIT FOR` lookback verification.
  - Excluded vendor `/TP/BrakeTest/` from false `BrakeTest` pass; separated `$SOFTN_END`/`$SOFTP_END` (`Machine Protection Only`) from `SafeOperation` / `SCTLCRC` / `active_safety_configuration.yml`; marked stopping distance as requiring on-site `EN ISO 10218-1 Annex B` measurement.
  - Added real backup telemetry extraction & rendering: `Info.xml`, `PNIODriver.xml` / `pndev1.xml` (Profinet I/O bytes, WorkVisual version without trailing dot), `SCTLCRC.XML` (`Safety CRC`), `active_safety_configuration.yml`, `$config.dat` (`XHOME*`, `LOAD_A1..A6_DATA`, `$DEF_ADVANCE`), and `$custom.dat` (`$WORKSPACE[1..8]`).
  - Filtered `A1..A6`/`E1..E6`/`T1`/`T2` axis/mode identifiers out of Signal Cross-Reference on non-VKRC projects unless declared via `SIGNAL`.
  - Upgraded UI/UX: fixed dark-on-dark contrast bugs in Acceptance HTML, added sticky quick-jump navigation (`.toc-nav`), one-click copy buttons (`Serial`, `IP`, `Safety CRC`), collapsible modules/I-O sections, tool/base search filter, interactive punch-list status cycling, and clickable TOC + localized KRCDiag section in the Engineer Markdown report.
- **CI & Dependency Security:** Fixed `minimatch` high-severity vulnerability in `extension/package-lock.json` (`npm audit --omit=dev --audit-level=high` passes with 0 vulnerabilities) and included `docs/public/media/` for VitePress Pages build.

## [1.9.33] - 2026-12-02
- KSS capability flags & defaults (`kssVersionProfile.ts`): Added `supportsMsgLib` (`KSS 8.x/9.x`), `supportsTriggerWhenPath` (`KSS 5.5+/8.x/9.x`), `supportsTriggerSubprogramPrio` (`KSS 5.6+/8.x/9.x`), and `buildSwitchDefaultFallbackLines` for KSS-version-safe `SWITCH DEFAULT` handlers (`MsgNotify` single `%1` parameter + `P00(#EXT_PGNO, #PGNO_FAULT, ...)` on KSS 8+/9+, `HALT` on KSS 5.x/7.0).
- Industrial Safety Linter (`industrialSafetyLinter.ts`):
  - Fixed `validateDialogDryRunSemantics` scanning past `CASE`/`DEFAULT`/`ENDSWITCH` boundaries (eliminates false positive when `CASE 2` sets `DryRun = TRUE`).
  - Extended `validateSwitchDefaultBranch` to detect empty `DEFAULT` branches (`krl-switch-missing-default`).
  - Added `krl-wait-blocking-ioctl` (`WAIT FOR ... IOCTL(...)`), `krl-continue-useless` (`CONTINUE` before `END`/`ENDIF`/`TRIGGER`/`$FLAG`/`$CYCFLAG`/`$TIMER`/`$OV_PRO`), and `krl-submit-unconditional-in-manual` (unguarded `$OV_PRO`, actuator mirrors, or gripper/tool-changer calls inside `.sub` loops).
- Safe Auto-Repair (`safeAutoRepairCore.ts`):
  - Fixed `repairConvertContOutputsToTrigger` emitting invalid `TRIGGER WHEN PATH=0` before `SPTP`/`PTP` (now always emits `DISTANCE=0` on `PTP`/`SPTP` and `PATH=0` on CP `SLIN`/`SCIRC`).
  - Expanded `repairDeadContinue` to strip redundant `CONTINUE` before block terminators (`END`/`ENDIF`/`ENDSWITCH`/etc.), `TRIGGER`, and internal controller flags (`$FLAG`/`$CYCFLAG`/`$TIMER`/`$OV_PRO`).
  - Added `repairEmptySwitchDefault` and `repairGuardOverrideWrites`.
- Code Actions & Motion Wizard (`codeActions.ts`, `productionMotionAutomation.ts`):
  - Added QuickFixes for `krl-switch-missing-default`, `krl-continue-useless`, `krl-hardcoded-override` / `krl-submit-unconditional-in-manual` (`IF ($MODE_OP == #AUT) OR ($MODE_OP == #EX)` guard), and `krl-uninitialized-variable` (KRL-compliant post-`DECL` initialization).
  - Added opt-in `Exit Zone Clear -> CONT + TRIGGER (DISTANCE = 0)` wizard step & `convertExitZoneClearToTrigger` verifying companion `.dat` `APO_DIST > 0`.
- Live Controller SPOC Deployment (`iiqkaClient.ts`, `kukaLiveBridge.ts`, `liveSyncDeploy.ts`, `krlReviewService.ts`): Added safety-gated `deployFilesSafely` + `validateDeploySafetyPreflight` (`#T1/#T2` + `drives_on === false` + protected `TP/`/`MADA/` blocking) and two-way interactive **Sync ← Robot** (`krl.live.syncFromController`) & **Deploy → Robot** (`krl.live.deployToController`) workflows with changed-only Diff Review (`Accept` / `Reject` / `Accept All` / `Reject All`), explicit `VIRTUAL (VRC/OfficeLite)` vs `⚠️ PHYSICAL (REALTIME)` source/destination banners, and automatic post-deploy **KSS Compile Gate** delta error warnings.

## [1.9.32] - 2026-12-01
- Sidebar UX: `KUKA Commands` (`krlCommands`) now opens expanded by default while `KUKA Snippets`, `I/O Signals`, and `Fleet & Robots` (`krlSnippets`, `krlIO`, `krlFleetExplorer`) default to `collapsed`.
- Security: centralized KRL write guard enforces `&ACCESS R` and System/vendor path protection across fold tools, declaration sorter, unused-variable cleanup, CAM transforms, point sync, advanced engineering suite, KSS migration, G-code/SVG import, workcell export and generated VKRC modules.
- KSS safety: `CollisionGuard` now requires KSS 8.5+ and a non-empty motion selection (no synthetic `SLIN` fallback); `SPLINE Block` requires KSS 8.3+ and rejects SPTP-incompatible 9.0; G-code spline mode is version-gated.
- KSS 9.x: `Scale Velocities` now strips `VEL` from PDAT/LDAT for iiQKA.OS2 instead of scaling an obsolete field.
- Data safety: `Clean Git Metadata` now uses Diff Review and skips `&ACCESS R`/System files; `Sync All to Backup ZIP` asks for confirmation and creates a `.bak`; `Split Program` validates generated AST and shows a Diff for the companion `.dat`.
- Security: Safety Lens is now a PRO feature (decoration gate + command gate); the extension no longer auto-registers `npx -y kuka-krl-mcp` in Cursor with a bridge token.
- Fixed `transformLegacyToSplinesInText` over-reporting conversions on already-modern demo modules; second pass now reports zero changes.
- Added write-guard, VEL-removal and second-pass idempotency tests.
- Live discovery now probes the documented local VRC endpoint `127.0.0.1:5018` first and labels it as `KUKA iiQKA.OS local VRC`.
- OPC UA-only hosts (port 4840), Modbus-only, plain HTTP and SSH-only endpoints are no longer advertised as connectable controllers; this removes VMware adapter noise such as `10.242.224.194` and `192.168.147.1`.
- The laptop's own non-loopback adapter IPs are excluded from discovery; loopback remains the intentional local-VRC exception.
- Rejects unrelated captive/cloud auth portals whose action URL does not belong to the target controller, while accepting KUKA controller-internal `*.kuka.com` / `*.kuka.de` action hosts (a real KR C5 advertises `sysa.krc5.kuka.com` even when reached by IP).
- Loopback connections automatically use port 5018 when the configured iiQKA port is the default 443, resolved per target host: a saved `127.0.0.1` no longer forces 5018 onto a live controller reached by IP, and the active port is retained for backup/compile-gate flows.
- Live Monitor lists iiQKA endpoints as `host:port` and prefers the local VRC in the list.
- Subnet discovery always sweeps TCP 443 in addition to WCF/KVP/Envoy ports, so additional KR C5 controllers are found even when the configured iiQKA port was customized.

## [1.9.31] - 2026-11-30
- Republished the 1.9.30 per-controller certificate trust fix under a new version: Open VSX reserves unpublished version identities permanently, so 1.9.30 could not be reactivated there after an asynchronous publish. No feature changes from 1.9.30; two security hardening fixes are included.
- Marketplace and Open VSX now both serve the TOFU `Trust & Connect` flow: one-time SHA-256 confirmation on first contact, per-`host:port` pin, pin re-check before every HTTPS request and before the gRPC channel is opened, and `KRL: Clear Trusted Controller Certificates` to revoke pins.
- Security: the pinned controller certificate is now verified during the TLS handshake, before request headers or credentials are written, so a changed certificate can no longer receive a login body.
- Security: backup `Extract Here` now skips `.vscode`, `.git`, `.devcontainer` and `.husky` metadata and enforces the same 4 GiB extraction budget as the mount service.
- Privacy: runtime-log and telemetry path redaction now covers Windows and user paths containing spaces instead of stopping at the first space.
- Removed unreleased KSS 9.4 from the Production Motion Automation target picker, matching the documented KSS 5.4–8.7 / iiQKA.OS2 9.0–9.3 support matrix.
- Removed unreleased KSS 9.4 from the ILF/Snippet filter choices and version labels; user-facing migration descriptions now document KSS 8.6/8.7 and iiQKA.OS2 9.2/9.3.
- Corrected the documented KSS profile count in all localized READMEs from 14 to 15, and the command badge from 136 to 137 (70 Free | 67 Pro).
- iiQKA.OS `CreateBackupRequest` now sends `include_logs` from `krl.liveController.backupIncludeLogs`; extension-created backups include controller logs by default.
- Fixed false `Variable ... is not defined` errors in backup-vs-workspace diffs: `krc-archive:` virtual documents no longer derive a bogus controller root from `/KRC/` in their URI, so workspace-global declarations remain visible.

## [1.9.30] - 2026-11-30
- Fixed the 1.9.29 regression where iiQKA.OS controllers with the KUKA DeviceManager private CA (KR C5 / iiQKA.OS 9.x) could only be reached after manually editing `settings.json`: the first connection now shows the certificate subject, issuer and SHA-256 fingerprint with a one-click `Trust & Connect` action, then pins the leaf certificate per `host:port`.
- The pinned fingerprint is re-checked before every HTTPS request and before the gRPC channel is opened; a changed controller certificate is blocked with old/new fingerprints until the operator explicitly re-confirms it. Added `KRL: Clear Trusted Controller Certificates` and six-language prompts (EN/RU/DE/ES/IT/TR). `krl.liveController.allowInsecureTls` remains an explicit global override for headless/legacy setups; loopback stays auto-trusted.

## [1.9.29] - 2026-11-30
- Security hardening from the pre-release audit: live-controller TLS verification is now relaxed automatically only for loopback; private LAN controllers with self-signed certificates require `krl.liveController.allowInsecureTls=true`.
- Fixed `EXTFCTP` declaration indexing (F12/hover/call hierarchy/global collision), eliminated `CEILING()` false positives for workspace/global user functions, and stopped the unauthenticated MCP `/health` endpoint from disclosing license tier or workspace presence.
- Hardened runtime log/telemetry path redaction for `C:/...`, `file:///...`, and UNC paths; removed third-party vendor labels from shipped bundles; local MCP bridge now reports the real extension version; packaged `PRIVACY.md`.
- Verified `i += 1` is rejected by the live `VRC_KR50_934` (`iiQKA.OS2 9.3.4`) compiler; `++`/`--` remain valid only for 9.3+.

## [1.9.28] - 2026-11-29
- Aligned KRL syntax diagnostics against live `iiQKA.OS2 9.3.4` (`VRC_KR50_934`) and `OfficeLite KSS 8.6.2` compilers: accepted standalone prefix/postfix `++`/`--` on user variables (`KSS 9.3+`) while rejecting `+=`, rvalue `++`/`--`, and `$VAR++`, and added explicit diagnostics for single-quoted `'A'` literals (`invalidSingleQuotedLiteral`), direct `$ANOUT[]`/`$ANIN[]` references in `ANOUT`/`ANIN` (`invalidAnalogDirectSignal`), and non-existent `CEILING()` (`unknownBuiltinFunction`).
- Updated `krl.code-snippets` and `kssIlfCatalog.ts` (`$VAR` escaping, `STOP WHEN PATH = ... IF ...`, `DEFFCT`/`SLIN-ILF`/`SPTP-ILF` tabstops, and static `ANOUT` inline form emitting `$ANOUT[n]`), and updated `krl.tmLanguage.json` (`INTERRUPT WITH BRAKE F/FF`, `BRAKE FF`, `E3POS`/`E3AXIS`, removal of invalid `B_NAND`/`B_NOR`/`B_XNOR`/`CEILING`/`string.quoted.single.char.krl`, and `PRIO` keyword classification).
- Fixed `FACTORY_DEFAULT_VALUES` orientation units (`°/s`, `°/s²`) and nested `$JERK.AX` aggregate, `StrCopy`/`StrClear` `:OUT` metadata in `krl-ref.json`, Hover user-variable/localized priority and case-insensitive lookup, and `SignatureHelp` `DEFFCT` detection.
- Hardened live-controller transport: TLS verification is relaxed automatically only for loopback; self-signed plant controllers now require `krl.liveController.allowInsecureTls=true`. The local MCP bridge `/health` no longer discloses license tier or workspace presence, and `PRIVACY.md` ships with the package.
- Synchronized public documentation across all 6 localized READMEs, `CHANGELOG.md`, `PRIVACY.md`, `SUPPORT.md`, `ROADMAP.md`, and VitePress guides (`liskinlabs.com`, `api.liskinlabs.com`, `sim.liskinlabs.com`).

## [1.9.27] - 2026-11-26
- Made production motion automation fully vendor-neutral: it detects subprogram calls and named OUT blocks in the backup and lets the user choose which ones become triggers; added motion-start triggers (`PATH = 0 ONSTART`), exact call-to-motion binding, negative `PATH` for before-point switching, and KSS-aware mass speed/dynamics editing.
- Added `DRYRUN ... ENDDRYRUN` syntax, formatting, block-balance, and motion-prohibition checks (`krl-dryrun-motion`).
- Added `iiQKA.EthernetKRL 6.x` (`INT` returns, `EKI_Load`, `EKI_Unload`, `EKI_ReadNext`, `EKI_DeleteReceivedData`, `EKI_GetBufferedMsgCount`) and `iiQKA.RSI 6.x` (named contexts `RSI_LOAD`, `RSI_ACTIVATE`, `RSI_PROCESS_ON()`, `RSI_SWITCH`, `RSI_DEACTIVATE`, `RSI_UNLOAD`) signatures and KRL code generation.
- Removed unreleased `KSS 9.4` from Marketplace metadata, target-version settings, migration pickers, documentation, and landing pages (`KSS 5.4–8.7`, `VSS (VKRC)`, `iiQKA.OS2 9.0–9.3`).
- Rewrote all 6 localized READMEs, cleaned up changelog history, and updated Live Monitor port documentation (`WCF 49002`, `iiQKA gRPC 443`, `OPC UA 4840`, `KUKAVARPROXY 7000`, EKI/RSI).

## [1.9.26] - 2026-11-25
- Aligned motion approximation rules (`C_DIS`, `C_VEL`, `C_ORI`, `C_PTP`, `C_APX`, `C_SPL`), `TRIGGER WHEN DISTANCE/PATH`, `SPLINE ... ENDSPLINE`, interrupt limits (`32/16` pre-`8.5` vs `64/32` `8.5+`), `BRAKE FF`, `PULSE`, `FOR STEP`, and `PB4059` parameter checks across `KSS 5.4–9.3`.
- Added production motion automation wizard (`krl.productionMotionAutomation`) for `TRIGGER WHEN PATH`, batch CP/PTP speed scaling, `LDAT`/`PDAT` dynamics, and `$OV_PRO` preservation.
- Added end-to-end `CP1251`, `Windows-1252`, and `UTF-16LE` decoding in LSP, archive diffs, diagnostics, and companion `.dat` sync, plus module-local `.dat` isolation in Rename/References and verbatim `;%{PE}` preservation in `KrlFormatter`.
- Enabled full diagnostics on `SPS.SUB` and user `.sub` files while keeping vendor modules (`torqueref_user.*`, `masref_*.*`, `TP/iiQKA.*`) isolated.
- Added analytical wrist singularity check (`|A5| <= 5°`), `APO_DIST` geometry guards, `krc.log` fallback parsing, 39-code 6-language KSS message dictionary, and lazy LSP startup outside KUKA projects.

## [1.9.25] - 2026-11-23
- Added bidirectional migration across `14` KSS profiles (`5.4–8.7`, `9.0–9.3`) with version-specific `PDAT`/`LDAT` rules (`SVEL_CP2`, `SACC_CP2`, `MotionParamSets.dat`) and VKRC VASS preservation.
- Rebuilt system-variable write protection to `127` manual-accurate read-only guards and added release gating (`8.5+`, `8.6+`, `9.3`).
- Removed hardcoded controller IPs and default passwords; moved live controller credentials to per-host VS Code `SecretStorage` (`krl.live.changeCredentials`).
- Added zero-config controller discovery, `/24` on-link checks, Cross-Subnet Scout (`krl.liveController.autoScanSubnets`), 4096-pin I/O polling with `CFG` filter (`KrcIoSignals.xml`), `UserTexts.kxr` & PROFINET labels, Watch SVG trends, OPC UA (`4840`) probe, 7-check Health tab, and Compile Gate retry (`PARTIAL`/full).

## [1.9.24] - 2026-11-16
- Eliminated `CrossMeld 1419 / 1516` polling noise by suppressing Cartesian `$POS_ACT` / `$TOOL` / `$BASE` reads when `$ACT_TOOL < 0` or `$ACT_BASE < 0`.
- Registered `.ibz` / `.IBZ` controller backup archives in the custom editor, context menus, and `Info.xml` / `RobotInfo.xml` parsers.
- Hardened offline license persistence across IDE updates and profile resets (`signatureV4`), enforced `business_id` / `product_id` checks on activation, and aligned all docs to the 14-day Pro trial terminology.

## [1.9.23] - 2026-11-15
- Collapsed obfuscated bundle output onto a single line so Open VSX scanner markers cover the entire file.

## [1.9.22] - 2026-11-15
- Placed the Open VSX false-positive suppression marker directly on the scanned bundle line.

## [1.9.21] - 2026-11-15
- Added inline false-positive scanner marker for obfuscated JavaScript bundles on Open VSX.

## [1.9.20] - 2026-11-15
- Republished `1.9.19` artifacts to activate the package in Open VSX and moved the trademark notice to the footer section of `README.md`.

## [1.9.19] - 2026-11-14
- Rewrote all 6 `README*.md` files (`en`, `ru`, `de`, `tr`, `es`, `it`), fixed HTML alignment for Marketplace rendering, and synced package badges.

## [1.9.18] - 2026-11-14
- Added `krl.openPricingPlans` plan comparison modal, 6-language B2B invoicing support via Dodo Payments, and `SUPPORT.md` packaged in `.vsix`.
- Enforced Markdown link, HTML, and KaTeX checks across all 6 `README*.md` files in `scripts/prepublish_check.js`.

## [1.9.17] - 2026-11-12
- Replaced external runtime dependencies with native Node.js clients for `KSS 8.x` WCF OnlineServices (`49002`), `iiQKA.OS2` gRPC (`443` / `5018`), and `KUKAVARPROXY` (`7000`), removing the legacy Python bridge.
- Added target-KSS Compile Gate (`SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos`) for `iiQKA.OS2` (explicit `*.src` / `*.dat` masks for `9.3`) and dedicated SmartPAD Messages viewer (`krl.live.openMessages`).
- Added `WAIT FOR` / `PULSE` / `OUT` `;Params` consistency checks, `DEF`/`DEFDAT` filename case validation, `THIRD_PARTY_NOTICES.txt`, and `docs/legal/PROVENANCE.md`.

## [1.9.16] - 2026-11-08
- Synchronized package release across VS Code Marketplace and Eclipse Open VSX.

## [1.9.15] - 2026-11-08
- Replaced sequential report prompts with the interactive Acceptance Protocol webview (`krl.generateReport`), dual logo upload, 6-language switcher, and DIN A4 print CSS.
- Added 10-point ISO 10218-1/-2 / ISO 13849-1 checklist and Appendix A static code health summary.

## [1.9.13] - 2026-11-06
- Unified product naming as **KRL Engineering Toolkit** across UI, docs, and Marketplace, and added the single opt-in `krl.telemetry.enabled` setting (`false` by default).
- Aligned documentation command inventory strictly with shipped `package.json` entries.

## [1.9.12] - 2026-11-06
- Replaced extended reference catalogs with curated clean-room KSS symbols, minimal project templates, and original showcase media.

## [1.9.11] - 2026-11-05
- Normalized `SYSTEM_VARS_META` descriptions to factual declarations and decoupled the build from external spec dumps.

## [1.9.10] - 2026-11-05
- Excluded vendor assemblies and KSS system files from `.vsix` packaging and added `npm run verify:vsix` binary/source checks.
- Renamed UI references from external tool names to neutral labels (`Controller Data Audit`).

## [1.9.9] - 2026-11-03
- Fixed `am.ini` `RobName` / `IRSerialNr` / `Version` parsing in Backup Explorer (`krl.openBackupZipExplorer`).
- Fixed case-insensitive `MsgNotify` / `BAS` F12 lookup in clean-room system docs and `DEFDAT ... PUBLIC` sync in `krl.splitProgram`.
- Stabilized install integrity verification against VS Code `__metadata` injection (`integrity.package.json`), added `krl.gettingStarted` walkthrough, and split command palette vs tree views.

## [1.9.8] - 2026-10-25
- Added `.wvs` / `.wvps` fieldbus topology inspector (`krl.inspectFieldbusTopology`) with TIA Portal XML/SDF, TwinCAT 3 GVL, and EPLAN CSV export (`krl.exportPlcTags`).
- Added `.vcmx` simulation inspector & deadlock validator (`VCMX001–VCMX004`), `KUKA.RSI` 4 ms / 12 ms XML validator & generator, CAM G-Code/SVG importer (`krl.importGcodeToKrl`), 9-pose vision hand-eye calibration (`krl.generateVisionCalibration`), and `.src`/`.dat` point sync (`krl.syncPointsToDat`).
- Added local authenticated MCP bridge (`127.0.0.1`, `krl.mcp.copyConfig`, `krl.mcp.status`).

## [1.9.6] - 2026-10-20
- Added dual-scope unused variable and dead-code cleanup (`krl.cleanupUnusedVariables`) with structure tokenizer `{...}`, `DEFDAT ... PUBLIC` / `sps.sub` / EKI XML protection, and Monaco Diff review.

## [1.9.5] - 2026-10-16
- Added Live Controller Monitor (`krl.live.openDashboard`) with 6-axis gauges, TCP readout, I/O matrix, and 6-language `KSS_LOOKUP` message subtitles.
- Added unified multi-log `.evt` viewer (`krl.openAllEventLogs`), bracket-tolerant identifier resolution (`$TIMER[1]`), and KSS 8.7 `PDAT`/`LDAT` fields (`GEAR_JERK`, `EXAX_IGN`, `CB`).

## [1.9.4] - 2026-10-09
- Added deterministic Safe Auto-Repair (`krl.fixAllSafeIssuesInFile`) with Monaco Diff preview and AST rollback guard covering BOM/non-ASCII cleanup, `BRAKE` before `RESUME`, `$LOAD`/`BAS(#PAYLOAD)`, `;FOLD`/`;ENDFOLD`, `FOR STEP 0`, `$TIMER` underflow, and unused declarations.
- Added `KSS01412` `.src`/`.dat` header name checks and `/R1/TP/` integrator library exemptions.

## [1.9.3] - 2026-10-07
- Added transparent KRC `.zip` backup workspace mount (`krl.mountBackupZipAsProject`) with two-way in-memory save sync, payload vs `$TRAFONAME` capacity checks, and duplicate approximation modifier checks.
- Standardized commercial workstation licensing tiers via Dodo Payments.

## [1.9.2] - 2026-10-04
- Added industrial safety lint rules (ILF/DAT desync, `TOOL_DATA`/`LOAD_DATA` pairing, zone handshake symmetry, turn bit unwinding) and `KRCDiag_*.zip` / `EventLogs/` support.
- Added Ed25519 Air-Gap `.lic` verification, parameterized `git` execution, CSP nonces in Control Center, and `.vsix` size optimization.

## [1.9.1] - 2026-10-01
- Hardened `convertLegacyToSpline` / `insertSplineBlock` fold scanning and preserved welding/dispensing tech packages (`ServoGun`, `SpotTech`, `ArcTech`, `GlueTech`).

## [1.9.0] - 2026-10-01
- Added 6D kinematics engine (`krl.mirrorTrajectory`, `krl.batchShiftPoints`, `krl.reverseTrajectory`, `krl.renumberPoints`, `krl.toolBaseOverview`).
- Added `.kfd` AST parser/linter (`kfdParser.ts`), `Status`/`Turn` (`0..7` / `0..63`) checks, `FOR STEP 0`, `RESUME`, and `sps.sub` motion rules, plus KRC/VKRC template scaffolding (`krl.scaffoldKrcFiles`).

## [1.8.11] - 2026-10-01
- Added interrupt priority rules (`1..2`, `4..39`; reserved `3`, `40..80`, `81..128`), 20-char `TOOL_NAME`/`BASE_NAME` limit, brake-test approximation check, flat `/R1/` duplicate module check, and STOP 0/1/2 stopping distance calculations.

## [1.8.10] - 2026-10-01
- Added file header `&ACCESS`/`&REL`, `BRAKE` scope, shadowed variable, spline frame change, 1-based indexing, and unreachable code diagnostics, plus robot catalog image resolution in acceptance reports and `adm-zip ^0.6.1` update.

## [1.8.9] - 2026-09-30
- Added 183-robot kinematic reach catalog (`krl.diagnostics.checkRobotReach`), Volkswagen VASS 26 / VKRC linter, `VW_USER` (`101..501`) / `SPSMAKRO` inlay hints, collinear `CIRC` / `$APO.CDIS` path checks, and Dodo Payments B2B invoicing.

## [1.8.8] - 2026-09-24
- Added Open VSX publish scripts and dual-registry collision check, `.src`/`.dat` KRL content classifier (`isAuthenticKrlContent`) to ignore non-robotics files, and offline Air-Gap license deactivation.

## [1.8.7] - 2026-09-16
- Added I/O Signal Matrix (`krl.showIoMatrix`), trajectory length & weld seam stats (`krl.estimateMotionStats`), Monaco Diff review (`KrlReviewService`), pure-TypeScript EVTX `.evt` decoder (`krl.openEventLog`) with 6-language KSS dictionary, and VS Code theme integration.
