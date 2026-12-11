---
title: "Мост Model Context Protocol (MCP) для ИИ — KRL Engineering Toolkit"
description: "Подключение Antigravity, Cursor и Claude Desktop к диагностике KRL, deep_audit, control_flow и живой телеметрии контроллера через локальный MCP-мост."
---

# Мост Model Context Protocol (MCP) и ИИ-ассистенты

Подключайте современные ИИ-среды (**Google Antigravity**, **Cursor**, **Claude Desktop**, **Windsurf**) к локальному анализу проекта KRL, графу потока управления и живой телеметрии контроллера через встроенный **MCP Bridge (`127.0.0.1`)**.

<DocCallout type="note" title="Безопасная локальная интеграция">

Начиная с v1.9.32, расширение не записывает глобальные токены доступа в сторонние клиенты автоматически. Используйте `krl.mcp.copyConfig` (`FREE`) для копирования чистой JSON-конфигурации; эндпоинт `/health` без авторизации не раскрывает статус лицензии и пути к проекту.

</DocCallout>

## 1. Быстрая настройка через `krl.mcp.copyConfig` (`FREE`)

1. Выполните **`KRL: Скопировать конфигурацию MCP`** (`krl.mcp.copyConfig`) в палитре команд (`Ctrl+Shift+P`).
2. Вставьте полученный JSON в раздел `mcpServers` вашего клиента Antigravity, Cursor или Claude Desktop:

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

## 2. Статус моста и `PRO`-эндпоинты (`krl.mcp.status`)

Вызовите **`KRL: Проверить статус MCP Bridge`** (`krl.mcp.status`) для проверки активного порта, PID и доступных эндпоинтов:

| Эндпоинт / Инструмент | Тариф | Назначение |
|---|---|---|
| `/api/v1/safety/deep_audit` | `PRO` | Глубокий AST-аудит безопасности (`UNINIT_MOTION`, `UNBOUNDED_WAIT`, `PB15142`) |
| `/api/v1/analysis/control_flow` | `PRO` | Выгрузка графа вызовов подпрограмм и ветвлений логики |
| `/api/v1/live/telemetry` | `PRO` | Живые координаты осей, TCP, режим работы и сообщения SmartPAD с VRC (`127.0.0.1:5018`) или реального робота |
| `krl_system_variable_spec` | `FREE` | Справочник типов, единиц измерения и правил записи для 957+ системных переменных KSS |

<ScenarioMediaViewer scenario="pro/mcp-bridge-status" />

## 3. Открытая экосистема MCP

- **Автономный MCP-сервер**: [LiskinLabs/kuka-krl-mcp](https://github.com/LiskinLabs/kuka-krl-mcp) (MIT)
- **Правила и навыки KRL для ИИ**: [LiskinLabs/kuka-krl-skills](https://github.com/LiskinLabs/kuka-krl-skills)
