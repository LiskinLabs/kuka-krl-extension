# Liskin Labs | KRL Engineering Toolkit - Product Roadmap

> Planning document. This file is not included in the VSIX package. Any public distribution is a separately generated, sanitized copy.
>
> Release/version assignment is intentionally omitted. The roadmap is capability-driven: items are ordered by user impact, engineering effort, and safety risk, not by a release number.

---

## 1. Purpose

KRL Engineering Toolkit already covers the offline engineering loop: KRL language server, static safety diagnostics, archive inspection, `.wvs`/`.vcmx` analysis, EKI/RSI tooling, live read-only telemetry, and acceptance reporting.

The next product step is not "more commands". It is a **safe controller write path**:

1. prove that the target controller and the source project are compatible;
2. prove that the change is understood before anything is written;
3. create a verified backup and a rollback point;
4. stage, upload, verify, compile, and only then activate;
5. never write safety configuration, never start motion, never hide uncertainty.

This roadmap also captures the offline audit capabilities that make the write path trustworthy: restore preflight, safety checksum consistency, option-package dependency audit, EKI/RSI contracts, SafeOperation inspection, machine/RDC passport, I/O reconciliation, multi-robot contracts, and KRCDiag triage.

---

## 2. Current Shipped Baseline

### Live Controller Telemetry, Discovery & Security
- Native Node.js/TypeScript Ethernet clients for KSS 8.x WCF OnlineServices, iiQKA.OS2 gRPC/TLS, KUKAVARPROXY/C3Bridge, and read-only OPC UA probe.
- Zero-config local and cross-subnet discovery; per-host credentials in VS Code `SecretStorage`; no hardcoded controller IPs or default passwords.
- 4,096-pin I/O inspector, `KrcIoSignals.xml` filtering, `UserTexts.kxr` labels, Watch sparklines, SmartPAD messages, Health tab, and iiQKA.OS2 Compile Gate.

### Compiler-Verified KRL Diagnostics & Bidirectional Migration
- Multi-controller parity across KSS 5.4-8.7, VSS/VKRC 8.3-8.7, and iiQKA.OS2 9.0-9.3, verified against live OfficeLite and iiQKA compilers.
- Approximation matrix, `SPLINE ... ENDSPLINE`, `TIME_BLOCK`, `CONST_VEL`, `STOP WHEN PATH`, `DRYRUN ... ENDDRYRUN`, `BRAKE`/`BRAKE FF`/`RESUME`, and `TRIGGER WHEN DISTANCE/PATH`.
- Analytical wrist singularity checks, robot reach profiles, system-variable guards, `SPS.SUB` diagnostics, deterministic safe auto-repair, and unused-variable cleanup.

### Zero-Unpack Archives, Workcell Simulation & PLC Export
- In-memory `.zip`/`.ibz`/`KRCDiag` workspace mount, 6D `E6POS` point delta diffing, batch frame shift/mirror, and offline `.evt`/`krc.log` decoding.
- `.wvs` fieldbus topology and KOP catalog inspection; `.vcmx` layout/deadlock validation; PLC tag export.
- `KUKA.RSI`/`iiQKA.RSI 6.x` and `iiQKA.EthernetKRL 6.x` XML/KRL tooling; CAM G-Code/SVG import; vision hand-eye calibration; ISO 10218 acceptance reports.

---

## 3. Product Gaps

| Area | Already covered | Gap to close |
|---|---|---|
| Controller write path | Read-only live telemetry, compile gate, archive fetch | No preflight-gated deploy, staging, hash verification, rollback, or activation policy |
| Restore safety | Archive mount and diff | No target-KSS/option compatibility gate; no restore-risk report |
| Safety configuration | Presence/CRC string in acceptance report | No parser for KSS 8.x safety XML or iiQKA safety YAML/`SCTLCRC.IMG`; no safety delta |
| Option packages | Package list in reports and live WCF query | No dependency graph, KSS/iiQKA compatibility check, or baseline drift |
| EKI / RSI | XML validators and code generation | No cross-check of XML elements/types/ports against actual KRL calls |
| Backup audit | Archive explorer, point diff, event logs | No completeness score, machine/RDC passport, or fleet baseline |
| Machine data | Identity extraction for reports | No `$machine.dat`/`$robcor.dat` drift or calibration/mastering passport |
| I/O | I/O matrix and live signal reading | No three-way reconciliation of `$config.dat`, `$machine.dat`, `KrcIoSignals.xml`, and `.wvs` |
| Tech packages | ILF snippets and `;FOLD` sync | No numeric range validation or `.dat` configuration audit |
| Local Execution (`F5`) | AST safety validation, VM bridge, external 3D web twin (`simulation-3d`) | No native VS Code DAP step debugger (`F5`), dual-interpreter `SPS.SUB`+Robot tick scheduler, or live `Vorlauf`/`Hauptlauf` gutter simulation |
| LSP Diagnostics & UX | Syntax, safety, reach, advance-run & I/O inlay hints | Missing call-site arity check, `FOR` counter `INT` check, non-`CHAR` whole-array check, `S`/`T` bit decode in hover, and smart `.dat` type inference QuickFix |
| Multi-robot | Fleet explorer, controller scope, interlock diff | No RoboTeam `PROGSYNC`/`SYNC` contract, `$COOP_KRC` audit, or cross-controller handshake matrix |
| Diagnostics | Unified event timeline | No first-fault/cascade triage for `KRCDiag` |
| Fleet | Per-robot navigation | No cross-backup baseline, outlier detection, or Git master-vs-robot drift matrix (`Ahead/Behind/Modified`) |
| Git & CI/CD | VS Code GitLens, `&REL` cleaner, 6D point diff | No headless CLI (`krl-cli`) for GitHub Actions/PR SARIF gates, no `.dat` runtime-noise filter, no semantic 3-way merge (SmartPAD points vs Git logic), no WorkVisual-safe shared library sync |
| KRC4 Deploy & Backup | iiQKA gRPC SPOC + compile gate, SMB R1 copy | No KRC4 `D:\Transfer` / `DirLoader` staging profile, no WorkOnline repo / `wvsr.exe` bridge, no automatic pre-deploy full controller backup |
| Commissioning Guards | Network discovery, MADA identity extraction, ILF sync | No reserved-subnet guard (`172.16/17`, `192.168.0`), no wrong-MADA gravity-drop guard, no `*_OLD.DAT` in `MADA/` clutter check, no shared `FDAT` or `SLIN`/`SCIRC` A4/A6 windup check |

---

## 4. Strategic Theme: Safe Controller Write Path

### 4.1 Principles

1. **Read-only by default.** Write capability is opt-in per session and per target.
2. **Preflight before transport.** No upload starts until identity, version, options, safety, diagnostics, and backup checks pass.
3. **Stage before activate.** Files are uploaded to a staging area, hashed, and verified before any active project file is replaced.
4. **No safety-config writes.** Safety configuration changes remain a vendor-tool and safety-acceptance responsibility.
5. **No motion.** The write path never starts a program, never enables drives, and never issues motion commands.
6. **Evidence, not optimism.** Every gate returns `PASS`, `WARN`, or `UNKNOWN`; a missing file is never treated as `PASS`.
7. **Rollback is part of the feature.** A deploy without a tested rollback path is not a deploy.

