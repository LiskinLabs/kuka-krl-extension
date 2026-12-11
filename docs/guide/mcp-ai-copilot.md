---
title: "Model Context Protocol (MCP) AI Bridge — KRL Engineering Toolkit"
description: "Connect Antigravity, Cursor, and Claude Desktop to your local KUKA KRL workspace, deep_audit, control_flow, and live/telemetry endpoints via krl.mcp.copyConfig and krl.mcp.status."
---

# Model Context Protocol (MCP) & AI Copilot Bridge

Connect AI coding assistants (**Google Antigravity**, **Cursor**, **Claude Desktop**, **Windsurf**) directly to your local KUKA workspace diagnostics, control-flow AST, and live VRC/KRC telemetry over the local **MCP Bridge (`127.0.0.1`)**.

<DocCallout type="note" title="Security-Hardened Local Bridge">

As of v1.9.32+, the extension never auto-registers third-party bridge tokens globally. Use `krl.mcp.copyConfig` (`FREE`) to copy clean client JSON, and note that unauthenticated `/health` requests do not expose license tier or workspace paths.

</DocCallout>

## 1. Setup With `krl.mcp.copyConfig` (`FREE`)

1. Run **`KRL: Copy MCP Configuration`** (`krl.mcp.copyConfig`) from the Command Palette (`Ctrl+Shift+P`).
2. Paste the generated JSON snippet into your Antigravity, Cursor, or Claude Desktop `mcpServers` config:

```json
{
  "mcpServers": {
    "kuka-krl": {
      "command": "npx",
      "args": ["-y", "kuka-krl-mcp"],
      "env": {
        "KUKA_BRIDGE_PORT": "49152"
      }
    }
  }
}
```

<ScenarioMediaViewer scenario="free/mcp-config-copy" />

## 2. Bridge Status & `PRO` Endpoints (`krl.mcp.status`)

Run **`KRL: Check MCP Bridge Status`** (`krl.mcp.status`) to inspect active port, PID, and available REST/MCP endpoints:

| Endpoint | Tier | Capability |
|---|---|---|
| `/api/v1/safety/deep_audit` | `PRO` | Deep workspace AST audit returning `UNINIT_MOTION`, `UNBOUNDED_WAIT`, and `PB15142` findings |
| `/api/v1/analysis/control_flow` | `PRO` | Exports structured subroutine call graphs and conditional branches |
| `/api/v1/live/telemetry` | `PRO` | Streams active VRC (`127.0.0.1:5018`) or physical controller axes, TCP, mode, and alarms |
| `krl_system_variable_spec` | `FREE` | Looks up types, units, and read-only rules across 957+ KSS system variables |

<ScenarioMediaViewer scenario="pro/mcp-bridge-status" />

## 3. Open-Source MCP Ecosystem

- **Standalone MCP Server**: [LiskinLabs/kuka-krl-mcp](https://github.com/LiskinLabs/kuka-krl-mcp) (MIT)
- **KRL AI Rules & Skills**: [LiskinLabs/kuka-krl-skills](https://github.com/LiskinLabs/kuka-krl-skills)
