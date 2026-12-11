---
title: "Einführung — KRL Engineering Toolkit v1.10.3"
description: "KUKA KRL Engineering-Suite für VS Code (KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, iiQKA.OS2 9.0–9.3) mit 140 Befehlen, 55 Szenarien und 192 verifizierten Medien."
---

# KRL Engineering Toolkit für KUKA (`v1.10.3`)

**140 Befehle** (`131` aktiv im Feld-UI · `9` versteckt/entfernt/Portal-only) · **55 Studio-Workflows** · **192 verifizierte Medien (MP4 / GIF / PNG)**

<DocCardGroup :cols="2">
  <DocCard
    title="Installation & Air-Gap (.lic)"
    description="Marketplace- oder VSIX-Installation, 6 Sprachen, 14-Tage-Pro-Trial und Offline-Aktivierung via Ed25519 .lic."
    href="/de/guide/installation"
    icon="rocket"
    badge="FREE"
  />
  <DocCard
    title="Alle 140 Befehle & Details"
    description="Vollständiger interaktiver Befehlsindex und tiefgehende Detailseiten mit Syntax, Sicherheitshinweisen und Medien."
    href="/de/guide/command-reference"
    icon="terminal"
    badge="140 BEFEHLE"
  />
  <DocCard
    title="Live Monitor, Sync & Compile Gate"
    description="iiQKA.OS2 VRC (127.0.0.1:5018) & OfficeLite Telemetrie, Diff-Deploy mit SPOC/SHA-256 und KSS Compile Gate."
    href="/de/guide/scada-live-monitor"
    icon="radio"
    badge="NEW v1.10.3"
  />
  <DocCard
    title="Mediengalerie (55 Szenarien / 192 Dateien)"
    description="Alle 55 Studio-Workflows mit 55 HD-MP4-Videos, 55 GIFs und 82 PNG-Screenshots aus media-capture/."
    href="/de/guide/media-gallery"
    icon="film"
    badge="SHOWCASE"
  />
</DocCardGroup>

<DocCallout type="warning" title="Steuerungssicherheit an erster Stelle">

Statische Analyse, `.zip`/`.ibz`-Backups, WorkVisual (`.wvs`) und 3D-Zellen (`.vcmx`) laufen standardmäßig **schreibgeschützt (read-only)**. Live-Deploys erfordern den Modus `#T1`/`#T2` bei ausgeschalteten Antrieben, KOP-Prüfung (`Info.xml`), SPOC-Sperre und SHA-256-Readback.

</DocCallout>

## Systemarchitektur (`v1.10.3`)

<ArchitectureDiagram />

## Highlight-Workflow: Live Sync ↔ Diff-Deploy ↔ KSS Compile Gate

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />
