# Workspace-Wide Dead-Code Analysis

<span class="badge pro">Pro Feature</span>

Ensure your code meets the high standards of automotive manufacturers (VASS, BMW, Stellantis). Industrial standards require clean, optimized codebases with zero unused variables.

![Dead Code Analysis Demo](/media/v1103/pro/safe-autorepair-and-cleanup/cleanup_unused_vars.gif)

## How It Works

KRL Engineering Toolkit indexes your entire workspace (all `.src`, `.dat`, and `.sub` files) to build a comprehensive dependency graph.

* **Unused Locals**: Scans for unused local variables within routines.
* **Dead Global Subroutines**: Identifies `GLOBAL DEF` subprograms that are declared but never called anywhere in the workspace.
* **Orphaned Signals**: Highlights I/O signals defined in `.dat` files that are never triggered.

## Code Quality Reports

Generate a structured codebase health report to show your client or lead engineer that the code is optimized, clean, and safe. Run `KRL: Generate Analysis Report` from the Command Palette.

---

## Limpieza de Código Muerto, Ordenación e Higiene Git (v1.10.3)

![Auto-Repair & Dead-Code Preview](/media/v1103/pro/safe-autorepair-and-cleanup/autorepair_preview.png)
![Declarations Before Sorting](/media/v1103/free/sort-declarations/sort_before.png)
![Declarations After Sorting](/media/v1103/free/sort-declarations/sort_after.png)
![Acceptance Report ISO 10218](/media/v1103/pro/reports-and-acceptance/acceptance_report.png)


> [Ver en la Referencia Completa de Comandos →](/es/guide/command-reference#suite-pro-safe-autorepair-and-cleanup)
