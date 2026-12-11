# UX fix — command tree discoverability

Дата: 2026-11-04. Область: `KUKA Commands` tree.

## 1. Причина

В 1.9.9 дерево было намеренно сведено к object navigator:

- `Live SCADA, Virtual Controller & Kinematics`;
- `Backups & Git Timeline`.

Task-команды (отчёты, motion, CAM, quality, support) остались только в
Control Center и частично в Command Palette. В результате оператор видит
2 категории и 17 команд, а найти `Generate Report`, `Sort Declarations`,
`Split Program`, `Inspect Workcell` или `Fieldbus Topology` в дереве
невозможно.

Дополнительно четыре реальные PRO-команды остались в
`REMOVED_COMMAND_IDS`, хотя были возвращены в палитру:

- `krl.inspectWorkcellLayout`;
- `krl.validateWorkcellSimulation`;
- `krl.exportWorkcellToKrl`;
- `krl.inspectFieldbusTopology`.

## 2. Решение

- Дерево снова возвращает все 7 категорий:
  1. Live SCADA / Virtual Controller / Kinematics;
  2. Backups & Git Timeline;
  3. Quick Actions & Audit;
  4. Motion, FOLD & Splines;
  5. CAM & Post-Processor;
  6. Safety & Code Hygiene;
  7. Support & Service.
- Object navigator остаётся первым, task-категории — после него.
- Workcell/Fieldbus команды убраны из `REMOVED_COMMAND_IDS` и снова видны.
- Control Center не удалён: он остаётся task-first точкой входа, дерево —
  полный обозреватель команд.

## 3. Метрики

| Метрика | 1.9.9 | После фикса |
|---|---:|---:|
| Категорий в дереве | 2 | **7** |
| Команд в дереве | 17 | **82** |
| Workcell/Fieldbus в дереве | 0 | **4** |
| Дублирование с Control Center | минимизировано | осознанный полный индекс |

## 4. Проверка

- `node tests/test_commands_tree_split.js` — 7 категорий, 82 команды.
- Проверяется наличие `krl.generateReport`, `krl.sortDeclarations`,
  `krl.inspectWorkcellLayout`, `krl.inspectFieldbusTopology`.
- `npm test` — exit 0.

## 5. Компромисс

Дерево снова содержит task-команды, которые есть в Control Center. Это
сделано осознанно: обнаруживаемость важнее принципа «одна команда — одно
место». Чтобы не превращать дерево в плоский список, все группы
свёрнуты и названы по задаче.
