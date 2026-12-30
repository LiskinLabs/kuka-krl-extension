# Privacy Policy & GDPR Compliance Statement

**KRL Engineering Toolkit for Visual Studio Code**  
*Last updated: 2026-12-28*  
*Liskin Labs / Silvestr Liskin Engineering*

---

## 1. Executive Summary & Core Commitment

Liskin Labs designs and engineers industrial-grade development tooling for roboticists, automation engineers, and manufacturing plants worldwide. We are strictly committed to data privacy, industrial confidentiality, and full compliance with the European Union General Data Protection Regulation (**GDPR - Regulation (EU) 2016/679**), the **ePrivacy Directive**, and international cybersecurity standards.

### [SECURITY] The Industrial Air-Gap Guarantee
- **Zero Proprietary Code Exfiltration:** All KRL syntax parsing, AST analysis, kinematics calculations, coordinate transformations (`BASE_DATA`, `TOOL_DATA`), block diagrams, backup diffing, and variable inspections execute **100% locally on your workstation**.
- **No Remote Code Processing:** Your robot programs (`.src`), data lists (`.dat`), safety configurations, workcell archives (`.wvs`, `.vcmx`, `.ibz`), and proprietary automation formulas never leave your local environment and are never uploaded to any cloud service.
- **Air-Gap Capable:** The extension operates completely offline in isolated factory networks via signed offline Ed25519 `.lic` entitlement files.

---

## 2. Anonymous Telemetry & Data Minimization (GDPR Art. 5(1)(c))

To improve software compatibility, stability, and engineering workflows across industrial environments, **KRL Engineering Toolkit** follows the standard Visual Studio Code telemetry model (`krl.telemetry.enabled`, enabled by default) and strictly honors VS Code's built-in privacy controls:

- Telemetry only runs in **trusted workspaces** (`workspace.isTrusted`) when both **`vscode.env.isTelemetryEnabled`** (`telemetry.telemetryLevel` not set to `"off"`) and **`krl.telemetry.enabled`** are active, and **`krl.silentIndustrialMode`** is disabled.
- **Daily Local Aggregation & Rate Limits:** Usage telemetry (install/update events, feature counters, LSP startup/restart stability metrics, and session duration) is buffered locally and sent at most **once every 24 hours** (`DAILY_BATCH`, capped at 60 KB, with automatic backoff on HTTP 429) only when **`telemetry.telemetryLevel`** is `"all"`. Sanitized crash and error diagnostics also run when `telemetry.telemetryLevel` is `"error"` or `"crash"`, deduplicated by a 16-hex error signature (at most once per signature per day, max 10/day) and accompanied only by the last 10 non-PII action breadcrumbs (never file names, paths, or source code).
- **Full Transparency (`KRL: Preview Telemetry Payload`):** At any time, run **`KRL: Preview Telemetry Payload`** (`krl.previewTelemetry`) from the Command Palette to inspect the exact sanitized JSON payload locally without transmitting anything.
- **Explicit-Consent Error Reports When Telemetry Is Off:** When background telemetry is disabled (excluding Restricted Mode and `krl.silentIndustrialMode`), the extension never sends error reports automatically. On an extension error, it may show an optional rate-limited prompt inviting you to preview and explicitly send an anonymized error report (no robot code, paths, emails, or license keys; includes sanitized stack trace, breadcrumbs, and environment versions) or mute future prompts (`Don't ask again`).
- All telemetry is strictly **anonymous technical and aggregate usage data** (extension version, installation source such as Marketplace, Open VSX, or manual VSIX, coarse country/region and network ASN/provider name without storing raw IP addresses, coarse RAM and KRL file-count buckets, KSS compatibility context and detection source, aggregate feature counters, session duration, and anonymized error summaries with zero personal data or file paths). An optional company/organization label is transmitted **only** if you explicitly opt in via `krl.organization.shareForAnalytics` (default `false`).
- Commercial licensing checks and 14-day Pro trials (processed via Dodo Payments Checkout or signed Air-Gap `.lic` certificates) remain strictly scoped to license entitlement verification and seat management.

### What We NEVER Collect
- **No Personally Identifiable Information (PII):** No user names, emails, raw IP addresses, hostnames, or account identifiers are collected in anonymous telemetry.
- **No Robot Code or File Contents:** `.src`, `.dat`, `.sub`, `.wvs`, `.vcmx`, `.zip`, `.ibz`, and logs are never read for background telemetry or uploaded automatically.
- **No Personal File Trees, Paths, or Keystrokes:** No tracking of workspace directory trees, local file paths, source diffs, or typing activity.
- **No Cloud LLM / Remote Code Analysis:** No source snippets are sent to external servers.

---

## 3. Legal Basis for Processing (GDPR Art. 6)

Processing is strictly limited and grounded in:
1. **Art. 6(1)(b) Performance of a Contract:** Online license activation, seat management, commercial entitlement verification, and user-initiated support chat/diagnostic exports.
2. **Art. 6(1)(a) Explicit Consent (Opt-In Error Reports):** When automatic telemetry is disabled, one-off anonymized error reports are transmitted strictly after the user clicks **Send Report**.
3. **Art. 6(1)(f) Legitimate Interests / User Control:** Strictly anonymous, non-PII technical telemetry and runtime stability diagnostics to maintain KSS compatibility and software quality, subject to instant opt-out at any time.

---

## 4. How to Control or Disable Telemetry

You can disable all anonymous telemetry immediately at any time using any of the following settings in VS Code (`settings.json`):

### Method 1: Extension Telemetry Toggle
```json
{
  "krl.telemetry.enabled": false
}
```

### Method 2: Silent Industrial Mode (Air-Gap / Plant Lock)
```json
{
  "krl.silentIndustrialMode": true
}
```

### Method 3: Global VS Code Telemetry Setting
```json
{
  "telemetry.telemetryLevel": "off"
}
```
When `telemetry.telemetryLevel` is `"off"`, the workspace is untrusted, `krl.telemetry.enabled` is `false`, or `krl.silentIndustrialMode` is `true`, all background telemetry stays completely disabled.

---

## 5. Security & Data Retention (GDPR Art. 32)

- **Transport & Payload Encryption:** Online telemetry, licensing, and support requests use **TLS 1.3** transport encryption alongside end-to-end payload encryption.
- **Automatic 365-Day Pruning:** Anonymous technical telemetry and error-summary records (including aggregated error groups and seen-signature records) are automatically purged after **365 days**. Ephemeral hashed abuse-prevention keys used strictly for rate-limiting/spam protection expire automatically after **30 days** and never store raw IP addresses.
- **Licensing Retention:** License activation metadata is retained only as long as necessary to administer active commercial entitlements and comply with statutory billing obligations.

---

## 6. Contact & Data Protection Inquiries

For questions regarding this Privacy Policy, data subject rights (GDPR Articles 15–22), or enterprise compliance audits, please contact:

- **Email:** [info@liskinlabs.com](mailto:info@liskinlabs.com)
- **Website:** [https://liskinlabs.com](https://liskinlabs.com/)
- **In-Editor Support:** VS Code Command Palette (`Ctrl+Shift+P` → `KRL: Direct Engineering Support`, `krl.openTelegramChat`)
- **Issue Tracker:** [GitHub Issues](https://github.com/LiskinLabs/kuka-krl-extension/issues)
