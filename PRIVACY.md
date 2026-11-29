# Privacy Policy & GDPR Compliance Statement

**KRL Engineering Toolkit for Visual Studio Code**  
*Last updated: 2026-11-29*  
*Liskin Labs / Silvestr Liskin Engineering*

---

## 1. Executive Summary & Core Commitment

Liskin Labs designs and engineers industrial-grade development tooling for roboticists, automation engineers, and manufacturing plants worldwide. We are strictly committed to data privacy, industrial confidentiality, and full compliance with the European Union General Data Protection Regulation (**GDPR - Regulation (EU) 2016/679**), the **ePrivacy Directive**, and international cybersecurity standards.

### [SECURITY] The Industrial Air-Gap Guarantee
- **Zero Proprietary Code Exfiltration:** All KRL syntax parsing, AST analysis, kinematics calculations, coordinate transformations (`BASE_DATA`, `TOOL_DATA`), block diagrams, backup diffing, and variable inspections execute **100% locally on your workstation**.
- **No Remote Code Processing:** Your robot programs (`.src`), data lists (`.dat`), safety configurations, workcell archives (`.wvs`, `.vcmx`, `.ibz`), and proprietary automation formulas never leave your local environment and are never uploaded to any cloud service.
- **Air-Gap Capable:** The extension operates completely offline in isolated factory networks via signed offline Ed25519 `.lic` entitlement files.

---

## 2. Optional Diagnostics & Data Minimization (GDPR Art. 5(1)(c))

To maintain software compatibility and reliability across industrial engineering environments, **KRL Engineering Toolkit** includes an **optional, opt-in** diagnostic heartbeat (`krl.telemetry.enabled`), which is **disabled (`false`) by default**.

- When disabled (default) or when Silent Industrial Mode / global VS Code telemetry is turned off, the extension sends **no** background telemetry.
- When commercial licensing or opt-in diagnostics are active, processing is strictly limited to minimal non-content operational checks (e.g., extension version and license validation status) required to verify commercial entitlements and prevent compatibility regressions.

### What We NEVER Collect
- **No Robot Code or File Contents:** `.src`, `.dat`, `.sub`, `.wvs`, `.vcmx`, `.zip`, `.ibz`, and logs are never read for transmission or uploaded.
- **No Personal File Trees or Keystrokes:** No tracking of workspace directory trees, source diffs, or typing activity.
- **No Cloud LLM / Remote Code Analysis:** No source snippets are sent to external servers.

---

## 3. Legal Basis for Processing (GDPR Art. 6)

Any strictly minimal operational requests (such as online license activation or user-triggered support/activation actions) are processed under:
1. **Art. 6(1)(b) Performance of a Contract:** Online license activation, seat management, and commercial entitlement verification.
2. **Art. 6(1)(a) / Art. 6(1)(f) Consent & Legitimate Interests:** Optional diagnostics only when explicitly opted in via `krl.telemetry.enabled`.

---

## 4. How to Control or Disable Optional Diagnostics

Optional telemetry is **disabled by default**. You can also explicitly enforce offline/silent behavior at any time using any of the following settings in VS Code (`settings.json`):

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
When telemetry is disabled (default) or Silent Industrial Mode is enabled, all outbound diagnostic heartbeats remain disabled.

---

## 5. Security & Data Retention (GDPR Art. 32)

- **Transport Encryption:** Any user-initiated online licensing or support requests use **TLS 1.3** encryption.
- **Minimal Retention:** License activation metadata is retained only as long as necessary to administer active commercial entitlements and comply with statutory billing obligations.

---

## 6. Contact & Data Protection Inquiries

For questions regarding this Privacy Policy, data subject rights (GDPR Articles 15–22), or enterprise compliance audits, please contact:

- **Email:** [info@liskinlabs.com](mailto:info@liskinlabs.com)
- **Website:** [https://liskinlabs.com](https://liskinlabs.com/)
- **In-Editor Support:** VS Code Command Palette (`Ctrl+Shift+P` → `KRL: Direct Engineering Support`, `krl.openTelegramChat`)
- **Issue Tracker:** [GitHub Issues](https://github.com/LiskinLabs/kuka-krl-extension/issues)
