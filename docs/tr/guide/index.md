---
title: "Giriş — KRL Engineering Toolkit v1.10.3"
description: "VS Code için KUKA KRL mühendislik paketi (KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, iiQKA.OS2 9.0–9.3): 140 komut, 55 senaryo ve 192 doğrulanmış medya."
---

# KUKA için KRL Engineering Toolkit (`v1.10.3`)

**140 Komut** (`131` aktif saha komutu · `9` gizli/kaldırılmış/portal-only) · **55 Stüdyo Senaryosu** · **192 Doğrulanmış Medya (MP4 / GIF / PNG)**

<DocCardGroup :cols="2">
  <DocCard
    title="Kurulum ve Air-Gap (.lic)"
    description="Marketplace veya VSIX kurulumu, 6 dil desteği, 14 günlük Pro deneme ve çevrimdışı Ed25519 .lic aktivasyonu."
    href="/tr/guide/installation"
    icon="rocket"
    badge="FREE"
  />
  <DocCard
    title="Tüm 140 Komut Rehberi"
    description="Her KRL komutu için etkileşimli dizin, çağırma yolları, iç çalışma mantığı, güvenlik kuralları ve HD medya."
    href="/tr/guide/command-reference"
    icon="terminal"
    badge="140 KOMUT"
  />
  <DocCard
    title="Canlı İzleme, Sync ve Compile Gate"
    description="iiQKA.OS2 VRC (127.0.0.1:5018) ve OfficeLite telemetrisi, SPOC/SHA-256 ile Diff-Deploy ve KSS Compile Gate."
    href="/tr/guide/scada-live-monitor"
    icon="radio"
    badge="NEW v1.10.3"
  />
  <DocCard
    title="Medya Galerisi (55 Senaryo / 192 Dosya)"
    description="Doğrulanmış 55 senaryo, 55 HD MP4 video, 55 GIF ve 82 PNG ekran görüntüsünün tamamı."
    href="/tr/guide/media-gallery"
    icon="film"
    badge="SHOWCASE"
  />
</DocCardGroup>

<DocCallout type="warning" title="Önce Kontrolör Güvenliği">

Statik analiz ve `.zip`/`.ibz`, WorkVisual (`.wvs`) ve `.vcmx` incelemesi varsayılan olarak **salt okunurdur**. Canlı yükleme yalnızca `#T1`/`#T2` modunda sürücüler kapalıyken, KOP (`Info.xml`), SPOC kilidi ve SHA-256 doğrulaması ile yapılır.

</DocCallout>

## Sistem Mimarisi (`v1.10.3`)

<ArchitectureDiagram />

## Öne Çıkan Akış: Canlı Sync ↔ Diff-Deploy ↔ KSS Compile Gate

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />
