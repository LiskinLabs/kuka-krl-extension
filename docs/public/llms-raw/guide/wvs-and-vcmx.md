---
title: "WorkVisual (.wvs), KUKA.Sim (.vcmx) & PLC Tags — KRL Engineering Toolkit"
description: "Zero-unpack WorkVisual .wvs fieldbus topology & 21 KOP inspection, .vcmx layout.rsc deadlock repair (VCMX001-004), and Siemens TIA Portal / Beckhoff TwinCAT 3 PLC tag export."
---

# WorkVisual (`.wvs`), `.vcmx` Workcells & PLC Tag Export

Inspect `.wvs`/`.wvps` fieldbus topologies, audit 3D `.vcmx` simulation cells (`VCMX001–004`), and export mapped `$IN`/`$OUT` tags directly to Siemens TIA Portal XML and Beckhoff TwinCAT 3 GVL.

## 1. WorkVisual (`.wvs` / `.wvps`) Fieldbus Topology (`krl.inspectFieldbusTopology`)

- **Zero-Unpack Parsing**: Reads binary `.wvs`/`.wvps` archives in memory without disk extraction.
- **21 KOP Catalog Audit & Bus Mapping**: Extracts installed option packages (`iiQKA.PROFINET MS`, `GripperControl`, `SafeOperation`, `UserTech`), EtherCAT couplers, and Profinet device slices.

<ScenarioMediaViewer scenario="pro/fieldbus-topology-wvs" />

## 2. 3D Workcell (`.vcmx` / `layout.rsc`) Inspector & Validator

- **`krl.inspectWorkcellLayout`**: Extracts `rSimKinController`, `rSimBooleanSignal`, conveyor transport links, and `ProgramData` directly from `.vcmx` archives.
- **`krl.validateWorkcellSimulation`**: Audits and repairs simulation deadlocks (`VCMX001` Edge-Triggered Deadlock, `VCMX002` Timeout Fallthrough, `VCMX003` Product Leak, `VCMX004` Dangling Signal) with `.bk1`/`.bk2` backups.
- **`krl.exportWorkcellToKrl`**: Post-processes simulation routines (`LinMotion`, `PtpMotion`, `SetSignal`, `WaitSignal`, `Delay`) into production `.src`/`.dat` modules.

<ScenarioMediaViewer scenario="pro/workcell-simulator-vcmx" />

## 3. PLC Tag Export & Vision 9-Pose Calibration

- **`krl.exportPlcTags`**: Maps KUKA `$IN`/`$OUT` signals and `KrcIoSignals.xml` symbols to **Siemens TIA Portal XML/SDF**, **Beckhoff TwinCAT 3 GVL**, and **EPLAN CSV**.
- **`krl.generateVisionCalibration`**: Generates 9-pose `Eye-in-Hand` / `Eye-to-Hand` camera calibration pyramids with pre-grasp approach vectors.

<ScenarioMediaViewer scenario="pro/vision-and-plc-export" />

> See all 7 commands in [External Tools Reference](/guide/commands/external-tools).
