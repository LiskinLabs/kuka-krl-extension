---
title: "Hidden, Removed & Portal-Only Commands (9) — KRL Engineering Toolkit"
description: "Reference for the 9 non-field-UI commands in commandVisibility.ts: 5 REMOVED, 1 hidden, and 3 PORTAL_ONLY."
---

# Hidden, Removed & Portal-Only Commands (9)

Out of **140 commands** registered in `extension/package.json`, **131** are active in the field UI while **9** are governed by `extension/client/src/features/commandVisibility.ts` (retained for backward compatibility, hidden from operator menus).

<DocCallout type="note" title="No Synthetic Portal Screenshots">

No synthetic portal screenshots are fabricated for `portal-only` billing commands (`b2b_angebot.png` is excluded); documentation shows the real Control Center entry point to the Dodo Payments Customer Portal.

</DocCallout>

| Command ID | Status | Reason | Replacement | Reference |
|---|---|---|---|---|
| `krl.diffWithPrevious` | `hidden` | Hidden from Command Palette; launched strictly inside the PRO Git Graph (`krl.viewGitGraph`) timeline. | Use `krl.viewGitGraph` (PRO) or `krl.compareTwoRevisions` (FREE). | [Details](/guide/commands/fold-sort-git#krl-diffwithprevious) |
| `krl.copyCommitMessage` | `removed` | Legacy GitLens alias (`REMOVED_COMMAND_IDS`); removed from field UI while keeping backward-compatible registration. | Use `krl.viewLineHistory` or VS Code Source Control. | [Details](/guide/commands/fold-sort-git#krl-copycommitmessage) |
| `krl.toggleGitLensInlineBlame` | `removed` | Legacy GitLens toggle (`REMOVED_COMMAND_IDS`); inline hover blame is automatic without cluttering field menus. | Hover any line or use `krl.showLineBlameDetails`. | [Details](/guide/commands/fold-sort-git#krl-togglegitlensinlineblame) |
| `krl.promptVkrcPro` | `removed` | Legacy upsell prompt (`REMOVED_COMMAND_IDS`); superseded by Control Center billing & PRO VKRC Suite. | Use `krl.vkrcIndustrialSuite` / `krl.checkVkrcStatus`. | [Details](/guide/commands/quick-actions-workspace#krl-promptvkrcpro) |
| `krl.viewRobotImage` | `removed` | Removed legacy viewer (`REMOVED_COMMAND_IDS`); Fleet Explorer renders robot icons directly via `iconPath`. | Use `krl.fleetExplorer.refresh` in the Fleet & Robots tree. | [Details](/guide/commands/quick-actions-workspace#krl-viewrobotimage) |
| `krl.configureRobotImageCatalogPath` | `removed` | Removed legacy catalog path picker (`REMOVED_COMMAND_IDS`). | No setup needed; Fleet Explorer auto-detects robot models. | [Details](/guide/commands/quick-actions-workspace#krl-configurerobotimagecatalogpath) |
| `krl.requestCorporateInvoice` | `portal-only` | Portal-only (`PORTAL_ONLY_COMMAND_IDS`); corporate B2B quotes and VAT invoices are issued on Dodo Payments Web Portal. | Open via `krl.openCustomerPortal` (Control Center → Account & Support). | [Details](/guide/commands/licensing-support#krl-requestcorporateinvoice) |
| `krl.downloadLatestInvoice` | `portal-only` | Portal-only (`PORTAL_ONLY_COMMAND_IDS`); dead IDE button removed after v1.9.32 QA audit. | Open via `krl.openCustomerPortal`. | [Details](/guide/commands/licensing-support#krl-downloadlatestinvoice) |
| `krl.manageInvoices` | `portal-only` | Portal-only (`PORTAL_ONLY_COMMAND_IDS`); subscription and invoice history live in Dodo Payments Portal. | Open via `krl.openCustomerPortal` or `krl.manageSubscription`. | [Details](/guide/commands/licensing-support#krl-manageinvoices) |

<ScenarioMediaViewer scenario="free/b2b-invoices" initialTab="png" />
