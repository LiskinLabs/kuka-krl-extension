import type { ScenarioDoc } from './scenarios_types'

export const SCENARIOS_FREE: ScenarioDoc[] = [
  {
    key: 'free/control-center',
    domain: 'quick-actions',
    tier: 'free',
    i18n: {
      en: {
        title: 'KUKA Control Center v1.10.3 & 6-Language UI Switcher',
        summary: 'Unified Industrial Edition hub (11/11 Modules Active) for diagnostics, rules, keyboard shortcuts, licensing, and instant 6-language switching.',
        howItWorks: 'Clicking the KUKA Activity Bar icon opens KUKA Commands; Control Center opens in the active editor group with 4 tabs (Overview & Tools, Diagnostics & Rules, Shortcuts Reference, Account & Support). krl.switchLanguage updates krl.locale live across EN/RU/DE/ES/IT/TR.',
        useCases: [
          'International commissioning teams sharing one laptop and switching between DE, EN, RU, TR, ES, or IT mid-shift.',
          'Onboarding new robot programmers with a single launchpad instead of memorizing dozens of palette commands.',
          'Managing active license status, Pro trial, and Dodo billing portal links offline-first.'
        ],
        beforeText: 'Hunting through Command Palette entries and scattered JSON settings to toggle safety checks or UI language.',
        afterText: 'Single tabbed Control Center with live 6-language switching and 1-click access to all active FREE and PRO tools.'
      },
      ru: {
        title: 'KUKA Control Center v1.10.3 и переключатель языка (6 языков)',
        summary: 'Единый центр Industrial Edition (11/11 активных модулей) для диагностики, правил, горячих клавиш, лицензии и переключения языка интерфейса.',
        howItWorks: 'Открывает панель Control Center с 4 вкладками (Overview & Tools, Diagnostics & Rules, Shortcuts Reference, Account & Support). Команда krl.switchLanguage и выпадающий список меняют krl.locale без перезагрузки IDE (EN/RU/DE/ES/IT/TR).',
        useCases: [
          'Международные пусконаладки, где с одним ноутбуком работают инженеры из разных стран (DE/EN/RU/TR/ES/IT).',
          'Быстрый старт на объекте без заучивания длинных имён команд из палитры VS Code.',
          'Проверка статуса лицензии, запуск 14-дневного Pro Trial и переход в кабинет Dodo Payments из одной вкладки.'
        ],
        beforeText: 'Поиск команд по всей палитре Command Palette и ручная правка JSON-настроек расширения.',
        afterText: 'Единое окно Control Center с мгновенным доступом ко всем инструментам и переключением 6 языков.'
      },
      de: {
        title: 'KUKA Control Center & 6-Sprachen-Umschalter',
        summary: 'Zentrale Engineering-Oberfläche für Diagnose, Regelwerk, Shortcuts, Lizenzstatus und Sprachwechsel.',
        howItWorks: 'Über die linke KUKA-Seitenleiste oder Command Palette öffnet sich das Control Center mit 4 Reitern (Overview & Tools, Diagnostics & Rules, Shortcuts Reference, Account & Support). krl.switchLanguage schaltet krl.locale live um.',
        useCases: [
          'Internationale Inbetriebnahmen mit wechselnden Teams (DE/EN/RU/ES/IT/TR) an derselben Workstation.',
          'Schneller Zugriff auf Sicherheitsprüfungen, Backup-Tools und Tastenkombinationen ohne lange Suche.',
          'Zentrale Verwaltung von Pro-Testlizenz, Air-Gap-Dateien und Dodo-Kundenportal.'
        ],
        beforeText: 'Verstreute Befehle in der Command Palette und manuelles Bearbeiten der VS-Code-Einstellungen.',
        afterText: 'Übersichtliches Dashboard mit Live-Sprachumschaltung (6 Sprachen) und 1-Klick-Werkzeugstart.'
      },
      es: {
        title: 'KUKA Control Center y Selector de Idioma (6 Idiomas)',
        summary: 'Centro unificado de ingeniería para diagnóstico, reglas, atajos, licencias y cambio instantáneo de idioma.',
        howItWorks: 'Abre Control Center con 4 pestañas (Overview & Tools, Diagnostics & Rules, Shortcuts Reference, Account & Support). krl.switchLanguage cambia krl.locale al instante entre EN, RU, DE, ES, IT y TR.',
        useCases: [
          'Puestas en marcha multinacionales compartiendo portátil entre técnicos de distintos idiomas.',
          'Acceso rápido a validaciones y atajos sin memorizar decenas de IDs de comandos.',
          'Consulta del estado de licencia Pro, periodo de prueba y portal Dodo Payments.'
        ],
        beforeText: 'Búsqueda dispersa de comandos en la paleta y configuración manual de ajustes JSON.',
        afterText: 'Panel único Control Center con cambio de idioma en vivo y acceso directo a todas las herramientas.'
      },
      it: {
        title: 'KUKA Control Center e Selettore Lingua (6 Lingue)',
        summary: 'Hub centrale di ingegneria per diagnostica, regole, scorciatoie, licenze e cambio lingua immediato.',
        howItWorks: 'Apre Control Center con 4 schede (Overview & Tools, Diagnostics & Rules, Shortcuts Reference, Account & Support). krl.switchLanguage aggiorna krl.locale dal vivo in EN/RU/DE/ES/IT/TR.',
        useCases: [
          'Avviamenti internazionali con tecnici italiani, tedeschi, inglesi o spagnoli sulla stessa postazione.',
          'Avvio immediato di strumenti diagnostici e scorciatoie da tastiera senza cercare nella Command Palette.',
          'Gestione centrale di licenza Pro, prova gratuita e portale fatturazione Dodo Payments.'
        ],
        beforeText: 'Ricerca manuale dei comandi nella palette e modifica dei parametri in settings.json.',
        afterText: 'Dashboard unica con cambio lingua istantaneo e accesso rapido a tutte le funzionalità.'
      },
      tr: {
        title: 'KUKA Control Center ve 6 Dilli Arayüz Seçici',
        summary: 'Tanılama, kurallar, kısayollar, lisans ve anlık 6 dil değişimi için merkezi mühendislik paneli.',
        howItWorks: 'Sol KUKA menüsünden Control Center açılır ve 4 sekme sunar (Overview & Tools, Diagnostics & Rules, Shortcuts Reference, Account & Support). krl.switchLanguage komutu krl.locale ayarını anında günceller.',
        useCases: [
          'Çok uluslu devreye alma sahalarında TR, EN, DE, RU, ES ve IT dilleri arasında anlık geçiş.',
          'Komut paletinde kaybolmadan tüm araçlara ve kısayollara tek panelden erişim.',
          'Lisans durumu, 14 günlük deneme ve Dodo müşteri portalı kontrolü.'
        ],
        beforeText: 'Komut paletinde tek tek arama ve ayarları JSON dosyalarından değiştirme.',
        afterText: 'Tek pencerede tüm araçlar, kısayol referansı ve canlı 6 dil desteği.'
      }
    }
  },
  {
    key: 'free/fold-tools',
    domain: 'motion-splines',
    tier: 'free',
    codeBefore: 'PTP XHOME Vel=100 % DEFAULT Tool[1] Base[1]\nLIN XP1 Vel=0.5 m/s CPDAT1 Tool[1] Base[1]\nLIN XP2 Vel=0.5 m/s CPDAT2 Tool[1] Base[1]',
    codeAfter: ';FOLD Gripper_Close ;%{PE}\nLIN XP1 Vel=0.5 m/s CPDAT1 Tool[1] Base[1]\nLIN XP2 Vel=0.5 m/s CPDAT2 Tool[1] Base[1]\n;ENDFOLD',
    i18n: {
      en: {
        title: 'FOLD / ENDFOLD Blocks & Edit Protection',
        summary: 'Collapse, expand, wrap, unwrap, and lock WorkVisual/SmartPAD ;FOLD regions safely without breaking ;%{PE} metadata.',
        howItWorks: 'krl.foldAll and krl.unfoldAll toggle editor folding for ;FOLD/;ENDFOLD blocks. krl.insertFold prompts for a block name and wraps selected lines cleanly. krl.toggleProtectFolds guards collapsed inline form headers against accidental edits, and krl.unwrapFold cleanly removes wrappers via diff review.',
        useCases: [
          'Wrapping manual inline moves into a clean Gripper_Close fold compatible with WorkVisual and SmartPAD.',
          'Locking vendor Safety/BAS folds with Protect Folds during commissioning so quick edits do not corrupt ;%{PE} headers.',
          'Collapsing thousands of generated boilerplate lines to inspect pure cell state machine logic.'
        ],
        beforeText: 'Unfolded SmartPAD headers cluttering the screen and accidental keystrokes corrupting ;%{PE} inline-form comments.',
        afterText: 'Cleanly folded subroutines, structured custom ;FOLD regions, and active Protect Folds lock in the status bar.'
      },
      ru: {
        title: 'Инструменты ;FOLD / ;ENDFOLD и защита фолдов',
        summary: 'Сворачивание, обёртка, развёртка и блокировка ручных правок внутри служебных блоков ;FOLD/;ENDFOLD.',
        howItWorks: 'krl.foldAll и krl.unfoldAll управляют свёртыванием блоков. krl.insertFold запрашивает имя и аккуратно оборачивает выделение в ;FOLD ... ;ENDFOLD. krl.toggleProtectFolds защищает свёрнутые Inline-формы (;%{PE}) от случайного редактирования, а krl.unwrapFold снимает оболочку через Diff.',
        useCases: [
          'Оформление набора движений в читаемый блок Gripper_Close, совместимый со SmartPAD и WorkVisual.',
          'Включение Protect Folds на пусконаладке, чтобы случайная правка с клавиатуры не сломала ;%{PE}-параметры формы.',
          'Мгновенное сворачивание длинных программ для проверки только ключевой логики перехода.'
        ],
        beforeText: 'Тысячи строк развёрнутых Inline-форм на экране и риск случайно повредить теги ;%{PE}.',
        afterText: 'Компактная структура кода, аккуратные ;FOLD-секции и индикатор защиты Folds Protected в статус-баре.'
      },
      de: {
        title: 'FOLD / ENDFOLD-Werkzeuge & Schreibschutz',
        summary: 'Sicheres Falten, Einwickeln, Auflösen und Schützen von WorkVisual-/SmartPAD-;FOLD-Blöcken ohne Beschädigung von ;%{PE}-Headern.',
        howItWorks: 'krl.foldAll und krl.unfoldAll falten alle ;FOLD-Bereiche. krl.insertFold umschließt ausgewählte Zeilen sauber. krl.toggleProtectFolds sperrt eingeklappte Inline-Formulare vor versehentlichen Tastenanschlägen; krl.unwrapFold entfernt FOLD-Hüllen nach Diff-Vorschau.',
        useCases: [
          'Strukturieren manueller Bewegungsgruppen in saubere Gripper_Close-Folds für SmartPAD.',
          'Aktivieren von Protect Folds auf der Baustelle zum Schutz sensibler BAS-/Inline-Form-Header.',
          'Einklappen großer generierter Abläufe für eine schnelle Logikprüfung.'
        ],
        beforeText: 'Unübersichtliche Listen voller Inline-Form-Boilerplate und Risiko beschädigter ;%{PE}-Tags.',
        afterText: 'Aufgeräumter FOLD-Aufbau und aktiver Schreibschutz (Folds Protected) in der Statusleiste.'
      },
      es: {
        title: 'Herramientas ;FOLD / ;ENDFOLD y Protección de Edición',
        summary: 'Contrae, expande, agrupa, desenvuelve y protege bloques ;FOLD de SmartPAD/WorkVisual sin dañar metadatos ;%{PE}.',
        howItWorks: 'krl.foldAll y krl.unfoldAll controlan el plegado visual. krl.insertFold envuelve líneas seleccionadas bajo un nombre. krl.toggleProtectFolds bloquea ediciones accidentales dentro de pliegues cerrados y krl.unwrapFold elimina la envoltura vía Diff.',
        useCases: [
          'Agrupar secuencias manuales en bloques Gripper_Close listos para WorkVisual y SmartPAD.',
          'Evitar que toques accidentales alteren encabezados ;%{PE} mientras se edita la lógica alrededor.',
          'Contraer miles de líneas generadas por CAM para revisar solo la máquina de estados.'
        ],
        beforeText: 'Código extenso sin agrupar y alto riesgo de dañar parámetros internos ;%{PE}.',
        afterText: 'Bloques ;FOLD limpios, estructura clara e indicador Folds Protected en la barra de estado.'
      },
      it: {
        title: 'Strumenti ;FOLD / ;ENDFOLD e Protezione Blocchi',
        summary: 'Comprimi, espandi, racchiudi, rimuovi e blocca le modifiche nei blocchi ;FOLD preservando i metadati ;%{PE}.',
        howItWorks: 'krl.foldAll e krl.unfoldAll gestiscono la compressione. krl.insertFold chiede un nome e crea la sezione ;FOLD. krl.toggleProtectFolds protegge i blocchi chiusi da modifiche accidentali; krl.unwrapFold rimuove l\'involucro tramite Diff.',
        useCases: [
          'Raggruppare sequenze di presa in un FOLD nominato compatibile con SmartPAD e WorkVisual.',
          'Attivare Protect Folds in reparto per impedire corruzioni accidentali delle forme inline ;%{PE}.',
          'Ridurre la lunghezza visiva di programmi generati per analizzare rapidamente la logica.'
        ],
        beforeText: 'Listati lunghi e disordinati e rischio di alterare i commenti ;%{PE}.',
        afterText: 'Codice compatto per sezioni e protezione attiva Folds Protected sulla barra di stato.'
      },
      tr: {
        title: 'FOLD / ENDFOLD Araçları ve Düzenleme Koruması',
        summary: 'WorkVisual/SmartPAD ;FOLD bloklarını ;%{PE} üst bilgilerini bozmadan katlayın, sarın, çözün ve kilitleyin.',
        howItWorks: 'krl.foldAll ve krl.unfoldAll tüm blokları katlar/açar. krl.insertFold seçili satırları yeni bir ;FOLD içine alır. krl.toggleProtectFolds kapalı blokları kazara düzenlemeye karşı kilitler; krl.unwrapFold sarımı Diff ile temizler.',
        useCases: [
          'Hareket dizilerini SmartPAD ve WorkVisual uyumlu düzenli bloklar halinde gruplamak.',
          'Sahada hızlı düzenleme yaparken ;%{PE} inline form başlıklarının bozulmasını engellemek.',
          'Binlerce satırlık yardımcı kodu gizleyerek yalnızca ana süreç akışına odaklanmak.'
        ],
        beforeText: 'Ekranda dağınık uzun satırlar ve kazara silinen ;%{PE} inline form etiketleri.',
        afterText: 'Temiz ;FOLD blokları ve durum çubuğunda aktif Folds Protected koruması.'
      }
    }
  },
  {
    key: 'free/sort-declarations',
    domain: 'safety-hygiene',
    tier: 'free',
    codeBefore: 'DECL INT z_cnt\nSIGNAL diSensor $IN[5]\nDECL REAL rSpeed\nDECL E6POS XP1\nDECL BOOL bOk',
    codeAfter: '; --- SIGNALS ---\nSIGNAL diSensor $IN[5]\n; --- POSITIONS ---\nDECL E6POS XP1\n; --- SCALARS & FLAGS ---\nDECL BOOL bOk\nDECL INT z_cnt\nDECL REAL rSpeed',
    i18n: {
      en: {
        title: 'Deterministic Declaration Sorter',
        summary: 'Groups and alphabetically sorts mixed DECL, SIGNAL, CONST, and E6POS variables in .dat and .src headers.',
        howItWorks: 'krl.sortDeclarations parses the declaration block while keeping comments attached to their symbols, categorizing SIGNALs, frames/positions, and scalar types in deterministic order without touching program bodies.',
        useCases: [
          'Cleaning up multi-author .dat files before delivering OEM handover archives.',
          'Reducing spurious Git merge conflicts caused by variables added in random order on different laptops.',
          'Inspecting huge $config.dat signal lists organized cleanly by hardware type.'
        ],
        beforeText: 'Scattered variable declarations appended randomly at the end of .dat and .src files.',
        afterText: 'Structured, grouped, alphabetically ordered declarations preserving all KRL comments and initializers.'
      },
      ru: {
        title: 'Детерминированная сортировка деклараций',
        summary: 'Группирует и сортирует по алфавиту вперемешанные DECL, SIGNAL, CONST и E6POS в .dat и заголовках .src.',
        howItWorks: 'Команда krl.sortDeclarations разбирает секцию объявлений, не отрывая комментарии от переменных, раскладывает SIGNAL, точки/фреймы и скалярные типы по категориям и выстраивает предсказуемый порядок.',
        useCases: [
          'Наведение порядка в больших .dat файлах и $config.dat перед сдачей проекта заказчику.',
          'Снижение конфликтов слияния Git, когда разные инженеры добавляли переменные вразнобой.',
          'Быстрый визуальный аудит всех объявленных фреймов и входов/выходов модуля.'
        ],
        beforeText: 'Хаотично дописанные в конец файла переменные разного типа вперемешку.',
        afterText: 'Логично сгруппированные и отсортированные объявления с сохранением комментариев и значений.'
      },
      de: {
        title: 'Deterministischer Deklarations-Sortierer',
        summary: 'Gruppiert und sortiert gemischte DECL-, SIGNAL-, CONST- und E6POS-Variablen in .dat- und .src-Dateien alphabetisch.',
        howItWorks: 'krl.sortDeclarations analysiert den Deklarationsbereich samt zugehörigen Kommentaren und ordnet Signale, Positionen und skalare Typen deterministisch nach Kategorien, ohne die Ablauflogik anzutasten.',
        useCases: [
          'Bereinigen gewachsener .dat- und $config.dat-Dateien vor der OEM-Übergabe.',
          'Minimierung von Git-Merge-Konflikten in Mehrpersonen-Projekten.',
          'Übersichtliche Kontrolle aller Signal- und Punktdaten auf einen Blick.'
        ],
        beforeText: 'Unsortiert am Dateiende angefügte Variablen unterschiedlichster Datentypen.',
        afterText: 'Kategorisierte, alphabetisch geordnete Deklarationsblöcke mit erhaltenen Initialwerten.'
      },
      es: {
        title: 'Ordenación Determinista de Declaraciones',
        summary: 'Agrupa y ordena alfabéticamente variables DECL, SIGNAL, CONST y E6POS mezcladas en .dat y cabeceras .src.',
        howItWorks: 'krl.sortDeclarations analiza las declaraciones manteniendo los comentarios vinculados y clasifica señales, posiciones y escalares en orden predecible sin modificar la lógica ejecutable.',
        useCases: [
          'Limpieza de ficheros .dat y $config.dat antes de la entrega final al cliente.',
          'Reducción de conflictos Git cuando varios programadores añaden variables en paralelo.',
          'Auditoría visual rápida de señales y marcos declarados en el módulo.'
        ],
        beforeText: 'Variables añadidas al azar sin orden por tipo al final del archivo .dat.',
        afterText: 'Secciones agrupadas y ordenadas alfabéticamente preservando comentarios e inicializadores.'
      },
      it: {
        title: 'Ordinamento Deterministico delle Dichiarazioni',
        summary: 'Raggruppa e ordina alfabeticamente variabili DECL, SIGNAL, CONST ed E6POS miste in .dat e .src.',
        howItWorks: 'krl.sortDeclarations analizza i blocchi dichiarativi mantenendo associati i commenti, suddividendo segnali, posizioni e scalari in ordine coerente senza toccare le istruzioni di movimento.',
        useCases: [
          'Riordino di file .dat e $config.dat complessi prima del collaudo finale.',
          'Riduzione dei conflitti Git nei team che sviluppano moduli in parallelo.',
          'Verifica immediata di tutti i segnali I/O e frame definiti nel modulo.'
        ],
        beforeText: 'Dichiarazioni sparse aggiunte in coda al file in ordine casuale.',
        afterText: 'Dichiarazioni raggruppate per categoria e ordinate alfabeticamente con commenti intatti.'
      },
      tr: {
        title: 'Deterministik Bildirim Sıralayıcı',
        summary: '.dat ve .src dosyalarındaki karışık DECL, SIGNAL, CONST ve E6POS tanımlarını gruplar ve alfabetik sıralar.',
        howItWorks: 'krl.sortDeclarations bildirim bölümünü yorum satırlarıyla birlikte ayrıştırır; sinyalleri, nokta/frame yapılarını ve temel tipleri programa dokunmadan düzenli sıraya koyar.',
        useCases: [
          'OEM teslimatı öncesi büyük .dat ve $config.dat dosyalarını standart hale getirmek.',
          'Birden fazla mühendisin aynı anda değişken eklediği projelerde Git çakışmalarını azaltmak.',
          'Modüldeki tüm I/O sinyallerini ve koordinatları tek bakışta denetlemek.'
        ],
        beforeText: 'Dosya sonuna rastgele eklenmiş karışık tipte değişken listeleri.',
        afterText: 'Yorumları korunmuş, kategorize edilmiş ve alfabetik sıralanmış bildirimler.'
      }
    }
  },
  {
    key: 'free/git-metadata-cleaner',
    domain: 'safety-hygiene',
    tier: 'free',
    codeBefore: '&ACCESS RVP\n&REL 47\n&PARAM EDITMASK = *\n&PARAM TEMPLATE = C:\\KRC\\Roboter\\Template\\vorgabe\nDEF part_pick()',
    codeAfter: '&ACCESS RVP\n&REL 1\nDEF part_pick()',
    i18n: {
      en: {
        title: 'Controller Git Metadata Cleaner',
        summary: 'Strips noisy KUKA SmartPAD header churn (&REL increments, &PARAM TEMPLATE, &USER) before Git commits.',
        howItWorks: 'krl.cleanGitMetadata resets volatile controller metadata across the workspace so SmartPAD saves no longer create meaningless diffs in version control while preserving &ACCESS and &COMMENT flags.',
        useCases: [
          'Keeping pull requests focused strictly on real robot logic and point coordinate edits.',
          'Preparing clean controller modules exported from physical KRC4/KRC5 backups for CI archiving.',
          'Eliminating repetitive &REL counter conflicts across team branches.'
        ],
        beforeText: 'Every SmartPAD touch bumps &REL numbers and leaves noisy &PARAM metadata diffs on dozens of untouched files.',
        afterText: 'Clean KRL headers with normalized metadata ready for crisp, readable Git diffs.'
      },
      ru: {
        title: 'Очистка Git-метаданных контроллера',
        summary: 'Удаляет «шумные» заголовки SmartPAD (&REL, &PARAM TEMPLATE, &USER) перед коммитом в Git.',
        howItWorks: 'krl.cleanGitMetadata очищает и нормализует изменяющиеся счётчики пульта в заголовках .src/.dat, сохраняя обязательные атрибуты &ACCESS и &COMMENT, чтобы в истории Git оставались только реальные правки кода.',
        useCases: [
          'Чистые Pull Request и Code Review без сотен ложных диффов из-за автосчётчика &REL.',
          'Нормализация модулей после выгрузки архива с физического KRC4/KRC5 в корпоративный Git.',
          'Исключение бессмысленных конфликтов заголовков при слиянии веток пусконаладчиков.'
        ],
        beforeText: 'Каждое сохранение на пульте меняет &REL и засоряет историю Git десятками лишних строк.',
        afterText: 'Аккуратные КРЛ-заголовки; в Git видны только фактические изменения логики и точек.'
      },
      de: {
        title: 'Controller-Git-Metadaten-Bereiniger',
        summary: 'Entfernt flüchtige SmartPAD-Header (&REL-Zähler, &PARAM TEMPLATE) für saubere Git-Diffs.',
        howItWorks: 'krl.cleanGitMetadata normalisiert vom SmartPAD erzeugte Metadaten im gesamten Arbeitsbereich, erhält aber &ACCESS- und &COMMENT-Zeilen vollständig.',
        useCases: [
          'Saubere Pull Requests ohne hunderte reine &REL-Versionssprünge.',
          'Archivierung von Modulen direkt aus physischen KRC4/KRC5-Backups in Git.',
          'Vermeidung von Header-Konflikten bei Parallelarbeit im Team.'
        ],
        beforeText: 'Jedes Speichern am SmartPAD verändert &REL und erzeugt unnötige Diffs.',
        afterText: 'Bereinigte KRL-Header mit Fokus auf echte Code- und Punktänderungen in Git.'
      },
      es: {
        title: 'Limpiador de Metadatos Git del Controlador',
        summary: 'Elimina el ruido en cabeceras de SmartPAD (incrementos &REL, &PARAM TEMPLATE) antes de hacer commit en Git.',
        howItWorks: 'krl.cleanGitMetadata normaliza los metadatos volátiles del controlador conservando intactos &ACCESS y &COMMENT.',
        useCases: [
          'Revisiones de código Git centradas únicamente en cambios reales de trayectoria o lógica.',
          'Importación limpia de copias KRC4/KRC5 a repositorios corporativos.',
          'Cero conflictos por contadores &REL al fusionar ramas entre ingenieros.'
        ],
        beforeText: 'Cada guardado en SmartPAD modifica &REL y ensucia el historial Git.',
        afterText: 'Cabeceras KRL normalizadas listas para diffs legibles.'
      },
      it: {
        title: 'Pulizia Metadati Git del Controllore',
        summary: 'Rimuove il rumore delle intestazioni SmartPAD (contatori &REL, &PARAM TEMPLATE) prima dei commit Git.',
        howItWorks: 'krl.cleanGitMetadata normalizza le righe volatili generate dal pannello mantenendo intatti &ACCESS e &COMMENT.',
        useCases: [
          'Code review Git pulite con soli cambiamenti reali di logica o coordinate.',
          'Importazione ordinata nei repository aziendali di backup estratti da KRC4/KRC5.',
          'Eliminazione dei conflitti sui contatori &REL tra rami diversi.'
        ],
        beforeText: 'Ogni salvataggio sullo SmartPAD incrementa &REL sporcando i diff Git.',
        afterText: 'Intestazioni KRL pulite con modifiche Git trasparenti.'
      },
      tr: {
        title: 'Kontrolör Git Üst Verisi Temizleyici',
        summary: 'Git commit öncesi gürültülü SmartPAD başlık satırlarını (&REL sayaçları, &PARAM TEMPLATE) temizler.',
        howItWorks: 'krl.cleanGitMetadata &ACCESS ve &COMMENT niteliklerini koruyarak kontrolörün ürettiği geçici başlık gürültüsünü temizler.',
        useCases: [
          'Git incelemelerinde yalnızca gerçek kod ve koordinat değişikliklerinin görünmesi.',
          'Fiziksel KRC4/KRC5 yedeklerinin temiz şekilde kurumsal Git deposuna aktarılması.',
          'Ekip dalları birleştirilirken oluşan &REL sayaç çakışmalarının önlenmesi.'
        ],
        beforeText: 'SmartPAD her kayıtta &REL değerini artırarak gereksiz Git farkları üretir.',
        afterText: 'Sadeleştirilmiş KRL başlıkları ve net Git fark görünümü.'
      }
    }
  },
  {
    key: 'free/smart-symbol-selection',
    domain: 'safety-hygiene',
    tier: 'free',
    i18n: {
      en: {
        title: 'Smart Symbol Auto-Select',
        summary: 'Highlights every matching occurrence of the KRL symbol under the cursor (variable, point, signal) with one toggle.',
        howItWorks: 'krl.toggleAutoSelectSymbol enables or disables krl.editor.autoSelectSymbol, highlighting all references to variables, E6POS points, and $IN/$OUT tokens instantaneously as the caret moves.',
        useCases: [
          'Tracing where a flag or state counter changes inside a long interrupt or SPS.SUB loop.',
          'Inspecting whether a point variable in .src is reused multiple times before modifying its offset.'
        ],
        beforeText: 'Scanning line by line or launching global search manually just to see where a local variable is used.',
        afterText: 'Instant automatic highlight of every occurrence as you move your cursor through .src and .dat.'
      },
      ru: {
        title: 'Умное автовыделение символов KRL',
        summary: 'Автоматически подсвечивает все вхождения переменной, точки или сигнала под курсором в активном файле.',
        howItWorks: 'Команда krl.toggleAutoSelectSymbol переключает krl.editor.autoSelectSymbol, выделяя все использования символа (флага, счётчика, E6POS, $IN/$OUT) при перемещении каретки.',
        useCases: [
          'Быстрый визуальный поиск всех мест сброса флага или счётчика внутри длинной циклограммы SPS.SUB.',
          'Проверка повторного использования точки в .src перед изменением её смещения.'
        ],
        beforeText: 'Приходится вызывать Ctrl+F для проверки каждого использования переменной в программе.',
        afterText: 'Мгновенная подсветка всех вхождений символа при наведении курсора.'
      },
      de: {
        title: 'Intelligente Symbol-Autoauswahl',
        summary: 'Hebt beim Bewegen des Cursors automatisch alle Vorkommen des KRL-Symbols (Variable, Punkt, Signal) hervor.',
        howItWorks: 'krl.toggleAutoSelectSymbol schaltet krl.editor.autoSelectSymbol um und markiert automatisch alle Verwendungen einer Variablen, eines E6POS-Punkts oder Signals im aktuellen Editor.',
        useCases: [
          'Schnelle Verfolgung von Flag- oder Zähleränderungen in langen SPS.SUB-Schleifen.',
          'Prüfung mehrfacher Punktverwendung im .src vor einer Koordinatenanpassung.'
        ],
        beforeText: 'Manuelles Öffnen von Ctrl+F für jede einzelne Variable im Modul.',
        afterText: 'Sofortige Hervorhebung aller Treffer direkt beim Navigieren im Code.'
      },
      es: {
        title: 'Autoselección Inteligente de Símbolos KRL',
        summary: 'Resalta automáticamente todas las apariciones de la variable, punto o señal bajo el cursor.',
        howItWorks: 'krl.toggleAutoSelectSymbol activa o desactiva krl.editor.autoSelectSymbol para iluminar todas las referencias del símbolo en tiempo real.',
        useCases: [
          'Seguir dónde se modifica un flag o contador dentro de un ciclo largo de SPS.SUB.',
          'Comprobar si un punto E6POS se reutiliza en varios movimientos antes de editarlo.'
        ],
        beforeText: 'Tener que usar Ctrl+F manualmente para seguir cada uso de una variable.',
        afterText: 'Resaltado automático de todas las referencias al mover el cursor.'
      },
      it: {
        title: 'Selezione Automatica Simboli KRL',
        summary: 'Evidenzia automaticamente tutte le occorrenze di variabili, punti o segnali sotto il cursore.',
        howItWorks: 'krl.toggleAutoSelectSymbol abilita o disabilita krl.editor.autoSelectSymbol evidenziando in tempo reale tutti i riferimenti nel file corrente.',
        useCases: [
          'Tracciare dove viene modificato un flag o un contatore all\'interno di cicli SPS.SUB.',
          'Verificare i riutilizzi di un punto prima di modificarne le coordinate.'
        ],
        beforeText: 'Ricerca manuale con Ctrl+F per individuare ogni utilizzo di una variabile.',
        afterText: 'Evidenziazione istantanea di tutte le occorrenze durante lo spostamento del cursore.'
      },
      tr: {
        title: 'Akıllı Sembol Otomatik Seçimi',
        summary: 'İmlecin altındaki KRL sembolünün (değişken, nokta, sinyal) dosya içindeki tüm geçişlerini otomatik vurgular.',
        howItWorks: 'krl.toggleAutoSelectSymbol ayarı krl.editor.autoSelectSymbol özelliğini açıp kapatarak imleç hareket ettikçe sembolün tüm referanslarını işaretler.',
        useCases: [
          'Uzun SPS.SUB döngülerinde bir bayrağın veya sayacın nerede değiştiğini anında görmek.',
          'Bir noktanın koordinatını değiştirmeden önce başka hareketlerde kullanılıp kullanılmadığını kontrol etmek.'
        ],
        beforeText: 'Her değişken için ayrı ayrı Ctrl+F araması yapmak.',
        afterText: 'İmleçle gezinirken tüm sembol referanslarının otomatik vurgulanması.'
      }
    }
  },
  {
    key: 'free/workspace-validation',
    domain: 'quick-actions',
    tier: 'free',
    codeBefore: 'WAIT FOR $IN[1] ; no timeout or BRAKE check\n$VEL.CP = 12.0 ; exceeds physical range',
    codeAfter: '; Workspace Problems Panel flags exact file, line, and KSS range violation',
    i18n: {
      en: {
        title: 'Full Workspace Validation',
        summary: 'Runs the built-in KRL Language Server across every .src, .dat, and .sub file in the workspace at once.',
        howItWorks: 'krl.validateWorkspace indexes all KRL modules in the project without forcing you to open each file manually, populating the VS Code Problems panel with compiler errors, block mismatches, and system variable range alerts.',
        useCases: [
          'Running a single pre-flight sanity check on a 60-module robot cell archive before uploading to the controller.',
          'Verifying zero broken calls or undeclared cross-file signals after renaming or deleting subprograms.'
        ],
        beforeText: 'Compiler errors remain hidden in closed .src/.dat modules until SmartPAD fails at runtime.',
        afterText: 'Every error across the entire cell folder aggregated in the Problems panel in seconds.'
      },
      ru: {
        title: 'Полная проверка рабочей области (Workspace)',
        summary: 'Запускает LSP-валидатор KRL сразу по всем .src, .dat и .sub файлам проекта.',
        howItWorks: 'Команда krl.validateWorkspace анализирует всю папку ячейки без необходимости вручную открывать каждый файл, собирая синтаксические ошибки, незакрытые блоки и выходы за диапазоны системных переменных в панель Problems.',
        useCases: [
          'Финальная проверка архива из 50–100 модулей перед заливкой на физический контроллер.',
          'Проверка отсутствия «битых» вызовов после переименования глобальных подпрограмм или сигналов.'
        ],
        beforeText: 'Ошибки в неоткрытых файлах остаются незамеченными до запуска программы на пульте.',
        afterText: 'Единый список предупреждений и ошибок по всем файлам проекта в панели Problems.'
      },
      de: {
        title: 'Vollständige Workspace-Validierung',
        summary: 'Prüft über den KRL Language Server sämtliche .src-, .dat- und .sub-Dateien des Projekts auf einmal.',
        howItWorks: 'krl.validateWorkspace durchsucht den gesamten Projektordner auch ohne geöffnete Einzeldateien und meldet Syntaxfehler, Blockfehler sowie unzulässige Systemvariablenwerte zentral im Problems-Panel.',
        useCases: [
          'Komplettprüfung eines Zell-Backups vor dem Zurückspielen auf die Steuerung.',
          'Kontrolle auf verwaiste Unterprogrammaufrufe nach größeren Umbauten.'
        ],
        beforeText: 'Fehler in geschlossenen Dateien werden erst am SmartPAD zur Laufzeit entdeckt.',
        afterText: 'Alle Fehler des gesamten Roboterprojekts gesammelt im Problems-Panel.'
      },
      es: {
        title: 'Validación Completa del Espacio de Trabajo',
        summary: 'Ejecuta el analizador KRL sobre todos los archivos .src, .dat y .sub de la carpeta simultáneamente.',
        howItWorks: 'krl.validateWorkspace inspecciona cada módulo aunque no esté abierto y muestra errores de sintaxis, bloques incompletos y límites de variables en el panel Problemas.',
        useCases: [
          'Auditoría global de una célula con decenas de programas antes de cargar en el robot.',
          'Comprobación inmediata de llamadas rotas tras refactorizar subrutinas o señales.'
        ],
        beforeText: 'Los errores en archivos cerrados pasan desapercibidos hasta la compilación en el robot.',
        afterText: 'Informe consolidado de todo el proyecto en el panel de Problemas.'
      },
      it: {
        title: 'Validazione Completa del Workspace',
        summary: 'Esegue il Language Server KRL su tutti i file .src, .dat e .sub dell\'intera cartella di lavoro.',
        howItWorks: 'krl.validateWorkspace analizza l\'intero progetto senza dover aprire ogni modulo singolarmente, raccogliendo errori e avvisi nel pannello Problemi.',
        useCases: [
          'Controllo pre-caricamento su archivi completi da decine di moduli prima del test in cella.',
          'Verifica di chiamate interrotte dopo la rinomina di sottoprogrammi globali.'
        ],
        beforeText: 'Eventuali errori in file non aperti restano invisibili fino al test sul controllore.',
        afterText: 'Elenco completo di errori e avvisi di tutta la cella nel pannello Problemi.'
      },
      tr: {
        title: 'Tüm Çalışma Alanı Doğrulaması',
        summary: 'Projedeki tüm .src, .dat ve .sub dosyalarını KRL Dil Sunucusu ile tek seferde denetler.',
        howItWorks: 'krl.validateWorkspace açık olmayan dosyalar dahil tüm hücre klasörünü tarar; sözdizimi hatalarını, blok eksiklerini ve sistem değişkeni taşmalarını Problems panelinde listeler.',
        useCases: [
          'Çok modüllü bir robot hücresini kontrolöre yüklemeden önce genel ön kontrol yapmak.',
          'Alt program veya sinyal değişiklikleri sonrası kopuk referansları yakalamak.'
        ],
        beforeText: 'Açılmamış dosyalardaki hatalar ancak robota yüklenince ortaya çıkar.',
        afterText: 'Projedeki tüm hata ve uyarılar saniyeler içinde Problems panelinde toplanır.'
      }
    }
  },
  {
    key: 'free/error-lens',
    domain: 'quick-actions',
    tier: 'free',
    codeBefore: '$OV_PRO = 150 ; user looks down at Problems panel to see why',
    codeAfter: '$OV_PRO = 150   ; [Error]: $OV_PRO must be between 0 and 100 (shown inline)',
    i18n: {
      en: {
        title: 'KRL Error Lens & Line Ignore',
        summary: 'Displays compiler errors, warnings, and PB15142 Tech ILF parameter-range checks inline on the offending line, with copy/search/ignore actions.',
        howItWorks: 'Error Lens mirrors LSP diagnostics and the v1.10.3 Tech ILF Bounds Linter (krl-ilf-param-range for Gripper SET/SYN and SPOT) directly onto editor lines (toggleable via krl.errorLens.toggle and krl.errorLens.toggleInlineMessage). Built-in commands copy messages/codes, search errors, or suppress lines with ; @krl-ignore.',
        useCases: [
          'Spotting syntax errors or $OV_PRO / $ADVANCE limit mistakes immediately while typing without watching the bottom panel.',
          'Annotating intentional OEM-specific legacy constructs with ; @krl-ignore via krl.errorLens.disableLine.'
        ],
        beforeText: 'Switching gaze between code lines and the bottom Problems drawer to read red squiggles.',
        afterText: 'Diagnostic text rendered inline next to the code plus quick copy/ignore commands.'
      },
      ru: {
        title: 'Встроенные ошибки (Error Lens) и подавление на строке',
        summary: 'Показывает ошибки компилятора и проверки границ ILF PB15142 прямо в строке кода с командами копирования, поиска и ; @krl-ignore.',
        howItWorks: 'Error Lens дублирует диагностики LSP и линтер границ техпакетов krl-ilf-param-range (PB15142: Gripper SET/SYN, SPOT) справа от проблемной строки (krl.errorLens.toggle, toggleInlineMessage). Команды копирования кода/сообщения, поиска и ; @krl-ignore ускоряют разбор.',
        useCases: [
          'Мгновенное выявление опечаток и выхода за допустимые лимиты ($OV_PRO, $ADVANCE) при наборе кода.',
          'Точечное отключение предупреждения на нестандартной строке OEM через ; @krl-ignore (krl.errorLens.disableLine).'
        ],
        beforeText: 'Постоянный перевод взгляда с красных подчёркиваний в нижнюю панель Problems.',
        afterText: 'Полный текст ошибки прямо в строке редактора и быстрая вставка исключений.'
      },
      de: {
        title: 'KRL Error Lens & Zeilen-Ignorierung',
        summary: 'Zeigt Diagnosemeldungen direkt hinter der Codezeile an, inklusive Kopier-, Such- und ; @krl-ignore-Aktionen.',
        howItWorks: 'Error Lens blendet LSP-Diagnosen inline neben dem Code ein (krl.errorLens.toggle / toggleInlineMessage). Ergänzende Befehle kopieren Fehlercodes, starten die Websuche oder fügen ; @krl-ignore ein.',
        useCases: [
          'Sofortiges Erkennen von Tippfehlern oder $OV_PRO/$ADVANCE-Grenzwerten beim Programmieren.',
          'Gezieltes Unterdrücken begründeter OEM-Sonderkonstrukte via krl.errorLens.disableLine.'
        ],
        beforeText: 'Ständiges Nachsehen im unteren Problems-Panel wegen roter Unterstreichungen.',
        afterText: 'Lesbare Meldung direkt in der Zeile sowie 1-Klick-Kopier- und Ignorierfunktionen.'
      },
      es: {
        title: 'KRL Error Lens e Ignorar por Línea',
        summary: 'Muestra los mensajes de error y advertencia directamente en la línea de código junto a acciones rápidas.',
        howItWorks: 'Error Lens proyecta los diagnósticos del LSP en la misma línea (krl.errorLens.toggle y toggleInlineMessage), además de copiar código/mensaje o insertar ; @krl-ignore.',
        useCases: [
          'Detectar al instante errores de sintaxis o valores fuera de rango ($OV_PRO) sin mirar el panel inferior.',
          'Suprimir avisos puntuales en bloques OEM específicos con krl.errorLens.disableLine.'
        ],
        beforeText: 'Tener que bajar la vista al panel Problemas para leer cada subrayado.',
        afterText: 'Diagnóstico legible en la propia línea y comandos rápidos de copia o supresión.'
      },
      it: {
        title: 'KRL Error Lens e Soppressione per Riga',
        summary: 'Mostra errori e avvisi inline direttamente sulla riga interessata con comandi di copia, ricerca e ; @krl-ignore.',
        howItWorks: 'Error Lens visualizza le diagnostiche LSP accanto al codice (krl.errorLens.toggle / toggleInlineMessage) e offre azioni per copiare il messaggio o inserire ; @krl-ignore.',
        useCases: [
          'Individuare subito errori di sintassi o limiti fuori scala ($OV_PRO) durante la scrittura.',
          'Disabilitare un falso positivo su una riga OEM specifica tramite krl.errorLens.disableLine.'
        ],
        beforeText: 'Spostare continuamente lo sguardo tra l\'editor e il pannello inferiore Problemi.',
        afterText: 'Messaggio di errore visibile sulla riga stessa con azioni immediate.'
      },
      tr: {
        title: 'KRL Error Lens ve Satır İçi Hata Gösterimi',
        summary: 'Derleme hatalarını ve uyarıları doğrudan hatalı kod satırının yanında kopyalama/yoksayma komutlarıyla gösterir.',
        howItWorks: 'Error Lens, LSP tanılarını doğrudan satır içine taşır (krl.errorLens.toggle ve toggleInlineMessage). Mesaj/kod kopyalama, arama ve ; @krl-ignore ekleme komutlarını içerir.',
        useCases: [
          'Kod yazarken alt panele bakmadan $OV_PRO veya $ADVANCE sınır hatalarını anında görmek.',
          'krl.errorLens.disableLine ile özel OEM satırlarına ; @krl-ignore ekleyerek uyarıyı bastırmak.'
        ],
        beforeText: 'Kırmızı alt çizgileri okumak için sürekli alt Problems penceresine bakmak.',
        afterText: 'Hata metni doğrudan satır sonunda görünür ve tek adımla kopyalanıp bastırılabilir.'
      }
    }
  },
  {
    key: 'free/inline-diff-review',
    domain: 'quick-actions',
    tier: 'free',
    i18n: {
      en: {
        title: 'Native AI Diff Staging & Review Panel',
        summary: 'Inspect, accept, or reject multi-file KRL edits hunk by hunk before committing changes to production files.',
        howItWorks: 'KrlReviewService tracks pending edits in a dedicated review panel (krl.review.showPanel) with gutter markers and per-hunk or workspace controls (krl.review.accept, reject, acceptAll, rejectAll).',
        useCases: [
          'Reviewing automated AI or bulk refactoring patches across paired .src and .dat files safely.',
          'Selectively accepting safe variable cleanups while rejecting risky trajectory edits.'
        ],
        beforeText: 'Bulk find-and-replace or script edits overwriting KRL modules without an audit trail.',
        afterText: 'Copilot-style staged side-by-side review panel with per-hunk Accept/Reject controls.'
      },
      ru: {
        title: 'Встроенная панель Diff-ревью правок',
        summary: 'Пошаговый просмотр, принятие или отклонение изменений по отдельным блокам (hunk) и файлам.',
        howItWorks: 'KrlReviewService отображает предложенные изменения в панели ревью (krl.review.showPanel) с командами krl.review.accept, reject, acceptAll и rejectAll до записи окончательного кода.',
        useCases: [
          'Безопасная проверка автоматических и AI-правок сразу в связке .src и .dat.',
          'Выборочное принятие чистки переменных при отклонении нежелательного фрагмента.'
        ],
        beforeText: 'Массовые автоправки перезаписывают файлы целиком без возможности точечного отката.',
        afterText: 'Удобная панель Diff-ревью с кнопками Accept/Reject по каждому фрагменту.'
      },
      de: {
        title: 'Integriertes Diff-Review-Panel',
        summary: 'Schrittweises Prüfen, Übernehmen oder Verwerfen von Änderungen pro Abschnitt oder Datei.',
        howItWorks: 'KrlReviewService bündelt vorgeschlagene Änderungen im Review-Panel (krl.review.showPanel) mit den Aktionen accept, reject, acceptAll und rejectAll.',
        useCases: [
          'Kontrollierte Prüfung automatischer Refactorings über zusammengehörige .src- und .dat-Dateien.',
          'Gezieltes Übernehmen sicherer Änderungen bei Ablehnung einzelner Blöcke.'
        ],
        beforeText: 'Unkontrolliertes Überschreiben mehrerer Dateien durch Sammelkorrekturen.',
        afterText: 'Strukturiertes Review-Panel mit Hunk-genauer Annahme oder Ablehnung.'
      },
      es: {
        title: 'Panel Integrado de Revisión Diff',
        summary: 'Revisa, acepta o rechaza modificaciones por bloque o por archivo antes de aplicarlas al código.',
        howItWorks: 'KrlReviewService centraliza los cambios pendientes en krl.review.showPanel con acciones krl.review.accept, reject, acceptAll y rejectAll.',
        useCases: [
          'Auditar con seguridad cambios masivos o asistidos en parejas .src y .dat.',
          'Aceptar ajustes de declaraciones rechazando un cambio puntual en movimientos.'
        ],
        beforeText: 'Modificaciones masivas aplicadas directamente sin revisión por fragmentos.',
        afterText: 'Flujo de revisión por bloques con Accept/Reject claro por archivo y cambio.'
      },
      it: {
        title: 'Pannello Integrato di Revisione Diff',
        summary: 'Ispeziona, accetta o rifiuta modifiche multi-file blocco per blocco prima del salvataggio definitivo.',
        howItWorks: 'KrlReviewService raccoglie le modifiche in krl.review.showPanel con comandi krl.review.accept, reject, acceptAll e rejectAll.',
        useCases: [
          'Verifica sicura di refactoring o modifiche automatiche su coppie .src e .dat.',
          'Accettazione selettiva di singole correzioni scartando gli altri blocchi.'
        ],
        beforeText: 'Modifiche automatiche scritte direttamente nei file senza controllo intermedio.',
        afterText: 'Pannello di revisione dedicato con pulsanti Accept/Reject per ogni sezione.'
      },
      tr: {
        title: 'Dahili Diff İnceleme Paneli',
        summary: 'Çoklu dosya KRL değişikliklerini onaylamadan önce blok blok inceleyin, kabul edin veya reddedin.',
        howItWorks: 'KrlReviewService bekleyen değişiklikleri krl.review.showPanel üzerinden sunar; krl.review.accept, reject, acceptAll ve rejectAll ile tam kontrol sağlar.',
        useCases: [
          'Eşleşen .src ve .dat dosyalarındaki otomatik değişiklikleri güvenle gözden geçirmek.',
          'Güvenli düzenlemeleri onaylayıp riskli görülen satırları tek tıkla geri çevirmek.'
        ],
        beforeText: 'Toplu düzenlemelerin inceleme olmadan doğrudan dosyalara yazılması.',
        afterText: 'Her blok için Accept/Reject imkanı sunan yerleşik inceleme paneli.'
      }
    }
  },
  {
    key: 'free/frame-calculator',
    domain: 'kinematics-cam',
    tier: 'free',
    codeBefore: '; P1 (Origin): {X 1000, Y 200, Z 500}\n; P2 (+X):     {X 1200, Y 350, Z 500}\n; P3 (+XY):    {X 900,  Y 450, Z 520}',
    codeAfter: 'BASE_DATA[1] = {X 1000.00,Y 200.00,Z 500.00,A 36.87,B -4.58,C 1.93}',
    i18n: {
      en: {
        title: 'KRL 3-Point Frame Calculator (Base / Tool)',
        summary: 'Computes exact 6D FRAME coordinates (X, Y, Z, A, B, C) from 3 measured physical points or converts quaternions/Euler matrices offline.',
        howItWorks: 'krl.showCalculator opens a standalone mathematical panel solving the 3-point orthonormal frame (Origin, +X direction, XY-plane point) into KUKA Z-Y\'-X\'\' Euler angles and outputs copy-ready BASE_DATA[] / TOOL_DATA[] structs.',
        useCases: [
          'Re-calculating BASE_DATA after a welding jig or pallet station is shifted on the cell floor.',
          'Checking math conversions between CAD quaternion orientations and KUKA ABC Euler degrees without booting KUKA.Sim.'
        ],
        beforeText: 'Manual trigonometry spreadsheets or re-teaching every single point in a shifted fixture.',
        afterText: 'Instant 6-DOF KUKA FRAME string calculated from 3 touch-up points ready to paste into $config.dat.'
      },
      ru: {
        title: 'Калькулятор систем координат KRL (3 точки Base / Tool)',
        summary: 'Вычисляет точный 6D-фрейм (X, Y, Z, A, B, C) по трём точкам или пересчитывает матрицы/кватернионы офлайн.',
        howItWorks: 'krl.showCalculator открывает математический калькулятор: по точкам Origin, +X и плоскости XY строится ортонормированный базис с расчётом углов Эйлера Z-Y\'-X\'\' и готовой строкой BASE_DATA[] / TOOL_DATA[].',
        useCases: [
          'Восстановление BASE_DATA кондуктора или стола после механического сдвига без переобучения десятков точек.',
          'Перевод ориентации детали из CAD-матриц и кватернионов в углы A, B, C контроллера KUKA.'
        ],
        beforeText: 'Ручные расчёты в Excel или переобучение всей траектории при смещении оснастки.',
        afterText: 'Готовая 6-координатная строка FRAME для вставки в $config.dat за несколько секунд.'
      },
      de: {
        title: 'KRL 3-Punkt-Frame-Rechner (Base / Tool)',
        summary: 'Berechnet exakte 6D-FRAME-Werte (X, Y, Z, A, B, C) aus 3 eingemessenen Punkten oder rechnet Quaternionen offline um.',
        howItWorks: 'krl.showCalculator löst die Orthonormalbasis aus Ursprung, +X-Richtung und XY-Punkt in KUKA-Z-Y\'-X\'\'-Eulerwinkel auf und erzeugt direkt kopierbare BASE_DATA[]-/TOOL_DATA[]-Strukturen.',
        useCases: [
          'Neuberechnung eines verschobenen Vorrichtungskoordinatensystems ohne alle Schweißpunkte neu zu teachen.',
          'Umrechnung von CAD-Orientierungen in KUKA-A/B/C-Winkel direkt am Schreibtisch.'
        ],
        beforeText: 'Fehleranfällige Excel-Formeln oder zeitraubendes Nachteachen bei Vorrichtungsumbauten.',
        afterText: 'Kopierfertiger BASE_DATA/TOOL_DATA-Frame aus 3 Referenzpunkten.'
      },
      es: {
        title: 'Calculadora de Marcos KRL de 3 Puntos (Base / Tool)',
        summary: 'Calcula coordenadas FRAME 6D exactas (X, Y, Z, A, B, C) a partir de 3 puntos medidos y convierte matrices/cuaterniones.',
        howItWorks: 'krl.showCalculator resuelve la base ortonormal (Origen, +X, plano XY) hacia ángulos de Euler Z-Y\'-X\'\' y genera la estructura BASE_DATA[] / TOOL_DATA[] lista para pegar.',
        useCases: [
          'Recalcular la BASE_DATA de una mesa desplazada sin volver a enseñar toda la trayectoria.',
          'Convertir orientaciones CAD de cámara o simulación a ángulos KUKA A, B, C.'
        ],
        beforeText: 'Hojas de cálculo manuales o reenseñanza punto por punto en la célula.',
        afterText: 'Cadena KUKA FRAME exacta generada al instante desde 3 puntos de referencia.'
      },
      it: {
        title: 'Calcolatore Frame KRL a 3 Punti (Base / Tool)',
        summary: 'Calcola coordinate FRAME 6D precise (X, Y, Z, A, B, C) da 3 punti rilevati e converte quaternioni offline.',
        howItWorks: 'krl.showCalculator risolve la terna ortonormale da Origine, direzione +X e piano XY convertendola negli angoli di Eulero KUKA Z-Y\'-X\'\' per BASE_DATA[] / TOOL_DATA[].',
        useCases: [
          'Ricalcolo rapido di BASE_DATA dopo lo spostamento di una dima senza riprogrammare ogni punto.',
          'Conversione tra orientamenti CAD e angoli A, B, C KUKA senza aprire altri software.'
        ],
        beforeText: 'Fogli di calcolo manuali o riapprendimento completo della traiettoria in cella.',
        afterText: 'Stringa FRAME 6D pronta da incollare in $config.dat.'
      },
      tr: {
        title: 'KRL 3 Nokta Frame Hesaplayıcı (Base / Tool)',
        summary: 'Ölçülen 3 fiziksel noktadan kesin 6D FRAME (X, Y, Z, A, B, C) hesaplar ve kuaterniyon/matris dönüşümü yapar.',
        howItWorks: 'krl.showCalculator; Orijin, +X yönü ve XY düzlemi noktalarından ortonormal eksen takımını çözüp KUKA Z-Y\'-X\'\' Euler açılarına dönüştürür ve hazır BASE_DATA[] / TOOL_DATA[] çıktısı üretir.',
        useCases: [
          'Yeri kayan bir fikstürün BASE_DATA değerini tüm noktaları yeniden öğretmeden güncellemek.',
          'CAD veya kamera oryantasyonlarını KUKA A, B, C açılarına çevrimdışı dönüştürmek.'
        ],
        beforeText: 'Karmaşık Excel hesaplamaları veya kayan fikstürde tek tek nokta öğretmek.',
        afterText: '$config.dat dosyasına yapıştırmaya hazır 6 eksenli FRAME çıktısı.'
      }
    }
  },
  {
    key: 'free/file-icons-and-scaffold',
    domain: 'safety-hygiene',
    tier: 'free',
    i18n: {
      en: {
        title: 'KRL File Icons & Cell Workspace Scaffolder',
        summary: 'Applies distinct icon theme badges to .src/.dat/.sub/.kfd files and scaffolds a clean KSS controller folder hierarchy.',
        howItWorks: 'krl.activateFileIcons activates the custom KRL file icon theme across Explorer tabs. krl.scaffoldKrcFiles generates the authentic KRC directory layout (R1/Program, R1/System/sps.sub, $config.dat, CELL.src) so new offline projects compile cleanly.',
        useCases: [
          'Distinguishing companion .src program routines, .dat point lists, and .sub background tasks visually at a glance.',
          'Bootstrapping a clean-room KRL training or simulation repository with valid CELL.src + sps.sub templates in one click.'
        ],
        beforeText: 'Generic blank document icons across dozens of .src/.dat/.sub files and creating folder trees by hand.',
        afterText: 'Color-coded KRL file icons and a complete KSS-compliant KRC workspace scaffold in seconds.'
      },
      ru: {
        title: 'Иконки файлов KRL и генератор структуры проекта KRC',
        summary: 'Назначает цветные иконки типам .src/.dat/.sub/.kfd и создаёт стандартную иерархию папок KSS.',
        howItWorks: 'krl.activateFileIcons включает тему иконок KRL в проводнике VS Code. krl.scaffoldKrcFiles разворачивает структуру KRC (R1/Program, R1/System/sps.sub, $config.dat, CELL.src) с шаблонными модулями.',
        useCases: [
          'Мгновенное визуальное различие между исполняемыми .src, базами точек .dat и фоновым .sub.',
          'Быстрое создание типового KRC-проекта для офлайн-отладки, обучения или тестов в Git.'
        ],
        beforeText: 'Одинаковые серые иконки файлов и ручное создание папок R1/System и шаблонов.',
        afterText: 'Наглядные иконки KRL и готовое дерево контроллера KRC в один клик.'
      },
      de: {
        title: 'KRL-Dateisymbole & KRC-Projektstruktur-Generator',
        summary: 'Weist .src/.dat/.sub/.kfd eigene Icons zu und erzeugt eine normgerechte KRC-Ordnerstruktur.',
        howItWorks: 'krl.activateFileIcons aktiviert das KRL-Symbolpaket. krl.scaffoldKrcFiles erstellt Verzeichnisse und Vorlagen (R1/Program, sps.sub, $config.dat, CELL.src).',
        useCases: [
          'Schnelle visuelle Trennung zwischen Logik (.src), Daten (.dat) und Submit (.sub) im Explorer.',
          'Aufbau neuer Offline-Test- und Schulungsprojekte nach KUKA-Struktur in Sekunden.'
        ],
        beforeText: 'Einheitliche Standard-Icons im Explorer und manuelles Anlegen aller KRC-Ordner.',
        afterText: 'Klare KRL-Icons und vollständige KRC-Projektstruktur per Knopfdruck.'
      },
      es: {
        title: 'Iconos de Archivos KRL y Generador de Estructura KRC',
        summary: 'Asigna iconos propios a .src/.dat/.sub/.kfd y crea la jerarquía estándar de carpetas de un controlador KSS.',
        howItWorks: 'krl.activateFileIcons activa el tema de iconos KRL. krl.scaffoldKrcFiles genera la estructura R1/Program, R1/System/sps.sub, $config.dat y CELL.src.',
        useCases: [
          'Diferenciar visualmente rutinas .src, listas .dat y tareas en segundo plano .sub.',
          'Crear nuevos proyectos KRL offline desde cero listos para compilar.'
        ],
        beforeText: 'Iconos genéricos indistinguibles y creación manual de directorios KRC.',
        afterText: 'Iconografía clara KRL y espacio de trabajo KRC inicializado automáticamente.'
      },
      it: {
        title: 'Icone File KRL e Generatore Struttura KRC',
        summary: 'Assegna icone dedicate ai file .src/.dat/.sub/.kfd e crea la gerarchia di cartelle standard del controllore KSS.',
        howItWorks: 'krl.activateFileIcons attiva il set di icone KRL. krl.scaffoldKrcFiles genera cartelle R1/Program, sps.sub, $config.dat e CELL.src.',
        useCases: [
          'Distinguere a colpo d\'occhio logica (.src), dati (.dat) e background (.sub) nell\'Explorer.',
          'Creare rapidamente un progetto KRL offline strutturato per simulazione o training.'
        ],
        beforeText: 'Icone generiche identiche e creazione manuale di file e cartelle di sistema.',
        afterText: 'Icone KRL dedicate e struttura KRC pronta all\'uso in pochi secondi.'
      },
      tr: {
        title: 'KRL Dosya Simgeleri ve KRC Proje İskeleti Oluşturucu',
        summary: '.src/.dat/.sub/.kfd dosyalarına özel simgeler atar ve standart KSS klasör yapısını oluşturur.',
        howItWorks: 'krl.activateFileIcons, KRL simge temasını etkinleştirir. krl.scaffoldKrcFiles; R1/Program, R1/System/sps.sub, $config.dat ve CELL.src dizin ve şablonlarını kurar.',
        useCases: [
          'Gezginde .src programları, .dat nokta dosyaları ve .sub arka plan görevlerini tek bakışta ayırmak.',
          'Eğitim veya simülasyon için sıfırdan temiz bir KRC çalışma alanı başlatmak.'
        ],
        beforeText: 'Aynı görünen standart dosya simgeleri ve elle açılan KRC klasörleri.',
        afterText: 'Renk kodlu KRL simgeleri ve hazır KRC proje klasör yapısı.'
      }
    }
  },
  {
    key: 'free/io-panel-and-rename',
    domain: 'safety-hygiene',
    tier: 'free',
    codeBefore: '$OUT[4] = TRUE\nWAIT FOR $IN[1]',
    codeAfter: 'DECL SIGNAL doGripperOpenCmd $OUT[4]\ndoGripperOpenCmd = TRUE\nWAIT FOR diSafetyFenceClosed',
    i18n: {
      en: {
        title: 'KRL I/O Signals Explorer & Project-Wide Signal Rename',
        summary: 'Indexes every $IN/$OUT/$ANIN/$ANOUT signal across the cell and safely renames signal aliases everywhere.',
        howItWorks: 'krl.refreshIOView refreshes the KRL I/O Signals tree view with live addresses and comments. krl.renameSignal performs a safe multi-file rename of SIGNAL aliases across .src, .dat, and .sub without breaking partial identifier matches.',
        useCases: [
          'Tracking down which gripper valve or PLC handshake bit maps to $OUT[14] across 30 modules.',
          'Renaming cryptic temporary aliases (diTmp1 -> diPartClampedOK) safely across the whole cell.'
        ],
        beforeText: 'Grep searches across files and risky global string replacements that break similarly named signals.',
        afterText: 'Live searchable KRL I/O Signals tree and AST-safe workspace-wide signal renaming.'
      },
      ru: {
        title: 'Панель сигналов KRL I/O и безопасное переименование сигналов',
        summary: 'Собирает все $IN/$OUT/$ANIN/$ANOUT по проекту и безопасно переименовывает их алиасы во всех модулях.',
        howItWorks: 'krl.refreshIOView обновляет дерево KRL I/O Signals с адресами и комментариями. krl.renameSignal выполняет точечное переименование SIGNAL-имени сразу по .src, .dat и .sub без случайной замены похожих имён.',
        useCases: [
          'Поиск по всей ячейке, какой модуль использует $OUT[14] или клапан захвата.',
          'Переименование временных имён вроде diTmp1 в осмысленные стандарты заказчика без ручной правки десятков файлов.'
        ],
        beforeText: 'Поиск по проекту вручную и риск сломать код обычной заменой текста.',
        afterText: 'Наглядное дерево входов/выходов I/O и безопасное переименование по всей рабочей области.'
      },
      de: {
        title: 'KRL E/A-Signalbaum & sicheres Umbenennen',
        summary: 'Listet alle $IN/$OUT/$ANIN/$ANOUT-Signale auf und benennt Signal-Aliase projektweit kollisionsfrei um.',
        howItWorks: 'krl.refreshIOView aktualisiert die E/A-Baumansicht samt Adressen und Kommentaren. krl.renameSignal benennt SIGNAL-Aliase sauber in allen .src-, .dat- und .sub-Dateien um.',
        useCases: [
          'Schnelle Übersicht, welches Modul $OUT[14] oder bestimmte Greifer-Signale anspricht.',
          'Vereinheitlichung historisch gewachsener Signalnamen gemäß Werksstandard.'
        ],
        beforeText: 'Manuelle Volltextsuche und fehlerträchtiges Suchen/Ersetzen.',
        afterText: 'Aktuelle E/A-Signalliste und sicheres projektweises Umbenennen.'
      },
      es: {
        title: 'Panel de Señales E/S y Renombrado Seguro en el Proyecto',
        summary: 'Indexa todas las señales $IN/$OUT/$ANIN/$ANOUT y renombra alias en todo el espacio de trabajo.',
        howItWorks: 'krl.refreshIOView actualiza el árbol KRL I/O Signals. krl.renameSignal reemplaza de forma segura el alias SIGNAL en todos los módulos sin afectar nombres similares.',
        useCases: [
          'Localizar dónde se lee o activa cada señal de PLC o pinza entre decenas de programas.',
          'Estandarizar nombres de señales tras cambios de esquema eléctrico.'
        ],
        beforeText: 'Búsquedas manuales archivo por archivo y riesgo de reemplazos incorrectos.',
        afterText: 'Árbol centralizado de E/S y renombrado seguro en toda la célula.'
      },
      it: {
        title: 'Pannello Segnali I/O e Rinomina Sicura Multi-File',
        summary: 'Indicizza tutti i segnali $IN/$OUT/$ANIN/$ANOUT e rinomina gli alias in sicurezza in tutto il progetto.',
        howItWorks: 'krl.refreshIOView aggiorna la vista ad albero KRL I/O Signals con indirizzi e commenti. krl.renameSignal rinomina i simboli SIGNAL su tutti i file .src, .dat e .sub.',
        useCases: [
          'Individuare subito quali moduli usano un determinato ingresso/uscita PLC.',
          'Aggiornare i nomi dei segnali secondo lo standard cliente senza rischiare sostituzioni errate.'
        ],
        beforeText: 'Ricerche testuali manuali e sostituzioni rischiose tra file diversi.',
        afterText: 'Albero I/O aggiornato e rinomina sicura estesa all\'intero progetto.'
      },
      tr: {
        title: 'KRL I/O Sinyal Paneli ve Proje Çapında Yeniden Adlandırma',
        summary: 'Tüm $IN/$OUT/$ANIN/$ANOUT sinyallerini listeler ve sinyal takma adlarını tüm projede güvenle değiştirir.',
        howItWorks: 'krl.refreshIOView, KRL I/O Signals ağacını adres ve açıklamalarla günceller. krl.renameSignal ise SIGNAL adlarını tüm .src/.dat/.sub dosyalarında bozulma olmadan yeniden adlandırır.',
        useCases: [
          '30 modüllü bir hücrede $OUT[14] çıkışının nerede kullanıldığını anında bulmak.',
          'Geçici sinyal adlarını elektrik projesindeki nihai isimlerle güvenle değiştirmek.'
        ],
        beforeText: 'Dosyalar arasında tek tek arama yapmak ve riskli metin değiştirme işlemleri.',
        afterText: 'Canlı I/O sinyal ağacı ve çalışma alanı genelinde güvenli yeniden adlandırma.'
      }
    }
  },
  {
    key: 'free/snippets-and-kfd',
    domain: 'motion-splines',
    tier: 'free',
    codeBefore: 'PTP P1 Vel=100 % PDAT1\n$OUT[5] = TRUE\nWAIT FOR $IN[1]',
    codeAfter: ';FOLD PTP P1 Vel=100 % PDAT1 Tool[1]:Grip Base[1]:Table ;%{PE}\n...\n;ENDFOLD',
    i18n: {
      en: {
        title: 'ILF & KSS Snippet Generator + Handwritten-to-ILF Converter',
        summary: 'Browse KSS 8.x/8.7/iiQKA inline-form snippets, build motion blocks visually, filter KSS catalogs, insert KFD forms, and upgrade bare handwritten lines to SmartPAD ;FOLD blocks.',
        howItWorks: 'The 7 commands drive both the ILF & Snippets (KSS) sidebar and the interactive generator: filter KSS versions, edit/insert catalog snippets, scaffold .kfd user menus (krl.insertUserKfdForm), and run krl.convertHandwrittenToSnippets to wrap bare motions/I/O in SmartPAD-compatible ;FOLD inline forms.',
        useCases: [
          'Converting bare text PTP/LIN/OUT lines written offline into real teach-pendant editable Inline Forms.',
          'Inspecting KSS-version-specific inline parameters and custom GripperTech/SpotTech KFD templates.'
        ],
        beforeText: 'Handwritten KRL lines showing as raw text instead of editable Inline Forms on SmartPAD.',
        afterText: 'Authentic ;FOLD/;ENDFOLD blocks with ;%{PE} headers, synchronized .dat parameters, and custom KFD templates.'
      },
      ru: {
        title: 'Генератор ILF-сниппетов KSS, формы KFD и конвертер в Inline Forms',
        summary: 'Библиотека сниппетов по версиям KSS, конструктор движений, шаблоны KFD и автопреобразование обычного KRL-кода в Inline Forms (;FOLD).',
        howItWorks: 'Набор из 7 команд управляет сайдбаром ILF & Snippets (KSS) и визуальным генератором: фильтрация по версии KSS, редактирование/вставка сниппетов каталога, вставка KFD-форм (krl.insertUserKfdForm) и обёртка голых PTP/LIN/OUT в полноценные SmartPAD-фолды (krl.convertHandwrittenToSnippets).',
        useCases: [
          'Преобразование ручного офлайн-кода в редактируемые оператором Inline-формы на пульте SmartPAD.',
          'Быстрая вставка типовых шаблонов ILF и пользовательских KFD-диалогов с фильтрацией под KSS 8.3–8.7.'
        ],
        beforeText: 'Строки PTP/LIN/OUT без обёртки ;%{PE} нельзя открыть стандартным окном редактирования на SmartPAD.',
        afterText: 'Полноценные Inline Forms ;FOLD с корректными параметрами PDAT/LDAT и шаблонами KSS/KFD.'
      },
      de: {
        title: 'KSS Inline-Form-Snippets, KFD & Konverter für Handcode',
        summary: 'Durchsuchbarer KSS-Snippet-Katalog, KFD-Formular-Einfügung und Konverter von freiem KRL-Code in echte SmartPAD-Inline-Formulare.',
        howItWorks: 'Sieben Befehle steuern die ILF-&-Snippets-(KSS)-Ansicht und den Generator: KSS-Filterung, Bearbeitung/Einfügung von Katalog-Snippets, KFD-Benutzerformulare und automatische Umwandlung manueller PTP/LIN/OUT-Zeilen in ;FOLD ;%{PE}-Blöcke.',
        useCases: [
          'Umwandlung von offline geschriebenem Textcode in am SmartPAD editierbare Inline-Formulare.',
          'Nutzung versionsgerechter KSS-Bewegungsvorlagen und eigener KFD-Erweiterungsformulare.'
        ],
        beforeText: 'Frei geschriebene Bewegungszeilen lassen sich am SmartPAD nicht im Inline-Dialog anpassen.',
        afterText: 'Vollwertige ;FOLD/;ENDFOLD-Blöcke mit ;%{PE}-Metadaten und passenden KFD-Strukturen.'
      },
      es: {
        title: 'Generador de Snippets ILF/KSS, Formularios KFD y Conversor Inline',
        summary: 'Catálogo de snippets filtrado por versión KSS, inserción KFD y conversión de código manual en Inline Forms editables en SmartPAD.',
        howItWorks: 'Los 7 comandos permiten filtrar por versión KSS, insertar o editar snippets en la barra lateral ILF & Snippets, añadir plantillas .kfd y convertir movimientos/E-S escritos a mano en bloques ;FOLD ;%{PE}.',
        useCases: [
          'Hacer que código KRL escrito offline sea editable directamente desde los formularios del SmartPAD.',
          'Insertar bloques estandarizados KSS y diálogos de usuario KFD con un clic.'
        ],
        beforeText: 'Sentencias sueltas PTP/LIN sin formato de formulario inline para el operario.',
        afterText: 'Formularios ;FOLD con encabezados ;%{PE} y plantillas KFD listas para producción.'
      },
      it: {
        title: 'Generatore Snippet ILF/KSS, Moduli KFD e Conversione Inline',
        summary: 'Catalogo snippet per versione KSS, modelli KFD e conversione automatica di codice scritto a mano in Inline Forms SmartPAD.',
        howItWorks: 'Sette comandi gestiscono la vista laterale ILF & Snippets: filtro versione KSS, modifica/inserimento snippet, inserimento moduli KFD e conversione di istruzioni manuali in blocchi ;FOLD ;%{PE}.',
        useCases: [
          'Rendere modificabili sullo SmartPAD i movimenti PTP/LIN scritti rapidamente in ufficio.',
          'Utilizzare snippet certificati KSS e moduli KFD personalizzati senza errori sintattici.'
        ],
        beforeText: 'Righe KRL manuali prive dei tag ;%{PE} richiesti dall\'interfaccia Inline Form.',
        afterText: 'Blocchi ;FOLD completi di intestazioni ;%{PE} e template KSS/KFD.'
      },
      tr: {
        title: 'ILF/KSS Snippet Oluşturucu, KFD Formları ve Inline Dönüştürücü',
        summary: 'KSS sürümüne göre filtrelenmiş snippet kataloğu, KFD şablonları ve el yazısı KRL kodunu SmartPAD ;FOLD formuna çevirme.',
        howItWorks: '7 komut, ILF & Snippets (KSS) kenar çubuğu ve oluşturucuyu yönetir: KSS filtresi seçimi, katalog snippet ekleme/düzenleme, KFD formu ekleme ve krl.convertHandwrittenToSnippets ile yalın hareketleri ;FOLD ;%{PE} bloklarına dönüştürme.',
        useCases: [
          'Çevrimdışı yazılan yalın PTP/LIN/OUT komutlarını SmartPAD üzerinden düzenlenebilir Inline Formlara çevirmek.',
          'Hedef KSS sürümüne uygun hazır hareket şablonları ve KFD diyalogları eklemek.'
        ],
        beforeText: 'Elle yazılmış yalın komutlar operatör panelinde Inline Form olarak açılmaz.',
        afterText: ';%{PE} etiketli eksiksiz ;FOLD blokları ve özelleştirilmiş KFD şablonları.'
      }
    }
  },
  {
    key: 'free/fleet-and-robot-catalog',
    domain: 'live-vrc',
    tier: 'free',
    i18n: {
      en: {
        title: 'KUKA Fleet Robot Explorer & Hardware Catalog',
        summary: 'Inspect detected cell robots, kinematic models, controller serial numbers, and firmware releases inside the Explorer sidebar.',
        howItWorks: 'The KUKA Fleet Robot Explorer tree parses controller backups and workspace metadata to list robot models (KR QUANTEC, KR CYBERTECH, LBR iisy, VKRC), KSS versions, and kinematic icons. krl.fleetExplorer.refresh updates the tree immediately. (Legacy commands krl.viewRobotImage, krl.configureRobotImageCatalogPath, and krl.promptVkrcPro are deprecated/hidden from field UI.)',
        useCases: [
          'Verifying exact manipulator payload classes and controller versions across multi-robot line backups.',
          'Checking cell fleet inventory before running VCMX or KRC backup migrations.'
        ],
        beforeText: 'Opening archived $machine.dat and AM.INI files manually just to confirm which KR model a folder belongs to.',
        afterText: 'Organized KUKA Fleet Robot Explorer tree with instant refresh via krl.fleetExplorer.refresh.'
      },
      ru: {
        title: 'Обозреватель парка роботов (Fleet Robot Explorer)',
        summary: 'Отображает обнаруженные модели роботов, серийные номера и версии KSS прямо в боковом дереве.',
        howItWorks: 'Дерево KUKA Fleet Robot Explorer извлекает паспортные данные и модели кинематик из бэкапов и метаданных проекта. Команда krl.fleetExplorer.refresh обновляет список. (Устаревшие krl.viewRobotImage, krl.configureRobotImageCatalogPath и krl.promptVkrcPro скрыты из field UI.)',
        useCases: [
          'Быстрая инвентаризация моделей роботов и версий KSS по архиву цеха с десятками ячеек.',
          'Проверка типа манипулятора перед запуском миграции KRC/VKRC или симуляции.'
        ],
        beforeText: 'Ручной поиск файла AM.INI или $machine.dat в каждом архиве, чтобы узнать модель робота.',
        afterText: 'Единое дерево KUKA Fleet Robot Explorer с актуальными иконками и версиями KSS.'
      },
      de: {
        title: 'KUKA Fleet Robot Explorer & Katalog',
        summary: 'Zeigt erkannte Robotermodelle, Seriennummern und KSS-Stände direkt in der Explorer-Seitenleiste an.',
        howItWorks: 'Der KUKA Fleet Robot Explorer liest Controller-Backups und Arbeitsbereichsmetadaten aus und stellt erkannte KR-/VKRC-Systeme dar. krl.fleetExplorer.refresh aktualisiert die Liste. (Veraltete Befehle viewRobotImage, configureRobotImageCatalogPath und promptVkrcPro sind aus dem Field-UI entfernt.)',
        useCases: [
          'Schnelle Inventur aller Robotertypen und KSS-Versionen in Mehrroboter-Zellen.',
          'Prüfung der Anlagenkonfiguration vor VKRC- oder KSS-Migrationen.'
        ],
        beforeText: 'Manuelles Öffnen von AM.INI oder $machine.dat pro Projektordner.',
        afterText: 'Strukturierter KUKA Fleet Robot Explorer mit direkter Aktualisierung.'
      },
      es: {
        title: 'Explorador de Flota KUKA y Catálogo de Robots',
        summary: 'Muestra modelos de robots detectados, números de serie y versiones KSS dentro de la barra lateral.',
        howItWorks: 'El árbol KUKA Fleet Robot Explorer lee metadatos de copias de seguridad para listar manipuladores y controladores. krl.fleetExplorer.refresh actualiza la vista. (Los comandos heredados viewRobotImage, configureRobotImageCatalogPath y promptVkrcPro están ocultos.)',
        useCases: [
          'Identificar rápidamente modelos KR y versiones KSS en líneas multi-robot.',
          'Comprobar la compatibilidad de la célula antes de migrar programas.'
        ],
        beforeText: 'Abrir manualmente AM.INI o $machine.dat para identificar cada robot.',
        afterText: 'Árbol centralizado KUKA Fleet Robot Explorer actualizable al instante.'
      },
      it: {
        title: 'KUKA Fleet Robot Explorer e Catalogo',
        summary: 'Mostra modelli di robot, numeri di serie e versioni KSS rilevati direttamente nella barra laterale.',
        howItWorks: 'La vista KUKA Fleet Robot Explorer analizza backup e metadati del progetto elencando modelli KR e versioni KSS; krl.fleetExplorer.refresh aggiorna l\'elenco. (I comandi legacy viewRobotImage, configureRobotImageCatalogPath e promptVkrcPro sono nascosti.)',
        useCases: [
          'Inventario immediato dei robot e delle versioni KSS presenti nei backup di linea.',
          'Verifica dei modelli di manipolatore prima della migrazione KRC/VKRC.'
        ],
        beforeText: 'Apertura manuale di AM.INI o $machine.dat per identificare ogni cella.',
        afterText: 'Vista ad albero KUKA Fleet Robot Explorer con aggiornamento istantaneo.'
      },
      tr: {
        title: 'KUKA Filo Robot Gezgini (Fleet Robot Explorer)',
        summary: 'Çalışma alanındaki robot modellerini, seri numaralarını ve KSS sürümlerini yan menüde listeler.',
        howItWorks: 'KUKA Fleet Robot Explorer, yedek ve proje üst verilerinden KR/VKRC modellerini ve KSS sürümlerini çıkarır; krl.fleetExplorer.refresh listeyi yeniler. (Eski viewRobotImage, configureRobotImageCatalogPath ve promptVkrcPro komutları kullanıcı arayüzünden kaldırılmıştır.)',
        useCases: [
          'Çok robotlu bir hat arşivinde hangi klasörün hangi KR modeline ait olduğunu görmek.',
          'VKRC geçişi veya simülasyon öncesi hat envanterini doğrulamak.'
        ],
        beforeText: 'Her yedek klasöründe tek tek AM.INI veya $machine.dat aramak.',
        afterText: 'Tek tıkla yenilenen düzenli KUKA Fleet Robot Explorer görünümü.'
      }
    }
  },
  {
    key: 'free/mcp-config-copy',
    domain: 'licensing-ai-support',
    tier: 'free',
    codeBefore: '{\n  // Manually guessing node path and bridge.json token...\n}',
    codeAfter: '{\n  "mcpServers": {\n    "kuka-krl": {\n      "command": "npx",\n      "args": ["-y", "kuka-krl-mcp"]\n    }\n  }\n}',
    i18n: {
      en: {
        title: 'Copy MCP Client Config (Claude / Cursor / Antigravity)',
        summary: 'Copies a ready-to-paste JSON server entry connecting external AI agents to the read-only local MCP bridge.',
        howItWorks: 'krl.mcp.copyConfig formats the local kuka-krl-mcp configuration block into the clipboard cleanly without exposing license secrets, letting AI IDEs call workspace diagnostics and KRL tools.',
        useCases: [
          'Connecting Claude Desktop or Cursor to your active VS Code KRL workspace in 10 seconds.',
          'Zero-typo setup for engineers evaluating AI-assisted KRL review without hand-writing JSON.'
        ],
        beforeText: 'Hand-crafting JSON snippets and debugging wrong CLI flags or package names for MCP clients.',
        afterText: 'Valid JSON copied to clipboard and ready to paste into your AI client config.'
      },
      ru: {
        title: 'Копирование конфигурации MCP для ИИ-клиентов',
        summary: 'Копирует готовый JSON-блок подключения Claude/Cursor/Antigravity к локальному read-only мосту MCP.',
        howItWorks: 'Команда krl.mcp.copyConfig формирует в буфер обмена корректный фрагмент mcpServers для kuka-krl-mcp, не раскрывая токены и пути, чтобы внешний ИИ-клиент видел диагностику проекта.',
        useCases: [
          'Подключение Claude Desktop или Cursor к проекту KRL за 10 секунд.',
          'Исключение ошибок синтаксиса при первичной настройке AI-помощника.'
        ],
        beforeText: 'Ручное написание JSON и подбор аргументов пакета kuka-krl-mcp.',
        afterText: 'Готовый валидный JSON в буфере обмена для немедленной вставки в клиент.'
      },
      de: {
        title: 'MCP-Konfiguration für KI-Clients kopieren',
        summary: 'Kopiert einen einfügefertigen JSON-Serverblock zur Anbindung externer KI-Agenten an die lokale MCP-Bridge.',
        howItWorks: 'krl.mcp.copyConfig legt die korrekte kuka-krl-mcp-Konfiguration für Claude Desktop, Cursor oder Antigravity in der Zwischenablage ab.',
        useCases: [
          'Anbindung externer KI-Werkzeuge an das aktive KRL-Projekt in wenigen Sekunden.',
          'Fehlerfreie Konfiguration ohne manuelle JSON-Eingabe.'
        ],
        beforeText: 'Manuelles Zusammenstellen der MCP-Serverdefinition in Konfigurationsdateien.',
        afterText: 'Validiertes JSON sofort per Strg+V einsatzbereit.'
      },
      es: {
        title: 'Copiar Configuración MCP para Clientes IA',
        summary: 'Copia al portapapeles un bloque JSON listo para conectar agentes IA al puente local MCP.',
        howItWorks: 'krl.mcp.copyConfig genera y copia la definición mcpServers para kuka-krl-mcp compatible con Claude Desktop, Cursor y otros clientes.',
        useCases: [
          'Conectar un asistente IA externo a tu espacio de trabajo KRL en 10 segundos.',
          'Evitar errores de sintaxis JSON al configurar herramientas de IA.'
        ],
        beforeText: 'Escribir manualmente rutas y argumentos JSON para el servidor MCP.',
        afterText: 'Configuración JSON validada en el portapapeles lista para pegar.'
      },
      it: {
        title: 'Copia Configurazione MCP per Client AI',
        summary: 'Copia negli appunti un blocco JSON pronto per collegare agenti AI esterni al bridge MCP locale.',
        howItWorks: 'krl.mcp.copyConfig copia la voce mcpServers per kuka-krl-mcp pronta per Claude Desktop, Cursor e IDE compatibili.',
        useCases: [
          'Collegare un assistente AI al workspace KRL attivo in 10 secondi.',
          'Configurazione priva di errori senza scrivere file JSON a mano.'
        ],
        beforeText: 'Compilazione manuale delle opzioni JSON del server MCP.',
        afterText: 'Configurazione JSON valida copiata e pronta all\'uso.'
      },
      tr: {
        title: 'Yapay Zeka İstemcileri İçin MCP Ayarını Kopyala',
        summary: 'Harici yapay zeka ajanlarını yerel salt okunur MCP köprüsüne bağlayan hazır JSON bloğunu kopyalar.',
        howItWorks: 'krl.mcp.copyConfig komutu Claude, Cursor veya Antigravity için kuka-krl-mcp sunucu tanımını lisans sırlarını ifşa etmeden panoya kopyalar.',
        useCases: [
          'Claude Desktop veya Cursor uygulamasını KRL projenize 10 saniyede bağlamak.',
          'El ile JSON yazarken yapılan sözdizimi hatalarını ortadan kaldırmak.'
        ],
        beforeText: 'MCP sunucu ayarlarını ve komut satırı parametrelerini el ile yazmak.',
        afterText: 'Doğrudan yapıştırmaya hazır geçerli JSON yapılandırması.'
      }
    }
  },
  {
    key: 'free/licensing-and-trial',
    domain: 'licensing-ai-support',
    tier: 'free',
    i18n: {
      en: {
        title: 'Pro License Activation, Automatic 14-Day Trial & Dodo Customer Portal',
        summary: 'Automatic card-free 14-day Pro trial on first install, license key activation/deactivation, and direct Dodo Payments billing management.',
        howItWorks: 'Covers license and plan commands from KUKA Commands sidebar or Palette: fresh installs start with an automatic, signed 14-day Pro trial (all 71 Pro tools, zero credit card, auto-reverts to Free on day 15), plus krl.openPricingPlans, krl.activateLicense, krl.checkLicenseStatus, krl.deactivateLicense (transfer seat), krl.openCustomerPortal (Dodo Payments), and krl.manageSubscription.',
        useCases: [
          'Evaluating all 71 Pro tools automatically for 14 days immediately upon first install without checkout friction.',
          'Transferring a floating Engineer Pro seat from an office desktop to a commissioning laptop via Deactivate -> Activate.',
          'Managing renewals or downloading receipts inside Dodo Customer Portal.'
        ],
        beforeText: 'Checkout hurdles before testing or losing an activation when switching laptops.',
        afterText: 'Automatic card-free 14-day Trial, seat transfer, Status, and Dodo Payments management inside Control Center.'
      },
      ru: {
        title: 'Лицензирование, автоматический 14-дневный Trial и кабинет Dodo Payments',
        summary: 'Автоматический 14-дневный Pro Trial без карты при первой установке, активация, перенос ключа между ПК и управление подпиской.',
        howItWorks: 'Управление лицензиями из меню KUKA или палитры: при первой установке автоматически активируется подписанный 14-дневный Pro Trial (все 71 Pro-инструмент, без карты, автовозврат в Free на 15-й день), а также krl.openPricingPlans, krl.activateLicense, krl.checkLicenseStatus, krl.deactivateLicense, krl.openCustomerPortal и krl.manageSubscription.',
        useCases: [
          'Мгновенная оценка всех 71 Pro-модуля в течение 14 дней сразу после установки без привязки карты.',
          'Перенос лицензии со стационарного ПК на выездной ноутбук пусконаладчика через Deactivate → Activate.',
          'Продление, смена карты и загрузка документов в кабинете покупателя Dodo Payments.'
        ],
        beforeText: 'Необходимость оформлять триал через checkout или ждать сброса при смене ноутбука.',
        afterText: 'Автоматический 14-дневный Pro Trial с автовозвратом в Free и активация/перенос ключа прямо из VS Code.'
      },
      de: {
        title: 'Pro-Lizenzierung, automatischer 14-Tage-Test & Dodo-Kundenportal',
        summary: 'Automatische 14-tägige Pro-Testphase ohne Karte bei Erstinstallation, Aktivierung, Umzug und Abo-Verwaltung.',
        howItWorks: 'Sieben Lizenzbefehle im KUKA-Seitenmenü: Bei Erstinstallation startet automatisch ein signierter 14-Tage-Pro-Test (danach automatisch Free), ergänzt durch krl.openPricingPlans, krl.activateLicense, krl.checkLicenseStatus, krl.deactivateLicense, krl.openCustomerPortal und krl.manageSubscription.',
        useCases: [
          'Vollständiger 14-Tage-Pro-Test direkt nach der Installation ganz ohne Zahlungsdaten.',
          'Unkomplizierter Lizenzumzug vom Büro-PC auf den Baustellen-Laptop.'
        ],
        beforeText: 'Checkout-Hürde vor dem Testen oder manuelles Warten bei Hardware-Wechsel.',
        afterText: 'Automatischer 14-Tage-Test ohne Karte, Eigenständige Aktivierung und Dodo-Portalzugriff in VS Code.'
      },
      es: {
        title: 'Licencias Pro, Prueba Automática de 14 Días y Portal Dodo Payments',
        summary: 'Prueba Pro automática de 14 días sin tarjeta al instalar, activación, traslado de licencia y gestión en Dodo Payments.',
        howItWorks: 'Al instalar se inicia automáticamente una prueba Pro de 14 días (regresa a Free en el día 15), junto a krl.openPricingPlans, krl.activateLicense, krl.checkLicenseStatus, krl.deactivateLicense, krl.openCustomerPortal y krl.manageSubscription.',
        useCases: [
          'Evaluar las 71 herramientas Pro durante 14 días nada más instalar sin introducir tarjeta.',
          'Mover una licencia del PC de oficina al portátil de planta de forma autónoma.'
        ],
        beforeText: 'Pasar por una pasarela de pago antes de probar o esperar soporte al cambiar de PC.',
        afterText: 'Prueba automática sin tarjeta, activación, traslado y portal Dodo dentro de VS Code.'
      },
      it: {
        title: 'Licenze Pro, Prova Automatica 14 Giorni e Portale Dodo Payments',
        summary: 'Prova Pro automatica di 14 giorni senza carta alla prima installazione, attivazione, trasferimento e portale Dodo.',
        howItWorks: 'La prima installazione avvia automaticamente una prova Pro di 14 giorni (torna a Free al 15° giorno), insieme a krl.openPricingPlans, krl.activateLicense, krl.checkLicenseStatus, krl.deactivateLicense, krl.openCustomerPortal e krl.manageSubscription.',
        useCases: [
          'Provare subito tutti i 71 moduli Pro per 14 giorni senza carta di credito.',
          'Trasferimento rapido della licenza tra postazione fissa e portatile da collaudo.'
        ],
        beforeText: 'Checkout obbligatorio prima della prova o richieste manuali per cambiare PC.',
        afterText: 'Prova automatica di 14 giorni senza carta, stato licenza e portale Dodo Payments integrati.'
      },
      tr: {
        title: 'Pro Lisanslama, Otomatik 14 Günlük Deneme ve Dodo Portalı',
        summary: 'İlk kurulumda kartsız otomatik 14 günlük Pro denemesi, lisans etkinleştirme/taşıma ve Dodo fatura yönetimi.',
        howItWorks: 'İlk kurulumda imzalı 14 günlük Pro denemesi otomatik başlar (15. günde kendiliğinden Free olur); ayrıca krl.openPricingPlans, krl.activateLicense, krl.checkLicenseStatus, krl.deactivateLicense, krl.openCustomerPortal ve krl.manageSubscription komutlarını sunar.',
        useCases: [
          'Kurulumdan hemen sonra kredi kartı olmadan 71 Pro aracının tamamını 14 gün otomatik denemek.',
          'Lisansı ofis bilgisayarından saha dizüstü bilgisayarına kendiniz taşımak.'
        ],
        beforeText: 'Deneme için kart girmek veya bilgisayar değişiminde sıfırlama beklemek.',
        afterText: 'Otomatik 14 günlük kartsız deneme, koltuk taşıma ve Dodo müşteri portalı tek merkezde.'
      }
    }
  },
  {
    key: 'free/airgap-offline-licensing',
    domain: 'licensing-ai-support',
    tier: 'free',
    i18n: {
      en: {
        title: 'Air-Gapped Factory Offline Licensing (Ed25519 .lic)',
        summary: 'Deterministic offline Pro activation for disconnected automotive and defense plant networks via signed .lic files.',
        howItWorks: 'Runs a 3-step cryptographic exchange: krl.exportHardwareIdFile / krl.copyMachineFingerprint exports a hardware-bound .lic request; the online gateway (api.liskinlabs.com/airgap) signs an Ed25519 offline certificate; krl.importOfflineLicenseFile (or krl.activateOfflineLicense) validates the signature completely offline with zero network traffic.',
        useCases: [
          'Commissioning laptops permanently barred from connecting to corporate Wi-Fi or public internet.',
          'Central IT departments generating verified plant-floor license files in advance for service technicians.'
        ],
        beforeText: 'Extensions refusing to activate Pro features without constant internet license-server heartbeats.',
        afterText: 'Signed Ed25519 .lic workflow validating completely offline in air-gapped OT networks.'
      },
      ru: {
        title: 'Офлайн-лицензирование в закрытых сетях (Air-Gap Ed25519 .lic)',
        summary: 'Автономная криптографическая активация Pro для заводских ноутбуков без выхода в интернет.',
        howItWorks: 'Три шага: 1) krl.exportHardwareIdFile или krl.copyMachineFingerprint формируют запрос привязки; 2) на шлюзе api.liskinlabs.com/airgap выпускается подписанный Ed25519-сертификат .lic; 3) krl.importOfflineLicenseFile / krl.activateOfflineLicense проверяют подпись локально без единого сетевого запроса.',
        useCases: [
          'Инженерные ноутбуки в режимных цехах и закрытых OT-сегментах без интернета.',
          'Заблаговременный выпуск офлайн-лицензий ИТ-отделом для бригады пусконаладчиков.'
        ],
        beforeText: 'Pro-инструменты не запускаются в изолированной сети завода без онлайн-проверки.',
        afterText: 'Детерминированная проверка Ed25519 .lic-файла полностью офлайн.'
      },
      de: {
        title: 'Air-Gap Offline-Lizenzierung (Ed25519 .lic)',
        summary: 'Kryptographische Pro-Aktivierung ohne Internetverbindung für abgeschottete Werks- und OT-Netze.',
        howItWorks: 'krl.exportHardwareIdFile bzw. krl.copyMachineFingerprint exportiert den Hardware-Fingerprint als Anfrage; über api.liskinlabs.com/airgap wird ein Ed25519-signiertes Zertifikat erstellt, das krl.importOfflineLicenseFile / activateOfflineLicense rein lokal prüft.',
        useCases: [
          'Service-Laptops in streng isolierten Automobil- oder Produktionsnetzen ohne Internet.',
          'Zentrale Vorbereitung signierter .lic-Dateien durch die IT vor dem Baustelleneinsatz.'
        ],
        beforeText: 'Lizenzsperren in abgeschotteten Werkshallen mangels Cloud-Verbindung.',
        afterText: 'Vollständig netzwerkfreie Ed25519-Offline-Verifikation per .lic-Datei.'
      },
      es: {
        title: 'Licenciamiento Offline Air-Gap (Ed25519 .lic)',
        summary: 'Activación criptográfica Pro sin conexión a internet para portátiles industriales en redes OT aisladas.',
        howItWorks: 'krl.exportHardwareIdFile o krl.copyMachineFingerprint generan la huella del equipo; el portal api.liskinlabs.com/airgap firma un .lic Ed25519 y krl.importOfflineLicenseFile / activateOfflineLicense lo validan 100% offline.',
        useCases: [
          'Portátiles de planta con Wi-Fi e internet deshabilitados por política de seguridad.',
          'Despliegue previo de certificados .lic para equipos de puesta en marcha.'
        ],
        beforeText: 'Herramientas bloqueadas en planta por exigir validación online continua.',
        afterText: 'Verificación local instantánea mediante firma asimétrica Ed25519 en archivo .lic.'
      },
      it: {
        title: 'Licenze Offline Air-Gap (Ed25519 .lic)',
        summary: 'Attivazione crittografica Pro senza internet per postazioni aziendali in reti OT isolate.',
        howItWorks: 'krl.exportHardwareIdFile o krl.copyMachineFingerprint esportano la richiesta hardware; il gateway api.liskinlabs.com/airgap firma un certificato Ed25519 e krl.importOfflineLicenseFile / activateOfflineLicense lo validano interamente offline.',
        useCases: [
          'Portatili da stabilimento privi di accesso internet per policy aziendali.',
          'Generazione preventiva di file .lic da parte dell\'IT per i trasfertisti.'
        ],
        beforeText: 'Estensioni inutilizzabili in reparto senza connessione al server di licenza.',
        afterText: 'Validazione locale asimmetrica Ed25519 completamente offline via file .lic.'
      },
      tr: {
        title: 'İnternetsiz Fabrikalar İçin Air-Gap Lisanslama (Ed25519 .lic)',
        summary: 'İnternete kapalı otomotiv ve üretim OT ağlarında imzalı .lic dosyalarıyla çevrimdışı Pro aktivasyonu.',
        howItWorks: 'krl.exportHardwareIdFile / krl.copyMachineFingerprint donanım isteği üretir; api.liskinlabs.com/airgap üzerinden Ed25519 imzalı .lic oluşturulur; krl.importOfflineLicenseFile / activateOfflineLicense imzayı tamamen ağsız ortamda doğrular.',
        useCases: [
          'Güvenlik nedeniyle internete çıkışı tamamen kapalı olan saha bilgisayarları.',
          'BT ekibinin saha mühendisleri için önceden çevrimdışı .lic dosyaları hazırlaması.'
        ],
        beforeText: 'İnternet bağlantısı olmadığında Pro lisans doğrulamasının başarısız olması.',
        afterText: 'Sıfır ağ trafiği ile yerel Ed25519 .lic imza doğrulaması.'
      }
    }
  },
  {
    key: 'free/b2b-invoices',
    domain: 'licensing-ai-support',
    tier: 'free',
    i18n: {
      en: {
        title: 'B2B Corporate Quotes, Invoices & EU VAT 0% (Dodo MoR)',
        summary: 'Generate a formal employer B2B Checkout & Quote link in VS Code (krl.requestCorporateInvoice) and manage invoices in the Dodo Payments Customer Portal.',
        howItWorks: 'krl.requestCorporateInvoice launches an in-IDE wizard creating a dynamic B2B Checkout session via Dodo Payments (Merchant of Record) with company name, country, Tax ID / EU VAT 0% Reverse Charge, and shareable quote link, while krl.downloadLatestInvoice and krl.manageInvoices remain portal-only (krl.openCustomerPortal).',
        useCases: [
          'Engineers requesting an official Dodo B2B Checkout & Quote link to forward directly to company purchasing.',
          'Procurement teams downloading official B2B VAT 0% invoices inside the Dodo Customer Portal.'
        ],
        beforeText: 'Manual back-and-forth emails to prepare corporate Tax ID invoices and procurement links.',
        afterText: 'Instant B2B Quote generation in VS Code (Dodo Payments MoR) plus Customer Portal invoice downloads.'
      },
      ru: {
        title: 'B2B-счета, КП для закупки и EU VAT 0% (Dodo Payments MoR)',
        summary: 'Создание корпоративной B2B-ссылки / КП прямо из VS Code (krl.requestCorporateInvoice) и управление счетами в кабинете Dodo Payments.',
        howItWorks: 'Команда krl.requestCorporateInvoice активно доступна в Control Center и палитре: мастер формирует B2B Checkout-сессию Dodo Payments (Merchant of Record) с реквизитами, страной, Tax ID и ставкой EU VAT 0%, а история и скачивание PDF доступны через krl.openCustomerPortal (portal-only).',
        useCases: [
          'Отправка готовой B2B-ссылки Dodo на оплату или выставление счёта в отдел закупок работодателя.',
          'Скачивание закрывающих PDF-документов с EU VAT 0% бухгалтерией интегратора в портале Dodo.'
        ],
        beforeText: 'Ручная переписка для получения корпоративного счёта с VAT ID и ссылкой на оплату.',
        afterText: 'Моментальная генерация B2B Quote в VS Code через Dodo MoR и загрузка счетов в портале.'
      },
      de: {
        title: 'B2B-Angebote, Rechnungen & 0 % EU-MwSt. (Dodo MoR)',
        summary: 'B2B-Angebot & Checkout-Link direkt in VS Code erstellen (krl.requestCorporateInvoice) und Belege im Dodo-Kundenportal verwalten.',
        howItWorks: 'krl.requestCorporateInvoice öffnet einen Assistenten zur Erstellung einer Dodo-Payments-B2B-Checkout-Sitzung (Merchant of Record) mit Firmenname, USt-IdNr. (0 % Reverse Charge) und freigabefähigem Link; downloadLatestInvoice/manageInvoices verbleiben im Portal (krl.openCustomerPortal).',
        useCases: [
          'Direktes Erstellen eines B2B-Checkout-Links zur Weitergabe an Einkauf oder Buchhaltung.',
          'Abruf steuerfreier B2B-Rechnungen (EU VAT 0 %) im Dodo-Kundenportal.'
        ],
        beforeText: 'Manuelle E-Mail-Anfragen für Firmenangebote mit USt-IdNr.',
        afterText: 'Direkter B2B-Quote-Generator via Dodo MoR plus sauberer Portal-Button im Control Center.'
      },
      es: {
        title: 'Presupuestos B2B, Facturas e IVA 0% (Dodo MoR)',
        summary: 'Genera enlaces de pago y presupuesto B2B en VS Code (krl.requestCorporateInvoice) y gestiona facturas en el Portal Dodo Payments.',
        howItWorks: 'krl.requestCorporateInvoice crea una sesión B2B dinámica en Dodo Payments (Merchant of Record) con Tax ID / IVA 0%, mientras que downloadLatestInvoice y manageInvoices permanecen en el portal (krl.openCustomerPortal).',
        useCases: [
          'Generar un enlace B2B oficial de Dodo para remitir directamente al departamento de compras.',
          'Descarga de facturas B2B exentas de IVA intracomunitario.'
        ],
        beforeText: 'Solicitudes manuales por correo para presupuestos corporativos con Tax ID.',
        afterText: 'Asistente B2B directo en VS Code vía Dodo MoR y portal de facturas.'
      },
      it: {
        title: 'Preventivi B2B, Fatture e IVA 0% (Dodo MoR)',
        summary: 'Genera link di preventivo/acquisto B2B in VS Code (krl.requestCorporateInvoice) e gestisci le fatture nel Portale Clienti Dodo.',
        howItWorks: 'krl.requestCorporateInvoice avvia un flusso guidato che crea una sessione B2B Dodo Payments (Merchant of Record) con ragione sociale e P.IVA/VAT ID; i comandi solo-portale rimandano a krl.openCustomerPortal.',
        useCases: [
          'Inviare un link B2B ufficiale Dodo direttamente all’ufficio acquisti aziendale.',
          'Scaricamento autonomo di fatture B2B con inversione contabile / VAT ID.'
        ],
        beforeText: 'Attesa manuale via e-mail per ricevere un preventivo aziendale.',
        afterText: 'Generazione immediata del B2B Quote in VS Code tramite Dodo MoR e portale clienti.'
      },
      tr: {
        title: 'B2B Kurumsal Teklif, Fatura ve Dodo Müşteri Portalı',
        summary: 'VS Code içinden B2B teklif/ödeme bağlantısı oluşturun (krl.requestCorporateInvoice) ve faturaları Dodo portalından yönetin.',
        howItWorks: 'krl.requestCorporateInvoice komutu şirket bilgileri ve vergi numarasıyla Dodo Payments (Merchant of Record) B2B ödeme bağlantısı üretir; arşiv faturalar için krl.openCustomerPortal Dodo portalını açar.',
        useCases: [
          'Satınalma birimine doğrudan resmi Dodo B2B ödeme ve teklif bağlantısı iletmek.',
          'Şirket vergi numarasıyla kurumsal B2B fatura ve belge indirmek.'
        ],
        beforeText: 'Şirket faturası ve satınalma bağlantısı için e-posta beklemek.',
        afterText: 'VS Code içinden anında Dodo MoR B2B teklif oluşturma ve portal üzerinden fatura erişimi.'
      }
    }
  },
  {
    key: 'free/support-and-telegram',
    domain: 'licensing-ai-support',
    tier: 'free',
    i18n: {
      en: {
        title: 'Direct Engineering Support, Diagnostics Archive & Updates',
        summary: 'Chat directly with Liskin Labs engineers inside VS Code with live Cloudflare Relay status (Online/Offline), Sending/Delivered/Failed delivery states, 1-click Retry, clean ZIP export, and update checks.',
        howItWorks: 'Combines 7 commands: krl.openTelegramChat (in-IDE chat with 15s/30s retry & Cloudflare Relay Online/Offline indicator), krl.sendSelectionToChat, krl.sendToDeveloper, krl.exportBackupZip, krl.setOrganization, krl.checkSupportStatus, and krl.checkForUpdates.',
        useCases: [
          'Sending a tricky KRL interrupt snippet straight from the editor to developer support while troubleshooting a cell.',
          'Packaging a clean KRL project ZIP archive (krl.exportBackupZip) to share internally or attach to a support ticket.'
        ],
        beforeText: 'Taking phone photos of screens or manually zipping folders on site while troubleshooting urgent faults.',
        afterText: 'Built-in IDE support chat, 1-click snippet attachment, and automated clean ZIP export.'
      },
      ru: {
        title: 'Прямая техподдержка (Telegram Gateway), экспорт ZIP и обновления',
        summary: 'Встроенный чат с поддержкой прямо в VS Code (индикатор Cloudflare Relay: Online/Offline, статусы Delivered/Failed и кнопка Retry), отправка кода, чистый ZIP и проверка обновлений.',
        howItWorks: '7 команд поддержки и сервиса: krl.openTelegramChat (чат с индикатором Cloudflare Relay Online/Offline и кнопкой Retry при сбое), krl.sendSelectionToChat, krl.sendToDeveloper, krl.exportBackupZip, krl.setOrganization, krl.checkSupportStatus и krl.checkForUpdates.',
        useCases: [
          'Отправка проблемного куска KRL-логики напрямую в чат техподдержки с сохранением подсветки и контекста.',
          'Быстрая упаковка всех KRL-модулей проекта в чистый ZIP-архив без мусора и .git.'
        ],
        beforeText: 'Переписка в отдельных мессенджерах с фото экрана и ручной архивацией проекта.',
        afterText: 'Единый чат поддержки в VS Code, мгновенная отправка выделенного фрагмента и экспорт ZIP.'
      },
      de: {
        title: 'Direkter Engineering-Support, Backup-ZIP-Export & Updates',
        summary: 'Support-Chat direkt in VS Code, Code-Ausschnitt senden, Organisation hinterlegen, Projekt-ZIP exportieren und Updates prüfen.',
        howItWorks: 'Umfasst 7 Befehle: krl.openTelegramChat, krl.sendSelectionToChat, krl.sendToDeveloper, krl.exportBackupZip, krl.setOrganization, krl.checkSupportStatus und krl.checkForUpdates.',
        useCases: [
          'Senden eines auffälligen KRL-Codeblocks direkt aus dem Editor an den Liskin Labs Support.',
          'Sauberes Packen eines Projekt-ZIPs zur Weitergabe im Team oder für Tickets.'
        ],
        beforeText: 'Handyfotos vom Bildschirm oder manuelles Zusammensuchen einzelner Dateien.',
        afterText: 'Integrierter Support-Chat, 1-Klick-Snippet-Versand und sauberer Projekt-ZIP-Export.'
      },
      es: {
        title: 'Soporte Técnico Directo, Exportación ZIP y Actualizaciones',
        summary: 'Chat de soporte dentro de VS Code, envío de fragmentos KRL, etiqueta de organización, exportación ZIP limpia y búsqueda de actualizaciones.',
        howItWorks: 'Agrupa krl.openTelegramChat, krl.sendSelectionToChat, krl.sendToDeveloper, krl.exportBackupZip, krl.setOrganization, krl.checkSupportStatus y krl.checkForUpdates.',
        useCases: [
          'Consultar una duda sobre interrupciones o fallos KRL adjuntando el código seleccionado en un clic.',
          'Empaquetar el proyecto KRL en un ZIP limpio listo para enviar o archivar.'
        ],
        beforeText: 'Capturas dispersas y compresión manual de carpetas durante incidencias en línea.',
        afterText: 'Soporte técnico integrado y exportación ZIP automática en el IDE.'
      },
      it: {
        title: 'Supporto Tecnico Diretto, Export ZIP e Aggiornamenti',
        summary: 'Chat tecnica integrata in VS Code, invio selezione KRL, impostazione azienda, esportazione ZIP pulita e controllo aggiornamenti.',
        howItWorks: 'Include krl.openTelegramChat, krl.sendSelectionToChat, krl.sendToDeveloper, krl.exportBackupZip, krl.setOrganization, krl.checkSupportStatus e krl.checkForUpdates.',
        useCases: [
          'Condividere rapidamente con il supporto uno snippet KRL problematico direttamente dall\'editor.',
          'Creare un archivio ZIP ordinato dei soli sorgenti KRL senza file temporanei.'
        ],
        beforeText: 'Foto allo schermo e creazione manuale degli archivi in emergenza.',
        afterText: 'Chat di supporto integrata ed export ZIP in un solo clic.'
      },
      tr: {
        title: 'Doğrudan Mühendislik Desteği, ZIP Dışa Aktarma ve Güncellemeler',
        summary: 'VS Code içinden doğrudan destek sohbeti, seçili kodu gönderme, şirket adı tanımlama, temiz ZIP arşivi ve güncelleme kontrolü.',
        howItWorks: '7 komuttan oluşur: krl.openTelegramChat, krl.sendSelectionToChat, krl.sendToDeveloper, krl.exportBackupZip, krl.setOrganization, krl.checkSupportStatus ve krl.checkForUpdates.',
        useCases: [
          'Arıza anında seçili KRL kod bloğunu doğrudan geliştirici destek sohbetine göndermek.',
          'Gereksiz dosyalar olmadan temiz bir proje ZIP yedeği oluşturmak.'
        ],
        beforeText: 'Ekran fotoğrafı çekip ayrı uygulamalardan elle dosya göndermek.',
        afterText: 'IDE içi destek sohbeti, tek tıkla kod eki ve temiz proje ZIP paketi.'
      }
    }
  },
  {
    key: 'free/gitlens-krl',
    domain: 'backups-git',
    tier: 'free',
    i18n: {
      en: {
        title: 'KRL Line History & Revision Comparison (GitLens KRL)',
        summary: 'Inspect Git commit history of any KRL line and compare two controller revisions side by side.',
        howItWorks: 'krl.viewLineHistory shows commits modifying the active cursor line and opens commit diffs. krl.compareTwoRevisions lets you pick two commits on the active .src/.dat file in VS Code diff view. Inline hover blame shows author & commit. (Note: krl.diffWithPrevious is invoked inside PRO Git Graph; krl.copyCommitMessage & krl.toggleGitLensInlineBlame are removed from field UI.)',
        useCases: [
          'Finding out when and why a specific $VEL.CP velocity or safety wait condition was modified.',
          'Comparing last week\'s working release against today\'s production hotfix directly in diff view.'
        ],
        beforeText: 'Running raw git log -L CLI commands in a terminal to find who altered a line.',
        afterText: 'Instant line revision QuickPick and two-commit side-by-side comparison.'
      },
      ru: {
        title: 'История строки KRL и сравнение ревизий Git (GitLens KRL)',
        summary: 'Показывает историю коммитов для текущей строки кода и сравнивает любые две ревизии файла.',
        howItWorks: 'krl.viewLineHistory выводит список коммитов, затрагивавших строку под курсором. krl.compareTwoRevisions открывает side-by-side Diff между двумя выбранными коммитами активного .src/.dat файла. (krl.diffWithPrevious вызывается из PRO Git Graph; krl.copyCommitMessage и krl.toggleGitLensInlineBlame убраны из UI.)',
        useCases: [
          'Выяснение, кто и зачем изменил конкретную скорость $VEL.CP или условие WAIT FOR.',
          'Сравнение стабильной версии прошлой недели с текущей цеховой правкой.'
        ],
        beforeText: 'Ручной ввод git log -L в консоли для поиска автора правки строки.',
        afterText: 'Быстрый выбор ревизий по строке и сравнение двух версий в редакторе Diff.'
      },
      de: {
        title: 'KRL-Zeilenverlauf & Revisionsvergleich (GitLens KRL)',
        summary: 'Zeigt die Git-Historie der aktuellen Codezeile und vergleicht zwei Dateirevisionen im Diff.',
        howItWorks: 'krl.viewLineHistory listet Commits zur Cursorzeile auf; krl.compareTwoRevisions öffnet den direkten Diff-Vergleich zweier Revisionen. (krl.diffWithPrevious läuft im PRO Git Graph; copyCommitMessage und toggleGitLensInlineBlame sind entfernt.)',
        useCases: [
          'Nachverfolgung, wann und warum eine Geschwindigkeit oder WAIT-Bedingung geändert wurde.',
          'Vergleich eines Abnahmestands mit dem aktuellen Produktionsstand.'
        ],
        beforeText: 'Manuelle Konsolensuche mit git log -L.',
        afterText: 'Direkter Zeilenverlauf und 2-Klick-Revisionsvergleich im Editor.'
      },
      es: {
        title: 'Historial de Línea KRL y Comparación de Revisiones',
        summary: 'Consulta los commits que tocaron una línea concreta y compara dos revisiones del archivo en paralelo.',
        howItWorks: 'krl.viewLineHistory muestra el historial de la línea activa; krl.compareTwoRevisions abre el comparador Diff entre dos commits. (diffWithPrevious vive en PRO Git Graph; copyCommitMessage y toggleGitLensInlineBlame están ocultos.)',
        useCases: [
          'Identificar quién modificó una velocidad $VEL.CP o condición de seguridad.',
          'Comparar dos versiones del programa tras cambios en producción.'
        ],
        beforeText: 'Consultar manualmente git log -L desde terminal.',
        afterText: 'Historial inmediato por línea y comparador visual de revisiones.'
      },
      it: {
        title: 'Cronologia Riga KRL e Confronto Revisioni Git',
        summary: 'Mostra i commit che hanno modificato la riga corrente e confronta due revisioni del file affiancate.',
        howItWorks: 'krl.viewLineHistory elenca i commit della riga sotto il cursore; krl.compareTwoRevisions apre il confronto Diff tra due versioni. (diffWithPrevious è disponibile in PRO Git Graph; copyCommitMessage e toggleGitLensInlineBlame rimossi.)',
        useCases: [
          'Scoprire quando e perché è stata cambiata una velocità o un consenso di sicurezza.',
          'Confrontare il rilascio di collaudo con la modifica odierna.'
        ],
        beforeText: 'Uso manuale di comandi git log -L da terminale.',
        afterText: 'Elenco rapido dei commit di riga e confronto Diff tra due revisioni.'
      },
      tr: {
        title: 'KRL Satır Geçmişi ve Revizyon Karşılaştırması',
        summary: 'İmlecin bulunduğu satırı değiştiren Git kayıtlarını listeler ve iki sürümü yan yana karşılaştırır.',
        howItWorks: 'krl.viewLineHistory aktif satır geçmişini gösterir; krl.compareTwoRevisions seçilen iki commit arasında Diff açar. (diffWithPrevious PRO Git Graph içinden çağrılır; copyCommitMessage ve toggleGitLensInlineBlame kaldırılmıştır.)',
        useCases: [
          'Bir hız sınırının veya güvenlik koşulunun kim tarafından ve neden değiştirildiğini bulmak.',
          'Geçen haftaki kararlı sürümü bugünkü saha sürümüyle karşılaştırmak.'
        ],
        beforeText: 'Satır geçmişini görmek için terminalde git log -L komutları çalıştırmak.',
        afterText: 'Editör içinde satır geçmişi ve iki sürüm Diff karşılaştırması.'
      }
    }
  },
  {
    key: 'free/virtual-controller-setup',
    domain: 'live-vrc',
    tier: 'free',
    i18n: {
      en: {
        title: 'Virtual Controller Detection & Path Configuration',
        summary: 'Detects local KUKA OfficeLite / KUKA.Sim / VMware virtual controllers and binds krl.virtualController.vmPath cleanly.',
        howItWorks: 'krl.checkVirtualControllerStatus scans configured VMX/OfficeLite folders and verifies controller readiness in a modal summary. krl.configureVirtualController lets you browse and store the virtual controller executable or deploy path for one-click runs.',
        useCases: [
          'Verifying OfficeLite 8.5 / 8.6 VM availability before running offline deploy workflows.',
          'Switching between multiple virtual controller images for different OEM KSS targets.'
        ],
        beforeText: 'Searching through Program Files or VMware directories manually before each test run.',
        afterText: 'Verified path configuration and instant Virtual Controller status report.'
      },
      ru: {
        title: 'Обнаружение и настройка виртуального контроллера (OfficeLite)',
        summary: 'Находит локальные виртуальные контроллеры KUKA OfficeLite / VMware и настраивает путь krl.virtualController.vmPath.',
        howItWorks: 'krl.checkVirtualControllerStatus проверяет наличие образов и доступность виртуального контроллера. krl.configureVirtualController открывает мастер настройки путей для последующего запуска и деплоя (в PRO).',
        useCases: [
          'Проверка готовности образов OfficeLite 8.5 / 8.6 перед тестами.',
          'Быстрое переключение путей между разными виртуальными контроллерами заказчиков.'
        ],
        beforeText: 'Ручной поиск каталогов VMware и проверка путей в settings.json.',
        afterText: 'Готовый статус-чекер и удобный мастер настройки путей к ВМ.'
      },
      de: {
        title: 'Virtuelle Steuerung erkennen & Pfad konfigurieren',
        summary: 'Erkennt lokale KUKA OfficeLite-/VMware-Instanzen und speichert den VM-Pfad sauber ab.',
        howItWorks: 'krl.checkVirtualControllerStatus prüft konfigurierte VMs und meldet den Status; krl.configureVirtualController wählt und speichert die gewünschten Verzeichnisse.',
        useCases: [
          'Statusprüfung von OfficeLite 8.5 / 8.6 vor Offline-Deployment-Tests.',
          'Schneller Wechsel zwischen mehreren virtuellen Steuerungs-Images.'
        ],
        beforeText: 'Manuelles Suchen von VMX-Pfaden vor jedem Testlauf.',
        afterText: 'Geführte Pfadauswahl und Statusbericht mit einem Klick.'
      },
      es: {
        title: 'Detección y Configuración de Controlador Virtual',
        summary: 'Localiza instancias locales de KUKA OfficeLite / VMware y configura las rutas de ejecución.',
        howItWorks: 'krl.checkVirtualControllerStatus valida la disponibilidad de los controladores virtuales y krl.configureVirtualController permite seleccionar la ruta VM/despliegue.',
        useCases: [
          'Comprobar que OfficeLite esté listo antes de desplegar programas de prueba.',
          'Alternar entre imágenes virtuales de distintas versiones KSS.'
        ],
        beforeText: 'Buscar manualmente carpetas de máquinas virtuales en el sistema.',
        afterText: 'Asistente de configuración y verificación de estado en VS Code.'
      },
      it: {
        title: 'Rilevamento e Configurazione Controllore Virtuale',
        summary: 'Rileva controller virtuali KUKA OfficeLite / VMware locali e configura i percorsi di avvio e deploy.',
        howItWorks: 'krl.checkVirtualControllerStatus verifica la presenza dei controller virtuali configurati; krl.configureVirtualController salva il percorso della VM.',
        useCases: [
          'Verificare lo stato di OfficeLite prima di testare il codice.',
          'Cambiare rapidamente ambiente virtuale per diversi impianti.'
        ],
        beforeText: 'Ricerca manuale dei file VMX nelle cartelle locali.',
        afterText: 'Stato controllore verificato e percorso configurato in VS Code.'
      },
      tr: {
        title: 'Sanal Kontrolör Tespiti ve Yol Yapılandırması',
        summary: 'Yerel KUKA OfficeLite / VMware sanal kontrolörlerini tespit eder ve çalışma yollarını yapılandırır.',
        howItWorks: 'krl.checkVirtualControllerStatus yapılandırılmış VM görüntülerinin durumunu denetler; krl.configureVirtualController sanal makine/dağıtım yolunu seçmenizi sağlar.',
        useCases: [
          'Dağıtım testlerinden önce OfficeLite 8.5 / 8.6 kurulumunu doğrulamak.',
          'Farklı müşteri KSS hedefleri arasında hızlıca geçiş yapmak.'
        ],
        beforeText: 'Her test öncesi VMware dizinlerini ve ayarları elle kontrol etmek.',
        afterText: 'Tek komutla doğrulanan sanal kontrolör durumu ve kolay yol seçimi.'
      }
    }
  },
  {
    key: 'free/live-certificate-trust',
    domain: 'live-vrc',
    tier: 'free',
    i18n: {
      en: {
        title: 'iiQKA TLS Certificate Pinning & Trust Cache Reset',
        summary: 'Verifies controller HTTPS/gRPC SHA-256 certificates before sending credentials and lets you reset cached pins cleanly.',
        howItWorks: 'On iiQKA.OS2 (443/5018), the Live Bridge verifies self-signed controller certificates via SHA-256 pinning (TOFU confirmation) prior to credential transmission. krl.live.clearTrustedCertificates resets stored certificate pins when controller hardware is replaced or re-imaged. (Note: loopback hosts skip pinning in local dev, and clearTrustedCertificates is invoked internally / settings-aligned.)',
        useCases: [
          'Preventing credentials from being sent to a swapped or untrusted controller without explicit operator approval.',
          'Clearing old pinned SHA-256 fingerprints immediately after replacing a KRC5 SmartHMI SSD.'
        ],
        beforeText: 'Blindly disabling TLS checks globally across every host or being stuck when a robot is re-imaged.',
        afterText: 'Per-host SHA-256 certificate trust prompts plus 1-step trusted pin reset.'
      },
      ru: {
        title: 'Проверка TLS-сертификатов iiQKA (SHA-256 Pinning) и сброс кеша доверия',
        summary: 'Сверяет SHA-256 отпечаток сертификата iiQKA до передачи пароля и позволяет сбросить доверенные пины.',
        howItWorks: 'При подключении к iiQKA.OS2 (порт 443/5018) мост проверяет самоподписанный сертификат контроллера по схеме TOFU (SHA-256) до отправки логина/пароля. Команда krl.live.clearTrustedCertificates очищает сохранённые отпечатки после перепрошивки контроллера. (Для loopback 127.0.0.1 пиннинг пропускается в dev-режиме.)',
        useCases: [
          'Защита учётных данных оператора при подключении к незнакомому IP в цеховой сети.',
          'Сброс старого отпечатка после переустановки образа KRC5 / смены контроллера.'
        ],
        beforeText: 'Глобальное отключение проверки TLS или блокировка входа после перепрошивки.',
        afterText: 'Контроль отпечатка SHA-256 для каждого контроллера и безопасный сброс доверия.'
      },
      de: {
        title: 'iiQKA TLS-Zertifikats-Pinning & Trust-Cache zurücksetzen',
        summary: 'Prüft SHA-256-Zertifikatsfingerabdrücke vor der Anmeldung und ermöglicht das Zurücksetzen gespeicherter Pins.',
        howItWorks: 'Vor dem Versand von Zugangsdaten an iiQKA.OS2 (443/5018) wird der SHA-256-Fingerprint per TOFU-Bestätigung geprüft. krl.live.clearTrustedCertificates löscht gespeicherte Fingerabdrücke nach einem Steuerungs- oder Image-Tausch.',
        useCases: [
          'Schutz von Controller-Passwörtern vor Man-in-the-Middle oder IP-Verwechslungen im Werk.',
          'Sauberes Zurücksetzen alter Zertifikats-Pins nach SmartHMI-Neuinstallation.'
        ],
        beforeText: 'Pauschales Abschalten von TLS-Prüfungen oder Verbindungsabbruch nach Image-Update.',
        afterText: 'Gezieltes SHA-256-Pinning pro Host und sauberer Trust-Reset.'
      },
      es: {
        title: 'Pinning de Certificados TLS iiQKA y Restablecimiento de Confianza',
        summary: 'Valida la huella SHA-256 del certificado antes de enviar credenciales y permite limpiar certificados guardados.',
        howItWorks: 'En conexiones iiQKA.OS2 (443/5018), el puente verifica el certificado autofirmado mediante pinning SHA-256 antes de autenticar. krl.live.clearTrustedCertificates limpia las huellas almacenadas si se reinstala la imagen del controlador.',
        useCases: [
          'Evitar enviar credenciales a un robot equivocado o suplantado en la red de planta.',
          'Renovar la confianza TLS tras sustituir o reflashear la unidad de control.'
        ],
        beforeText: 'Desactivar TLS globalmente o quedar bloqueado tras actualizar el controlador.',
        afterText: 'Pinning SHA-256 por host y limpieza segura de certificados.'
      },
      it: {
        title: 'Pinning Certificati TLS iiQKA e Azzeramento Trust Cache',
        summary: 'Verifica l\'impronta SHA-256 del certificato prima dell\'invio delle credenziali e consente il reset della cache.',
        howItWorks: 'Su iiQKA.OS2 (443/5018) il bridge controlla il certificato autofirmato tramite SHA-256 prima di inviare la password. krl.live.clearTrustedCertificates azzera i pin memorizzati dopo la reinstallazione del sistema.',
        useCases: [
          'Protezione delle credenziali contro errori di indirizzo IP o spoofing in rete.',
          'Ripristino immediato dopo la sostituzione o il ripristino dell\'immagine KRC5.'
        ],
        beforeText: 'Disattivazione globale dei controlli TLS o blocchi post-ripristino.',
        afterText: 'Verifica SHA-256 per singolo host e reset sicuro dei certificati.'
      },
      tr: {
        title: 'iiQKA TLS Sertifika Sabitleme ve Güven Önbelleğini Sıfırlama',
        summary: 'Kimlik bilgileri gönderilmeden önce SHA-256 parmak izini doğrular ve gerektiğinde güven önbelleğini temizler.',
        howItWorks: 'iiQKA.OS2 (443/5018) bağlantılarında parola gönderilmeden önce kendi kendine imzalanmış sertifikalar SHA-256 ile doğrulanır. krl.live.clearTrustedCertificates kontrolör yenilendiğinde eski parmak izlerini temizler.',
        useCases: [
          'Fabrika ağında yanlış veya güvenilmeyen bir IP adresine parola gönderilmesini önlemek.',
          'Kontrolör imajı yeniden yüklendikten sonra eski sertifika kaydını temizlemek.'
        ],
        beforeText: 'Tüm TLS doğrulamalarını kapatmak veya imaj değişimi sonrası bağlantı hatası almak.',
        afterText: 'Her kontrolör için SHA-256 sertifika onayı ve temiz sıfırlama komutu.'
      }
    }
  },
  {
    key: 'free/syntax-and-lsp',
    domain: 'diagnostics',
    tier: 'free',
    codeBefore: 'DECL E6POS xP1\n$VEL.CP = 0.5\nIF ($IN[10] == TRUE) THEN\n; Unterminated IF & unclosed ;FOLD without autofix',
    codeAfter: 'DECL E6POS xP1\n$VEL.CP = 0.5\nIF ($IN[10] == TRUE) THEN\n  WAIT SEC 0.1\nENDIF',
    i18n: {
      en: {
        title: 'KRL Syntax Highlighting, KSS IntelliSense & Semantic Error Fix',
        summary: 'Full KUKA KRL TextMate grammar, real-time KSS system variable IntelliSense, PB15142 Tech ILF Bounds Linter (krl-ilf-param-range), block folding, code formatter, and instant Quick-Fix diagnostics.',
        howItWorks: 'The KRL Language Server analyzes control flow (IF/ENDIF, FOR/ENDFOR, ;FOLD/;ENDFOLD), checks Gripper SET/SYN and SPOT inline-form bounds against KUKA PB15142 (krl-ilf-param-range), offers context-aware $VEL/$TOOL/$BASE completion via Ctrl+Space, and formats/fixes code in one click.',
        useCases: [
          'Spotting missing ENDIF, ENDFOR, or unbalanced ;FOLD blocks before copying modules to KRC4 / KRC5.',
          'Accelerating offline KRL coding with verified KSS $VEL, $ACC, $APO, and system subprogram completions.',
          'Auto-formatting legacy shop-floor KRL indentation and repairing common syntax mistakes interactively.'
        ],
        beforeText: 'Hunting down missing ENDIF blocks or $VEL typos only when KSS rejects the module on the SmartPAD.',
        afterText: 'Instant inline error diagnostics, KSS IntelliSense completions, structured folding, and 1-click Quick-Fix.'
      },
      ru: {
        title: 'Подсветка синтаксиса KRL, IntelliSense и автоисправление ошибок',
        summary: 'Подсветка KUKA KRL (KSS 8.x/9.3), автодополнение системных переменных, линтер границ ILF PB15142 (krl-ilf-param-range), сворачивание блоков, форматтер и Quick-Fix.',
        howItWorks: 'Языковой сервер KRL проверяет баланс блоков (IF/ENDIF, ;FOLD/;ENDFOLD), контролирует параметры Gripper SET/SYN и SPOT по правилам PB15142 (krl-ilf-param-range), подсказывает $VEL/$TOOL/$BASE по Ctrl+Space и исправляет ошибки через Quick-Fix и Format Document.',
        useCases: [
          'Мгновенное выявление пропущенных ENDIF/ENDFOR и незакрытых ;FOLD ещё до загрузки на KRC4/KRC5.',
          'Быстрый ввод системных структур ($VEL.CP, $APO, $TOOL) с документацией KSS.',
          'Выравнивание форматирования и устранение синтаксических опечаток на реальном бэкапе контроллера.'
        ],
        beforeText: 'Поиск незакрытых блоков IF/ENDIF и опечаток только после ошибки компиляции на SmartPAD.',
        afterText: 'Мгновенная подсветка проблем в редакторе, автодополнение KSS, корректный folding и Quick-Fix.'
      },
      de: {
        title: 'KRL-Syntaxhervorhebung, KSS-IntelliSense & Fehlerbehebung',
        summary: 'KUKA KRL TextMate-Grammatik, KSS-Systemvariablen-Autovervollständigung, FOLD/IF-Faltung, Formatter und Quick-Fix-Diagnose.',
        howItWorks: 'Der KRL-Language-Server prüft IF/ENDIF- und ;FOLD-Strukturen in Echtzeit, liefert $VEL/$TOOL/$BASE-Vorschläge und bietet automatische Quick-Fixes sowie Code-Formatierung.',
        useCases: [
          'Fehlende ENDIF-/ENDFOR-Blöcke schon offline vor dem Einspielen auf die KRC erkennen.',
          'Schnelleres Schreiben dank KSS-Systemvariablen-Vorschlägen und Typ-Dokumentation.',
          'Einheitliche KRL-Einrückung und automatische Reparatur typischer Syntaxfehler.'
        ],
        beforeText: 'Fehlende ENDIF-Zeilen oder Tippfehler erst beim Compiler-Fehler auf dem smartPAD bemerken.',
        afterText: 'Sofortige Inline-Fehlerdiagnose, KSS-IntelliSense, sauberes Folding und Quick-Fix.'
      },
      es: {
        title: 'Resaltado KRL, IntelliSense KSS y Corrección Semántica',
        summary: 'Gramática KUKA KRL, autocompletado de variables de sistema KSS, plegado de bloques (;FOLD/IF), formateador y Quick-Fix.',
        howItWorks: 'El servidor de lenguaje KRL valida IF/ENDIF y ;FOLD en tiempo real, sugiere variables como $VEL/$TOOL/$BASE y aplica formato o correcciones rápidas al instante.',
        useCases: [
          'Detectar bloques ENDIF/ENDFOR o ;FOLD incompletos antes de cargar el módulo en KRC4/KRC5.',
          'Programar más rápido con autocompletado y documentación KSS integrada.',
          'Formatear código KRL heredado y reparar errores de sintaxis en segundos.'
        ],
        beforeText: 'Descubrir errores de sintaxis o bloques sin cerrar únicamente al compilar en el SmartPAD.',
        afterText: 'Diagnóstico en vivo en el editor, autocompletado KSS, plegado limpio y Quick-Fix.'
      },
      it: {
        title: 'Evidenziazione KRL, IntelliSense KSS e Correzione Semantica',
        summary: 'Grammatica KUKA KRL, completamento automatico variabili di sistema KSS, folding (;FOLD/IF), formattazione e Quick-Fix.',
        howItWorks: 'Il server LSP KRL controlla blocchi IF/ENDIF e ;FOLD in tempo reale, suggerisce variabili $VEL/$TOOL/$BASE e applica formattazione e correzioni rapide.',
        useCases: [
          'Individuare ENDIF/ENDFOR mancanti o ;FOLD non chiusi prima del caricamento su KRC4/KRC5.',
          'Scrittura più rapida con suggerimenti KSS e documentazione contestuale.',
          'Formattazione automatica del codice e correzione immediata degli errori di sintassi.'
        ],
        beforeText: 'Scoprire blocchi non chiusi o errori di battitura solo alla compilazione su SmartPAD.',
        afterText: 'Diagnostica inline immediata, IntelliSense KSS, folding pulito e Quick-Fix.'
      },
      tr: {
        title: 'KRL Sözdizimi Vurgulama, KSS IntelliSense ve Hata Düzeltme',
        summary: 'KUKA KRL renklendirme, KSS sistem değişkeni otomatik tamamlama, ;FOLD/IF katlama, biçimlendirici ve anlık Quick-Fix.',
        howItWorks: 'KRL Dil Sunucusu IF/ENDIF ve ;FOLD yapısını anlık kontrol eder, Ctrl+Space ile $VEL/$TOOL/$BASE önerileri sunar ve kod biçimlendirme ile hızlı düzeltme sağlar.',
        useCases: [
          'Eksik ENDIF/ENDFOR veya kapanmamış ;FOLD bloklarını KRC4/KRC5 yüklemesinden önce yakalamak.',
          'KSS sistem değişkeni tamamlama ve yerleşik dokümantasyon ile hızlı KRL geliştirme.',
          'Karmaşık saha kodlarını tek adımda biçimlendirmek ve sözdizimi hatalarını düzeltmek.'
        ],
        beforeText: 'Kapanmamış blokları ve yazım hatalarını yalnızca SmartPAD derleme hatasında fark etmek.',
        afterText: 'Editörde anlık hata teşhisi, KSS IntelliSense tamamlama ve tek tıkla Quick-Fix.'
      }
    }
  }
]