### 4.2 Preflight Gates

#### Gate A - Target identity and state
- Controller reachable over the selected transport.
- Robot model, controller generation, serial/instance identity, KSS/iiQKA version, active project/instance.
- Operating mode is T1 or T2; robot is stopped; no active program; drives state is known.
- Controller time and timezone are readable; clock skew is reported if it can invalidate logs.
- Credentials come from `SecretStorage`; no default or embedded credentials.

#### Gate B - Source integrity
- Workspace is trusted.
- `krl.validateWorkspace` has no unresolved errors; warnings are explicitly acknowledged.
- No UTF-8 BOM on iiQKA targets; encoding round-trip is verified.
- Companion `.dat` files are synchronized; `;FOLD`/`;ENDFOLD` and `;Params` are consistent.
- No motion inside `DRYRUN`; no missing `BRAKE` before `RESUME`; no advance-run-breaking statements inside blending where prohibited.
- Target KSS/iiQKA profile is explicitly selected; no `auto` target for write operations.

#### Gate C - Compatibility
- Source KSS/iiQKA version matches the target, or a reviewed migration is explicitly selected.
- Installed option packages satisfy the project requirements and package-to-package dependencies.
- Required tech packages (`SafeOperation`, `GripperSpotTech`, `ServoGun`, `ArcTech`, `GlueTech`, `RSI`, `EKI`, etc.) are present with compatible versions.
- No unsupported option or version combination is silently accepted.

#### Gate D - Safety
- Safety configuration is read and summarized, never edited.
- Safety checksum/ID is recorded before deployment.
- If the deployment would change safety-relevant files, deployment is blocked.
- If the safety checksum/ID differs from the expected baseline, deployment is blocked until reviewed.
- PROFIsafe `F_iPar_CRC` / safety ID mismatch is reported as a hard block when the controller is connected to a higher-level safety controller.

#### Gate E - Diff and impact
- File-level diff: added, modified, deleted, renamed.
- Semantic diff: points, tool/base, payload, I/O declarations, option packages, safety artifacts, machine data.
- Changed files are classified as `application`, `configuration`, `machine data`, `safety`, `vendor`, or `unknown`.
- `safety`, `machine data`, and `vendor` changes require explicit review; `safety` is blocked for write.

#### Gate F - Backup and rollback
- Create a controller backup before any write: KSS `All` archive or iiQKA instance backup.
- Record backup path, size, SHA-256, timestamp, target identity, and KSS/iiQKA version.
- Verify the backup is readable and contains the expected critical paths.
- Prepare a rollback plan and verify that the backup can be restored by the vendor tool or by the documented procedure.

### 4.3 Write Modes

| Mode | What it does | Default |
|---|---|---|
| `read-only` | No write; audit and diff only | Yes |
| `stage-only` | Upload to a controller staging directory; no active file replacement | Recommended first write mode |
| `deploy-program` | Replace application program files only (`R1/Program` on KSS, equivalent on iiQKA) | After stage-only is proven |
| `deploy-config` | Replace approved configuration files with diff and backup | Restricted; explicit review |
| `deploy-project` | Deploy a full vendor project/instance | Out of scope initially; vendor tool remains authoritative |
| `rollback` | Restore the verified backup and re-run health checks | Always available |

**KSS 8.x path convention:** use controller-relative paths such as `KRC:\R1\Program`, `KRC:\R1\System`, and `KRC:\STEU\Mada`. Do not assume Windows absolute paths are writable or portable. Use the target compile/syntax check where the controller exposes it; otherwise require offline diagnostics plus a documented SmartPAD verification step.

**iiQKA.OS2 convention:** use the instance file system and gRPC FileHandling; stage into a dedicated incoming directory; verify hashes; run Compile Gate before activation.

### 4.4 Hard Blocks

The write path must refuse to continue when any of the following is true:

- safety configuration would change;
- KSS/iiQKA version mismatch without an approved migration;
- option package dependency conflict or missing required package;
- no verified backup;
- untrusted workspace;
- unresolved compiler/diagnostic errors;
- active program, drives enabled, or robot not stopped;
- operating mode is not T1/T2;
- safety ID/checksum mismatch;
- partial/stale upload or hash mismatch;
- network instability during a write;
- user has not explicitly confirmed the final activation step.

### 4.5 Activation and Rollback

1. Upload to staging.
2. Verify SHA-256 of every uploaded file.
3. Run the target compile/syntax gate where supported; for KSS 8.x, use the available controller check or the documented offline-plus-SmartPAD verification path.
4. Show a final diff and impact summary.
5. Require explicit confirmation with the target identity and version in the prompt.
6. Activate only the approved files.
7. Re-run health checks and compile gate.
8. If any post-check fails, offer rollback immediately.
9. Record a deployment manifest: target, source, versions, options, safety ID, file hashes, gate results, timestamps, operator confirmation.

### 4.6 Verification Matrix

| Layer | Required coverage |
|---|---|
| Unit | Preflight state machine, path classification, hash verification, rollback planner, tri-state gate results |
| Integration | Synthetic KSS 8.x and iiQKA archives; option dependency fixtures; safety checksum fixtures |
| E2E | Stage-only upload, hash verification, compile gate, activation prompt, rollback |
| Live lab | OfficeLite KSS 8.6.2, KR C5 KSS 8.7, iiQKA.OS2 9.2.3 and 9.3.4 |
| Failure injection | Network drop, partial upload, hash mismatch, compile error, stale backup, wrong target, safety mismatch |
| Safety | No write to safety artifacts; no motion; no program start; no credential defaults |

### 4.7 Definition of Done

- `read-only` remains the default for every new target.
- Every write operation has a preflight report with `PASS/WARN/UNKNOWN` and a linked evidence record.
- Every write operation has a verified backup and a tested rollback path.
- No safety-configuration file is ever written by the toolkit.
- No program is started and no motion command is issued by the toolkit.
- Compile Gate passes before activation.
- Deployment manifest is generated and retained locally.
- The feature is demonstrated on lab controllers only; production use requires the documented change-control procedure.

---

## 5. Engineering Backlog

### 5.1 Quick Wins

#### 1. Restore Preflight & KSS Version Lock `[PRO]`

**Problem.** Engineers restore an archive to a controller with a different KSS/option version. KUKA documents that this can make the controller inoperable.

**Evidence.** `PB14656` p.360 (KSS 8.7): only archives from the same KSS version; tech-package version mismatch produces an error. `PB25686` p.29 (iiQKA.Recovery 1.0): 9.3+ images are only compatible with 9.3+. `PB27330` p.295 (iiQKA.OS2 9.2): record and compare the safety ID before/after restore.

**Deliverable.** `krl.auditRestoreReadiness` and an archive-explorer badge: source KSS/iiQKA, target KSS/iiQKA, option versions, critical paths, safety ID, restore risk. Free: version-mismatch warning. Pro: full report and evidence export.

**Modules.** Client: `krcArchiveExplorer.ts`, new `restorePreflight.ts`. Server: `archivePassport.ts`, `kssVersionProfile.ts`, `kssSystemFiles.ts`. Tests: `test_archive_passport.js`, new `test_restore_preflight.js`.

**Risks.** Incomplete `am.ini`; patch/build differences; KRC vs iiQKA layout. Never say "restore forbidden"; say "version mismatch risk" and show evidence.

**Verification.** Unit: synthetic 8.6-to-8.7, 9.2-to-9.3, missing `Version.ini`. Integration: real backups. E2E: archive explorer. Live: read-only `Info.xml`/`Instance.info`.

**Dependencies.** Archive passport, KSS profiles.

#### 2. Safety Checksum Consistency `[PRO]`

**Problem.** `SCTLCRC`/safety configuration/PLC `F_iPar_CRC` can diverge. The controller responds with safety stop 1 and a checksum comparison error. Current reporting only shows a CRC string.

**Evidence.** `PB14656` p.246 (KSS 8.7): `SCTLCRC.xml` in `C:\KRC\ROBOTER\Config\User\Common`; `EXP_SCTLCRC.xml` in `C:\KRC\ROBOTER\LOG\Safety`. `PB14715` p.70 (KSS 8.7): PLC compares `F_iPar_CRC`; mismatch causes safety stop 1 and PROFINET alarm `0x004B`. `PB27330` p.295 (iiQKA.OS2 9.2): safety ID before/after restore.

**Deliverable.** `krl.auditSafetyChecksum`: KSS 8.x `SCTLCRC.xml` / `EXP_SCTLCRC.xml` / exported safety XML; iiQKA `SCTLCRC.IMG` binary container / `safety_configuration.yml` header `SafetyId`/`Checksum` / `SafeMaDaBusTopology.xml` CRC / optional `.wvs` F-parameter. Status `PASS/WARN/UNKNOWN`; no false `FAIL`.

**Modules.** Client: `acceptanceReport.ts`, new `safetyChecksumAudit.ts`. Server: `fieldbusTopologyParser.ts`, `archivePassport.ts`. Tests: acceptance/diff tests plus new unit.

**Risks.** iiQKA `SCTLCRC.IMG` is binary and references `SAFEDEV.SAF`/`SCTLPARA.SAF`; exact layout requires reverse engineering and controller validation. The YAML header `SafetyId`/`Checksum` can be `0` in default or simulated configurations, so it cannot be the only source. `.wvs` may not contain F-parameters. A changed-but-not-downloaded safety configuration must be `WARN`, not `FAIL`.

**Verification.** Unit: CRC/format variants. Integration: KSS 8.x with SafeOperation and iiQKA 9.2/9.3. E2E: report. Live: read-only diagnostic monitor if available.

**Dependencies.** Safety parser, `.wvs` parser.

#### 3. Option Package Dependency Audit `[PRO]`

**Problem.** Installed packages may be incompatible with KSS/iiQKA or with each other. Existing reports list packages but do not build a dependency graph.

**Evidence.** `PB11797` p.17: `KrcSetup/Version.ini` and `Common/Dependencies`. `PB11797` pp.30-32: supported/not-supported KSS/VSS versions and KOP dependencies. `PB11487` p.81: installation checks compatibility and dependencies. `PB14656` p.360: tech-package version mismatch on restore.

**Deliverable.** `krl.auditOptionPackages`: package/version, supported KSS/iiQKA, dependencies, missing/extra/conflicting packages, baseline drift. Sources: `TP/*/KRCSetup/Version.ini`, `am.ini [TechPacks]`, live `OptionPackage/GetOptions`.

**Implementation note.** `Version.ini` exposes `Option`, `Version`, `SupportedKrcVersions`, `NotSupportedKrcVersions`, `SupportedKssVersions`, `NotSupportedKssVersions`, `SupportedVssVersions`, `NotSupportedVssVersions`, and `Dependency1..5`. `$option.dat` is a KRL data file with option flags, not an installed-package inventory; do not parse it as a package list.

**Modules.** Client: `reportGenerator.ts`, new `optionPackageAudit.ts`. Server: `kssVersionProfile.ts`, `archivePassport.ts`. Tests: real-backup QA tests plus new unit.

**Risks.** `Version.ini` format variants; `[TechPacks]` may be incomplete; KOP metadata may be absent. Unknown compatibility must be `UNKNOWN`.

**Verification.** Unit: synthetic `Version.ini`. Integration: real backups. E2E: panel. Live: compare with `OptionPackage/GetOptions`.

**Dependencies.** Archive passport, live option query.

#### 4. Backup Completeness Score `[FREE/PRO]`

**Problem.** A partial archive (`Applications`, `System data`, `Log data`, `KRCDiag`) can look like a full backup while missing `RDC`, `STEU/Mada`, `TP`, or `Config/User`.

**Evidence.** `PB14657` p.208 (KSS 8.7): system data includes `R1/Mada`, `R1/System`, `R1/TP`, `STEU/Mada`, `Config/User`, `RDC`; log data includes `C:\KRC\Roboter\log`. `PB14656` p.358: archive types and `KrcDiag` behavior. `PB14656` p.360: restore compatibility.

**Deliverable.** `krl.auditBackupCompleteness`: score 0-100, archive type, missing critical items, restore-risk summary. Free: type and missing paths. Pro: full score, restore risk, evidence export.

**Modules.** Client: `krcArchiveExplorer.ts`, `krcBackupDiff.ts`. Server: `archivePassport.ts`, `kssSystemFiles.ts`. Tests: archive explorer tests plus new unit.

**Risks.** Path variants (`KRC/R1` vs `ROBOTER/KRC/R1` vs `Files/...`); iiQKA layout differs; a partial archive may be intentional.

**Verification.** Unit: archive types. Integration: real backups. E2E: badge. Live: backup metadata.

**Dependencies.** Controller scope resolver.

#### 5. KSS-to-iiQKA System File Guard `[PRO]`

**Problem.** During KSS 8.x to iiQKA.OS2 migration, engineers copy `$machine.dat`, `$robcor.dat`, `$option.dat`, `$custom.dat`, or `R1/System` from the old project. KUKA forbids replacing these files.

**Evidence.** `SS9705` p.12: system files include `R1/System`, `System/bas.src`, `MADA/$machine.dat`, `MADA/$robcor.dat`, `STEU/MADA/$machine.dat`, `STEU/MADA/$option.dat`, `STEU/MADA/$custom.dat`; changes must be transferred individually.

**Deliverable.** Preflight in `krl.convertToIiqkaFold` / new `krl.auditIiqkaMigration`: mark protected system files read-only in the migration workspace, show a manual-transfer checklist, never auto-copy them.

**Modules.** Client: `kssMigration.ts`, `controlCenter.ts`. Server: `kssMigrationEngine.ts`, `kssSystemFiles.ts`. Tests: migration engine tests.

**Risks.** `R1/System` includes `$config.dat` user globals; a blanket block is too coarse. Separate `USER GLOBALS` from system declarations.

**Verification.** Unit: migration fixture. Integration: demo workspace. E2E: dry-run migration.

**Dependencies.** Migration engine.

#### 6. Tech Inline Form Bounds Linter `[PRO]`

**Problem.** `;FOLD` ILF parameters can exceed documented ranges: gun 1-5, tool 1-16, base 1-32, wait 0-10 s, distance +/-2000 mm, delay +/-1000 ms, PRESPOT -1000-0 ms, timer 1-65535, pressure 1-9.9.

