---
title: "Installation & Setup — KRL Engineering Toolkit v1.10.6"
description: "Install KRL Engineering Toolkit from VS Code Marketplace or VSIX, switch between 6 languages, activate 14-day Pro Trial or Air-Gap (.lic) offline licensing, and access the B2B Portal."
---

# Installation & Setup Guide

Quickstart guide for installing, configuring, and activating **KRL Engineering Toolkit v1.10.6** on engineering laptops and air-gapped factory workstations.

<DocSteps>

### Install via VS Code Marketplace or Open VSX
1. Open VS Code (`Ctrl + Shift + X` for Extensions).
2. Search for **`KRL Engineering Toolkit`** (Liskin Labs) and click **Install**.
3. For offline stations, download `kuka-krl-extension-1.10.6.vsix` and run **Extensions `...` → Install from VSIX...** (zero restart required).

### Open KUKA Control Center & Choose Language
Click **Quick Actions** in the left **KUKA Commands** tree or run **`KRL: Open Control Center`** (`krl.openControlCenter`). Switch live across **6 languages** (`EN`, `RU`, `DE`, `ES`, `IT`, `TR`) using the header selector or `krl.switchLanguage`.

<ScenarioMediaViewer scenario="free/control-center" initialTab="gif" />

### 14-Day Automatic Pro Trial or License Activation
Fresh installations start with an **automatic 14-day Pro trial** (all **71 active PRO tools** unlocked, zero credit card required) and automatically transition back to the free Community tier on day 15 — no recurring charge unless you choose a plan. Click **`View Pricing Plans & Upgrade Options`** (`krl.openPricingPlans`) or **`Request B2B Quote / Invoice (Dodo Payments)`** (`krl.requestCorporateInvoice`) anytime, or paste an existing license key under **Support & Service → Activate Pro License**.

<ScenarioMediaViewer scenario="free/licensing-and-trial" />

</DocSteps>

## Air-Gap Offline Activation (`.lic` Ed25519 Exchange)

For automotive production networks without internet access, KRL Engineering Toolkit supports deterministic Ed25519 `.lic` file activation:

1. On the air-gapped laptop, run **`krl.exportHardwareIdFile`** (`KRL: Export Hardware ID Request (.lic)`) to save `liskin-hardware-id.lic`.
2. On an internet-connected PC, upload it to [api.liskinlabs.com/airgap](https://api.liskinlabs.com/airgap) with your License Key and download the signed `liskin-krl-license.lic`.
3. Back on the factory workstation, run **`krl.importOfflineLicenseFile`** (`KRL: Import Offline License File (.lic)`). The Ed25519 signature verifies offline with zero network polling.

<ScenarioMediaViewer scenario="free/airgap-offline-licensing" initialTab="png" />

## B2B Corporate Quotes & Invoices (Dodo Payments MoR)

<DocCallout type="note" title="Merchant of Record B2B Procurement">

All commercial billing, EU VAT `0%` Reverse Charge validation, Tax IDs, and official PDF tax invoices are handled directly by **Dodo Payments** (Merchant of Record). Engineers can generate a formal employer B2B Checkout & Quote link inside VS Code via **`krl.requestCorporateInvoice`** (**Control Center → Account & Support → Billing**) and access past receipts/invoices via **`krl.openCustomerPortal`**.

</DocCallout>

<ScenarioMediaViewer scenario="free/b2b-invoices" initialTab="png" />

## Licensing Plans

| Tier | Price | Activations | Key Differentiator |
|---|---|---|---|
| **Engineer Pro (Monthly)** | `$19 / mo` | 1 Workstation | KRC2–KRC5 & iiQKA.OS2, 30-day offline cache |
| **Engineer Pro (Annual)** | `$149 / yr` | 1 Workstation | Save 35%, 1-Year Air-Gap `.lic`, all 71 PRO tools |
| **Engineer Pro (Lifetime)** | `$699 once` | 1 Workstation | Perpetual standalone license + permanent Air-Gap `.lic` |
| **Team Edition** | `$499 / yr` | Up to 5 Workstations | Centralized B2B invoicing via Dodo Payments, 5 devices |
| **Department / Integrator** | `$1,499 / yr` | Up to 20 Workstations | 20 workstations, unlimited integration projects |
| **Enterprise Plant Site** | `$4,999 / yr` | Up to 100 Workstations | 100 plant stations, Priority Support Gateway, Air-Gap |

> Unified global USD pricing processed by **Dodo Payments** (Merchant of Record). Commercial teams requiring a corporate Tax ID / VAT 0% invoice can start directly with **`krl.requestCorporateInvoice`**. See all licensing commands in [Licensing, Air-Gap & Support](/guide/commands/licensing-support).
