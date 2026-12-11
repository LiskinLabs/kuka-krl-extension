# Анализ неиспользуемого кода (Dead-Code Analysis)

<span class="badge pro">Функция Pro</span>

Гарантируйте соответствие кодовой базы строгим стандартам мировых автопроизводителей (VASS, BMW, Stellantis). Промышленные стандарты требуют чистого и оптимизированного кода без мусорных и неиспользуемых переменных.

![Демонстрация анализа неиспользуемого кода](/media/v1103/pro/safe-autorepair-and-cleanup/cleanup_unused_vars.gif)

## Как это работает

KRL Engineering Toolkit индексирует все рабочее пространство (все файлы `.src`, `.dat` и `.sub`), выстраивая полный граф зависимостей:

* **Неиспользуемые локальные переменные**: Выявляет объявленные, но нигде не задействованные переменные внутри подпрограмм.
* **Неиспользуемые глобальные процедуры**: Находит подпрограммы `GLOBAL DEF`, которые объявлены, но никогда не вызываются в проекте.
* **Неиспользуемые сигналы I/O**: Подсвечивает сигналы ввода/вывода, объявленные в `.dat`, но ни разу не прочитанные и не записанные.

## Отчеты о качестве кода

Формируйте структурированные отчеты о состоянии кода для демонстрации заказчику или ведущему инженеру. Запустите команду `KRL: Generate Analysis Report` из палитры команд (`Ctrl+Shift+P`).

---

## Очистка мёртвых переменных, сортировка и гигиена метаданных (v1.10.3)

![Предпросмотр автоисправления и очистки мёртвых переменных](/media/v1103/pro/safe-autorepair-and-cleanup/autorepair_preview.png)
![Declarations Before Sorting](/media/v1103/free/sort-declarations/sort_before.png)
![Declarations After Sorting](/media/v1103/free/sort-declarations/sort_after.png)
![Acceptance Report ISO 10218](/media/v1103/pro/reports-and-acceptance/acceptance_report.png)


> [Открыть в полном справочнике команд →](/ru/guide/command-reference#suite-pro-safe-autorepair-and-cleanup)