**Evidence.** `PB13252` pp.31-39 (KSS 8.7): Gripper SET wait `0.0-10.0 s`; SYN SET distance `-2,000-+2,000 mm`, delay `-1000-1000 ms`; SPOT gun `1-5`; PRESPOT `-1000-0 ms`; timer `1-65535`; pressure `1-9.9`; tool `[1]-[16]`, base `[1]-[32]`.

**Deliverable.** Diagnostic `krl-ilf-param-range` with quick fix. Check literal values only; variables/expressions are `UNKNOWN`.

**Modules.** Server: `kssIlfCatalog.ts`, `industrialSafetyLinter.ts`, `diagnostics.ts`. Client: `reportGenerator.ts`. Tests: table-driven unit.

**Risks.** Package/version-specific ranges; false positives on variables. Use a tech-package/version catalog.

**Verification.** Unit: PB13252 table. Integration: demo `.src`. E2E: Problems panel. Live: compile gate optional.

**Dependencies.** ILF catalog, parser.

### 5.2 Core

#### 7. EKI Contract Linter `[PRO]`

**Problem.** EKI XML and KRL calls drift: wrong tag/type, missing `EKI_Open`, buffer too small. The controller raises `EKI00020`, `EKI00016`, `EKI00010`, or `EKI02048`, up to a path-maintaining E-stop.

**Evidence.** `PB12988` pp.92-95 (KSS 8.7): `EKI00020` type mismatch. `PB12988` p.71: `EKI00010` missing `EKI_Open`. `PB12988` pp.110-111: `EKI02048` buffer limit, default `16384`, max `65534`; server timeout. `PB12988` p.101: `EKI00027` wrong IP/port; directory `C:\KRC\ROBOTER\Config\User\Common\EthernetKRL`.

**Deliverable.** Workspace diagnostic `krl-eki-contract`: channel/XML element/KRL access function/type/status matrix. Literal names only; dynamic names are `UNKNOWN`.

**Modules.** Server: `ekiValidator.ts`, `diagnostics.ts`. Client: `ekiValidator.ts`. Tests: EKI 6.x parity tests plus new unit.

**Risks.** Dynamic channel names, macros, EKI 6.x differences, XML outside workspace. Avoid false positives on indirect calls.

**Verification.** Unit: XML/KRL pairs. Integration: demo EKI. E2E: Problems. Live: read-only XML plus compile gate.

**Dependencies.** XML reader, workspace resolver.

#### 8. RSI Contract Linter `[PRO]`

**Problem.** RSI XML `SEND/RECEIVE` element names/types/`INDX` must match `RSI_CREATE`/`RSI_Set*`/`RSI_Get*`; `ONLYSEND`, `SENTYPE`, and port must be consistent.

**Evidence.** `PB13326` pp.59-62 (KSS 8.7): XML structure, `IP_NUMBER`, `PORT 1-65534`, `SENTYPE`, `ONLYSEND`; `INDX 1-64` must be consecutive; types `BOOL/DOUBLE/LONG`. `PB13326` p.95: default port `59152`; do not use an occupied service. `PB13326` pp.110-112: RSI monitor and LOG file.

**Deliverable.** `krl-rsi-contract`: element/access-function match, `INDX` continuity, `ONLYSEND`, port conflicts with EKI/other RSI, `SENTYPE` match. Channel/port matrix.

**Modules.** Server: `rsiValidator.ts`, `diagnostics.ts`. Client: `rsiSuite.ts`. Tests: RSI 5/6 fixtures.

**Risks.** RSI 5.0 vs 6.x API differences; dynamic contexts; schema variants.

**Verification.** Unit: RSI 5/6 fixtures. Integration: demo. E2E. Live: read-only compile gate.

**Dependencies.** RSI validator, EKI port registry.

#### 9. Machine/RDC Passport and Drift `[PRO]`

**Problem.** Robot identity and calibration data are spread across `am.ini`, `$machine.dat`, `$robcor.dat`, `RobotInfo.xml`, and MAM/CAL/PID. There is no unified passport or backup delta.

**Evidence.** `PB19967` p.86 (KSS 8.7): `$INDIVIDUAL_MAMES`; mastering offset is stored on the RDC as `<serial>.MAM`. `PB19967` p.157: `$ROBTRAFO` must match `$TRAFONAME[]`; `$ROBRUNTIME` is the operating-hours meter. `PB14656` pp.121-123: PID/MAM/CAL and RDC transfer. `PB14656` pp.177-185: reference mastering/MEMD. `PB14570` p.168: brake test cycle 46 h, monitoring time 2 h.

**Deliverable.** `krl.robotPassport`: model, serial, KSS, RDC serial, MAM/CAL/PID presence, `$ROBRUNTIME`, `$TRAFONAME`/`$ROBNAME` consistency, last mastering activity, brake-test due estimate. Compare two backups.

**Modules.** Client: `reportGenerator.ts`, `acceptanceReport.ts`. Server: `archivePassport.ts`, `krcBackupDiff.ts`. Tests: real customer backup audit plus new unit.

**Risks.** MAM/CAL are binary; history may be absent; timestamps/timezones; false precision. Use presence/hash and documented fields; unknown values stay `UNKNOWN`.

**Verification.** Unit: real RDC files. Integration. E2E. Live: read-only `$ROBTRAFO`/`$ROBRUNTIME`.

**Dependencies.** RDC parser, archive passport.

#### 10. Sanitized Backup Export `[PRO]`

**Problem.** Sharing a backup with support or a forum leaks serial numbers, plant/line names, IP addresses, robot names, and customer comments. Archive mount is read-only, but there is no sanitization.

**Evidence.** `PB14657` p.208: what is archived. `PB14657` p.211: `KRCDiag` includes a SmartPAD screenshot. `PB19967` p.157: `$ROBTRAFO`/`$TRAFONAME` identity. `am.ini` identity fields are already parsed by the toolkit.

**Deliverable.** `krl.exportSanitizedBackup`: copy with redaction of `am.ini` identity, `$ROBNAME`, `$SERIAL`, IPs in `KLIConfig`/EthernetKRL, and customer strings in `UserTexts`; redaction manifest and residual-risk report. Sanitized archive is not restorable and must be labeled as such.

**Modules.** Client: `krcZipMountService.ts`, `simpleZip.ts`. Server: `archivePassport.ts`. Tests: secret hygiene plus new unit.

**Risks.** False sense of anonymity; binary MAM/CAL may contain identity; checksums; do not promise "100% anonymous". No third-party tool names or customer text in the output.

**Verification.** Unit: synthetic archive. Integration: real backup. E2E: before/after diff.

**Dependencies.** ZIP writer, archive passport.

#### 11. I/O Three-Way Reconciliation `[PRO]`

**Problem.** `$config.dat`/`$machine.dat`, `KrcIoSignals.xml`, and `.wvs` mapping can disagree. Signals can be declared but unmapped, mapped but undeclared, or overlapping.

**Evidence.** `PB14657` p.208: `$config.dat` and `$machine.dat` are part of system data. `PB14715` pp.31-32, 41-42 (KSS 8.7): PROFINET I/O count and safety settings must match the PLC. `PB11487` p.81: WorkVisual checks project configuration and option packages.

