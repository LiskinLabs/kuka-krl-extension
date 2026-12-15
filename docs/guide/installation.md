---
title: "Installation & Setup — KRL Engineering Toolkit v1.10.3"
description: "Install KRL Engineering Toolkit from VS Code Marketplace or VSIX, switch between 6 languages, activate 14-day Pro Trial or Air-Gap (.lic) offline licensing, and access the B2B Portal."
---

# Installation & Setup Guide

Quickstart guide for installing, configuring, and activating **KRL Engineering Toolkit v1.10.3** on engineering laptops and air-gapped factory workstations.

<DocSteps>

### Install via VS Code Marketplace or Open VSX
1. Open VS Code (`Ctrl + Shift + X` for Extensions).
2. Search for **`KRL Engineering Toolkit`** (Liskin Labs) and click **Install**.
3. For offline stations, download `kuka-krl-extension-1.10.4.vsix` and run **Extensions `...` → Install from VSIX...** (zero restart required).

### Open KUKA Control Center & Choose Language
Click **Quick Actions** in the left **KUKA Commands** tree or run **`KRL: Open Control Center`** (`krl.openControlCenter`). Switch live across **6 languages** (`EN`, `RU`, `DE`, `ES`, `IT`, `TR`) using the header selector or `krl.switchLanguage`.

<ScenarioMediaViewer scenario="free/control-center" initialTab="gif" />

### Start 14-Day Free Pro Trial or Activate License
Click the **KUKA** sidebar icon → **`Compare Pro Plans (-30% LAUNCH30)`** → **`Start 14-Day Pro Trial via Dodo Checkout — $0 today`** (`krl.startTrial`) to unlock all **71 active PRO tools** for 14 days (**`$0` due today**, cancel in 1 click anytime), or paste your Dodo Payments key under **Support & Service → Activate Pro License**.

<ScenarioMediaViewer scenario="free/licensing-and-trial" />

</DocSteps>

## Air-Gap Offline Activation (`.lic` Ed25519 Exchange)

For automotive production networks without internet access, KRL Engineering Toolkit supports deterministic Ed25519 `.lic` file activation:

1. On the air-gapped laptop, run **`krl.exportHardwareIdFile`** (`KRL: Export Hardware ID Request (.lic)`) to save `liskin-hardware-id.lic`.
2. On an internet-connected PC, upload it to [api.liskinlabs.com/airgap](https://api.liskinlabs.com/airgap) with your License Key and download the signed `liskin-krl-license.lic`.
3. Back on the factory workstation, run **`krl.importOfflineLicenseFile`** (`KRL: Import Offline License File (.lic)`). The Ed25519 signature verifies offline with zero network polling.

<ScenarioMediaViewer scenario="free/airgap-offline-licensing" initialTab="png" />

## B2B Corporate Invoices & Customer Portal (`Portal-Only`)

<DocCallout type="note" title="Portal-Only Billing Operations">

Corporate quote requests (`krl.requestCorporateInvoice`), invoice downloads (`krl.downloadLatestInvoice`), and billing management (`krl.manageInvoices`) are **portal-only** (`PORTAL_ONLY_COMMAND_IDS`) and live exclusively on the authenticated Dodo Payments web portal — accessible via **`krl.openCustomerPortal`** in Control Center (**Account & Support → Open Customer Portal**).

</DocCallout>

<ScenarioMediaViewer scenario="free/b2b-invoices" initialTab="png" />

## Licensing Plans

| Tier | Price | Activations | Key Differentiator |
|---|---|---|---|
| **Engineer Pro (Monthly)** | `$19 / mo` | 1 Workstation | KRC2–KRC5 & iiQKA.OS2, 30-day offline cache |
| **Engineer Pro (Annual)** | `$149 / yr` | 1 Workstation | Save 35%, 1-Year Air-Gap `.lic`, all 71 PRO tools |
| **Engineer Pro (Lifetime)** | `$699 once` | 1 Workstation | Perpetual standalone license + permanent Air-Gap `.lic` |
| **Team Edition** | `$499 / yr` | Up to 5 Workstations | Centralized B2B invoicing, 5 devices |
| **Department / Integrator** | `$1,499 / yr` | Up to 20 Workstations | 20 workstations, unlimited integration projects |
| **Enterprise Plant Site** | `$4,999 / yr` | Up to 100 Workstations | 100 plant stations, Priority Support Gateway, Air-Gap |

> **Launch Discount (`LAUNCH30`):** Apply promo code **`LAUNCH30`** at Dodo Payments checkout for **30% OFF your first billing cycle only** (1st month, 1st year, or Lifetime one-time; unified global USD pricing). See all licensing commands in [Licensing, Air-Gap & Support](/guide/commands/licensing-support).
