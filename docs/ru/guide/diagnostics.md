# Диагностика промышленной безопасности

<span class="badge pro">Pro Функция</span>

Обнаружение синтаксических сбоев, аварийных скоростей и рисков физических столкновений до загрузки программы в реальный контроллер KUKA KRC.

## 1. Баланс структурных блоков
Предотвращает фатальные ошибки незакрытых тегов `IF/ENDIF`, `FOR/ENDFOR`, `LOOP/ENDLOOP`.

## 2. Инициализация `$TOOL` и `$BASE`
Предупреждает о вызове команд движения (`PTP`, `LIN`, `CIRC`) без предварительной установки активного инструмента и базы.

## 3. Блокировщик скрытых ошибок (Кириллица)
Компилятор KRC падает без указания причины, если в исполняемом коде присутствуют невидимые символы кириллицы. Наш инспектор подсвечивает их в реальном времени.

![KUKA Control Center Demo](/media/v1932/free/control-center/control_center_teaser.gif)

---

## Скриншоты и GIF диагностики v1.9.33: Синтаксис/LSP, Safety Lens, Auto-Repair и Error Lens

![Умное автодополнение и системные переменные KRL](/media/v1932/free/syntax-and-lsp/lsp_autocomplete.png)
![Подсветка синтаксических и семантических ошибок в реальном времени](/media/v1932/free/syntax-and-lsp/lsp_syntax_error_before.png)
![Демонстрация синтаксиса, Hover, Find References, Folding и Quick-Fix](/media/v1932/free/syntax-and-lsp/syntax_and_lsp_demo.gif)
![Safety Lens Crimson Overlays](/media/v1932/pro/safety-lens/safety_lens.png)
![Auto-Repair Side-by-Side Diff](/media/v1932/pro/safe-autorepair-and-cleanup/autorepair_preview.png)
![Full Workspace Problems Panel](/media/v1932/free/workspace-validation/workspace_problems_panel.png)
![Inline Error Lens](/media/v1932/free/error-lens/error_lens_inline.gif)


> [Открыть в полном справочнике команд →](/ru/guide/command-reference#suite-pro-safety-lens)
> [Смотреть раздел «Синтаксис и LSP» →](/ru/guide/command-reference#suite-free-syntax-and-lsp)
