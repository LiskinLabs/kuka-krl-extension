---
title: "Установка и настройка — KRL Engineering Toolkit v1.10.6"
description: "Установка KRL Engineering Toolkit из VS Code Marketplace или VSIX, переключение 6 языков, 14-дневный Pro Trial, Air-Gap (.lic) активация и B2B-портал."
---

# Установка и настройка

Пошаговое руководство по установке, выбору языка и онлайн/офлайн-активации **KRL Engineering Toolkit v1.10.6** на рабочих ноутбуках и в изолированных цеховых контурах.

<DocSteps>

### Установка из VS Code Marketplace или Open VSX
1. Откройте VS Code (`Ctrl + Shift + X` — Расширения).
2. Найдите **`KRL Engineering Toolkit`** (Liskin Labs) и нажмите **Install**.
3. Для цеховых ПК без интернета скачайте `kuka-krl-extension-1.10.6.vsix` и выберите **Extensions `...` → Install from VSIX...** (перезагрузка не требуется).

### Запуск Control Center и выбор языка
Откройте **Quick Actions** в панели **KUKA Commands** или выполните **`KRL: Открыть центр управления`** (`krl.openControlCenter`). Переключайте интерфейс между **6 языками** (`EN`, `RU`, `DE`, `ES`, `IT`, `TR`) прямо в шапке или через `krl.switchLanguage`.

<ScenarioMediaViewer scenario="free/control-center" initialTab="gif" />

### Автоматический 14-дневный Pro Trial или активация ключа
При первой установке автоматически активируется **14-дневный Pro Trial** (открыты все **71 активная PRO-команда**, без карты и оформления подписки), а на 15-й день расширение само возвращается в бесплатную редакцию Community без каких-либо списаний. Для покупки или запроса корпоративного счёта откройте **`View Pricing Plans & Upgrade Options`** (`krl.openPricingPlans`), **`Request B2B Quote / Invoice (Dodo Payments)`** (`krl.requestCorporateInvoice`) или введите ключ в **Support & Service → Activate Pro License**.

<ScenarioMediaViewer scenario="free/licensing-and-trial" />

</DocSteps>

## Air-Gap офлайн-активация (`.lic`, Ed25519)

Для закрытых производственных сетей без выхода в интернет используется детерминированный криптографический обмен `.lic`-файлами:

1. На изолированном ноутбуке выполните **`krl.exportHardwareIdFile`** (`KRL: Экспорт файла Hardware ID (.lic)`), сохранив `liskin-hardware-id.lic`.
2. На ПК с интернетом загрузите файл на [api.liskinlabs.com/airgap](https://api.liskinlabs.com/airgap), введите ключ и скачайте подписанный `liskin-krl-license.lic`.
3. На цеховом ноутбуке выполните **`krl.importOfflineLicenseFile`**. Проверка подписи Ed25519 происходит полностью офлайн без сетевых запросов.

<ScenarioMediaViewer scenario="free/airgap-offline-licensing" initialTab="png" />

## B2B-счета и портал покупателя (Dodo Payments MoR)

<DocCallout type="note" title="Официальный B2B-биллинг через Merchant of Record">

Все платежи, налоги, проверка VAT ID (EU VAT `0%` Reverse Charge) и закрывающие PDF-документы обрабатываются официально через **Dodo Payments** (Merchant of Record). Инженер может прямо в VS Code сформировать B2B Checkout и коммерческое предложение для работодателя через **`krl.requestCorporateInvoice`** (**Control Center → Account & Support → Billing**), а история счетов доступна по кнопке **`krl.openCustomerPortal`**.

</DocCallout>

<ScenarioMediaViewer scenario="free/b2b-invoices" initialTab="png" />

## Тарифы и лицензирование

| Тариф | Цена | Активации | Ключевое отличие |
|---|---|---|---|
| **Engineer Pro (Monthly)** | `$19 / мес` | 1 рабочая станция | KRC2–KRC5 и iiQKA.OS2, офлайн-кэш 30 дней |
| **Engineer Pro (Annual)** | `$149 / год` | 1 рабочая станция | Скидка 35%, Air-Gap `.lic` на 1 год, все 71 PRO-команда |
| **Engineer Pro (Lifetime)** | `$699 разово` | 1 рабочая станция | Бессрочная лицензия + постоянный Air-Gap `.lic` |
| **Team Edition** | `$499 / год` | До 5 станций | Централизованные B2B-инвойсы, 5 устройств |
| **Department / Integrator** | `$1,499 / год` | До 20 станций | До 20 станций, неограниченно проектов интеграции |
| **Enterprise Plant Site** | `$4,999 / год` | До 100 станций | 100 станций завода, приоритетная поддержка, Air-Gap |

> Единый глобальный тариф в USD с официальным приёмом платежей и налогов через **Dodo Payments** (Merchant of Record). Для юридических лиц и отделов закупок доступен прямой запрос B2B-счёта и VAT `0%` через **`krl.requestCorporateInvoice`**. Полный список команд лицензирования — в разделе [Лицензирование, Air-Gap и поддержка](/ru/guide/commands/licensing-support).
