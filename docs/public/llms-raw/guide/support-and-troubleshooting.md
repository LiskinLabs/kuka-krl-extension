---
title: "Support & Troubleshooting — KRL Engineering Toolkit"
description: "Direct Engineering Support with Cloudflare Relay status (Online/Offline), delivery states (Delivered/Failed/Retry), TLS Certificate Pin resets, and live controller connection FAQ."
---

# Support & Troubleshooting

Diagnostics for Direct Engineering Support (`Cloudflare Relay`), TLS certificate trust (`TOFU`), and controller network discovery.

## 1. Direct Engineering Support (`Cloudflare Relay v1.10.3`)

Built-in support chat inside VS Code connects to Liskin Labs engineering support without leaking local workspace paths or sensitive credentials:

- **Live Relay Status Indicator**: Displays `Cloudflare Relay: Online` / `Offline` / `Standby` / `Disabled` (`krl.checkSupportStatus`).
- **Per-Message Delivery States**: Every message and attachment reports `Sending`, `Delivered`, or `Failed` (with root-cause error tooltip such as socket/TLS timeout) and a one-click **`Retry`** button that resends in-place without duplicating chat bubbles.
- **Transient Network Retries**: Automatic `15 s` timeout per message attempt and `30 s` per `.zip` attachment (`krl.exportBackupZip`, `krl.sendSelectionToChat`).

<ScenarioMediaViewer scenario="free/support-and-telegram" initialTab="png" />

## 2. TLS Certificate Pinning Reset (`TOFU`)

For KR C5 / `iiQKA.OS2` controllers using private CAs, KRL Engineering Toolkit pins the leaf certificate SHA-256 fingerprint per `host:port` on first connection (**Trust & Connect**).

If a controller certificate is rotated or replaced on the plant floor, subsequent connections are blocked with an old-vs-new fingerprint mismatch alert until you reset the pin:

1. Run **`KRL: Clear Trusted Controller Certificates`** (`krl.live.clearTrustedCertificates`) from Command Palette (`Ctrl+Shift+P`).
2. Reconnect with `krl.live.connect` and verify the new SHA-256 fingerprint in the **Trust & Connect** modal.

<ScenarioMediaViewer scenario="free/live-certificate-trust" />

## 3. Common Connection & Commissioning FAQ

| Symptom | Root Cause | Resolution |
|---|---|---|
| `127.0.0.1` fails on port `443` | Local iiQKA.OS2 VRC listens on `5018`, not `443` | Use `127.0.0.1:5018` (`VIRTUAL CONTROLLER`); loopback auto-resolves `5018` when default port `443` is left unchanged. |
| `CrossMeld 1419 / 1516` polling noise | `$ACT_TOOL < 0` or `$ACT_BASE < 0` active on controller | Automatically suppressed in v1.9.24+; ensure a valid `TOOL` and `BASE` are active when inspecting Cartesian TCP. |
| `Deploy` aborts with KOP mismatch | Target controller lacks a technology package listed in `Info.xml` | Install matching KOP on the controller/VRC or exclude unsupported tech modules before deploying. |
| `Compile Gate` flags new syntax error | Uploaded `.src`/`.dat` failed `SynchronizeMirror -> AnalyzeAllKrlFiles` | Click **`Rollback deploy`** in the notification to restore snapshots via SPOC with SHA-256 verification. |
| `Support Chat` shows `Failed` | Factory OT firewall blocks outbound HTTPS to `Cloudflare Relay` | Check `Cloudflare Relay` indicator, export a sanitized ZIP via `krl.exportBackupZip`, and retry from an internet-connected station or click `Retry` once proxy is active. |