**Deliverable.** `krl.auditIoConsistency`: signal/declaration/mapping/usage/byte.bit/safety/status table; orphan/ghost detection; overlap detection; CSV export.

**Implementation note.** `KrcIoSignals.xml` can be a 143-byte auto-generated placeholder (`<KrcIoSignals />`) on iiQKA. Do not infer missing labels from an empty file; treat `$config.dat`, `$machine.dat`, and `.wvs` as primary sources.

**Modules.** Client: `ioMatrix.ts`, `fieldbusClient.ts`. Server: `fieldbusTopologyParser.ts`, `industrialSafetyLinter.ts`. Tests: industrial suite plus new unit.

**Risks.** `KrcIoSignals.xml` schema is not fully documented in the MCP corpus; `.wvs` schema variants; aliases; dynamic mapping.

**Verification.** Unit: triple fixture. Integration: real `.wvs`. E2E. Live: read-only `KrcIoSignals` and `$config.dat`.

**Dependencies.** `.wvs` parser, signal dictionary.

#### 12. PROFIsafe Safety Module Audit `[PRO]`

**Problem.** PROFIsafe version, safety ID, `F_iPar_CRC`, reserved bits, and 64 safe I/O must match the PLC. The `.wvs` parser currently extracts safe kinematics but not F-parameters.

**Evidence.** `PB14715` pp.31-32, 41-42, 53, 70 (KSS 8.7): PROFIsafe 2.4/2.6.1, safety ID `1-65533`, number of I/Os, reserved bits, `F_iPar_CRC` comparison and `0x004B` alarm.

**Deliverable.** `krl.auditProfisafe`: extract version, safety ID, F-parameters, and safe I/O count from `.wvs`/`SafeMaDaBusTopology.xml`/GSDML where available; compare with safety checksum and report a checklist.

**Modules.** Server: `fieldbusTopologyParser.ts`. Client: `fieldbusTopologySuite.ts`, `acceptanceReport.ts`. Tests: new unit.

**Risks.** `.wvs` may not store F-parameters; safety ID range; version differences; false positives. Inspection only, Non-SIL/Non-PL.

**Verification.** Unit: `.wvs` fixture. Integration. E2E. Live: read-only diagnostic monitor if available.

**Dependencies.** `.wvs` parser, safety checksum audit.

### 5.3 Strategic

#### 13. SafeOperation Configuration Inspector and Delta `[PRO]`

**Problem.** SafeOperation configuration is a black box offline. Inspecting zones/tools requires vendor tooling. Current checks only verify file presence and a CRC string.

**Evidence.** `PB14570` p.89 (KSS 8.7): XML export contains cell configuration, monitoring spaces, tools, global parameters. `PB14570` pp.107-110: cell area, Cartesian space, `Workspace/Protected space`, activation, `Stop at boundaries`, `Vmax`. `PB14570` pp.113-124: axis-specific spaces, velocity, safe operational stop. `PB23626` pp.25-26 (iiQKA.SafeOperation 4.0): XML contains safe tools, safety zones, monitoring blocks, communication parameters.

**Deliverable.** `krl.inspectSafeOperation`: safe tools/spheres, cell area polygon, Cartesian/axis spaces, Vmax, activation inputs, global parameters; diff two backups; Markdown/JSON export. Inspection only.

**Implementation note.** KSS 8.x uses exported safety XML plus `SCTLCRC.xml`. iiQKA.OS2 uses `safety_configuration.yml`, `active_safety_configuration.yml`, `exported_safety_configuration.yml`, `SafeMaDaBusTopology.xml`, `SafeMaDaKinematics_*.xml`, and `SCTLCRC.IMG`. The exact export file name on KSS is user-defined; do not assume `SafeOperation.xml`.

**Modules.** Server: new `safeOperationParser.ts`. Client: new `safeOperationPanel.ts`, `acceptanceReport.ts`. Tests: KSS 8.7 and iiQKA 4.0 fixtures.

**Risks.** Exact XML/YAML schema is not fully documented in MCP; KSS/iiQKA differences; safety-critical false positives. Label "inspection only, not safety validation".

**Verification.** Unit: XML/YAML fixtures. Integration: real exports. E2E: panel. Live: read-only export/download.

**Dependencies.** XML/YAML parsers, schema samples.

#### 14. SafeOperation Zone vs Path Pre-Check `[PRO]`

**Problem.** A programmed path can enter a protected space or leave the cell area. The controller stops at the boundary, but an offline pre-check would catch it before commissioning.

**Evidence.** `PB14570` p.21 (KSS 8.7): cell area is a convex polygon with 3-10 corners; up to 12 safety spheres; violation triggers STOP 0/1. `PB14570` pp.95-124: Cartesian/axis monitoring spaces, safe tool, Vmax. `PB14570` p.182: safety tool geometry must match the safety configuration. `PB23626` pp.26-33: iiQKA monitoring blocks, Safety Zone, safe tools.

**Deliverable.** `krl.checkSafetyEnvelope`: transform KRL points through tool/base, check against safe zones/cell area, report closest margin and violations. 2D/3D preview can follow the existing 3D roadmap.

**Modules.** Server: `kukaKinematicsSolver.ts`, `pathGeometry.ts`, new `safeEnvelopeChecker.ts`. Client: `kinematicsTransformationSuite.ts`, `flowchartViewer.ts`. Tests: synthetic zones plus real backup.

**Risks.** Kinematic assumptions; tool/base/external axes; safety spheres vs TCP; false positives; liability. Does not replace safety acceptance. No motion, ever.

**Verification.** Unit: synthetic geometry. Integration: real backup plus safety export. E2E: report. Live: read-only only.

**Dependencies.** SafeOperation parser, kinematics engine.

#### 15. Multi-Robot Cell Contract Audit `[PRO]`

**Problem.** Cross-controller handshakes (`cell.src`, `$IN/$OUT`, `PROGSYNC`, `REMOTE`) can be one-sided. Current semantic interlock diff works inside one program, not across controllers.

**Evidence.** `PB13185` pp.77-79 (KSS 8.6/8.7): `$COOP_KRC[]` and `$PINGCOOPKRC`. `PB13185` pp.87-88: master/slave `PROGSYNC`/`SYNC` example. `PB13326` p.24: RSI + RoboTeam master/slave limitations.

**Deliverable.** `krl.auditCellContract`: producer/consumer signal matrix per controller, symmetry check, timeout, `$COOP_KRC` membership, `$PINGCOOPKRC`; "who owes what to whom" report.

**Modules.** Server: `krcBackupDiff.ts`, new `cellContractAnalyzer.ts`. Client: `fleetRobotExplorer.ts`, `controlCenter.ts`. Tests: synthetic two-controller cell plus real multi-robot archive.

**Risks.** Naming conventions; dynamic mapping; external PLC not in the backup; false positives. Provide aliases/config.

**Verification.** Unit: synthetic. Integration: real multi-robot backup. E2E: matrix. Live: read-only I/O plus `$COOP_KRC`.

**Dependencies.** RoboTeam validator, I/O reconciliation.

#### 16. RoboTeam Sync Contract Validator `[PRO]`

**Problem.** `PROGSYNC`/`SYNC` flags, partner masks, and spline segments must match on all controllers. One side waits, the other does not synchronize - wait message or collision risk.

