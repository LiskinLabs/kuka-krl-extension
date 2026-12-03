# Community Edition — Free Core Features

Detailed walkthrough of the 15 core free features in KRL Engineering Toolkit.


> **Neu in v1.9.33:** Alle **61 aktiven Free-Befehle** mit Videos, GIFs, Vorher/Nachher-Screenshots und Praxisbeispielen finden Sie in der [Vollständigen 137-Befehle-Referenz](/de/guide/command-reference).

---

### 1. KRL Syntax Highlighting
Full syntax parsing of `.src`, `.dat`, `.sub` files. Colorizes keywords, data types (`INT`, `REAL`, `BOOL`, `E6POS`), system variables, and WorkVisual FOLD structures.

#### Before Installation:
![Syntax Highlighting Before](/media/v1932/free/syntax-and-lsp/lsp_syntax_error_before.png)

#### After Installation:
![Syntax Highlighting After](/media/v1932/free/syntax-and-lsp/lsp_autocomplete.png)

---

### 2. Exclusive KUKA Themes (6 Tailored Color Themes)
6 professional themes tailored for factory floors and SmartPAD displays:
1. **Industrial Dark** (Signature KUKA `#FF6600`)
2. **WorkVisual Dark**
3. **WorkVisual Light**
4. **Midnight OLED**
5. **Blueprint**
6. **Industrial Light**

*Shortcut:* `Ctrl + K` `Ctrl + T`

![Theme 1](/media/v1932/free/control-center/control_center_overview.png)
![Theme 2](/media/v1932/free/file-icons-and-scaffold/file_icons_explorer.png)
![Theme 3](/media/v1932/free/fleet-and-robot-catalog/fleet_explorer.png)
![Theme 4](/media/v1932/free/syntax-and-lsp/lsp_hover_info.png)

---

### 3. Smart Autocomplete (KSS 8.7 & System Variables)
Intelligent dropdown for 957+ system variables (`$POS_ACT`, `$VEL.CP`, `$BASE`, `$TOOL`, `$IN`, `$OUT`).

![Smart Autocomplete Demo](/media/v1932/free/syntax-and-lsp/syntax_and_lsp_demo.gif)

---

### 4. Hexa-Locale Localization (EN / DE / RU / ES / IT / TR)
Native UI localization for 6 industrial languages: English, German, Russian, Spanish, Italian, and Turkish.

---

### 5. Hardware Signal Inlay Hints (`$IN` / `$OUT` / `$ANIN` / `$ANOUT`)
Displays signal names inline right next to hardware channels (e.g., `$IN[1]` `: diPartReady`).

![Inlay Hints Demo](/media/v1932/free/io-panel-and-rename/io_panel_and_rename.gif)

---

### 6. Hover Documentation & Read/Write Status
Hovering over system variables shows KSS manual info, data types, and read/write states.

![Hover Info Demo](/media/v1932/free/syntax-and-lsp/lsp_hover_info.png)

---

### 7. Cross-File Navigation (.src ↔ .dat Go-to-Definition)
Jump from point references in `.src` directly to declarations in `.dat` via `F12` or `Ctrl+Click`.

![Go-to-Definition Demo](/media/v1932/free/smart-symbol-selection/smart_symbol_selection.gif)

---

### 8. Find All References (`Shift+Alt+F12`)
List all symbol references across the workspace.

![Find All References Demo](/media/v1932/free/syntax-and-lsp/lsp_find_references.png)

---

### 9. Global KRL Formatter (Code Alignment & Indentation)
Formats assignments and `IF/FOR/WHILE` nesting via `Shift + Alt + F`.

![Code Formatter Demo](/media/v1932/free/syntax-and-lsp/syntax_and_lsp_demo.gif)

---

### 10. Quick Fold Toolbar Buttons
Top bar icons [Fold All] (`krl.foldAll`) and [Unfold All] (`krl.unfoldAll`) for instant FOLD collapse/expand.

![Quick Fold Toolbar Demo](/media/v1932/free/fold-tools/fold_tools_demo.gif)

---

### 11. KUKA COMMANDS Panel
Structured sidebar panel containing all extension tools.

![KUKA COMMANDS Demo](/media/v1932/free/control-center/control_center_teaser.gif)

---

### 12. KRL I/O Signals Panel
Side panel for hardware signals with live search and comment filtering.

![KRL I/O Signals Demo](/media/v1932/free/io-panel-and-rename/io_panel_and_rename.gif)

---

### 13. Unused Variable Cleaner
Clean unused `DECL` variables from `.dat` files safely.

---

### 14. WorkVisual Git Metadata Cleaner
Strips `&ACCESS`, `&REL`, `&PARAM` headers for clean Git diffs.

![Git Metadata Cleaner Demo](/media/v1932/free/git-metadata-cleaner/git_metadata_cleaner.gif)

---

### 15. Sort Declarations
Sort `.dat` file declarations alphabetically.

![Sort Declarations Demo](/media/v1932/free/sort-declarations/sort_declarations.gif)
