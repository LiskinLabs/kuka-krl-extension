---
title: "Introduzione — KRL Engineering Toolkit v1.10.3"
description: "Suite di ingegneria KUKA KRL per VS Code (KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, iiQKA.OS2 9.0–9.3) con 140 comandi, 55 scenari e 192 risorse media."
---

# KRL Engineering Toolkit per KUKA (`v1.10.3`)

**140 Comandi** (`131` attivi in UI · `9` nascosti/rimossi/solo portale) · **55 Flussi Studio** · **192 Media Verificati (MP4 / GIF / PNG)**

<DocCardGroup :cols="2">
  <DocCard
    title="Installazione & Air-Gap (.lic)"
    description="Installazione Marketplace o VSIX, 6 lingue, prova Pro gratuita di 14 giorni e attivazione offline Ed25519 .lic."
    href="/it/guide/installation"
    icon="rocket"
    badge="FREE"
  />
  <DocCard
    title="Tutti i 140 Comandi"
    description="Indice interattivo di tutti i comandi KRL con percorsi di avvio, funzionamento interno, sicurezza e media HD."
    href="/it/guide/command-reference"
    icon="terminal"
    badge="140 COMANDI"
  />
  <DocCard
    title="Live Monitor, Sync & Compile Gate"
    description="Telemetria iiQKA.OS2 VRC (127.0.0.1:5018) e OfficeLite, Diff-Deploy con SPOC/SHA-256 e KSS Compile Gate."
    href="/it/guide/scada-live-monitor"
    icon="radio"
    badge="NEW v1.10.3"
  />
  <DocCard
    title="Galleria Media (55 Scenari / 192 File)"
    description="Tutti i 55 flussi verificati con 55 video MP4 1080p, 55 GIF e 82 screenshot PNG."
    href="/it/guide/media-gallery"
    icon="film"
    badge="SHOWCASE"
  />
</DocCardGroup>

<DocCallout type="warning" title="Sicurezza del Controllore al Primo Posto">

L'analisi statica e l'ispezione di `.zip`/`.ibz`, WorkVisual (`.wvs`) e `.vcmx` sono **in sola lettura per impostazione predefinita**. Il deploy live richiede `#T1`/`#T2` con azionamenti OFF, controllo KOP (`Info.xml`), blocco SPOC e verifica SHA-256.

</DocCallout>

## Architettura del Sistema (`v1.10.3`)

<ArchitectureDiagram />

## Flusso Principale: Live Sync ↔ Diff-Deploy ↔ KSS Compile Gate

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />
