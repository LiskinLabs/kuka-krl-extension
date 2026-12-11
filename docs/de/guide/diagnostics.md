# Industrial-Grade Diagnostics & Safety Inspection

<span class="badge pro">Pro Feature</span>

Catch syntax crashes, high-velocity hazards, and physical collision risks before running code on the real robot controller. 

## Strict Block Balance

Flags missing or orphaned block endings (`IF/ENDIF`, `FOR/ENDFOR`, `LOOP/ENDLOOP`). Handles complex KRL syntax without false positives.

## Type Validation & Collision Guard

Warns you if movements (`PTP`, `LIN`, `CIRC`) are declared before active `$TOOL` or `$BASE` values have been initialized in the current routine.

## Silent Error Blocker (Non-ASCII)

Cyrillic comments or invisible non-ASCII characters inside executable lines cause quiet compiler failures on KRC controllers. Pro safety checks detect and pinpoint them immediately.

![Industrial Diagnostics](/media/v1103/free/control-center/control_center_teaser.gif)

---

## v1.10.3 Studio-Nachweise: Syntax & LSP, Safety Lens, Auto-Repair-Diff & Diagnose

![KRL Smart Autocomplete & System Variables](/media/v1103/free/syntax-and-lsp/lsp_autocomplete.png)
![KRL Echtzeit-Syntax- und Semantikdiagnose](/media/v1103/free/syntax-and-lsp/lsp_syntax_error_before.png)
![KRL Syntax, Hover, Referenzen, Folding & Quick-Fix](/media/v1103/free/syntax-and-lsp/syntax_and_lsp_demo.gif)
![Safety Lens Crimson Overlays](/media/v1103/pro/safety-lens/safety_lens.png)
![Auto-Repair Side-by-Side Diff](/media/v1103/pro/safe-autorepair-and-cleanup/autorepair_preview.png)
![Full Workspace Problems Panel](/media/v1103/free/workspace-validation/workspace_problems_panel.png)
![Inline Error Lens](/media/v1103/free/error-lens/error_lens_inline.gif)


> [Zur vollständigen Befehlsreferenz →](/de/guide/command-reference#suite-pro-safety-lens)
> [Syntax & LSP Video-Demo →](/de/guide/command-reference#suite-free-syntax-and-lsp)