**Evidence.** `PB13185` pp.62-65: `SYNC` for LIN/CIRC/SLIN/SCIRC; synchronized SLIN/SCIRC cannot be approximated; unique sync flag name; partner numbers; spline segment order. `PB13185` pp.73-74: `SyncCmd()`, `COOP_MASK`, `RemoteCmd()`. `PB13185` pp.77-79: `$COOP_KRC[]`, `$PINGCOOPKRC`.

**Deliverable.** `krl.auditRoboTeamSync`: parse `PROGSYNC`, `SYNC=`, `COOP_MASK`, `$COOP_KRC`, `REMOTE START/WAIT`; check flag names/partners/spline order; compare `R1`/`R2` backups.

**Modules.** Server: new `roboteamAnalyzer.ts`. Client: `krcBackupDiff.ts`, new panel. Tests: PB13185 examples.

**Risks.** Syntax variants; dynamic masks; `$COOP_KRC` may not be in every backup. Verify before claiming completeness.

**Verification.** Unit: examples. Integration: real multi-robot archive. E2E. Live: read-only `$COOP_KRC`/`$PINGCOOPKRC`.

**Dependencies.** Multi-controller scope, parser.

#### 17. KRCDiag First-Fault Triage `[PRO]`

**Problem.** `KRCDiag` contains logs, screenshots, and system resources, but engineers manually search for the first event. The unified timeline exists, but not causal grouping or first-fault detection.

**Evidence.** `PB14657` p.211 (KSS 8.7): `KRCDiag` ZIP contains system resources, screenshots, logbook. `PB14656` pp.713-714: logbook event type/time/description. `PB14656` pp.720-721: `KRCDiag` via Diagnosis/Archive. `PB14657` p.208: log data in the archive.

**Deliverable.** `krl.triageKrcDiag`: boot-cycle grouping, first fault, cascade, safety stop, fieldbus error, "first 10 minutes before failure", evidence lines, Markdown export.

**Modules.** Client: `eventLogCore.ts`, `eventLogViewer.ts`, `kssMessages.ts`. Server: new `krcDiagTriage.ts`. Tests: real `KRCDiag` logs.

**Risks.** Log format variants; timestamps/timezones; missing boot markers; correlation is not causation. Show evidence, not blame.

**Verification.** Unit: log fixtures. Integration. E2E: report. Live: read-only logbook.

**Dependencies.** Event log parser, message dictionary.

#### 18. Fleet Baseline and Drift Matrix `[PRO/TEAM]`

**Problem.** There is no cross-fleet matrix of models, KSS/iiQKA versions, options, safety CRC/ID, I/O counts, tool/base, and recent changes. Fleet Explorer is navigational, not analytical.

**Evidence.** `PB14657` p.208: system archive contents. `PB14656` p.358/p.360: archive types and restore limits. `PB27330` p.295: safety ID as a comparison key. No direct KUKA "fleet matrix" document - this is a Liskin Labs analysis layer.

**Deliverable.** `krl.buildFleetBaseline`: scan backup folders and live/mounted controllers; matrix robot/version/options/safety ID/I/O/tool-base/last backup + Git master-branch comparison (`Ahead / Behind / Modified on SmartPAD` status per module without comment-versioning hacks); outlier detection; CSV/Markdown. Local only; no cloud.

**Modules.** Client: `fleetRobotExplorer.ts`, `controlCenter.ts`. Server: `archivePassport.ts`. Tests: 108-backup corpus.

**Risks.** Heterogeneous archives; missing metadata; false outliers; data privacy. Local only; no telemetry expansion.

**Verification.** Unit: synthetic fleet. Integration: real backups. E2E: CSV. Live: read-only metadata.

**Dependencies.** Archive passport, option audit, safety checksum.

---

#### 19. Built-in Offline KRL Step Debugger & Controller Simulator (`F5` / DAP) `[FREE/PRO]`

**Problem.** Engineers want zero-setup offline step debugging (`F5`) inside VS Code (breakpoints, step-over/step-into, Call Stack, Watch, I/O forcing, mode `T1`/`T2`/`AUT`/`EX`, and `$OV_PRO`) without booting a VM or uploading archives to an external 3D web simulator (`simulation-3d`).

**Evidence.** `PB14656` §11 (KRL execution, `ON_ERROR_PROCEED`, interrupts, triggers, block selection limits, `$ADVANCE` lookahead `0..5`) & `PB19967` (`$OV_PRO`, `$MODE_OP`, `$PRO_STATE*`, `$STOPMESS`). Clean-room Liskin Labs DAP runtime built directly on top of the extension's KRL AST/safety rules (`SPL`, `C_Spl`, `SVEL_CP2`, `TRIGGER`, `INTERRUPT`, standard KSS/iiQKA builtins — without non-standard math extensions).

**Deliverable.**
- VS Code Debug Adapter (`contributes.debuggers`, `F5` launch on any `.src`/`.sub`) running completely offline in Node.js.
- Dual-thread scheduler simulating Robot Interpreter (`.src`) + Background Submit (`sps.sub`) concurrently with `$IN`/`$OUT`/`$ANIN`/`$FLAG`/`$TIMER` live forcing.
- Visual **Advance Run (`Vorlauf`) vs Main Run (`Hauptlauf`)** editor gutter decorators, showing planned lookahead buffer and exact advance-run stop locations.
- Simulated SmartHMI controls (`T1`/`T2`/`AUT`/`EX` mode limits `$VEL_CP_T1`/`$RED_T1`, override slider, `SET_KRLMSG`/`SET_KRLDLG` softkey dialog prompt, and cycle timing from `$machine.dat`).
- Optional bridge link to `simulation-3d` for synchronized 3D kinematic playback when 3D view is desired.

**Modules.** Client: `krlDebugAdapter.ts`, `ioSimulatorView.ts`, `modeOverrideStatus.ts`. Server/Core: `krlSimulatorRuntime.ts`, `krlExpressionEval.ts`. Tests: unit tests for `SPL`/`C_Spl`, `TRIGGER`, `INTERRUPT`, `ON_ERROR_PROCEED`, and `SPS` concurrency.

**Risks.** Divergence between simulated motion/timer timing and real KRC hardware; must display explicit disclaimer (`Estimated Simulation — not a KRC real-time safety guarantee`).

---

#### 20. Compiler-Grade KRL Arity, Array & Smart QuickFix Precision `[FREE]`

**Problem.** Several compile-time KRL checks and ergonomic editor assists can catch controller compilation failures even earlier and speed up teaching/refactoring:
1. Calling a `DEF`/`DEFFCT`/`EXT`/`EXTFCTP` routine with too many arguments (`argumentCount`).
2. `FOR` loop counter variables declared with a non-`INT` type (`forCounterType`).
3. Indexing omission on non-`CHAR` whole arrays outside subprogram arguments and aggregates (`COUNTS[] = 0` or `$OUT[] = TRUE`).
4. Undeclared symbol QuickFix lacking automatic type inference (`E6POS` / `E6AXIS` for motion targets, `BOOL` for conditions, `FDAT` / `INT` / `REAL` / `CHAR` with standard KRL aggregate defaults in `.dat`).
5. Motion parameter Inlay Hints (`VEL`, `ACC`, `APO`), `Hover` bitfield decoding for `Status (S)` / `Turn (T)`, optional identifier case-consistency warning (`nameCase`), and explicit cross-module visibility hints (`declaredElsewhere`).

