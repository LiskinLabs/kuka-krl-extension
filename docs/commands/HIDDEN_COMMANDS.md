# 12 команд вне палитры, дерева и Control Center

«Недоступно нигде» в аудите означает: нет статического placement в `commandPalette`, `editor/context`, `explorer/context`, `KUKA Commands tree` или `Control Center`. Это не всегда мёртвая команда: часть вызывается из webview, статус-бара или внутреннего command ID.

| Команда | Статус | Где вызывается | Обзор |
|---|---|---|---|
| `krl.errorLens.toggleInlineMessage` | internal | только command ID / потенциальный context menu | Переключает inline-текст Error Lens. Сейчас не вызывается из меню/палитры; логичное место — editor/context submenu `KRL: Error Lens`. |
| `krl.errorLens.searchForProblem` | internal | только command ID | Открывает веб-поиск по тексту диагностики. Нужен editor/context или code action. |
| `krl.errorLens.disableLine` | internal | только command ID | Вставляет `; @krl-ignore` на текущую строку. Нужен editor/context или code action; иначе оператор не найдёт команду. |
| `krl.errorLens.copyProblemCode` | internal | только command ID | Копирует код диагностики на текущей строке. Нужен editor/context или code action. |
| `krl.errorLens.copyProblemMessage` | internal | только command ID | Копирует текст диагностики на текущей строке. Нужен editor/context или code action, иначе команда недостижима. |
| `krl.promptVkrcPro` | reachable | status bar + Control Center | Маркетинговый prompt VKRC/VASS. Вызывается из статус-бара и Control Center, поэтому в палитре скрыт. |
| `krl.openCustomerPortal` | reachable | Control Center → Account & Support | Открывает Dodo Payments Customer Portal: управление подпиской, счета, способы оплаты. В палитре скрыта, потому что это внешний portal-flow, а не операция над KRL-кодом. |
| `krl.checkSupportStatus` | orphan | только allowlist Control Center | Проверка support gateway. Команда зарегистрирована и разрешена в Control Center, но кнопки с её data-cmd нет. Кандидат: добавить в Support card или удалить. |
| `krl.copyCommitMessage` | internal | GitLens KRL panel / command ID | Копирует сообщение коммита. Должна вызываться из GitLens-панели/SCM context menu; в палитре скрыта. |
| `krl.diffWithPrevious` | internal | GitLens KRL panel / command ID | Сравнивает текущую строку с предыдущей ревизией. Должна вызываться из GitLens-панели/SCM context menu; в палитре скрыта. |
| `krl.manageSubscription` | reachable | Control Center → Account & Support; license panel | Управление подпиской: отмена, возврат, смена карты, поддержка. Вызывается из лицензионной панели/Control Center, не из палитры. |
| `krl.manageInvoices` | orphan | нет текущего caller-а | B2B-счета и коммерческие предложения. Команда зарегистрирована и скрыта, но в текущем UI нет кнопки/пункта меню, который её вызывает. Кандидат: вынести в Control Center Account & Support или удалить. |

## Что делать

1. `manageInvoices` и `checkSupportStatus` — добавить в Control Center Account & Support или удалить, чтобы не держать мёртвый command surface.
2. `errorLens.*` — вынести в `editor/context` submenu `KRL: Error Lens`, иначе оператор не узнает о них.
3. `diffWithPrevious` / `copyCommitMessage` — добавить в контекст GitLens-панели или SCM context menu.
4. `openCustomerPortal` / `manageSubscription` / `promptVkrcPro` — оставить скрытыми из палитры, они уже достижимы из Control Center/статус-бара.

