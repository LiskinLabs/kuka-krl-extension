# Feature Value Matrix — 124 commands

Ratings: 10 = daily field-critical, 7-9 = weekly/high value, 4-6 = occasional, 1-3 = back-office/marketing.

Verdicts: KEEP, STRENGTHEN, HIDE, MERGE, REMOVE, PORTAL.

## Summary

| Verdict | Count |
|---|---:|
| KEEP | 48 |
| STRENGTHEN | 11 |
| HIDE | 46 |
| MERGE | 7 |
| REMOVE | 9 |
| PORTAL | 3 |

## Full matrix

| # | Command | Title | Group | Score | Verdict | Rationale |
|---:|---|---|---|---:|---|---|
| 1 | `krl.validateWorkspace` | Check All Files | Diagnostics | 9 | **STRENGTHEN** | Core workspace audit; must be incremental and bounded (currently 84s on 200k lines). |
| 2 | `krl.foldAll` | Fold All | Authoring | 8 | **KEEP** | Daily FOLD navigation; native and fast. |
| 3 | `krl.unfoldAll` | Unfold All | Authoring | 8 | **KEEP** | Daily FOLD navigation; native and fast. |
| 4 | `krl.activateFileIcons` | Activate KRL File Icons (.src, .dat, .sub, .kfd) | UX | 7 | **KEEP** | Low-risk UX; helps distinguish .src/.dat/.sub. |
| 5 | `krl.cleanGitMetadata` | Clean WorkVisual Git Metadata | Authoring | 5 | **HIDE** | Niche cleanup; move to Code Cleanup submenu. |
| 6 | `krl.sortDeclarations` | Sort Declarations | Authoring | 8 | **KEEP** | High-value declaration hygiene with deterministic ordering. |
| 7 | `krl.insertFold` | Insert FOLD Region | Authoring | 7 | **KEEP** | FOLD authoring; keep with template validation. |
| 8 | `krl.refreshIOView` | Refresh I/O View | I/O | 8 | **KEEP** | Cheap refresh; keep. |
| 9 | `krl.cleanupUnusedVariables` | Clean Up Unused Variables [PRO] | Authoring | 8 | **STRENGTHEN** | High value, but must never touch vendor/tech-package files. |
| 10 | `krl.fixAllSafeIssuesInFile` | Fix All Safe KRL Issues in File (with Diff Review) [PRO] | Diagnostics | 9 | **STRENGTHEN** | Core auto-repair with diff review; add per-fix provenance and rollback. |
| 11 | `krl.launchVirtualController` | Launch Virtual Controller (VM) [PRO] | Virtual Controller | 5 | **HIDE** | Only useful when a VM is configured; hide under Virtual Controller. |
| 12 | `krl.checkVirtualControllerStatus` | Check Virtual Controller Status | Virtual Controller | 4 | **HIDE** | Diagnostic helper; hide. |
| 13 | `krl.deployToVirtualController` | Deploy Active Program to Virtual Controller [PRO] | Virtual Controller | 5 | **HIDE** | Niche; hide and require explicit target confirmation. |
| 14 | `krl.configureVirtualController` | Configure Virtual Controller Path... | Virtual Controller | 3 | **HIDE** | Setup-only; hide. |
| 15 | `krl.runDynamicAnalysis` | Run Dynamic Trajectory & Singularity Analysis [PRO] | Diagnostics | 8 | **HIDE** | Powerful but heavy; move to Advanced Analysis and make cancellable. |
| 16 | `krl.showCalculator` | KRL Frame Calculator | Utilities | 6 | **HIDE** | Occasional frame math; hide under Utilities. |
| 17 | `krl.renameSignal` | Rename Signal (Set Alias) | I/O | 7 | **KEEP** | Useful for alias cleanup; must be workspace-scoped and previewed. |
| 18 | `krl.openSnippetGenerator` | KRL Snippet & Motion Generator | Authoring | 6 | **HIDE** | Occasional; hide under Authoring. |
| 19 | `krl.generateReport` | Generate Acceptance Report [PRO] | Reports | 7 | **MERGE** | Consolidate with acceptance/setup report engines into one report pipeline. |
| 20 | `krl.showIoMatrix` | Visual I/O Signal Matrix & Overlap Detector [PRO] | I/O | 9 | **STRENGTHEN** | Core offline SCADA feature; fix performance and physical-channel mapping. |
| 21 | `krl.estimateMotionStats` | Trajectory Path Length & Motion Stats [PRO] | Motion | 9 | **KEEP** | Core trajectory review; keep. |
| 22 | `krl.openEventLog` | Decode & View KUKA Event Log (.evt) [PRO] | Diagnostics | 9 | **KEEP** | Core KSS log triage; keep. |
| 23 | `krl.openAllEventLogs` | Open All KUKA Event Logs (Unified Timeline) [PRO] | Diagnostics | 8 | **MERGE** | Merge into openEventLog with multi-file timeline. |
| 24 | `krl.toggleAutoSelectSymbol` | Toggle Smart Symbol Auto-Selection (Click/Right-Click) | UX | 6 | **HIDE** | Preference; move to Settings, not command palette. |
| 25 | `krl.openBackupZipExplorer` | Open & Inspect KRC Backup Archive (.zip) [PRO] | Backup | 9 | **KEEP** | Core read-only archive inspection; keep. |
| 26 | `krl.mountBackupZipAsProject` | Open KRC Backup .ZIP as Live Project (Auto-Sync to Archive) [PRO] | Backup | 10 | **STRENGTHEN** | Killer feature; must be crash-safe, locked, and ZIP64-aware. |
| 27 | `krl.syncAllToBackupZip` | Sync All Workspace Changes to Original Backup .ZIP [PRO] | Backup | 10 | **STRENGTHEN** | Killer feature; must be transactional and conflict-aware. |
| 28 | `krl.generateAcceptanceReport` | Generate Robot Acceptance Protocol (Abnahmeprotokoll) [PRO] | Reports | 9 | **MERGE** | High value for handover; merge with report generator and setup sheet. |
| 29 | `krl.showFlowchart` | Show Control Flow Graph (Flowchart) [PRO] | Diagnostics | 8 | **KEEP** | Call-tree/CFG is useful; keep and link to source lines. |
| 30 | `krl.activateLicense` | Activate Pro License | License | 6 | **HIDE** | Necessary but belongs in a single License submenu. |
| 31 | `krl.deactivateLicense` | Deactivate Pro License | License | 6 | **HIDE** | Necessary but belongs in a single License submenu. |
| 32 | `krl.checkLicenseStatus` | Check License Status | License | 6 | **HIDE** | Necessary but belongs in a single License submenu. |
| 33 | `krl.openCustomerPortal` | Open Customer Portal & Invoices (Dodo Payments) | License | 5 | **HIDE** | Support/sales; hide in License. |
| 34 | `krl.manageSubscription` | Manage Subscription / Support (Cancel / Refund / Invoices) | License | 5 | **HIDE** | Support/sales; hide in License. |
| 35 | `krl.startTrial` | Start 14-Day Pro Free Trial | License | 6 | **HIDE** | Necessary but hide in License. |
| 36 | `krl.requestCorporateInvoice` | Request Corporate Quote / Invoice (Angebot) | Sales | 2 | **PORTAL** | Back-office sales; move to web portal. Do not ship merchant API key. |
| 37 | `krl.downloadLatestInvoice` | Download Latest Dodo Corporate Invoice (PDF) | Sales | 2 | **PORTAL** | Back-office sales; move to web portal. |
| 38 | `krl.manageInvoices` | Corporate Invoices & Quotes | Sales | 2 | **PORTAL** | Back-office sales; move to web portal. |
| 39 | `krl.validateEkiXml` | Validate EthernetKRL (EKI) XML Schema [PRO] | I/O | 8 | **KEEP** | Core EKI integration check; keep. |
| 40 | `krl.generateEkiCode` | Generate EthernetKRL Communication Handler [PRO] | I/O | 7 | **HIDE** | Occasional generator; hide under I/O. |
| 41 | `krl.openControlCenter` | Open KUKA Control Center | UX | 7 | **STRENGTHEN** | Single entry point is fine; redesign from marketing dashboard to operator console. |
| 42 | `krl.compareKrcBackup` | Compare File & Point Deltas with KRC Backup Archive (.zip) [PRO] | Backup | 9 | **KEEP** | Core revision comparison; keep. |
| 43 | `krl.scaffoldKrcFiles` | Initialize Standard KSS 8.7 System Files | Authoring | 7 | **STRENGTHEN** | Useful, but templates must be clean-room and version-tagged. |
| 44 | `krl.sendSelectionToChat` | Send Selection to KUKA AI Copilot | Support | 4 | **HIDE** | Data-governance sensitive; opt-in only. |
| 45 | `krl.openTelegramChat` | Direct Engineering Support | Support | 4 | **HIDE** | Opt-in support channel; never auto-start. |
| 46 | `krl.exportBackupZip` | Export Project KRL Backup (.zip) | Backup | 7 | **KEEP** | Useful export; add manifest and checksum. |
| 47 | `krl.checkSupportStatus` | Check Support Gateway Status | Support | 3 | **HIDE** | Diagnostic; hide. |
| 48 | `krl.viewFileHistory` | View KRL File History & Compare Revisions [PRO] | Git | 6 | **HIDE** | Native Git/GitLens covers most; hide. |
| 49 | `krl.viewGitGraph` | Open KRL Revision Graph & Point Timeline [PRO] | Git | 6 | **HIDE** | Duplicate of GitLens; hide. |
| 50 | `krl.showLineBlameDetails` | Show KRL Line Git Blame Details [PRO] | Git | 5 | **HIDE** | Duplicate of GitLens; hide. |
| 51 | `krl.convertToIiqkaFold` | Convert Selection to iiQKA Motion Fold [PRO] | Authoring | 7 | **KEEP** | Useful for next-gen controllers; keep with compatibility guard. |
| 52 | `krl.convertLegacyToSpline` | Convert Legacy Motions to Modern Splines (KSS 8.6+ / 8.7) [PRO] | Authoring | 8 | **KEEP** | High-value modernization; keep with dry-run diff. |
| 53 | `krl.unwrapFold` | Unwrap / Strip FOLD Envelopes | Authoring | 7 | **KEEP** | Useful repair; keep. |
| 54 | `krl.insertCollisionGuard` | Insert CollisionGuard / Torque Envelope [PRO] | Safety | 7 | **KEEP** | Safety helper; keep with explicit warning. |
| 55 | `krl.insertSplineBlock` | Wrap in Modern SPLINE Block [PRO] | Authoring | 7 | **KEEP** | Useful; keep. |
| 56 | `krl.errorLens.toggle` | Error Lens: Toggle (Enable/Disable) | UX | 5 | **HIDE** | Native diagnostics already show problems; hide under UI. |
| 57 | `krl.errorLens.toggleInlineMessage` | Error Lens: Toggle Inline Message Text | UX | 4 | **HIDE** | Duplicate preference; hide. |
| 58 | `krl.errorLens.copyProblemMessage` | Error Lens: Copy Problem Message | UX | 4 | **MERGE** | Merge into a single Error Lens submenu. |
| 59 | `krl.errorLens.copyProblemCode` | Error Lens: Copy Problem Code | UX | 4 | **MERGE** | Merge into a single Error Lens submenu. |
| 60 | `krl.errorLens.searchForProblem` | Error Lens: Search Problem on Web | UX | 4 | **MERGE** | Merge into a single Error Lens submenu. |
| 61 | `krl.errorLens.disableLine` | Error Lens: Suppress Diagnostic on Current Line | UX | 5 | **HIDE** | Useful escape hatch; hide. |
| 62 | `krl.diffWithPrevious` | Compare Line with Previous Commit Revision (Diff) | Git | 5 | **HIDE** | Duplicate of Git; hide. |
| 63 | `krl.copyCommitMessage` | Copy Commit Message | Git | 3 | **REMOVE** | Trivial wrapper; remove. |
| 64 | `krl.toggleGitLensInlineBlame` | Toggle GitLens Inline Blame Annotations | Git | 3 | **REMOVE** | Duplicates GitLens setting; remove. |
| 65 | `krl.viewLineHistory` | View Selected Lines History (git log -L) | Git | 5 | **HIDE** | Duplicate of Git; hide. |
| 66 | `krl.compareTwoRevisions` | Compare Any Two Commit Revisions (Diff) | Git | 5 | **HIDE** | Duplicate of Git; hide. |
| 67 | `krl.sendToDeveloper` | Send to Developer… | Support | 4 | **HIDE** | Support bundle; opt-in and consent-gated. |
| 68 | `krl.switchLanguage` | Switch Interface Language | UX | 7 | **KEEP** | Keep. |
| 69 | `krl.review.accept` | Accept Change | Review | 7 | **KEEP** | Core review workflow. |
| 70 | `krl.review.acceptAll` | Accept All Changes in All Files | Review | 6 | **KEEP** | Keep with confirmation. |
| 71 | `krl.review.reject` | Reject Change | Review | 7 | **KEEP** | Core review workflow. |
| 72 | `krl.review.rejectAll` | Reject All Changes in All Files | Review | 6 | **KEEP** | Keep with confirmation. |
| 73 | `krl.review.showPanel` | Show All Changed Files (KRL Review) | Review | 7 | **KEEP** | Core review workflow. |
| 74 | `krl.safetyLens.toggle` | Toggle KRL Inline Safety Lens | Safety | 8 | **KEEP** | High-value inline safety; keep. |
| 75 | `krl.activateOfflineLicense` | Activate Air-Gapped Offline License | License | 6 | **HIDE** | Necessary for air-gap; hide in License. |
| 76 | `krl.importOfflineLicenseFile` | Import Offline License File (.lic) | License | 6 | **HIDE** | Necessary for air-gap; hide in License. |
| 77 | `krl.exportHardwareIdFile` | Export Machine Hardware ID Request File (.lic) | License | 6 | **HIDE** | Necessary for air-gap; hide in License. |
| 78 | `krl.copyMachineFingerprint` | Copy Machine Fingerprint (Hardware ID) | License | 5 | **HIDE** | Support helper; hide. |
| 79 | `krl.fleetExplorer.refresh` | Refresh KUKA Fleet Robot Explorer | Fleet | 7 | **KEEP** | Useful for multi-robot sites; keep. |
| 80 | `krl.promptVkrcPro` | Volkswagen KUKA Robot Controller (VKRC) Actions... | Sales | 2 | **REMOVE** | Upsell prompt; remove from field UI. |
| 81 | `krl.checkVkrcStatus` | Check VKRC / VASS Automotive Environment Status [PRO] | Automotive | 6 | **HIDE** | Niche VASS check; hide under Automotive. |
| 82 | `krl.viewRobotImage` | View KUKA Robot Model Image (WorkVisual) | Donor Integration | 3 | **REMOVE** | Reads third-party installation assets; replace with original Liskin Labs model or remove. |
| 83 | `krl.configureRobotImageCatalogPath` | Configure KUKA WorkVisual Path... | Donor Integration | 2 | **REMOVE** | Third-party path coupling; remove with donor feature. |
| 84 | `krl.live.connect` | Connect to Live KRC Controller [PRO] | Live Controller | 10 | **STRENGTHEN** | Core online bridge; add transport abstraction and read-only guarantee. |
| 85 | `krl.live.disconnect` | Disconnect Live KRC Controller [PRO] | Live Controller | 9 | **KEEP** | Core. |
| 86 | `krl.live.fetchBackup` | Autonomous Hot Backup from KRC (.zip) [PRO] | Live Controller | 10 | **STRENGTHEN** | Core hot backup; verify archive authenticity and avoid TLS bypass. |
| 87 | `krl.live.openDashboard` | Open Live KRC Controller Dashboard [PRO] | Live Controller | 10 | **STRENGTHEN** | Core SCADA; split webview assets and fix CSP. |
| 88 | `krl.mirrorTrajectory` | Mirror Trajectory & Coordinates (6D Kinematics) [PRO] | Motion | 8 | **KEEP** | High-value geometry; keep with preview. |
| 89 | `krl.batchShiftPoints` | Batch Shift Points (Tool/Base/Vector) [PRO] | Motion | 9 | **KEEP** | High-value bulk edit; keep with dry-run diff. |
| 90 | `krl.reverseTrajectory` | Reverse Motion Trajectory (Path Inversion) [PRO] | Motion | 8 | **KEEP** | High-value; keep with preview. |
| 91 | `krl.renumberPoints` | Renumber Points & Synchronize .dat [PRO] | Motion | 9 | **KEEP** | High-value data integrity; keep. |
| 92 | `krl.toolBaseOverview` | Tool & Base Coordinate Overview (TOOL/BASE_DATA) [PRO] | Motion | 9 | **KEEP** | Core commissioning reference; keep. |
| 93 | `krl.splitProgram` | Split Large CAM Program into Subprograms [PRO] | CAM | 8 | **KEEP** | Useful for large CAM programs; keep. |
| 94 | `krl.linToCircArcFitting` | LIN → CIRC 3D Arc Fitting (Chordal Tolerance) [PRO] | CAM | 7 | **HIDE** | Specialized; hide under CAM. |
| 95 | `krl.radiusCompensation` | 2D Contour Tool Radius Compensation (G41/G42) [PRO] | CAM | 7 | **HIDE** | Specialized; hide under CAM. |
| 96 | `krl.adjustVelocities` | Batch Scale & Cap Program Velocities (.src/.dat) [PRO] | CAM | 8 | **HIDE** | Useful but risky; hide under CAM with preview. |
| 97 | `krl.editStatusTurn` | Visual Status (S) & Turn (T) Bitmask Editor [PRO] | Motion | 8 | **KEEP** | Core S/T editing; keep. |
| 98 | `krl.arrayAssistant` | KRL Array Assistant (1D/2D/3D Generator) [PRO] | Authoring | 6 | **HIDE** | Occasional; hide under Authoring. |
| 99 | `krl.generateSetupSheet` | Generate Robot Setup Sheet (Rüstplan) [PRO] | Reports | 7 | **MERGE** | Merge into report pipeline. |
| 100 | `krl.inspectWorkcellLayout` | Inspect KUKA.Sim / VCMX Simulation Workcell (.vcmx / layout.rsc) [PRO] | Donor Integration | 4 | **REMOVE** | Proprietary workcell format/donor coupling; remove or replace with generic package inspector. |
| 101 | `krl.validateWorkcellSimulation` | Validate & Auto-Repair KUKA.Sim VCMX Simulation (VCMX001-VCMX004) [PRO] | Donor Integration | 4 | **REMOVE** | Proprietary format; remove unless clean-room spec exists. |
| 102 | `krl.exportWorkcellToKrl` | Export KUKA.Sim VCMX Trajectories to KUKA KRL (.src/.dat) [PRO] | Donor Integration | 4 | **REMOVE** | Proprietary format; remove unless clean-room spec exists. |
| 103 | `krl.validateRsiXml` | Validate KUKA.RobotSensorInterface (RSI) XML Configuration [PRO] | I/O | 8 | **KEEP** | Core RSI integration; keep. |
| 104 | `krl.generateRsiCode` | Generate KUKA.RSI 4ms Real-Time KRL Driver & XML [PRO] | I/O | 7 | **HIDE** | Occasional generator; hide under I/O. |
| 105 | `krl.importGcodeToKrl` | Import CAM CNC G-Code (.nc/.gcode) or Vector SVG (.svg) to KRL [PRO] | CAM | 6 | **HIDE** | Adjacent CAM feature; hide under CAM. |
| 106 | `krl.generateVisionCalibration` | Generate 2D/3D Vision Hand-Eye Calibration Grid (9-Pose Pyramid) [PRO] | Vision | 5 | **HIDE** | Specialized; hide under Vision. |
| 107 | `krl.exportPlcTags` | Export PLC Fieldbus Tags (Siemens TIA Portal XML / TwinCAT 3 GVL / CSV) [PRO] | I/O | 6 | **HIDE** | Adjacent PLC feature; hide under I/O. |
| 108 | `krl.inspectFieldbusTopology` | Inspect WorkVisual (.wvs) Bus Topology & KOP Catalogs [PRO] | Donor Integration | 4 | **REMOVE** | Third-party project format; remove or replace with generic fieldbus inspector. |
| 109 | `krl.syncPointsToDat` | Auto-Sync Missing Points & Inline Forms to .dat [PRO] | Data Integrity | 9 | **KEEP** | Core .src/.dat synchronization; keep with transactional writes. |
| 110 | `krl.mcp.copyConfig` | Copy MCP Configuration (Cursor, Claude, Antigravity) | AI/Integration | 5 | **HIDE** | Developer integration; hide under Integrations and pin the MCP package. |
| 111 | `krl.mcp.status` | Show MCP Bridge Status | AI/Integration | 4 | **HIDE** | Diagnostic; hide. |
| 112 | `krl.openPointTableEditor` | Open KRL Point Table & FK/IK Live Editor (Tool/Base Recalculation) [PRO] | Motion | 9 | **KEEP** | Core point table and FK/IK; keep. |
| 113 | `krl.toggleProtectFolds` | Toggle Protect Folds Mode (Lock ;FOLD Interior) | Authoring | 8 | **KEEP** | Prevents accidental FOLD damage; keep. |
| 114 | `krl.smartDuplicateMotionFold` | Smart Duplicate Motion Fold (Auto-Create New Point in .dat) [PRO] | Motion | 9 | **KEEP** | Core authoring accelerator; keep with .dat sync. |
| 115 | `krl.openKfdCommandDialog` | Insert / Edit KFD Inline Command Form (KRL Command Catalog) [PRO] | Authoring | 7 | **HIDE** | Occasional KFD form; hide under Authoring. |
| 116 | `krl.insertPointOnPath` | Insert Point on Path at Distance (mm / %, LIN & CIRC SLERP) [PRO] | Motion | 8 | **KEEP** | High-value path editing; keep. |
| 117 | `krl.analyzePointDeviations` | Analyze Point Deviation from Neighbours (Seam Jitter & Deflection) [PRO] | Motion | 8 | **KEEP** | High-value seam analysis; keep. |
| 118 | `krl.calibrateBaseNPointSvd` | Calibrate Base from N Reference Points (Laser Tracker SVD Solver) [PRO] | Motion | 8 | **KEEP** | High-value calibration; keep with uncertainty output. |
| 119 | `krl.convertKrcVkrc` | Convert Program KRC <-> Volkswagen VKRC (Folge / UP + FK) [PRO] | Automotive | 8 | **KEEP** | Core VASS conversion; keep with diff preview. |
| 120 | `krl.semanticInterlockDiff` | Compare Backup Interlock Zones (mm Path Length) & Tech Points [PRO] | Backup | 9 | **KEEP** | High-value safety diff; keep. |
| 121 | `krl.resolveDataIntegrity3Way` | Synchronize 3-Way Motion Data Integrity (Fold <-> .DAT) [PRO] | Data Integrity | 9 | **KEEP** | Core 3-way sync; keep with conflict UI. |
| 122 | `krl.vkrcIndustrialSuite` | Volkswagen VKRC / VASS6 Industrial Automation Suite (WPS, Sammelmerker, Longtext, Controller Data Audit) [PRO] | Automotive | 8 | **KEEP** | Core VASS suite; keep. |
| 123 | `krl.checkForUpdates` | Check for Updates | UX | 7 | **KEEP** | Keep; verify manifest signature. |
| 124 | `krl.setOrganization` | Set Organization | Privacy | 5 | **HIDE** | Opt-in organization identity; settings-only, never a palette action. |