**Evidence.** `PB14656` §11.4, §11.5, §11.8.3 (`FOR` integer counter), §11.9 (array passing).

**Deliverable.** Extended static validators in `diagnostics.ts`, smart `.dat` QuickFix generator in `codeActions.ts`, `S`/`T` bit breakdown in `hover.ts`, and opt-in motion Inlay Hints in `inlayHints.ts`.

**Modules.** Server: `diagnostics.ts`, `codeActions.ts`, `hover.ts`, `inlayHints.ts`. Tests: regression suite covering KSS 5.x–9.x edge cases.

---

### 5.4 Git, CI/CD & Commissioning Pain-Point Closures

#### 21. Headless `krl-cli` & GitHub Actions / CI Runner Integration `[FREE/PRO]`

**Problem.** Teams using GitHub Actions / GitLab CI on self-hosted runners cannot run KRL static safety linters, point-delta checks, or scheduled read-only controller snapshots because current logic is coupled to the VS Code Extension Host UI.

**Deliverable.** Standalone Node.js CLI (`@liskinlabs/krl-cli`) and reusable GitHub Action workflow template:
- `krl-cli lint --kss <version> --format sarif|json|md` — runs `industrialSafetyLinter`, `ekiValidator`, `rsiValidator`, `vassLinter`, and `kssMigrationEngine` on PRs.
- `krl-cli diff-points <base> <head>` — generates 6D `E6POS`/`E6AXIS` coordinate delta summaries (`Δmm`, `Δ°`, critical drift flags) for PR comments.
- `krl-cli pull-snapshot --host <ip>` — read-only `KRC/R1` snapshot over WCF `49002`, iiQKA gRPC `443`, or SMB for scheduled Git commits (replacing brittle `net use`/AutoIt batch scripts).
- `krl-cli stage-deploy` — targets VRC/OfficeLite or controller staging directories only; never starts programs or enables drives.

**Modules.** Shared pure core extracted from `extension/server/src/lib/` + `liveSyncDeploy.ts`, new `cli/` package. Tests: CLI integration + SARIF schema tests.

**Risks.** Licensing/Air-Gap verification in headless CI; never permit unattended physical controller activation from CI.

#### 22. Semantic 3-Way Merge (`SmartPAD Points ↔ Git Logic`) & `.dat` Runtime Noise Filter `[PRO]`

**Problem.** Shop-floor technicians touch up `E6POS` coordinates on the SmartPAD while engineers refactor `.src` logic and `FDAT`/`PDAT`/`LDAT` in Git; whole-file diffs risk overwriting taught points. Additionally, KSS saves volatile runtime variable values inside `.dat` files, polluting Git diffs.

**Deliverable.**
- `krl.mergeControllerAndGit`: semantic 3-way merge preview that preserves controller-taught `E6POS`/`E6AXIS`/`TOOL_DATA`/`BASE_DATA` while applying `.src` logic and motion parameter structures from Git.
- Extended `gitMetadataCleaner.ts` + `.gitattributes` `clean/smudge` filter preset to optionally normalize volatile non-`CONST`, non-position runtime values in `.dat` alongside `&REL` and empty `&COMMENT` headers.

**Modules.** Client: `kukaLiveBridge.ts`, `krlReviewService.ts`, `diffPreviewService.ts`. Server: `gitMetadataCleaner.ts`, `krcBackupDiff.ts`, new `krlSemanticMerge.ts`. Tests: 3-way merge fixtures (taught points vs refactored logic).

#### 23. KUKA Git Workspace Scaffold & WorkVisual-Safe Shared Library Sync `[FREE/PRO]`

**Problem.** Beginners commit entire `C:\KRC` trees or log folders into Git, while placing `.git` / Git submodules inside WorkVisual-managed folders causes WorkVisual to reject or wipe project files.

**Deliverable.**
- Extend `projectScaffold.ts` (`krl.scaffoldGitWorkspace`) to generate a KUKA-aware `.gitignore` (tracking `KRC/R1`, `$config.dat`, `sps.sub`, excluding `Archive/`, logs, temp caches), `.gitattributes` (CRLF/encoding rules), and a starter `.github/workflows/krl-ci.yml`.
- `krl.syncSharedLibrary`: pulls/updates shared `.src`/`.dat` library modules from a central library Git repo into `R1/Program/<Lib>` or `R1/TP/<UserLib>` without placing `.git`/submodule metadata inside WorkVisual trees, checking `GLOBAL DEF` collisions, `INTERRUPT` number conflicts, and append-only `STRUC`/`ENUM` compatibility.

**Modules.** Client: `projectScaffold.ts`, new `sharedLibrarySync.ts`. Server: `functionIndex.ts`, `diagnostics.ts`. Tests: library compatibility & hygiene unit tests.

#### 24. KRC4 (`KSS 8.x`) `DirLoader` / `D:\Transfer` Staging, WorkOnline Bridge & Auto Pre-Deploy Backup `[PRO]`

**Problem.** On classic KRC4 (`KSS 8.x`), writing files over SMB `\\<host>\KRC\R1` does not automatically compile or load modules into VxWorks RAM without manual SmartPAD reselection, `DirLoader` requires strict alphabetical/call-order rules, and `deployToController` currently snapshots only modified files rather than triggering a full controller backup first.

**Deliverable.**
- `DirLoader` / `D:\Transfer` staging target profile in `liveSyncDeploy.ts` with pre-flight alphabetical ordering, flat-namespace collision, and call-hierarchy checks.
- Optional WorkVisual `Repositories` (WorkOnline) workspace detection and `wvsr.exe` script-runner invocation on Windows workstations where WorkVisual is installed.
- Opt-in (recommended default for physical targets) **Auto-Create Full Controller Backup** (`iiQKA CreateBackupRequest` / WCF archive snapshot) before any physical write in `deployToController`.

**Modules.** Client: `liveSyncDeploy.ts`, `kukaLiveBridge.ts`, `iiqkaClient.ts`, `wcfOnlineClient.ts`. Tests: DirLoader ordering lint + pre-deploy backup gate E2E.

#### 25. KUKA Reserved Subnet Guard (`172.16/17`, `192.168.0`) & `EKI00014` Network Pre-Flight `[FREE/PRO]`

**Problem.** Assigning KLI or external sensor IPs inside KUKA's reserved internal subnets (`172.16.x.x`, `172.17.x.x`, `192.168.0.x`) breaks internal controller/SmartPAD RDP routing, and `EKI_Open` (`EKI00014`) failures are tedious to diagnose from raw XML.

**Deliverable.**
- Warn in `kukaNetworkHelper.ts`, Live Dashboard, and `ekiValidator.ts` whenever controller, KLI, or `<IP>` targets fall inside KUKA reserved internal subnets (`172.16.0.0/12`, `172.17.0.0/16`, `192.168.0.0/24` when conflicting with internal controller routing).
- Add `EKI00014` diagnostic hints in `ekiValidator.ts` (subnet mismatch against active KLI, reserved port collisions, TCP reachability probe from Live Bridge).

