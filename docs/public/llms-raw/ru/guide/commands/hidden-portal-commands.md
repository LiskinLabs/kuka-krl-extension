---
title: "Скрытые, удалённые и Portal-Only команды (9) — KRL Engineering Toolkit"
description: "Объяснение 9 команд из commandVisibility.ts: 5 REMOVED, 1 hidden и 3 PORTAL_ONLY."
---

# Скрытые, удалённые и Portal-Only команды (9)

Из **140 команд** в `extension/package.json` активный полевой интерфейс включает **131 команду**, а остальные **9** управляются политикой `extension/client/src/features/commandVisibility.ts` (оставлены в манифесте для обратной совместимости, но скрыты из дерева команд и Control Center).

<DocCallout type="note" title="Без синтетических скриншотов портала">

Для `portal-only` команд не используются моковые скриншоты личного кабинета (`b2b_angebot.png` исключён); в документации показан реальный вход в портал Dodo Payments из Control Center (`free/b2b-invoices/b2b_portal_entry.png`).

</DocCallout>

| Command ID | Статус | Причина | Актуальная замена | Карточка |
|---|---|---|---|---|
| `krl.diffWithPrevious` | `hidden` | Скрыта из палитры команд; вызывается только из PRO Git Graph (`krl.viewGitGraph`). | Используйте `krl.viewGitGraph` (PRO) или `krl.compareTwoRevisions` (FREE). | [Перейти](/ru/guide/commands/fold-sort-git#krl-diffwithprevious) |
| `krl.copyCommitMessage` | `removed` | Устаревший алиас (`REMOVED_COMMAND_IDS`); убран из field UI с сохранением регистрации. | Используйте `krl.viewLineHistory` или стандартный Source Control VS Code. | [Перейти](/ru/guide/commands/fold-sort-git#krl-copycommitmessage) |
| `krl.toggleGitLensInlineBlame` | `removed` | Устаревший переключатель (`REMOVED_COMMAND_IDS`); hover blame работает автоматически. | Наведите курсор на строку или вызовите `krl.showLineBlameDetails`. | [Перейти](/ru/guide/commands/fold-sort-git#krl-togglegitlensinlineblame) |
| `krl.promptVkrcPro` | `removed` | Устаревший диалог перехода на Pro (`REMOVED_COMMAND_IDS`); заменён на VKRC Suite и Control Center. | Используйте `krl.vkrcIndustrialSuite` / `krl.checkVkrcStatus`. | [Перейти](/ru/guide/commands/quick-actions-workspace#krl-promptvkrcpro) |
| `krl.viewRobotImage` | `removed` | Удалённый просмотрщик (`REMOVED_COMMAND_IDS`); дерево Fleet Explorer отображает иконки роботов напрямую. | Используйте `krl.fleetExplorer.refresh` в дереве Fleet & Robots. | [Перейти](/ru/guide/commands/quick-actions-workspace#krl-viewrobotimage) |
| `krl.configureRobotImageCatalogPath` | `removed` | Удалённый выбор каталога изображений (`REMOVED_COMMAND_IDS`). | Настройка не требуется; Fleet Explorer определяет модели автоматически. | [Перейти](/ru/guide/commands/quick-actions-workspace#krl-configurerobotimagecatalogpath) |
| `krl.requestCorporateInvoice` | `portal-only` | Portal-only (`PORTAL_ONLY_COMMAND_IDS`); корпоративные счета и КП выставляются в веб-портале Dodo Payments. | Открывается через `krl.openCustomerPortal` (Control Center → Account & Support). | [Перейти](/ru/guide/commands/licensing-support#krl-requestcorporateinvoice) |
| `krl.downloadLatestInvoice` | `portal-only` | Portal-only (`PORTAL_ONLY_COMMAND_IDS`); кнопка убрана из IDE в пользу веб-портала Dodo Payments. | Скачивание доступно через `krl.openCustomerPortal`. | [Перейти](/ru/guide/commands/licensing-support#krl-downloadlatestinvoice) |
| `krl.manageInvoices` | `portal-only` | Portal-only (`PORTAL_ONLY_COMMAND_IDS`); история счетов и управление подпиской находятся в портале Dodo Payments. | Открывается через `krl.openCustomerPortal` или `krl.manageSubscription`. | [Перейти](/ru/guide/commands/licensing-support#krl-manageinvoices) |

<ScenarioMediaViewer scenario="free/b2b-invoices" initialTab="png" />
