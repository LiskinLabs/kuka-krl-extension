---
title: "EthernetKRL (EKI), KUKA.RSI, G-Code/SVG & VKRC — KRL Engineering Toolkit"
description: "Validate and generate EthernetKRL XML, KUKA.RSI 4ms/12ms real-time drivers, import CNC G-Code and SVG contours, and manage VW VKRC / VASS 5 & 6 interlocks."
---

# `EthernetKRL`, `KUKA.RSI`, G-Code/SVG & `VKRC / VASS`

Complete protocol code generation, CNC/vector CAM conversion, and Volkswagen Group VKRC / VASS 5 & 6 tooling.

## 1. `EthernetKRL` (EKI) XML Validator & Codegen

- **`krl.validateEkiXml` & `krl.generateEkiCode`**: Validates `EKI` XML channel configs (`BYTE`/`STREAM`, optional `Type` on `<SEND>`) and generates `iiQKA.EthernetKRL 6.x` / `KSS 8.x` KRL clients with `EKI_Init` `RET.Msg_No <> 0` status checks.

<ScenarioMediaViewer scenario="pro/eki-validator-and-codegen" />

## 2. `KUKA.RSI` (4 ms / 12 ms) Real-Time Sensor Suite

- **`krl.validateRsiXml` & `krl.generateRsiCode`**: Validates `SensorInterface/*.xml` (`<ROOT>`, `<CONFIG>`, `<SENTYPE>`, `INDX` continuity) and generates `#IPO_FAST` (4 ms) / `#IPO` (12 ms) drivers checking `RSI_ACTIVATE` status before `RSI_PROCESS_ON()`.

<ScenarioMediaViewer scenario="pro/rsi-validator-and-codegen" />

## 3. CNC G-Code (`.nc`) & Vector `.svg` Importer

- **`krl.importGcodeToKrl`**: Converts `G0`/`G1`/`G2`/`G3` CNC toolpaths (including `I, J, K` / `R` arc centers to `CIRC`/`SCIRC`) and SVG `<path>`/`<rect>`/`<circle>` geometry into `.src` + `.dat` modules with `Z_Safe` approach/retract.

<ScenarioMediaViewer scenario="pro/gcode-svg-import" />

## 4. VW `VKRC / VASS 5 & 6` Industrial Suite

- **`krl.checkVkrcStatus`, `krl.convertKrcVkrc`, `krl.semanticInterlockDiff`, `krl.vkrcIndustrialSuite`**: Bidirectional KRC ↔ VKRC syntax translation, `Folge` / `UP` sequence checks, and semantic interlock diffing (`VASS 5 & 6`).

<ScenarioMediaViewer scenario="pro/vkrc-and-vass-suite" />

> See all 8 protocol & VKRC commands in [EKI, RSI & VKRC Reference](/guide/commands/eki-rsi-vkrc).