**Modules.** Client: `kukaNetworkHelper.ts`, `ekiValidator.ts`. Server: `ekiValidator.ts`. Tests: subnet guard unit tests.

#### 26. MADA Identity / Gravity-Drop Guard & System Folder Clutter Linter `[PRO]`

**Problem.** Deploying a `.wvs` project or backup containing `$machine.dat` for a different robot model/voltage (e.g., 400V heavy payload MADA onto a 230V Agilus) causes catastrophic brake/motor mismatch (`A2` drop under gravity). Additionally, leaving backup files like `MACHINE_OLD.DAT` inside `R1\MADA\` causes VxWin to compile every `.dat` on cold start and fail.

**Deliverable.**
- Cross-check `.wvs`/workspace `$machine.dat` (`$TRAFONAME[]`, axis/drive topology) against target controller identity (`Info.xml`, `am.ini`, live WCF `$ROBTRAFO`) before deploy or `.wvs` validation; hard-warn on model mismatch.
- Extend `isControllerClutterFileName` and `diagnostics.ts` to flag non-canonical backup/copy files (`*_OLD.dat`, `*_BAK.dat`, `COPY_*.dat`, `*_old.src`) **inside `R1/MADA/` and `R1/System/`** as compilation hazards.

**Modules.** Server: `kssMigrationEngine.ts`, `archivePassport.ts`, `diagnostics.ts`. Client: `liveSyncDeploy.ts`, `workspaceHygiene.ts`. Tests: MADA mismatch & `MADA/*_OLD.DAT` fixtures.

#### 27. Shared `FDAT` / Global `E6POS` Touch-Up Guard & `SLIN`/`SCIRC` A4/A6 Windup Check `[FREE/PRO]`

**Problem.** Reusing the same `FDAT` name or global `E6POS` across multiple Inline-Form motions with different `TOOL`/`BASE` indices silently overwrites `TOOL`/`BASE` during SmartPAD touch-up. Furthermore, consecutive `SLIN`/`SCIRC` spline segments ignore `S`/`T` values and can wind up wrist axes (`A4`/`A6`) into software limits (`KSS01211`).

**Deliverable.**
- Static diagnostic (`krl-shared-fdat-ilf`) flagging multiple `;FOLD` motion blocks that share an `FDAT` or global `E6POS` with mismatched `Tool`/`Base` parameters, with QuickFix to clone unique `FDAT`.
- Kinematic pre-check in `industrialSafetyLinter.ts` / `pathGeometry.ts` estimating cumulative wrist rotation across consecutive `SLIN`/`SCIRC` points against `$SOFTN_END`/`$SOFTP_END` limits for `A4`/`A6`.

**Modules.** Server: `dataIntegrity.ts`, `industrialSafetyLinter.ts`, `kukaKinematicsSolver.ts`, `codeActions.ts`. Tests: shared `FDAT` and 360° `SCIRC` windup fixtures.

#### 28. `SPS.SUB` `$OV_PRO` Mode-Reset Linter & Controller Watch List (`ConfigMon.ini`) Sync `[FREE/PRO]`

**Problem.** Engineers put `$OV_PRO = 50` in `SPS.SUB` `INIT` expecting it to persist, unaware KSS resets `$OV_PRO` to `100%` on every mode transition (except `T2`), or put it unconditionally in `LOOP`. On SmartPAD / iiQKA.UI, creating/editing watch lists (`ConfigMon.ini` or iiQKA's 5-variable limit) is slow and error-prone.

**Deliverable.**
- Diagnostic (`krl-sps-ovpro-init-only`) explaining KSS mode-transition override reset behavior when `$OV_PRO` is set only in `SPS.SUB` pre-`LOOP` `INIT`, paired with existing `krl-hardcoded-override` mode-guard QuickFix.
- Export/import `ConfigMon.ini` watch groups directly from workspace symbols/variables, plus unlimited named Watch presets in the Live Bridge dashboard (bypassing iiQKA's 5-variable UI cap).

**Modules.** Server: `industrialSafetyLinter.ts`. Client: `kukaLiveBridge.ts`. Tests: `SPS.SUB` `INIT`/`LOOP` `$OV_PRO` & `ConfigMon.ini` parser tests.

---

## 6. Cross-Cutting Requirements

### 6.1 Tri-state evidence
Every check returns `PASS`, `WARN`, or `UNKNOWN`. Missing files, unparsable schemas, dynamic values, and unsupported versions are `UNKNOWN`, never `PASS` or `FAIL`.

### 6.2 Version gates
Every parser and check declares its KSS/VSS/iiQKA range. Unsupported versions produce a typed `UNKNOWN` result, not a guessed interpretation.

### 6.3 Security
- No network access except explicit controller endpoints.
- No cloud upload of KRL, archives, logs, or safety data.
- No default credentials; `SecretStorage` only.
- Path traversal and archive-slip guards for every archive/export operation.
- Deployment manifests use SHA-256; optional signing can reuse the existing Ed25519 license infrastructure.

### 6.4 IP and clean-room
- Parsers are original Liskin Labs implementations.
- Do not ship KUKA XSD/PDF/manual text.
- Do not mention third-party proprietary utilities.
- Technical facts only: file names, field names, ranges, state machines.

### 6.5 Telemetry
No expansion of telemetry. New write-path and audit features work fully offline and in silent industrial mode.

---

## 7. Sequencing

1. **Read-only audits:** restore preflight, backup completeness, baseline safety checksum, baseline option audit.
2. **Contract linters:** EKI, RSI, tech inline bounds, I/O reconciliation.
3. **Safety and machine data:** SafeOperation inspector, machine/RDC passport, PROFIsafe audit.
4. **Stage-only upload:** upload to staging, hash verification, compile gate, no activation.
5. **Program deploy:** application files only, explicit confirmation, rollback.
6. **Config deploy:** approved configuration files only, hard blocks for safety/machine data and MADA model-mismatch checks.
7. **Multi-robot & Git/CI:** RoboTeam contract, cell contract, fleet baseline (`Ahead/Behind/Modified` vs Git), semantic 3-way merge, headless `krl-cli` for PR gates/snapshots, and `DirLoader`/WorkOnline staging.
8. **Full project deploy:** only if the vendor-tool boundary and safety case are explicitly resolved.

---

## 8. Out of Scope

- Writing or editing safety configuration.
- Replacing KUKA WorkVisual / iiQWorks.Sim for fieldbus hardware configuration or final project deployment.
- Starting programs, enabling drives, jogging, or issuing motion commands.
- Safety certification or SIL/PL claims.
- Cloud LLM analysis or raw KRL upload.
- Third-party proprietary tool integration.

---

## 9. Success Criteria

- Zero safety-configuration writes by the toolkit.
- Every write operation has a preflight report, a verified backup, and a rollback path.
- Compile Gate passes before activation on every supported target.
- No partial upload is ever activated.
- No `PASS` result is produced when evidence is missing.
- The full audit and write path works offline / air-gapped.
- Lab validation covers OfficeLite KSS 8.6.2, KR C5 KSS 8.7, iiQKA.OS2 9.2.3, and iiQKA.OS2 9.3.4.

---

For feature requests or commissioning feedback, open an issue on GitHub Issues or email info@liskinlabs.com.
