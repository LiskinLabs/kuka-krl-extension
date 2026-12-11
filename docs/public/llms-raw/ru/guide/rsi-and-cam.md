---
title: "EthernetKRL (EKI), KUKA.RSI, G-Code/SVG и VKRC — KRL Engineering Toolkit"
description: "Валидация и генерация EthernetKRL XML, драйверы реального времени KUKA.RSI (4 мс / 12 мс), импорт ЧПУ G-Code и SVG, а также комплекс VW VKRC / VASS 5 и 6."
---

# `EthernetKRL`, `KUKA.RSI`, G-Code/SVG и `VKRC / VASS`

Генерация и проверка сетевых протоколов обмена, импорт CAM-траекторий из ЧПУ/вектора и инструменты для стандарта концерна VW (`VKRC / VASS 5 & 6`).

## 1. `EthernetKRL` (EKI) XML-валидатор и генератор

- **`krl.validateEkiXml` и `krl.generateEkiCode`**: проверяет XML-конфигурации каналов (`BYTE`/`STREAM`, опциональный `Type` у `<SEND>`) и генерирует код `iiQKA.EthernetKRL 6.x` / `KSS 8.x` с проверкой `RET.Msg_No <> 0` после `EKI_Init`.

<ScenarioMediaViewer scenario="pro/eki-validator-and-codegen" />

## 2. `KUKA.RSI` (4 мс / 12 мс) сенсорные циклы

- **`krl.validateRsiXml` и `krl.generateRsiCode`**: проверяет `SensorInterface/*.xml` (`<ROOT>`, `<CONFIG>`, `<SENTYPE>`, непрерывность `INDX`) и генерирует драйверы `#IPO_FAST` (4 мс) / `#IPO` (12 мс) с проверкой статуса `RSI_ACTIVATE` перед `RSI_PROCESS_ON()`.

<ScenarioMediaViewer scenario="pro/rsi-validator-and-codegen" />

## 3. Импорт ЧПУ G-Code (`.nc`) и вектора `.svg`

- **`krl.importGcodeToKrl`**: переводит `G0`/`G1`/`G2`/`G3` (включая дуги `I, J, K` / `R` в `CIRC`/`SCIRC`) и геометрию SVG (`<path>`, `<rect>`, `<circle>`) в модули `.src` + `.dat` с безопасными отводами `Z_Safe`.

<ScenarioMediaViewer scenario="pro/gcode-svg-import" />

## 4. Промышленный комплекс VW `VKRC / VASS 5 & 6`

- **`krl.checkVkrcStatus`, `krl.convertKrcVkrc`, `krl.semanticInterlockDiff`, `krl.vkrcIndustrialSuite`**: двусторонний перевод KRC ↔ VKRC, аудит последовательностей `Folge` / `UP` и семантическое сравнение блокировок (`VASS 5 & 6`).

<ScenarioMediaViewer scenario="pro/vkrc-and-vass-suite" />

> Все 8 команд раздела — в [Справочнике по EKI, RSI и VKRC](/ru/guide/commands/eki-rsi-vkrc).
