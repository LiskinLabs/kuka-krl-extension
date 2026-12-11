---
title: "Introduction — KRL Engineering Toolkit v1.10.3"
description: "Complete VS Code engineering suite for KUKA KRL (KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, iiQKA.OS2 9.0–9.3) with 140 commands, static safety linting, .ZIP/.WVS/.VCMX analysis, and Live VRC Sync & Compile Gate."
---

# KRL Engineering Toolkit for KUKA

**Version `1.10.3`** · **140 Commands** (`131` active field-UI · `9` hidden/removed/portal-only) · **55 Studio Workflows** · **192 Verified Media Assets**

KRL Engineering Toolkit turns VS Code into a deterministic industrial robotics IDE for **KUKA KR C2, KR C4, and KR C5** systems across **KSS 5.4–8.7**, **VSS (VKRC)**, and **iiQKA.OS2 9.0–9.3** — without requiring WorkVisual, KUKA.Sim, or proprietary controller DLLs for static analysis or live telemetry.

<DocCardGroup :cols="2">
  <DocCard
    title="VS Code for KUKA KRL (Guide & Comparison)"
    description="Why robotics engineers choose KRL Engineering Toolkit in VS Code over plain syntax highlighters and Windows-only tools."
    href="/guide/vs-code-for-kuka-krl"
    icon="zap"
    badge="START HERE"
  />
  <DocCard
    title="Quickstart & Air-Gap Setup"
    description="Install via Marketplace or VSIX, switch between 6 engineering languages, start a 14-day Pro Trial, or activate Air-Gap (.lic) offline."
    href="/guide/installation"
    icon="rocket"
    badge="FREE"
  />
  <DocCard
    title="All 140 Commands & Anchor Index"
    description="Explore every krl.* command across 10 domain guides with exact invocation paths, internal mechanics, safety notes, and HD media."
    href="/guide/command-reference"
    icon="terminal"
    badge="140 COMMANDS"
  />
  <DocCard
    title="Live VRC Sync, Deploy & Compile Gate"
    description="Connect to iiQKA.OS2 VRC (127.0.0.1:5018) or OfficeLite, run two-way Diff Review, verify KOP/SPOC/SHA-256, and run KSS Compile Gate."
    href="/guide/scada-live-monitor"
    icon="radio"
    badge="NEW v1.10.3"
  />
  <DocCard
    title="Integrations (.wvs, .vcmx, PLC, MCP)"
    description="Inspect WorkVisual fieldbuses (21 KOP), 3D .vcmx cells (VCMX001–004), export TIA Portal / TwinCAT 3 tags, EKI/RSI, and AI MCP Bridge."
    href="/guide/wvs-and-vcmx"
    icon="layers"
    badge="PRO"
  />
</DocCardGroup>

<DocCallout type="warning" title="Controller Safety First">

Static analysis, backup archive parsing (`.zip`/`.ibz`), WorkVisual (`.wvs`), and 3D workcell (`.vcmx`) inspection are **read-only by default**. Live deploy operations (`krl.live.deployToController`) enforce `#T1`/`#T2` mode with **drives OFF**, KOP inventory checks via `Info.xml`, SPOC locking, SHA-256 readback, and `KSS Compile Gate` verification. Offline engineering aids never replace on-site controller safety validation.

</DocCallout>

## System Architecture (v1.10.3)

<ArchitectureDiagram />

## Hero Workflows in Action

### 1. Two-Way Live Sync, Diff-Deploy & KSS Compile Gate (`v1.10.3`)

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

### 2. KUKA Control Center (`11/11 Modules Active`, 6 Locales)

<ScenarioMediaViewer scenario="free/control-center" initialTab="gif" />

## What You Can Do With KRL Engineering Toolkit

| Engineering Area | Key Capabilities | Guide |
|---|---|---|
| **Static Safety & LSP** | Real-time KSS 5.4–9.3 grammar, Error Lens, Safety Lens, `PB15142` Tech ILF Bounds Linter (`krl-ilf-param-range`), 7-threat Safe Auto-Repair | [Diagnostics & PB15142](/guide/diagnostics) |
| **Live Controller & VRC** | `iiQKA.OS2` gRPC (`443` / `5018`), OfficeLite WCF (`49002`), 6-axis telemetry, 4096-pin I/O matrix, Sync ↔ Deploy ↔ Compile Gate + Rollback | [Live Monitor & Sync](/guide/scada-live-monitor) |
| **Backups & KSS Migration** | Zero-unpack `.zip` Explorer, Completeness Score (`PASS`/`WARN`), delta diff, KSS 8.x → iiQKA 9.3 `SS9705` System File Guard, `.evt` log viewer | [Backups & Migration](/guide/backup-diff) |
| **Kinematics & Points** | Analytical FK/IK Point Table, wrist singularity check, 6D trajectory transforms, `LIN→CIRC`, SVD Base Calibration, 3-way `.src ↔ .dat` sync | [Points & Calibration](/guide/point-synchronizer) |
| **External Ecosystem** | WorkVisual `.wvs` (21 KOP), `.vcmx` (`VCMX001–004`), TIA Portal / TwinCAT 3 PLC tags, G-Code/SVG, EKI, RSI (4 ms), VKRC / VASS 5 & 6 | [External Tools](/guide/wvs-and-vcmx) |
| **AI & Support** | Local MCP Bridge (`deep_audit`, `control_flow`, `live/telemetry`), Air-Gap `.lic` licensing, Cloudflare Relay Support (`Online`/`Retry`) | [MCP Bridge](/guide/mcp-ai-copilot) |
