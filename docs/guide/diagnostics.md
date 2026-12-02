# Industrial-Grade Diagnostics & Safety Inspection

<span class="badge pro">Pro Feature</span>

Catch syntax crashes, high-velocity hazards, and physical collision risks before running code on the real robot controller. 

## Strict Block Balance

Flags missing or orphaned block endings (`IF/ENDIF`, `FOR/ENDFOR`, `LOOP/ENDLOOP`). Handles complex KRL syntax without false positives.

## Type Validation & Collision Guard

Warns you if movements (`PTP`, `LIN`, `CIRC`) are declared before active `$TOOL` or `$BASE` values have been initialized in the current routine.

## Silent Error Blocker (Non-ASCII)

Cyrillic comments or invisible non-ASCII characters inside executable lines cause quiet compiler failures on KRC controllers. Pro safety checks detect and pinpoint them immediately.

![Industrial Diagnostics](/media/kuka_control_center.gif)

---

## v1.9.32 Studio Proofs: Safety Lens, Auto-Repair Diff & Workspace Audit

![Safety Lens Crimson Overlays](/media/v1932/pro/safety-lens/safety_lens.png)
![Auto-Repair Side-by-Side Diff](/media/v1932/pro/safe-autorepair-and-cleanup/autorepair_preview.png)
![Full Workspace Problems Panel](/media/v1932/free/workspace-validation/workspace_problems_panel.png)
![Inline Error Lens](/media/v1932/free/error-lens/error_lens_inline.gif)


> [Full Command Reference & Step-by-Step Guide →](/guide/command-reference#suite-pro-safety-lens)
