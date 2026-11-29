# Liskin Labs | KRL Engineering Toolkit — Public Product Roadmap

Development roadmap for **KRL Engineering Toolkit** covering shipped engineering capabilities through `v1.9.28` and upcoming industrial automation milestones.

---

## Shipped Milestones (`v1.9.25` – `v1.9.28`)

### Live Controller Telemetry, Discovery & Security
- Direct native Node.js/TypeScript Ethernet clients (`WCF OnlineServices` `49002`, `iiQKA.OS2` gRPC/TLS `443`, `KUKAVARPROXY / C3Bridge` `7000`, read-only `OPC UA` `4840`) without proprietary external bridges.
- Zero-config local & Cross-Subnet controller discovery (`krl.liveController.autoScanSubnets`) and per-host credential storage via VS Code `SecretStorage` (`krl.live.changeCredentials`).
- 4,096-pin I/O inspector with `KrcIoSignals.xml` `CFG` filtering, `UserTexts.kxr` & PROFINET labels, SVG Watch sparklines, SmartPAD message viewer (`krl.live.openMessages`), 7-check Health tab, and `iiQKA.OS2` Compile Gate (`SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos`).

### Compiler-Verified KRL Diagnostics & Bidirectional KSS Migration
- Multi-controller parity across **14 KSS profiles** (`KSS 5.4–8.7`, `VSS / VKRC 8.3–8.7`, `iiQKA.OS2 9.0–9.3`) verified directly against live `OfficeLite KSS 8.6.2`, `iiQKA.OS2 9.2.3`, and `iiQKA.OS2 9.3.4` compilers plus official documentation:
  - Approximation combination matrix (`C_DIS`, `C_VEL`, `C_ORI`, `C_PTP`, `C_APX`, `C_SPL`), `SPLINE ... ENDSPLINE`, `TIME_BLOCK`, `CONST_VEL`, `STOP WHEN PATH`, `DRYRUN ... ENDDRYRUN` motion prohibition, `BRAKE` / `BRAKE FF` / `RESUME`, and `TRIGGER WHEN DISTANCE/PATH`.
  - Exact `iiQKA.OS2 9.3+` standalone `++`/`--` statement validation, single-quoted `'A'` vs hex/binary literal checks, `ANOUT`/`ANIN` `SIGNAL`-alias enforcement, and `CEILING()` detection.
  - Analytical wrist singularity checks (`|A5| <= 5°`), `183` KUKA robot reach profiles, `957` (`1,072` indexed metadata entries) system variables with `127` manual-accurate read-only guards, and full `SPS.SUB` diagnostics.
- Deterministic VS Code Diff Auto-Repair (`krl.fixAllSafeIssuesInFile`), unused variable cleanup (`krl.cleanupUnusedVariables`), and production motion automation (`krl.productionMotionAutomation`).

### Zero-Unpack Archives, Workcell Simulation & PLC Export
- In-memory `.zip` / `.ibz` / `KRCDiag` workspace mount (`krl.mountBackupZipAsProject`), 6D `E6POS` point delta diffing (`krl.compareKrcBackup`), batch frame shift/mirror, and 6-language offline `.evt` / `krc.log` decoding.
- WorkVisual `.wvs` fieldbus inspector (`krl.inspectFieldbusTopology`) with Siemens TIA Portal, Beckhoff TwinCAT 3, and EPLAN tag export (`krl.exportPlcTags`).
- Workcell simulation layout & deadlock validator (`krl.inspectWorkcellLayout`, `krl.validateWorkcellSimulation` `VCMX001–VCMX004`), `KUKA.RSI` / `iiQKA.RSI 6.x` & `iiQKA.EthernetKRL 6.x` XML/KRL tooling, CAM G-Code/SVG importer (`krl.importGcodeToKrl`), 9-pose vision hand-eye calibration (`krl.generateVisionCalibration`), and printable ISO 10218-1/-2 commissioning reports (`krl.generateReport`).

---

## Upcoming Priorities (`v1.9.29+`)

- **Expanded Option Package & Tech-Inline Parity:** Deeper semantic validation for `SafeOperation`, `GripperSpotTech`, and `ServoGun` `.dat`/`.src` configurations across KSS 8.x and iiQKA.OS2.
- **Interactive 3D Path Preview Inside VS Code:** Seamless linkage between `.src`/`.dat` cursor selection and 3D TCP waypoint / tool / base orientation inspection (`sim.liskinlabs.com` WebGL core).
- **Enhanced Multi-Robot Cell Diagnostics:** Cross-robot workspace interlock & RoboTeam sync verification across multi-controller archives and `.wvs` cell projects.

---

For feature requests or commissioning feedback, open an issue on [GitHub Issues](https://github.com/LiskinLabs/kuka-krl-extension/issues) or email **[info@liskinlabs.com](mailto:info@liskinlabs.com)**.
