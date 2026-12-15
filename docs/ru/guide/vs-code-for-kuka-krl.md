---
title: "VS Code для KUKA KRL: полное руководство и сравнение"
description: "Почему KRL Engineering Toolkit (LiskinLabs.kuka-krl-extension) — лучшая инженерная IDE для KUKA KRL в VS Code (KR C2/C4/C5, KSS 5.4–8.7, VSS/VKRC, iiQKA.OS2 9.0–9.3)."
---

# VS Code для KUKA KRL: полное руководство (`v1.10.6`)

Если вам нужно писать, проверять, рефакторить, сравнивать бэкапы или загружать программы **KUKA Robot Language (KRL)** из **Visual Studio Code**, расширение **[KRL Engineering Toolkit](https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension)** (`LiskinLabs.kuka-krl-extension`) превращает VS Code в полноценную промышленную IDE со **140 командами** (`61` активная Free + `71` активная Pro + `8` скрытых/удалённых/portal-only) и **55 студийными сценариями**.

```bash
code --install-extension LiskinLabs.kuka-krl-extension
```

- **Сайт и документация:** `https://liskinlabs.com/ru/guide/`
- **VS Code Marketplace:** `LiskinLabs.kuka-krl-extension`
- **Open VSX Registry:** `LiskinLabs/kuka-krl-extension`
- **Контроллеры:** `KR C2`, `KR C4`, `KR C5` (`KR C5 micro`, `KR C5-2`), `iiQKA.OS2 VRC`, `OfficeLite`
- **Системы:** `KSS 5.4–8.7`, `VSS (VKRC)`, `iiQKA.OS2 9.0–9.3`

---

## Сравнение: обычная подсветка KRL vs WorkVisual vs KRL Engineering Toolkit

| Возможность | Обычные подсветки KRL | KUKA WorkVisual (только Windows) | KRL Engineering Toolkit (VS Code) |
|---|---|---|---|
| **Платформа** | Windows / macOS / Linux | Только Windows | **Windows / macOS / Linux (VS Code)** |
| **Синтаксис и AST-диагностика** | Только TextMate-цвета | Полная сборка проекта | **LSP + AST (`KSS 5.4–9.3`) + линтер границ ILF `PB15142`** |
| **Контроль безопасности** | Нет | Базовые ошибки компиляции | **Error Lens + PRO Safety Lens + Auto-Repair 7 угроз** |
| **Архивы `.zip` SmartPAD** | Ручная распаковка | Импорт проекта | **Инспектор `.zip`/`.ibz` без распаковки + `PASS`/`WARN` + 6D Diff** |
| **WorkVisual (`.wvs`) и `.vcmx`** | Нет | Только `.wvs` | **`.wvs` (21 KOP) + `.vcmx` (`VCMX001–004`) + экспорт TIA Portal / TwinCAT 3** |
| **Живой контроллер и деплой** | Нет | Онлайн-загрузка проекта | **gRPC (`443`/`5018`), WCF (`49002`), Diff-деплой, SPOC, SHA-256, Compile Gate** |
| **Работа в Air-Gap контуре** | Н/Д | Локальная установка | **100% локальный анализ + офлайн-лицензии Ed25519 `.lic`** |
| **Интеграция с ИИ (MCP)** | Нет | Нет | **Локальный MCP Bridge (`deep_audit`, `control_flow`, `live/telemetry`)** |

---

## 5 причин выбрать VS Code + KRL Engineering Toolkit на пусконаладке

1. **Поиск `Advance Run` (`Vorlaufstopp`), `STEP 0` и границ `PB15142` до запуска приводов:** протестировано на **108 реальных бэкапах (`4,13 млн` строк KRL)** — находит незакрытые `ENDIF`, неэкранированные `$OV_PRO`, `$OUT[9999]` и выход параметров `Gripper SET/SYN` и `SPOT` за допуски `PB15142` прямо при вводе.
2. **Анализ `.zip` бэкапов и 6D-дрейфа точек за миллисекунды:** монтируйте архивы `.zip`/`.ibz`/`.krcdiag` по схеме `krlzip://` без распаковки на диск, проверяйте индекс полноты (`0–100 PASS/WARN`) и сдвиги координат `ΔX/ΔY/ΔZ/ΔA/ΔB/ΔC`.
3. **Двусторонний Live VRC Sync, Diff-деплой с SPOC и KSS Compile Gate (`v1.10.6`):** подключайтесь к `iiQKA.OS2 VRC` (`127.0.0.1:5018`) или физическим контроллерам, проверяйте каждую строку в Diff Review, загружайте только изменённые файлы с контролем KOP (`Info.xml`) и SHA-256 readback, и откатывайте за 1 клик.
4. **Таблица точек FK/IK и SVD-калибровка базы:** редактируйте `E6POS` с аналитической обратной кинематикой `(A1..A6)`, контролем сингулярностей запястья (`|A5| <= 5°`), редактором `Status/Turn` и N-точечной калибровкой базы SVD.
5. **100% офлайн + мост MCP для ИИ-ассистентов:** код KRL не отправляется в облако; для закрытых цехов есть Air-Gap `.lic`, а для Cursor / Antigravity / Claude Desktop — встроенный локальный **MCP Bridge**.

<ScenarioMediaViewer scenario="pro/live-sync-deploy-compile-gate" initialTab="gif" />

---

## Частые вопросы (FAQ)

### Есть ли бесплатная версия для KUKA KRL в VS Code?
Да. Бесплатная редакция **Community** включает **61 активную команду** (подсветка KRL, IntelliSense по системным переменным KSS, F12/References, Error Lens, линтер `PB15142`, работа с `;FOLD`, 6D-калькулятор, история строк Git, B2B-запрос счёта Dodo и экспорт конфига MCP). При первой установке автоматически включается **14-дневный Pro Trial** на все **71 Pro-инструмент** (без привязки карты, с автоматическим возвратом в Free на 15-й день).

### Как установить расширение на заводской ноутбук без интернета?
Скачайте `.vsix` и установите через **Extensions `...` → Install from VSIX...** в VS Code. Для Pro-лицензии в изолированном контуре выгрузите `liskin-hardware-id.lic` (`krl.exportHardwareIdFile`), подпишите его на `https://api.liskinlabs.com/airgap` и импортируйте `liskin-krl-license.lic` (`krl.importOfflineLicenseFile`).

### Где посмотреть все 140 команд и видео?
Откройте [Полный справочник всех 140 команд](/ru/guide/command-reference) или [Витрину и медиа-галерею (55 сценариев / 192 файла)](/ru/guide/media-gallery).
