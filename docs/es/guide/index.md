---
title: "Introducción — KRL Engineering Toolkit v1.10.3"
description: "Suite de ingeniería KUKA KRL para VS Code (KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, iiQKA.OS2 9.0–9.3) con 140 comandos, 55 flujos y 192 recursos multimedia."
---

# KRL Engineering Toolkit para KUKA (`v1.10.3`)

**140 Comandos** (`131` activos en UI · `9` ocultos/eliminados/solo portal) · **55 Flujos de Estudio** · **192 Recursos Verificados (MP4 / GIF / PNG)**

<DocCardGroup :cols="2">
  <DocCard
    title="Instalación y Air-Gap (.lic)"
    description="Instalación por Marketplace o VSIX, 6 idiomas, prueba Pro de 14 días y activación offline Ed25519 .lic."
    href="/es/guide/installation"
    icon="rocket"
    badge="FREE"
  />
  <DocCard
    title="Todos los 140 Comandos"
    description="Índice interactivo de comandos KRL con rutas de ejecución, mecánica interna, seguridad y medios HD."
    href="/es/guide/command-reference"
    icon="terminal"
    badge="140 COMANDOS"
  />
  <DocCard
    title="Monitor en Vivo, Sync y Compile Gate"
    description="Telemetría iiQKA.OS2 VRC (127.0.0.1:5018) y OfficeLite, Diff-Deploy con SPOC/SHA-256 y KSS Compile Gate."
    href="/es/guide/scada-live-monitor"
    icon="radio"
    badge="NEW v1.10.3"
  />
  <DocCard
    title="Galería Multimedia (55 / 192)"
    description="Los 55 flujos verificados con 55 vídeos MP4 1080p, 55 GIF y 82 capturas PNG sincronizadas."
    href="/es/guide/media-gallery"
    icon="film"
    badge="SHOWCASE"
  />
</DocCardGroup>

<DocCallout type="warning" title="Seguridad del Controlador Primero">

El análisis estático y la inspección de `.zip`/`.ibz`, WorkVisual (`.wvs`) y `.vcmx` son **de solo lectura por defecto**. El despliegue en vivo exige modo `#T1`/`#T2` con motores apagados, verificación KOP (`Info.xml`), bloqueo SPOC y lectura SHA-256.

</DocCallout>

## Arquitectura del Sistema (`v1.10.3`)

<ArchitectureDiagram />

## Flujo Destacado: Sync en Vivo ↔ Diff-Deploy ↔ KSS Compile Gate

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />
