# Integración de IA con Model Context Protocol (MCP)

Conexión de herramientas avanzadas de IA a la telemetría del robot y al diagnóstico estático de proyectos KRL.

---

## Descripción general

La extensión KUKA KRL incluye un **servidor puente local MCP** en `127.0.0.1` compatible con **Cursor, Google Antigravity, Claude Code y Windsurf**, permitiendo consultar telemetría en vivo (`krl_live_telemetry`), diagnóstico estático (`krl_workspace_diagnostics`) y especificaciones de variables KSS en tiempo real.

---

## Puente MCP Local y Auditoría PRO en Vivo (v1.9.32)

![Copy MCP Client Config JSON](/media/v1932/free/mcp-config-copy/mcp_config_json.png)
![MCP Bridge Status Notification](/media/v1932/pro/mcp-bridge-status/mcp_bridge_status.png)
![PRO Deep Safety Audit JSON Response](/media/v1932/pro/mcp-bridge-status/mcp_pro_deep_audit.png)

<video src="/media/v1932/pro/mcp-bridge-status/mcp_bridge_status.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Ver en la Referencia Completa de Comandos →](/es/guide/command-reference#suite-pro-mcp-bridge-status)
