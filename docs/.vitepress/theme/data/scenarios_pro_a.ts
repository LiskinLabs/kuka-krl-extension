import type { ScenarioDoc } from './scenarios_types'

export const SCENARIOS_PRO_A: ScenarioDoc[] = [
  {
    key: 'pro/safety-lens',
    domain: 'quick-actions',
    tier: 'pro',
    codeBefore: '$VEL.CP = 4.5\nTRIGGER WHEN DISTANCE=1 DELAY=0 DO $OUT[10]=TRUE\n$TOOL = TOOL_DATA[0] ; uninitialized',
    codeAfter: '; [SAFETY] Uninitialized $TOOL / $BASE or excessive $VEL.CP highlighted inline',
    i18n: {
      en: {
        title: 'Safety Lens — Inline Safety Hazard Overlay [PRO]',
        summary: 'Highlights safety-critical motion hazards (uninitialized $TOOL/$BASE, velocity overshoots, Advance Run breaks, BRAKE omissions) right on editor lines.',
        howItWorks: 'krl.safetyLens.toggle turns on crimson inline safety badges over KRL code using AST kinematics rules before files ever leave your laptop.',
        useCases: [
          'Reviewing third-party subcontractor KRL code for missing $TOOL/$BASE initialization prior to T1 test runs.',
          'Catching interrupt routines missing BRAKE / RESUME safety guards during dry commissioning.'
        ],
        beforeText: 'Subtle safety hazards mixed in with ordinary lint warnings in a dense bottom drawer.',
        afterText: 'High-visibility crimson [SAFETY] inline warnings directly on hazardous motion lines.'
      },
      ru: {
        title: 'Safety Lens — встроенная подсветка рисков безопасности [PRO]',
        summary: 'Выделяет критичные ошибки безопасности (незаданные $TOOL/$BASE, превышение скоростей, нарушения Advance Run и отсутствие BRAKE) прямо в строке кода.',
        howItWorks: 'krl.safetyLens.toggle включает инлайн-предупреждения [SAFETY] поверх потенциально аварийных строк кода до запуска на реальном контроллере.',
        useCases: [
          'Аудит стороннего KRL-кода подрядчиков на забытые $TOOL/$BASE перед первым прогоном в T1.',
          'Выявление прерываний без BRAKE / RESUME при приёмке ячейки.'
        ],
        beforeText: 'Критичные риски столкновений теряются среди мелких предупреждений в таблице Problems.',
        afterText: 'Яркие инлайн-индикаторы [SAFETY] прямо на опасных строках движения.'
      },
      de: {
        title: 'Safety Lens — Inline-Sicherheitswarnungen [PRO]',
        summary: 'Markiert sicherheitskritische KRL-Risiken (nicht gesetzte $TOOL/$BASE, zu hohe Geschwindigkeiten, fehlendes BRAKE) direkt in der Codezeile.',
        howItWorks: 'krl.safetyLens.toggle blendet hervorgehobene [SAFETY]-Hinweise direkt an gefährlichen Bewegungs- und Interruptzeilen ein.',
        useCases: [
          'Vorabprüfung von Unterlieferanten-Programmen vor der ersten T1-Verfahrprüfung.',
          'Aufspüren fehlender BRAKE/RESUME-Befehle in Interruptroutinen bei der Abnahme.'
        ],
        beforeText: 'Kritische Bewegungsrisiken gehen zwischen normalen Syntaxhinweisen unter.',
        afterText: 'Deutlich sichtbare Inline-[SAFETY]-Markierungen unmittelbar in der betroffenen Zeile.'
      },
      es: {
        title: 'Safety Lens — Alertas de Seguridad en Línea [PRO]',
        summary: 'Resalta riesgos críticos ($TOOL/$BASE sin inicializar, excesos de velocidad o falta de BRAKE) directamente en la línea de código.',
        howItWorks: 'krl.safetyLens.toggle muestra advertencias [SAFETY] en línea sobre sentencias de movimiento e interrupción peligrosas.',
        useCases: [
          'Auditar código de subcontratistas antes de probar movimientos en modo T1.',
          'Detectar interrupciones sin BRAKE / RESUME antes de la entrega en planta.'
        ],
        beforeText: 'Los riesgos críticos de colisión quedan ocultos entre avisos menores de estilo.',
        afterText: 'Marcadores inline [SAFETY] visibles de inmediato junto al movimiento afectado.'
      },
      it: {
        title: 'Safety Lens — Avvisi Inline di Sicurezza [PRO]',
        summary: 'Evidenzia rischi critici ($TOOL/$BASE non inizializzati, velocità eccessive o assenza di BRAKE) direttamente sulla riga.',
        howItWorks: 'krl.safetyLens.toggle mostra badge [SAFETY] inline sulle istruzioni di movimento o interrupt potenzialmente pericolose.',
        useCases: [
          'Verifica di codice KRL ricevuto da fornitori esterni prima dei test in T1.',
          'Individuazione rapida di routine interrupt prive di BRAKE / RESUME.'
        ],
        beforeText: 'I rischi critici si confondono con i comuni avvisi sintattici nel pannello inferiore.',
        afterText: 'Avvisi [SAFETY] ad alta visibilità direttamente accanto alle righe critiche.'
      },
      tr: {
        title: 'Safety Lens — Satır İçi Güvenlik Uyarıları [PRO]',
        summary: 'Tanımsız $TOOL/$BASE, hız aşımı, Advance Run ihlali ve eksik BRAKE gibi güvenlik risklerini satır üzerinde işaretler.',
        howItWorks: 'krl.safetyLens.toggle, riskli hareket ve kesme satırlarının yanında dikkat çekici [SAFETY] uyarılarını açar.',
        useCases: [
          'Alt yüklenicilerden gelen KRL modüllerini T1 denemesi öncesi güvenlik açısından taramak.',
          'Kesme (Interrupt) rutinlerinde unutulan BRAKE / RESUME hatalarını saha öncesi yakalamak.'
        ],
        beforeText: 'Kritik çarpışma risklerinin genel uyarı listesinde gözden kaçması.',
        afterText: 'Tehlikeli hareket satırlarının hemen yanında net [SAFETY] satır içi gösterimi.'
      }
    }
  },
  {
    key: 'pro/safe-autorepair-and-cleanup',
    domain: 'quick-actions',
    tier: 'pro',
    codeBefore: 'LIN XP1 Vel=0.5 m/s C_DIS C_DIS\nDECL INT nUnusedTemp',
    codeAfter: 'LIN XP1 Vel=0.5 m/s C_DIS\n; unused scalar variable cleanly removed after AST verification',
    i18n: {
      en: {
        title: 'Safe AST Auto-Repair & Dead Variable Cleanup [PRO]',
        summary: 'Automatically fixes duplicate C_DIS tokens, indentation/block flaws, and removes genuinely unused variables via Diff Preview.',
        howItWorks: 'krl.fixAllSafeIssuesInFile runs AST-verified structural fixes while preserving ;%{PE} inline forms, and krl.cleanupUnusedVariables strips unreferenced locals/globals safely.',
        useCases: [
          'Cleaning up legacy vendor programs with duplicate C_DIS modifiers and dozens of obsolete helper variables.',
          'Meeting strict OEM automotive VASS/BMW/Mercedes dead-code audit rules with zero manual deletions.'
        ],
        beforeText: 'Manually editing dozens of duplicate tokens and hunting unused DECL variables one by one.',
        afterText: 'Deterministic Diff Review showing clean repaired code and removed dead declarations.'
      },
      ru: {
        title: 'Безопасное автоисправление (Auto-Repair) и очистка мёртвых переменных [PRO]',
        summary: 'Устраняет дублирующиеся модификаторы (C_DIS C_DIS), нарушения блоков и неиспользуемые переменные с предпросмотром Diff.',
        howItWorks: 'krl.fixAllSafeIssuesInFile применяет безопасные AST-исправления без повреждения ;%{PE}-форм, а krl.cleanupUnusedVariables удаляет неиспользуемые переменные после сквозного анализа.',
        useCases: [
          'Быстрая чистка унаследованных программ от мусорных DECL-переменных и повторяющихся тегов C_DIS.',
          'Подготовка кода к строгим OEM-аудитам (VASS, BMW, Mercedes) без риска удалить нужную глобальную переменную.'
        ],
        beforeText: 'Ручное удаление лишних переменных и поиск синтаксических повторов по всему модулю.',
        afterText: 'Аккуратный side-by-side Diff с безопасным применением исправлений.'
      },
      de: {
        title: 'Sicheres AST Auto-Repair & Totcode-Bereinigung [PRO]',
        summary: 'Korrigiert doppelte C_DIS-Modifikatoren sowie Blockfehler und entfernt ungenutzte Variablen per Diff-Vorschau.',
        howItWorks: 'krl.fixAllSafeIssuesInFile führt AST-geprüfte Reparaturen unter Schutz von ;%{PE}-Folds durch; krl.cleanupUnusedVariables entfernt nicht referenzierte Deklarationen.',
        useCases: [
          'Bereinigung gewachsener Bestandsprogramme gemäß OEM-Richtlinien (VASS, BMW, Mercedes).',
          'Sicheres Entfernen überflüssiger Variablen ohne Beeinträchtigung globaler Bezüge.'
        ],
        beforeText: 'Zeitaufwendige manuelle Suche nach Totcode und doppelten Bewegungszusätzen.',
        afterText: 'Kontrollierte Diff-Vorschau mit sauber bereinigten KRL-Dateien.'
      },
      es: {
        title: 'Autoreparación AST Segura y Limpieza de Variables Muertas [PRO]',
        summary: 'Corrige modificadores C_DIS duplicados y errores estructurales y elimina variables no usadas mediante Diff.',
        howItWorks: 'krl.fixAllSafeIssuesInFile aplica correcciones seguras respetando ;%{PE} y krl.cleanupUnusedVariables depura declaraciones sin uso.',
        useCases: [
          'Cumplir auditorías estrictas de fabricantes (VASS, BMW) antes de la entrega final.',
          'Depurar programas heredados eliminando variables temporales sobrantes sin riesgo.'
        ],
        beforeText: 'Limpieza manual tediosa y riesgo de borrar variables usadas en otro archivo.',
        afterText: 'Vista previa Diff determinista con código reparado y libre de variables muertas.'
      },
      it: {
        title: 'Auto-Riparazione AST Sicura e Pulizia Variabili Inutilizzate [PRO]',
        summary: 'Corregge C_DIS duplicati ed errori di struttura rimuovendo le variabili inutilizzate tramite anteprima Diff.',
        howItWorks: 'krl.fixAllSafeIssuesInFile applica correzioni sicure preservando i FOLD ;%{PE}; krl.cleanupUnusedVariables elimina le dichiarazioni non referenziate.',
        useCases: [
          'Adeguamento dei programmi agli standard OEM (VASS, BMW, Stellantis) prima del collaudo.',
          'Pulizia sicura di vecchi moduli pieni di variabili temporanee obsolete.'
        ],
        beforeText: 'Ricerca ed eliminazione manuale delle variabili morte con rischio di errori.',
        afterText: 'Diff chiaro e verificato prima dell\'applicazione definitiva.'
      },
      tr: {
        title: 'Güvenli AST Otomatik Onarım ve Kullanılmayan Değişken Temizliği [PRO]',
        summary: 'Yinelenen C_DIS hatalarını düzeltir ve kullanılmayan değişkenleri Diff önizlemesiyle güvenle temizler.',
        howItWorks: 'krl.fixAllSafeIssuesInFile ;%{PE} formlarını koruyarak AST tabanlı düzeltmeler uygular; krl.cleanupUnusedVariables referansı olmayan değişkenleri siler.',
        useCases: [
          'Otomotiv OEM kabul kriterleri (VASS, BMW) için eski programlardaki ölü kodları temizlemek.',
          'Çift yazılmış hareket parametrelerini tek adımda güvenle onarmak.'
        ],
        beforeText: 'Tüm modülde tek tek ölü değişken aramak ve elle silmek.',
        afterText: 'Temizlenmiş kodu ve silinen satırları net gösteren yan yana Diff ekranı.'
      }
    }
  },
  {
    key: 'pro/flowchart-viewer',
    domain: 'quick-actions',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Interactive Control Flow Graph (Flowchart Viewer) [PRO]',
        summary: 'Turns nested IF/SWITCH/LOOP/CASE routines into interactive Mermaid control-flow diagrams with click-to-jump and SVG export.',
        howItWorks: 'krl.showFlowchart parses CELL.src and subroutines into interactive graph nodes; clicking any node jumps directly to the source line, and SVG export creates vector schematics.',
        useCases: [
          'Understanding unfamiliar CELL.src PGNO dispatchers and complex interlock branches quickly on service calls.',
          'Exporting clean vector SVG control-flow charts for customer manuals and safety dossiers.'
        ],
        beforeText: 'Tracing hundreds of nested ENDIF/ENDSWITCH lines mentally.',
        afterText: 'Interactive vector flowchart with bidirectional code navigation and SVG export.'
      },
      ru: {
        title: 'Интерактивная блок-схема логики KRL (Flowchart Viewer) [PRO]',
        summary: 'Строит граф логики IF/SWITCH/LOOP из .src-файла с переходом к строке по клику и экспортом в SVG.',
        howItWorks: 'krl.showFlowchart преобразует разветвлённую логику CELL.src и подпрограмм в интерактивную диаграмму; клик по блоку переводит курсор на нужную строку кода.',
        useCases: [
          'Быстрый разбор логики диспетчера CELL.src (PGNO) и сложных условий блокировки на незнакомой ячейке.',
          'Выгрузка векторных блок-схем SVG для технической документации и отчётов заказчику.'
        ],
        beforeText: 'Построчное прослеживание длинных веток IF/SWITCH вручную.',
        afterText: 'Наглядная векторная блок-схема с навигацией в код и сохранением SVG.'
      },
      de: {
        title: 'Interaktiver Ablaufplan (Flowchart Viewer) [PRO]',
        summary: 'Wandelt verschachtelte IF-/SWITCH-/LOOP-Routinen in interaktive Flussdiagramme mit Code-Sprung und SVG-Export um.',
        howItWorks: 'krl.showFlowchart erzeugt aus CELL.src und Unterprogrammen ein klickbares Diagramm; jeder Knoten springt zur Codezeile und lässt sich als SVG exportieren.',
        useCases: [
          'Schnelle Analyse komplexer CELL.src-PGNO-Verteiler im Störungsfall.',
          'Direkter SVG-Export von Programmabläufen für Anlagendokumentationen.'
        ],
        beforeText: 'Mühsames Nachverfolgen tief verschachtelter SWITCH-/IF-Konstrukte im Text.',
        afterText: 'Interaktives Ablaufdiagramm mit Direktsprung und Vektor-Export.'
      },
      es: {
        title: 'Diagrama de Flujo Interactivo (Flowchart Viewer) [PRO]',
        summary: 'Convierte lógica compleja IF/SWITCH/LOOP en diagramas interactivos con salto al código y exportación SVG.',
        howItWorks: 'krl.showFlowchart parsea archivos .src como CELL.src en nodos clicables vinculados a la línea exacta del editor.',
        useCases: [
          'Comprender rápidamente selectores PGNO en CELL.src durante asistencias en planta.',
          'Exportar diagramas SVG limpios para manuales de integración.'
        ],
        beforeText: 'Seguir mentalmente cientos de líneas con condiciones anidadas.',
        afterText: 'Diagrama visual interactivo con navegación bidireccional y exportación SVG.'
      },
      it: {
        title: 'Diagramma di Flusso Interattivo (Flowchart Viewer) [PRO]',
        summary: 'Trasforma logiche IF/SWITCH/LOOP in diagrammi interattivi con salto diretto al codice ed export SVG.',
        howItWorks: 'krl.showFlowchart analizza file .src come CELL.src generando nodi interattivi collegati alle righe dell\'editor.',
        useCases: [
          'Capire velocemente selettori PGNO in CELL.src e rami condizionali complessi.',
          'Esportare grafici SVG vettoriali per manuali e fascicoli tecnici.'
        ],
        beforeText: 'Lettura sequenziale faticosa di blocchi IF/SWITCH annidati.',
        afterText: 'Mappa di flusso navigabile con clic e esportazione SVG immediata.'
      },
      tr: {
        title: 'Etkileşimli Akış Şeması Görüntüleyici (Flowchart) [PRO]',
        summary: 'Karmaşık IF/SWITCH/LOOP yapılarını koda atlama ve SVG dışa aktarma destekli akış şemalarına dönüştürür.',
        howItWorks: 'krl.showFlowchart özellikle CELL.src ve alt programları analiz eder; düğüme tıkladığınızda ilgili KRL satırına gider.',
        useCases: [
          'Tanımadığınız bir hücredeki CELL.src PGNO dağıtım mantığını dakikalar içinde çözmek.',
          'Müşteri dokümantasyonu için vektörel SVG akış diyagramları çıkarmak.'
        ],
        beforeText: 'İç içe geçmiş IF/SWITCH satırlarını kağıt üzerinde takip etmek.',
        afterText: 'Koda çift yönlü bağlı etkileşimli akış şeması ve SVG çıktısı.'
      }
    }
  },
  {
    key: 'pro/io-matrix',
    domain: 'quick-actions',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Visual I/O Signal Matrix & Bit Overlap Detector [PRO]',
        summary: 'Interactive cross-reference spreadsheet of $IN/$OUT/$ANIN/$ANOUT mappings with duplicate/overlap collision alerts and CSV export.',
        howItWorks: 'krl.showIoMatrix scans SIGNAL declarations, groups bit widths (single bits vs multi-bit PGNO words), flags overlapping bit ranges, and renders a filterable 6-language matrix.',
        useCases: [
          'Preventing hardware collisions where a multi-bit PLC PGNO word accidentally overlaps individual gripper inputs.',
          'Exporting verified I/O assignment sheets for PLC engineers during cell sign-off.'
        ],
        beforeText: 'Checking overlaps between SIGNAL bus integers and digital I/O bits manually on paper.',
        afterText: 'Visual bit-grid I/O Matrix highlighting every channel, conflict, and CSV export.'
      },
      ru: {
        title: 'Визуальная матрица сигналов I/O и детектор коллизий адресов [PRO]',
        summary: 'Интерактивная таблица всех $IN/$OUT/$ANIN/$ANOUT с поиском перекрытий битовых диапазонов (Overlap) и экспортом CSV.',
        howItWorks: 'krl.showIoMatrix анализирует все объявления SIGNAL в проекте, вычисляет занятые битовые интервалы (одиночные биты и многобитные слова PGNO) и подсвечивает пересечения.',
        useCases: [
          'Выявление конфликта адресов, когда многобитный сигнал PLC (например, PGNO) перекрывает дискретные выходы захвата.',
          'Выгрузка полной карты сигналов для согласования с ПЛК-программистом.'
        ],
        beforeText: 'Ручной подсчёт пересечений битов в $config.dat и поиск свободных каналов.',
        afterText: 'Наглядная таблица с детектором коллизий и мгновенным экспортом.'
      },
      de: {
        title: 'Visuelle E/A-Signalmatrix & Überlappungsdetektor [PRO]',
        summary: 'Interaktive Querverweistabelle aller $IN/$OUT/$ANIN/$ANOUT-Signale mit Adresskonflikt-Erkennung und CSV-Export.',
        howItWorks: 'krl.showIoMatrix erfasst sämtliche SIGNAL-Deklarationen (Einzelbits und Mehrbit-Gruppen wie PGNO) und warnt sofort bei überschneidenden Bitbereichen.',
        useCases: [
          'Aufdecken gefährlicher Doppelbelegungen zwischen SPS-Wortbereichen und Greiferbits.',
          'Bereitstellung sauberer E/A-Listen als CSV für SPS-Inbetriebnehmer.'
        ],
        beforeText: 'Manuelles Nachrechnen von Bitbreiten in $config.dat zur Konfliktsuche.',
        afterText: 'Filterbare E/A-Matrix mit automatischer Überlappungswarnung und CSV-Export.'
      },
      es: {
        title: 'Matriz Visual de E/S y Detector de Solapamientos [PRO]',
        summary: 'Tabla interactiva de todas las señales $IN/$OUT/$ANIN/$ANOUT con alerta de colisiones de rango de bits y exportación CSV.',
        howItWorks: 'krl.showIoMatrix examina declaraciones SIGNAL de bit simple y multibit (PGNO), detecta solapamientos y ofrece exportación directa.',
        useCases: [
          'Evitar que palabras multibit de PLC se solapen con entradas o salidas individuales de herramienta.',
          'Generar hojas CSV de asignación E/S para coordinarse con el equipo PLC.'
        ],
        beforeText: 'Comprobar manualmente en papel si dos señales comparten direcciones de bit.',
        afterText: 'Matriz visual completa con detección automática de solapamientos y CSV.'
      },
      it: {
        title: 'Matrice Visuale Segnali I/O e Rilevamento Sovrapposizioni [PRO]',
        summary: 'Tabella incrociata di $IN/$OUT/$ANIN/$ANOUT con rilevamento immediato di sovrapposizioni bit ed export CSV.',
        howItWorks: 'krl.showIoMatrix analizza dichiarazioni SIGNAL singole e multi-bit (es. PGNO), segnalando sovrapposizioni di indirizzo.',
        useCases: [
          'Prevenire conflitti tra word PLC multi-bit e singoli segnali pinza.',
          'Condividere la mappatura I/O verificata in CSV con i tecnici PLC.'
        ],
        beforeText: 'Controllo manuale dei range di bit all\'interno di $config.dat.',
        afterText: 'Matrice I/O interattiva con alert automatici di sovrapposizione ed export.'
      },
      tr: {
        title: 'Görsel I/O Sinyal Matrisi ve Bit Çakışma Dedektörü [PRO]',
        summary: 'Tüm $IN/$OUT/$ANIN/$ANOUT kanallarını listeler, bit aralığı çakışmalarını (overlap) yakalar ve CSV olarak dışa aktarır.',
        howItWorks: 'krl.showIoMatrix tekil bit ve çok bitli (ör. PGNO) SIGNAL tanımlarını tarayarak çakışan adres aralıklarını görsel tabloda işaretler.',
        useCases: [
          'PLC çok bitli kelime adreslerinin tutucu I/O bitleriyle çakışmasını önlemek.',
          'PLC ekibiyle paylaşmak üzere güncel I/O tablosunu CSV olarak almak.'
        ],
        beforeText: '$config.dat içinde bit çakışmalarını el ile hesaplamak.',
        afterText: 'Çakışma uyarılı, aranabilir I/O matrisi ve CSV dışa aktarma.'
      }
    }
  },
  {
    key: 'pro/motion-stats',
    domain: 'kinematics-cam',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Motion Statistics & Path Profiler [PRO]',
        summary: 'Computes point counts, Euclidean segment distances, arc lengths, and estimated cycle times directly from KRL modules.',
        howItWorks: 'krl.estimateMotionStats pairs .src motion instructions with .dat coordinates to calculate total trajectory length (mm), PTP/LIN/CIRC mix, velocity profile, and cycle duration estimate.',
        useCases: [
          'Estimating seam welding wire/glue path length for cycle-time and consumable budgeting before dry runs.',
          'Comparing path length reduction after applying arc-fitting or re-sequencing.'
        ],
        beforeText: 'Guessing cycle duration or seam length without loading programs into a live cell.',
        afterText: 'Immediate numerical breakdown of distance, speed distribution, and cycle estimate.'
      },
      ru: {
        title: 'Статистика траектории и профайлер движений [PRO]',
        summary: 'Подсчитывает длину пути в миллиметрах, количество сегментов PTP/LIN/CIRC и расчётное время цикла офлайн.',
        howItWorks: 'krl.estimateMotionStats сопоставляет команды движения в .src с координатами в .dat, выдавая сводку пробега TCP, скоростей и длительности цикла.',
        useCases: [
          'Оценка длины сварного или клеевого шва и времени цикла до запуска на ячейке.',
          'Контроль сокращения пробега после оптимизации траектории или сглаживания.'
        ],
        beforeText: 'Невозможно оценить суммарный путь траектории и число сегментов без симулятора.',
        afterText: 'Готовая сводка по длине пути, типам движений и времени цикла прямо в редакторе.'
      },
      de: {
        title: 'Bewegungsstatistik & Bahn-Profiler [PRO]',
        summary: 'Berechnet Gesamtweglänge, PTP/LIN/CIRC-Anteile und geschätzte Taktzeiten direkt aus KRL-Modulen.',
        howItWorks: 'krl.estimateMotionStats verknüpft Fahrbefehle aus .src mit Koordinaten in .dat zur Ermittlung von Bahnlänge (mm), Geschwindigkeitsprofil und Zykluszeit.',
        useCases: [
          'Schnelle Bestimmung von Schweißnahtlängen und Taktzeiten für Kalkulationen vor dem Test.',
          'Vorher/Nachher-Kontrolle nach Bahnoptimierung oder Bogenanpassung.'
        ],
        beforeText: 'Takt- und Bahnlängenschätzung ohne reale Roboterzelle nicht greifbar.',
        afterText: 'Sofortige Kennzahlenübersicht über Distanz, Segmentanzahl und Taktzeit.'
      },
      es: {
        title: 'Estadísticas de Movimiento y Perfilador de Trayectoria [PRO]',
        summary: 'Calcula longitud total en mm, reparto PTP/LIN/CIRC y tiempo de ciclo estimado desde los archivos KRL.',
        howItWorks: 'krl.estimateMotionStats cruza movimientos del .src con posiciones del .dat para resumir distancias, velocidades y duración estimada.',
        useCases: [
          'Estimar longitud de cordón de soldadura o adhesivo y tiempo de ciclo antes de la prueba real.',
          'Medir la mejora de recorrido tras aplicar optimización o suavizado de arcos.'
        ],
        beforeText: 'Sin datos precisos de longitud de trayectoria o tiempos de ciclo en modo offline.',
        afterText: 'Resumen numérico instantáneo de distancias, segmentos y tiempo de ciclo.'
      },
      it: {
        title: 'Statistiche di Movimento e Profiler Traiettoria [PRO]',
        summary: 'Calcola lunghezza percorso in mm, conteggio segmenti PTP/LIN/CIRC e stima del tempo ciclo offline.',
        howItWorks: 'krl.estimateMotionStats incrocia i comandi di movimento .src con le coordinate .dat calcolando distanza TCP, velocità e durata ciclo.',
        useCases: [
          'Stimare lunghezza di cordoni di saldatura o incollaggio e tempi ciclo prima dei test.',
          'Verificare la riduzione di percorso dopo l\'ottimizzazione della traiettoria.'
        ],
        beforeText: 'Nessuna visibilità immediata sulla lunghezza effettiva e sui tempi del ciclo offline.',
        afterText: 'Report statistico immediato di distanze, velocità e stima ciclo.'
      },
      tr: {
        title: 'Hareket İstatistikleri ve Yörünge Profilleyici [PRO]',
        summary: 'KRL modüllerinden toplam yol uzunluğunu (mm), PTP/LIN/CIRC dağılımını ve tahmini çevrim süresini hesaplar.',
        howItWorks: 'krl.estimateMotionStats, .src hareket satırlarını .dat koordinatlarıyla eşleştirerek TCP mesafesi ve süre özeti çıkarır.',
        useCases: [
          'Kaynak veya yapıştırıcı yol uzunluğunu ve çevrim süresini saha öncesi hesaplamak.',
          'Yay uydurma veya optimizasyon sonrası sağlanan mesafe kazanımını doğrulamak.'
        ],
        beforeText: 'Çevrim süresini ve toplam mesafeyi simülasyona almadan tahmin edememek.',
        afterText: 'Toplam mesafe, hareket sayıları ve süre özetinin anında görüntülenmesi.'
      }
    }
  },
  {
    key: 'pro/dynamic-analysis',
    domain: 'kinematics-cam',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Dynamic Trajectory & Singularity Analysis [PRO]',
        summary: 'Detects wrist/elbow/overhead singularities, axis soft-limit breaches, and abrupt velocity/orientation spikes across motion paths.',
        howItWorks: 'krl.runDynamicAnalysis evaluates inverse kinematics along interpolated TCP segments and renders a chart identifying wrist axis A5 near 0° singularities, joint speed peaks, and reachability warnings.',
        useCases: [
          'Finding A5 wrist-flip singularities in linear LIN passes before the robot triggers velocity errors on the cell floor.',
          'Inspecting joint acceleration spikes on tight corners during high-speed pick-and-place.'
        ],
        beforeText: 'Discovering A5 wrist singularity faults only when the physical robot stops mid-path.',
        afterText: 'Interactive joint/singularity analysis chart pinpointing risky motion indices offline.'
      },
      ru: {
        title: 'Динамический анализ траектории и сингулярностей [PRO]',
        summary: 'Выявляет сингулярности запястья (A5 → 0°), выход за лимиты осей и скачки угловых скоростей до запуска.',
        howItWorks: 'krl.runDynamicAnalysis просчитывает обратную кинематику вдоль сегментов траектории и строит график нагрузки/сингулярностей с точными номерами строк и предупреждениями достижимости.',
        useCases: [
          'Поиск прохода оси A5 через 0° на длинных LIN-проходах до остановки реального робота по превышению скорости запястья.',
          'Оценка пиковых ускорений осей при переориентации инструмента в тесной ячейке.'
        ],
        beforeText: 'Сингулярность обнаруживается только на реальной линии при аварийном останове движения.',
        afterText: 'Визуальный график и таблица рисков сингулярностей с привязкой к точкам траектории.'
      },
      de: {
        title: 'Dynamische Bahn- & Singularitätsanalyse [PRO]',
        summary: 'Erkennt Handwurzel-/Ellenbogen-Singularitäten (A5 ≈ 0°), Achsgrenzen und extreme Beschleunigungsspitzen offline.',
        howItWorks: 'krl.runDynamicAnalysis löst die inverse Kinematik entlang der interpolierten Bahnsegmente und stellt kritische A5-Durchgänge sowie Achsgeschwindigkeiten im Diagramm dar.',
        useCases: [
          'Aufspüren von A5-Singularitäten bei langen LIN-Bahnen vor dem ersten Zellenbetrieb.',
          'Erkennung von Achsdrehzahlsprüngen bei schnellen Umorientierungen.'
        ],
        beforeText: 'Singularitätsfehler zeigen sich erst durch Stopp an der realen Anlage.',
        afterText: 'Ausführliches Singularitäts- und Achsprofil direkt vor der Inbetriebnahme.'
      },
      es: {
        title: 'Análisis Dinámico de Trayectoria y Singularidades [PRO]',
        summary: 'Detecta singularidades de muñeca (A5 ≈ 0°), límites de ejes y picos bruscos de velocidad angular antes de ejecutar en planta.',
        howItWorks: 'krl.runDynamicAnalysis calcula cinemática inversa sobre los segmentos LIN/PTP y grafica riesgos de singularidad y alcance por punto.',
        useCases: [
          'Detectar cruces por cero de A5 en pases lineales antes de disparar fallos de velocidad en célula.',
          'Revisar aceleraciones extremas de ejes durante cambios de orientación.'
        ],
        beforeText: 'Descubrir bloqueos por singularidad únicamente cuando el robot físico se detiene.',
        afterText: 'Gráfica interactiva y alerta temprana de puntos críticos en oficina.'
      },
      it: {
        title: 'Analisi Dinamica Traiettoria e Singolarità [PRO]',
        summary: 'Individua singolarità di polso (A5 ≈ 0°), limiti asse e picchi di velocità articolare prima dei test in cella.',
        howItWorks: 'krl.runDynamicAnalysis calcola la cinematica inversa lungo i segmenti interpolati generando un grafico con gli indici a rischio.',
        useCases: [
          'Prevenire errori di singolarità A5 su lunghi tratti LIN prima del collaudo fisico.',
          'Valutare picchi di coppia e velocità negli spigoli ad alta velocità.'
        ],
        beforeText: 'Rilevamento delle singolarità solo al blocco improvviso del robot reale.',
        afterText: 'Grafico diagnostico offline di giunti, limiti e zone di singolarità.'
      },
      tr: {
        title: 'Dinamik Yörünge ve Tekillik (Singularity) Analizi [PRO]',
        summary: 'Bilek/dirsek tekilliklerini (A5 ≈ 0°), eksen limit aşımlarını ve ani eksen hız sıçramalarını önceden tespit eder.',
        howItWorks: 'krl.runDynamicAnalysis yörünge boyunca ters kinematik hesaplayarak kritik A5 tekillik noktalarını ve eksen hız grafiklerini sunar.',
        useCases: [
          'Doğrusal LIN geçişlerinde A5 bilek dönmesi kaynaklı robot duruşlarını saha öncesi önlemek.',
          'Yüksek hızlı al-bırak çevrimlerinde ani eksen hız sıçramalarını analiz etmek.'
        ],
        beforeText: 'Tekillik hatalarının ancak gerçek robot yol ortasında durduğunda fark edilmesi.',
        afterText: 'Riskli noktaları ve eksen grafiklerini gösteren çevrimdışı analiz ekranı.'
      }
    }
  },
  {
    key: 'pro/collision-guard',
    domain: 'motion-splines',
    tier: 'pro',
    codeBefore: 'LIN XP_INSERT Vel=0.3 m/s CPDAT3\nLIN XP_SEAT   Vel=0.2 m/s CPDAT4',
    codeAfter: '$TORQMON[1] = 150\n$TORQMON[2] = 150\n...\n$TORQMON[6] = 150 ; CollisionGuard torque envelope active\nLIN XP_INSERT Vel=0.3 m/s CPDAT3',
    i18n: {
      en: {
        title: 'CollisionGuard / Torque Envelope Generator [PRO]',
        summary: 'Inserts safe KUKA $TORQMON[1..6] axis torque-monitoring envelopes and collision sensitivity settings around sensitive moves.',
        howItWorks: 'krl.insertCollisionGuard prompts for sensitivity limits (e.g. 150% / sensitive threshold) and injects validated $TORQMON[1..6] assignment blocks cleanly around critical operations.',
        useCases: [
          'Adding sensitive collision protection during tight part insertion or jig pick-up phases.',
          'Restoring default $TORQMON limits after delicate assembly segments.'
        ],
        beforeText: 'Looking up $TORQMON array syntax and writing 6 separate axis lines manually.',
        afterText: 'Clean $TORQMON[1..6] envelope block inserted immediately at cursor.'
      },
      ru: {
        title: 'Генератор CollisionGuard / контроля моментов $TORQMON [PRO]',
        summary: 'Вставляет корректные блоки ограничения крутящего момента $TORQMON[1..6] для защиты от жёстких столкновений.',
        howItWorks: 'krl.insertCollisionGuard запрашивает пороговую чувствительность и формирует готовый блок уставок $TORQMON[1..6] в активном модуле.',
        useCases: [
          'Повышение чувствительности при плотной установке детали в оснастку или прессовании.',
          'Быстрая вставка профилей контроля моментов без опечаток в индексах осей.'
        ],
        beforeText: 'Ручной ввод 6 строк $TORQMON[1..6] и подбор порогов по памяти.',
        afterText: 'Готовый блок контроля крутящего момента $TORQMON в один клик.'
      },
      de: {
        title: 'CollisionGuard / Drehmomentüberwachung einfügen [PRO]',
        summary: 'Fügt geprüfte $TORQMON[1..6]-Drehmomentgrenzen für empfindliche Füge- und Bestückungsbahnen ein.',
        howItWorks: 'krl.insertCollisionGuard fragt die gewünschte Empfindlichkeit ab und generiert die vollständigen $TORQMON[1..6]-Zuweisungen direkt im Programm.',
        useCases: [
          'Feinfühlige Kollisionsüberwachung bei engen Greifer- oder Vorrichtungsfahrten.',
          'Schnelle Rücksetzung der Standard-Drehmomentgrenzen nach sensiblen Schritten.'
        ],
        beforeText: 'Manuelles Schreiben aller sechs $TORQMON-Achszuweisungen.',
        afterText: 'Sofort einfügbarer, konsistenter $TORQMON[1..6]-Überwachungsblock.'
      },
      es: {
        title: 'Generador CollisionGuard / Envolvente de Par $TORQMON [PRO]',
        summary: 'Inserta bloques de monitorización de par $TORQMON[1..6] para proteger maniobras delicadas frente a colisiones.',
        howItWorks: 'krl.insertCollisionGuard solicita el umbral deseado e inserta las asignaciones completas $TORQMON[1..6] en el archivo activo.',
        useCases: [
          'Aumentar la sensibilidad anticolisión en inserciones ajustadas o recogida de piezas.',
          'Restablecer los límites nominales tras segmentos críticos.'
        ],
        beforeText: 'Escribir manualmente las seis asignaciones de ejes y recordar la sintaxis.',
        afterText: 'Bloque $TORQMON[1..6] generado limpiamente con un paso.'
      },
      it: {
        title: 'Generatore CollisionGuard / Controllo Coppia $TORQMON [PRO]',
        summary: 'Inserisce rapidamente soglie di monitoraggio coppia $TORQMON[1..6] per proteggere fasi di lavoro delicate.',
        howItWorks: 'krl.insertCollisionGuard richiede la soglia percentuale e genera il blocco completo $TORQMON[1..6] alla posizione del cursore.',
        useCases: [
          'Protezione ad alta sensibilità durante inserimenti in dima o presa in spazi stretti.',
          'Ripristino rapido delle soglie standard dopo la manovra critica.'
        ],
        beforeText: 'Scrittura manuale delle 6 righe $TORQMON[1..6] per ogni variazione.',
        afterText: 'Blocco $TORQMON[1..6] pronto e privo di errori.'
      },
      tr: {
        title: 'CollisionGuard / Tork Zarfı ($TORQMON) Oluşturucu [PRO]',
        summary: 'Hassas montaj ve fikstür yaklaşımları için eksen tork izleme bloklarını ($TORQMON[1..6]) otomatik ekler.',
        howItWorks: 'krl.insertCollisionGuard hassasiyet eşiğini sorar ve aktif programa eksiksiz $TORQMON[1..6] atamalarını yerleştirir.',
        useCases: [
          'Sıkı geçme veya kalıp içi parça yerleştirme sırasında hassas çarpışma koruması sağlamak.',
          'Hassas adım sonrasında standart tork limitlerine hızla geri dönmek.'
        ],
        beforeText: 'Altı eksen için $TORQMON[1..6] satırlarını el ile yazmak.',
        afterText: 'Tek komutla eklenen eksiksiz $TORQMON koruma bloğu.'
      }
    }
  },
  {
    key: 'pro/data-integrity-sync',
    domain: 'safety-hygiene',
    tier: 'pro',
    codeBefore: '; .src uses XP_PICK_ALT and FDAT FP_ALT\nLIN XP_PICK_ALT Vel=0.5 m/s FDAT_ACT ; missing in .dat!',
    codeAfter: '; Added into companion .dat:\nDECL E6POS XP_PICK_ALT={X 0.0,Y 0.0,Z 0.0,A 0.0,B 0.0,C 0.0}\nDECL FDAT FP_ALT={TOOL_NO 1,BASE_NO 0}',
    i18n: {
      en: {
        title: 'Auto-Sync .SRC → .DAT Points & 3-Way Data Integrity Conflict Resolver [PRO]',
        summary: 'Scans .src motions to inject missing .dat point/FDAT/PDAT declarations cleanly and resolves 3-way .src/.dat/config conflicts.',
        howItWorks: 'krl.syncPointsToDat scans active .src motion references and appends missing companion declarations to .dat cleanly. krl.resolveDataIntegrity3Way aligns mismatches between .src, .dat, and global config structures.',
        useCases: [
          'Offline-authored programs where new point names were added in .src before declarations existed in .dat.',
          'Reconciling mismatched point/FDAT names after merging branches from two robot cells.'
        ],
        beforeText: 'Controller compile aborts caused by undeclared XP/FP/PPDAT names in companion .dat.',
        afterText: 'Synchronized .dat declarations automatically scaffolded cleanly from active .src files.'
      },
      ru: {
        title: 'Автосинхронизация точек .SRC → .DAT и 3-стороннее разрешение конфликтов [PRO]',
        summary: 'Находит недостающие в .dat точки и структуры FDAT/PDAT и устраняет рассинхронизацию между .src, .dat и глобальным конфигом.',
        howItWorks: 'krl.syncPointsToDat сканирует активный .src и дописывает отсутствующие объявления в парный .dat. krl.resolveDataIntegrity3Way решает 3-сторонние конфликты целостности данных.',
        useCases: [
          'Подготовка написанного офлайн .src-кода с новыми точками, которых ещё нет в .dat.',
          'Устранение ошибок несоответствия .src/.dat после слияния веток с двух ячеек.'
        ],
        beforeText: 'Ошибки компиляции контроллера «undeclared symbol» из-за забытых точек в .dat.',
        afterText: 'Автоматически дополненный .dat и согласованные ссылки по всем трём слоям проекта.'
      },
      de: {
        title: 'Auto-Sync .SRC → .DAT & 3-Wege-Datenintegrität [PRO]',
        summary: 'Ergänzt fehlende Punkt- und FDAT/PDAT-Deklarationen automatisch in der .dat-Datei und löst 3-Wege-Konflikte.',
        howItWorks: 'krl.syncPointsToDat prüft Verweise in der .src-Datei und legt fehlende Einträge sauber in der .dat an. krl.resolveDataIntegrity3Way bereinigt Konflikte zwischen .src, .dat und globaler Konfiguration.',
        useCases: [
          'Offline ergänzte Bewegungspunkte schnell mit der Begleit-.dat synchronisieren.',
          'Konfliktfreies Zusammenführen von .src- und .dat-Ständen nach Team-Merges.'
        ],
        beforeText: 'Abbruch beim Laden wegen nicht deklarierter Punkte in der .dat-Datei.',
        afterText: 'Vollständig synchronisierte .dat-Deklarationen und konsistente Datenintegrität.'
      },
      es: {
        title: 'Autosincronización .SRC → .DAT y Resolución de Integridad 3-Vías [PRO]',
        summary: 'Genera automáticamente puntos/FDAT/PDAT faltantes en .dat y resuelve conflictos entre .src, .dat y configuración global.',
        howItWorks: 'krl.syncPointsToDat escanea movimientos del .src e inyecta declaraciones ausentes en el .dat; krl.resolveDataIntegrity3Way concilia divergencias en 3 vías.',
        useCases: [
          'Evitar fallos de variable no declarada tras añadir movimientos nuevos offline en el .src.',
          'Alinear discrepancias entre .src y .dat después de fusiones de código.'
        ],
        beforeText: 'Errores de compilación en el robot por símbolos sin declarar en el .dat.',
        afterText: 'Archivo .dat sincronizado automáticamente con todas las declaraciones requeridas.'
      },
      it: {
        title: 'Sincronizzazione Automatica .SRC → .DAT e Risoluzione 3-Way [PRO]',
        summary: 'Individua e genera le dichiarazioni punto/FDAT/PDAT mancanti in .dat risolvendo conflitti tra .src, .dat e configurazione.',
        howItWorks: 'krl.syncPointsToDat scansiona il file .src creando i simboli mancanti in .dat; krl.resolveDataIntegrity3Way risolve disallineamenti a 3 vie.',
        useCases: [
          'Preparare file .dat completi dopo la scrittura offline di nuove traiettorie in .src.',
          'Riallineare .src e .dat dopo merge tra versioni diverse.'
        ],
        beforeText: 'Errori in compilazione dovuti a punti dichiarati solo in .src.',
        afterText: 'File .dat automaticamente integrato e coerenza verificata.'
      },
      tr: {
        title: '.SRC → .DAT Otomatik Nokta Eşitleme ve 3-Yönlü Bütünlük Çözücü [PRO]',
        summary: '.src içinde kullanılan ancak .dat dosyasında eksik olan nokta/FDAT/PDAT tanımlarını otomatik ekler ve 3-yönlü çakışmaları çözer.',
        howItWorks: 'krl.syncPointsToDat eksik .dat bildirimlerini otomatik oluşturur; krl.resolveDataIntegrity3Way .src, .dat ve genel yapılandırma uyumsuzluklarını giderir.',
        useCases: [
          'Çevrimdışı eklenen yeni hareket noktalarının .dat karşılıklarını hızlıca üretmek.',
          'Ekip birleştirmeleri sonrası .src ile .dat arasındaki tanım uyuşmazlıklarını çözmek.'
        ],
        beforeText: 'Robotta derleme sırasında eksik .dat bildirimi hatası almak.',
        afterText: 'Otomatik tamamlanmış .dat dosyası ve uyumlu proje verisi.'
      }
    }
  },
  {
    key: 'pro/reports-and-acceptance',
    domain: 'quick-actions',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Code Quality Report, ISO 10218 Acceptance Protocol & Setup Sheet (Rüstplan) [PRO]',
        summary: 'Generates HTML/JSON project audit reports, customizable ISO 10218 Abnahmeprotokoll PDF-ready sign-off protocols, and shop-floor Setup Sheets.',
        howItWorks: 'krl.generateReport summarizes complexity and lint scores; krl.generateAcceptanceReport opens the interactive Abnahmeprotokoll configurator (station, customer, engineer, safety sign-off); krl.generateSetupSheet outputs Tool/Base tables and I/O summary Rüstplan files.',
        useCases: [
          'Creating formal ISO 10218 Abnahmeprotokoll documentation during customer FAT/SAT acceptance.',
          'Providing maintenance technicians with printable Tool/Base Setup Sheets (Rüstplan) at cell handover.'
        ],
        beforeText: 'Copy-pasting tool values, base frames, and audit checklists into Word documents by hand.',
        afterText: 'One-click interactive configurator generating formatted Acceptance Protocols and Rüstplan HTML sheets.'
      },
      ru: {
        title: 'Отчёт качества, протокол приёмки (ISO 10218) и карта наладки (Rüstplan) [PRO]',
        summary: 'Формирует аудиторские отчёты, настраиваемый протокол сдачи-приёмки Abnahmeprotokoll (ISO 10218) и карту наладки Tool/Base/IO (Rüstplan).',
        howItWorks: 'krl.generateReport выводит метрики качества кода; krl.generateAcceptanceReport открывает конфигуратор протокола (Заказчик, Станция, Инженер); krl.generateSetupSheet генерирует HTML-карту наладки Rüstplan.',
        useCases: [
          'Оформление официального протокола FAT/SAT приёмки ячейки по ISO 10218 для заказчика.',
          'Передача цеху готовой карты наладки с актуальными Tool/Base фреймами и сигналами I/O.'
        ],
        beforeText: 'Ручное заполнение таблиц приёмки и переписывание TOOL_DATA/BASE_DATA в Word.',
        afterText: 'Оформленный Abnahmeprotokoll и Rüstplan с логотипом и метриками ячейки.'
      },
      de: {
        title: 'Qualitätsbericht, Abnahmeprotokoll (ISO 10218) & Rüstplan [PRO]',
        summary: 'Erzeugt Code-Audit-Berichte, konfigurierbare ISO-10218-Abnahmeprotokolle und übersichtliche Rüstpläne (Setup Sheet).',
        howItWorks: 'krl.generateReport erstellt Kennzahlenberichte; krl.generateAcceptanceReport öffnet den Protokoll-Konfigurator (Kunde, Station, Ingenieur); krl.generateSetupSheet exportiert Tool-/Base-/E/A-Rüstpläne.',
        useCases: [
          'Erstellung normgerechter Abnahmeprotokolle bei Kunden-FAT/SAT.',
          'Bereitstellung druckfertiger Rüstpläne mit Werkzeug- und Basisdaten für die Instandhaltung.'
        ],
        beforeText: 'Manuelles Zusammentragen von Werkzeugdaten und Prüfpunkten in Textdokumenten.',
        afterText: 'Automatisch generierte HTML-Abnahmeprotokolle und Rüstpläne per Klick.'
      },
      es: {
        title: 'Informe de Calidad, Protocolo de Aceptación ISO 10218 y Hoja Rüstplan [PRO]',
        summary: 'Genera informes de calidad, protocolos configurables Abnahmeprotokoll (ISO 10218) y hojas de ajuste Tool/Base/E-S.',
        howItWorks: 'krl.generateReport audita métricas de proyecto; krl.generateAcceptanceReport configura el protocolo oficial; krl.generateSetupSheet genera la ficha técnica de célula.',
        useCases: [
          'Documentación formal de aceptación FAT/SAT conforme a ISO 10218.',
          'Entrega de fichas de referencia Tool/Base e I/O para mantenimiento.'
        ],
        beforeText: 'Redactar informes de aceptación copiando tablas de puntos y herramientas manualmente.',
        afterText: 'Protocolos y hojas Rüstplan listos en HTML con datos reales del proyecto.'
      },
      it: {
        title: 'Report Qualità, Verbale di Collaudo ISO 10218 e Setup Sheet [PRO]',
        summary: 'Genera report di analisi, verbali di collaudo configurabili ISO 10218 (Abnahmeprotokoll) e schede Rüstplan Tool/Base/IO.',
        howItWorks: 'krl.generateReport analizza la qualità codice; krl.generateAcceptanceReport configura il verbale cliente/stazione; krl.generateSetupSheet produce la scheda tecnica di attrezzaggio.',
        useCases: [
          'Compilazione rapida del verbale di collaudo FAT/SAT con il cliente.',
          'Fornitura alla manutenzione della scheda completa Tool, Base e I/O.'
        ],
        beforeText: 'Copiatura manuale di tabelle utensili e checklist in documenti esterni.',
        afterText: 'Verbali ufficiali e Setup Sheet HTML generati direttamente dal progetto.'
      },
      tr: {
        title: 'Kalite Raporu, ISO 10218 Kabul Protokolü ve Kurulum Sayfası [PRO]',
        summary: 'Kod kalite raporları, özelleştirilebilir ISO 10218 Abnahmeprotokoll kabul tutanağı ve Tool/Base Rüstplan çıktısı üretir.',
        howItWorks: 'krl.generateReport analiz metrikleri sunar; krl.generateAcceptanceReport istasyon/müşteri/mühendis bilgileriyle protokol hazırlar; krl.generateSetupSheet Rüstplan oluşturur.',
        useCases: [
          'Müşteri FAT/SAT kabul süreçlerinde resmi ISO 10218 kabul tutanağı hazırlamak.',
          'Bakım ekibi için güncel Tool/Base ve I/O özet sayfasını tek tıkla oluşturmak.'
        ],
        beforeText: 'Tool/Base tablolarını ve kontrol listelerini Word belgelerine el ile aktarmak.',
        afterText: 'Otomatik oluşturulan profesyonel kabul protokolleri ve Rüstplan dokümanları.'
      }
    }
  },
  {
    key: 'pro/cam-program-optimization',
    domain: 'kinematics-cam',
    tier: 'pro',
    codeBefore: '; 28 dense micro LIN segments approximating an arc\nLIN XP1 Vel=0.2 m/s\nLIN XP2 Vel=0.2 m/s\n... (x28)',
    codeAfter: '; Converted to smooth KRL CIRC arc segment\nCIRC XAUX_1, XP28 CA 90.0',
    i18n: {
      en: {
        title: 'CAM Optimization: Subprogram Splitter, LIN → CIRC Arc Fitting & G41/G42 Compensation [PRO]',
        summary: 'Fits dense micro-LIN point clouds into true 3D CIRC arcs, splits huge CAM programs to respect KSS RAM limits, and computes 2D cutter radius offsets.',
        howItWorks: 'Includes 3 CAM optimizers: krl.linToCircArcFitting replaces collinear/circular micro-LIN sequences with accurate CIRC arcs within chordal tolerance; krl.splitProgram breaks giant .src files into clean subprograms; krl.radiusCompensation shifts 2D contours along path normals.',
        useCases: [
          'Eliminating robot micro-stuttering caused by 30+ faceted LIN segments around circles generated by offline CAD/CAM.',
          'Splitting 50,000-line milling/dispensing modules to fit KRC2/KRC4 controller memory limits.'
        ],
        beforeText: 'Faceted jerky robot motion on dense CAM point clouds and Out-of-Memory controller load failures.',
        afterText: 'True smooth 3D CIRC arcs, compact subprograms, and compensated 2D toolpaths.'
      },
      ru: {
        title: 'CAM-оптимизация: аппроксимация LIN → CIRC, разбиение программ и коррекция радиуса [PRO]',
        summary: 'Заменяет плотные облака мелких LIN-сегментов на плавные 3D-дуги CIRC, делит тяжёлые CAM-модули на подпрограммы и смещает 2D-контур на радиус фрезы (G41/G42).',
        howItWorks: 'Три инструмента CAM: krl.linToCircArcFitting сжимает серии микро-LIN в дуги CIRC в пределах хордовой погрешности; krl.splitProgram делит гигантские .src по лимиту памяти; krl.radiusCompensation строит эквидистанту контура.',
        useCases: [
          'Устранение рывков манипулятора на окружностях, разбитых CAM-постпроцессором на десятки мелких отрезков LIN.',
          'Дробление тяжёлой программы фрезеровки или наплавки под ограничения ОЗУ KRC2/KRC4.'
        ],
        beforeText: 'Дёрганая траектория из сотен коротких LIN и ошибки нехватки памяти контроллера.',
        afterText: 'Плавные дуги CIRC с сокращением числа строк на порядок и сбалансированные подпрограммы.'
      },
      de: {
        title: 'CAM-Optimierung: LIN → CIRC-Bogenanpassung, Aufteilung & G41/G42-Korrektur [PRO]',
        summary: 'Ersetzt dichte Mikro-LIN-Ketten durch glatte 3D-CIRC-Kreisbögen, teilt riesige CAM-Dateien in Unterprogramme und verschiebt 2D-Konturen.',
        howItWorks: 'krl.linToCircArcFitting passt kreisförmige Mikro-LIN-Folgen toleranztreu an CIRC-Bögen an; krl.splitProgram zerlegt große Programme für KSS-Speicherlimits; krl.radiusCompensation berechnet Äquidistanten.',
        useCases: [
          'Beseitigung von Ruckeln durch facettierte CAD/CAM-Kreissegmente beim Kleben oder Fräsen.',
          'Aufteilen übergroßer CAM-Dateien für speicherbegrenzte Steuerungen.'
        ],
        beforeText: 'Unruhiger Roboterlauf auf dichten Punktwolken und Speicherfehler beim Laden.',
        afterText: 'Sichtbar geglättete 3D-CIRC-Bahnen und kompakt aufgeteilte Unterprogramme.'
      },
      es: {
        title: 'Optimización CAM: Ajuste de Arcos LIN → CIRC, División y Compensación G41/G42 [PRO]',
        summary: 'Convierte microsegmentos LIN en arcos 3D CIRC reales, divide programas CAM enormes y calcula offsets 2D de radio de herramienta.',
        howItWorks: 'krl.linToCircArcFitting agrupa secuencias circulares dentro de tolerancia cordal en arcos CIRC; krl.splitProgram divide módulos pesados; krl.radiusCompensation aplica compensación G41/G42.',
        useCases: [
          'Suprimir vibraciones en curvas generadas por CAM con decenas de segmentos LIN cortos.',
          'Adaptar trayectorias de fresado extensas a la memoria disponible del controlador KRC.'
        ],
        beforeText: 'Movimiento robot a saltos por poligonización CAM y archivos demasiado pesados.',
        afterText: 'Arcos CIRC continuos y subprogramas modulares ligeros.'
      },
      it: {
        title: 'Ottimizzazione CAM: Raccordo Archi LIN → CIRC, Divisione e Compensazione [PRO]',
        summary: 'Sostituisce sequenze dense di micro-LIN con archi 3D CIRC fluidi, suddivide programmi CAM pesanti e compensa il raggio utensile.',
        howItWorks: 'krl.linToCircArcFitting sostituisce segmenti circolari micro-LIN con archi CIRC; krl.splitProgram suddivide file giganti in sottoprogrammi; krl.radiusCompensation calcola offset G41/G42.',
        useCases: [
          'Eliminare micro-vibrazioni lungo curve create dal CAM con fitti punti LIN.',
          'Rispettare i limiti di memoria dei controllori KRC su lavorazioni lunghe.'
        ],
        beforeText: 'Moto scattoso su traiettorie poligonali dense e moduli troppo grandi per la RAM KRC.',
        afterText: 'Archi CIRC fluidi e sottoprogrammi modulari ottimizzati.'
      },
      tr: {
        title: 'CAM Optimizasyonu: LIN → CIRC Yay Uydurma, Program Bölme ve Yarıçap Telafisi [PRO]',
        summary: 'Yoğun mikro-LIN dizilerini 3B CIRC yaylara dönüştürür, dev CAM dosyalarını alt programlara böler ve 2B takım yarıçap telafisi uygular.',
        howItWorks: 'krl.linToCircArcFitting belirli kiriş toleransında CIRC yaylar üretir; krl.splitProgram dev .src dosyalarını böler; krl.radiusCompensation G41/G42 ofsetlerini hesaplar.',
        useCases: [
          'CAD/CAM çıktısındaki kırıklı daire hareketlerinden kaynaklanan robot titreşimini yok etmek.',
          'On binlerce satırlık freze/tutkal programlarını KRC bellek sınırlarına sığdırmak.'
        ],
        beforeText: 'Çok sayıda kısa LIN satırı yüzünden sarsıntılı hareket ve bellek hataları.',
        afterText: 'Pürüzsüz 3B CIRC yayları ve bellek dostu alt program yapısı.'
      }
    }
  },
  {
    key: 'pro/cam-trajectory-transform',
    domain: 'kinematics-cam',
    tier: 'pro',
    codeBefore: 'DECL E6POS XP1 = {X 500.0,Y 200.0,Z 400.0,A 0.0,B 90.0,C 0.0}',
    codeAfter: 'DECL E6POS XP1 = {X 500.0,Y -200.0,Z 400.0,A 180.0,B 90.0,C 0.0} ; Mirrored Y / shifted / scaled',
    i18n: {
      en: {
        title: '6D Trajectory Mirror, Batch Shift, Reverse, Renumber & Velocity Scaler [PRO]',
        summary: 'Complete offline 6D geometry suite to mirror right-hand paths into left-hand cells, shift batches, reverse paths, renumber points cleanly, and scale speeds.',
        howItWorks: 'Unifies 5 batch kinematic commands: krl.mirrorTrajectory (Cartesian plane reflection + Turn adjustment), krl.batchShiftPoints (geometric frame offset), krl.reverseTrajectory, krl.renumberPoints (.src + .dat sync), and krl.adjustVelocities.',
        useCases: [
          'Converting a left-side automotive door welding program into a symmetric right-side station in minutes.',
          'Scaling down program speeds uniformly across 200 inline moves for safe initial commissioning.'
        ],
        beforeText: 'Re-teaching every symmetric fixture point manually on the SmartPAD for mirror stations.',
        afterText: 'Synchronized .src + .dat 6D mirroring, shifts, renumbering, and speed scaling offline.'
      },
      ru: {
        title: '6D-трансформации траектории: зеркало, сдвиг, реверс, перенумерация и масштабирование скоростей [PRO]',
        summary: 'Пять массовых операций для отзеркаливания программ (левая/правая станция), группового смещения, инверсии хода, перенумерации точек и лимитирования скоростей.',
        howItWorks: 'Объединяет krl.mirrorTrajectory (6D-отражение с пересчётом Turn), krl.batchShiftPoints (сдвиг Tool/Base/вектор), krl.reverseTrajectory, krl.renumberPoints (синхронно в .src и .dat) и krl.adjustVelocities.',
        useCases: [
          'Быстрый перенос готовой траектории с левой двери/боковины автомобиля на зеркальную правую.',
          'Пакетное ограничение или масштабирование скоростей по всему модулю перед первым прогоном.'
        ],
        beforeText: 'Переобучение всех точек вручную с пульта при запуске зеркальной станции.',
        afterText: 'Точные 6D-операции с одновременной синхронизацией .src и .dat за несколько кликов.'
      },
      de: {
        title: '6D-Bahnspiegelung, Stapelverschiebung, Umkehr, Neunummerierung & Skalierung [PRO]',
        summary: 'Spiegelt rechte/linke Bahnen in 6D, verschiebt Punktgruppen, kehrt Abläufe um, nummeriert .src/.dat synchron neu und skaliert Geschwindigkeiten.',
        howItWorks: 'Bündelt krl.mirrorTrajectory, krl.batchShiftPoints, krl.reverseTrajectory, krl.renumberPoints und krl.adjustVelocities mit vollständiger .src/.dat-Konsistenz.',
        useCases: [
          'Übertragen einer geschweißten Links-Station auf eine symmetrische Rechts-Vorrichtung.',
          'Stapelweises Begrenzen aller Bahngeschwindigkeiten für die Erstinbetriebnahme.'
        ],
        beforeText: 'Vollständiges Nachteachen aller Punkte bei symmetrischen Gegenstationen.',
        afterText: 'Offline-6D-Spiegelung, Verschiebung, Umkehr und Geschwindigkeitsanpassung in Sekunden.'
      },
      es: {
        title: 'Transformación 6D: Espejo, Desplazamiento, Inversión, Renumeración y Velocidades [PRO]',
        summary: 'Refleja trayectorias simétricas en 6D, aplica desplazamientos por lotes, invierte secuencias, renumera en .src/.dat y escala velocidades.',
        howItWorks: 'Agrupa krl.mirrorTrajectory, krl.batchShiftPoints, krl.reverseTrajectory, krl.renumberPoints y krl.adjustVelocities.',
        useCases: [
          'Convertir un programa de pieza izquierda en su simétrica derecha sin reenseñar puntos.',
          'Limitar velocidades de todo un módulo antes de pruebas iniciales en planta.'
        ],
        beforeText: 'Enseñar de nuevo cada punto en el robot para estaciones simétricas.',
        afterText: 'Transformaciones geométricas 6D sincronizadas entre .src y .dat en segundos.'
      },
      it: {
        title: 'Trasformazioni 6D: Specchiatura, Shift, Inversione, Rinumerazione e Velocità [PRO]',
        summary: 'Specchia percorsi in 6D tra stazioni destra/sinistra, applica offset multipli, inverte sequenze, rinumera .src/.dat e scala velocità.',
        howItWorks: 'Integra krl.mirrorTrajectory, krl.batchShiftPoints, krl.reverseTrajectory, krl.renumberPoints e krl.adjustVelocities.',
        useCases: [
          'Adattare in pochi minuti un programma di saldatura lato sinistro allo speculare lato destro.',
          'Scalare le velocità in blocco prima del primo test di avvio.'
        ],
        beforeText: 'Riapprendimento manuale di ogni singolo punto per le stazioni speculari.',
        afterText: 'Specchiatura 6D, traslazioni e rinumerazione coordinate pronte offline.'
      },
      tr: {
        title: '6D Yörünge Aynalama, Kaydırma, Ters Çevirme, Numaralandırma ve Hız Ölçekleme [PRO]',
        summary: 'Sol/sağ simetrik istasyonlar için 6D yörünge aynalama, toplu nokta kaydırma, yol tersleme, .src/.dat senkron yeniden numaralandırma ve hız ölçekleme.',
        howItWorks: 'krl.mirrorTrajectory, batchShiftPoints, reverseTrajectory, renumberPoints ve adjustVelocities komutlarını .src/.dat uyumuyla birleştirir.',
        useCases: [
          'Sol kapı kaynak programını dakikalar içinde simetrik sağ istasyon için dönüştürmek.',
          'İlk devreye alma için tüm hızları tek seferde güvenli oranda düşürmek.'
        ],
        beforeText: 'Simetrik istasyonda tüm noktaları SmartPAD üzerinden sıfırdan öğretmek.',
        afterText: 'Saniyeler içinde çevrimdışı 6D aynalama, kaydırma ve hız ölçekleme.'
      }
    }
  },
  {
    key: 'pro/gcode-svg-import',
    domain: 'kinematics-cam',
    tier: 'pro',
    codeBefore: 'G00 X0 Y0 Z25\nG01 Z0 F600\nG02 X40 Y40 I20 J0',
    codeAfter: 'SPTP {X 0.0,Y 0.0,Z 25.0,...}\nSLIN {X 0.0,Y 0.0,Z 0.0,...}\nSCIRC {X 20.0,Y 20.0,...}, {X 40.0,Y 40.0,...}',
    i18n: {
      en: {
        title: 'CNC G-Code & 2D Vector SVG Importer to KRL [PRO]',
        summary: 'Converts ISO CNC G-Code (G0/G1/G2/G3, F feedrates, M-codes) and vector SVG contours directly into synchronized KRL .src + .dat modules.',
        howItWorks: 'krl.importGcodeToKrl parses .nc/.gcode or .svg geometry (<path>, <circle>, Beziers), inserts safe Z retract transitions, converts G2/G3 arcs into CIRC/SCIRC with exact XAUX midpoints, and exports ready-to-run .src and .dat files.',
        useCases: [
          'Rapidly importing 2D laser cutting, adhesive dispensing, or milling contours from CorelDRAW/Fusion/AutoCAD straight into KRL.',
          'Eliminating expensive third-party CAM post-processor licenses for straightforward 2.5D/3D paths.'
        ],
        beforeText: 'Requiring costly external CAM robot post-processors for basic CNC/SVG contours.',
        afterText: 'Clean KRL .src/.dat modules generated in one click from .gcode or .svg.'
      },
      ru: {
        title: 'Импорт ЧПУ G-Code и векторных SVG в KRL-программы [PRO]',
        summary: 'Преобразует ISO G-Code (G0/G1/G2/G3, подача F, M-коды) и векторные контуры SVG в готовые модули .src + .dat.',
        howItWorks: 'krl.importGcodeToKrl разбирает .nc/.gcode и SVG-примитивы (<path>, кривые Безье), рассчитывает промежуточные точки XAUX для дуг G2/G3 -> CIRC/SCIRC и формирует переходы на безопасную высоту Z.',
        useCases: [
          'Перенос контуров лазерной резки, гравировки, нанесения клея или 2.5D-фрезеровки напрямую из SVG/G-Code в KUKA.',
          'Быстрая генерация тестовых траекторий без настройки дорогих сторонних CAM-постпроцессоров.'
        ],
        beforeText: 'Необходимость в дорогостоящих внешних постпроцессорах для простых контуров.',
        afterText: 'Готовая пара .src + .dat с корректными переходами Z и дугами за секунды.'
      },
      de: {
        title: 'CNC G-Code & 2D-Vektor-SVG-Importer nach KRL [PRO]',
        summary: 'Konvertiert ISO G-Code (G0/G1/G2/G3, F, M-Befehle) und SVG-Pfade direkt in fertige KRL-.src- und .dat-Dateien.',
        howItWorks: 'krl.importGcodeToKrl übersetzt .nc/.gcode- sowie SVG-Geometrien inklusive Z-Sicherheitshöhen und exakter XAUX-Stützpunkte für CIRC/SCIRC-Bögen.',
        useCases: [
          'Schnelle Übernahme von 2D-Klebe-, Laser- oder Fräskonturen aus CAD/SVG direkt in KRL.',
          'Verzicht auf aufwendige externe CAM-Postprozessoren für Standardkonturen.'
        ],
        beforeText: 'Umständliche Konvertierung über teure externe Postprozessoren.',
        afterText: 'Sofort lauffähige KRL-.src/.dat-Module aus G-Code oder SVG.'
      },
      es: {
        title: 'Importador de Código G CNC y Vectores SVG a KRL [PRO]',
        summary: 'Transforma archivos ISO G-Code (G0/G1/G2/G3, avance F, códigos M) y trazados SVG directamente en módulos .src y .dat.',
        howItWorks: 'krl.importGcodeToKrl convierte geometrías CNC/SVG añadiendo alturas Z seguras y puntos auxiliares XAUX exactos para arcos CIRC/SCIRC.',
        useCases: [
          'Generar trayectorias de dispensado, corte láser o fresado 2.5D desde dibujos SVG o CNC.',
          'Ahorrar licencias externas de postprocesado para contornos estándar.'
        ],
        beforeText: 'Dependencia de postprocesadores CAM costosos para trayectorias planas.',
        afterText: 'Módulos .src y .dat listos en segundos directamente desde .gcode o .svg.'
      },
      it: {
        title: 'Importatore G-Code CNC e SVG Vettoriali in KRL [PRO]',
        summary: 'Converte programmi G-Code (G0/G1/G2/G3, F, codici M) e tracciati SVG direttamente in moduli KRL .src + .dat.',
        howItWorks: 'krl.importGcodeToKrl elabora file .nc/.gcode e SVG calcolando quote Z di sicurezza e punti intermedi XAUX per archi CIRC/SCIRC.',
        useCases: [
          'Importazione rapida di percorsi taglio, incollaggio o fresatura da CAD/SVG in KRL.',
          'Riduzione dei tempi di preparazione senza post-processori esterni.'
        ],
        beforeText: 'Dipendenza da post-processori CAM costosi per geometrie 2.5D.',
        afterText: 'Moduli KRL .src e .dat generati istantaneamente da G-Code o SVG.'
      },
      tr: {
        title: 'CNC G-Kodu ve Vektörel SVG\'den KRL\'ye İçe Aktarıcı [PRO]',
        summary: 'ISO G-Kodu (G0/G1/G2/G3, F ilerleme, M kodları) ve SVG çizimlerini doğrudan hazır .src + .dat modüllerine dönüştürür.',
        howItWorks: 'krl.importGcodeToKrl, G-kodu veya SVG yollarını güvenli Z yükseklikleri ve CIRC/SCIRC ara noktalarıyla (XAUX) tam KRL programına çevirir.',
        useCases: [
          '2B yapıştırma, lazer kesim veya freze konturlarını SVG/G-kodundan hızla robota aktarmak.',
          'Basit konturlar için ek CAM post-processor maliyeti olmadan KRL kodu üretmek.'
        ],
        beforeText: 'Basit 2.5D hatlar için pahalı harici post-processor yazılımlarına bağımlı kalmak.',
        afterText: 'Tek adımda üretilen eksiksiz .src ve .dat KRL dosyaları.'
      }
    }
  },
  {
    key: 'pro/point-table-and-fk-ik',
    domain: 'kinematics-cam',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Visual Point Table Editor with Live FK / IK [PRO]',
        summary: 'Spreadsheet table of every E6POS/POS point in .dat paired with instant live Forward/Inverse Kinematics joint preview (A1..A6).',
        howItWorks: 'krl.openPointTableEditor loads all taught points into an editable grid, lets you tweak X/Y/Z/A/B/C/S/T directly, shows computed live joint angles A1–A6, and highlights out-of-reach poses.',
        useCases: [
          'Batch-leveling Z heights across 40 pallet pick positions cleanly in one grid instead of scrolling 500 lines of .dat.',
          'Checking whether a proposed TCP height adjustment drives joint A5 or A3 outside limits before uploading.'
        ],
        beforeText: 'Scrolling raw DECL E6POS={...} braces in .dat with no visibility into joint angles.',
        afterText: 'Clean spreadsheet Point Table with live Inverse Kinematics feedback.'
      },
      ru: {
        title: 'Визуальная таблица точек с онлайн прямой/обратной кинематикой (FK/IK) [PRO]',
        summary: 'Табличный редактор всех точек E6POS/POS из .dat с мгновенным расчётом углов осей A1..A6 и проверкой достижимости.',
        howItWorks: 'krl.openPointTableEditor открывает все точки модуля в виде интерактивной таблицы, позволяет править X/Y/Z/A/B/C/S/T и на лету отображает вычисленные углы обратной кинематики.',
        useCases: [
          'Выравнивание высоты Z сразу по десяткам точек паллетирования в единой таблице.',
          'Проверка углов осей A1–A6 при изменении координат без запуска тяжелого симулятора.'
        ],
        beforeText: 'Поиск нужного поля в длинных строках DECL E6POS={X ...,Y ...,Z ...} без понимания углов осей.',
        afterText: 'Интерактивная таблица координат с моментальным расчётом IK A1–A6.'
      },
      de: {
        title: 'Visuelle Punkttabelle mit Live-FK/IK [PRO]',
        summary: 'Tabellarischer Editor aller E6POS-/POS-Punkte einer .dat-Datei inklusive Echtzeit-Rückwärtskinematik (A1..A6).',
        howItWorks: 'krl.openPointTableEditor listet alle geteachten Punkte übersichtlich auf, erlaubt direkte X/Y/Z/A/B/C/S/T-Korrekturen und berechnet sofort die zugehörigen Achswinkel A1–A6.',
        useCases: [
          'Schnelles Angleichung von Z-Höhen über dutzende Palettierpunkte hinweg.',
          'Sofortige Erreichbarkeits- und Achsprüfung nach manuellen Koordinatenänderungen.'
        ],
        beforeText: 'Unübersichtliches Editieren geschweifter E6POS-Klammerzeilen ohne Achswinkel-Feedback.',
        afterText: 'Tabellarischer Punkteditor mit integrierter Live-IK-Berechnung.'
      },
      es: {
        title: 'Editor Visual de Tabla de Puntos con Cinemática FK/IK en Vivo [PRO]',
        summary: 'Tabla editable de puntos E6POS/POS del archivo .dat con cálculo en tiempo real de ángulos articulares A1..A6.',
        howItWorks: 'krl.openPointTableEditor muestra todos los puntos en formato hoja de cálculo permitiendo editar X/Y/Z/A/B/C/S/T y comprobando alcances vía IK.',
        useCases: [
          'Ajustar alturas Z en decenas de puntos de paletizado de una sola vez.',
          'Verificar ángulos A1–A6 antes de cargar modificaciones geométricas al robot.'
        ],
        beforeText: 'Editar decenas de líneas largas DECL E6POS={...} sin conocer los ángulos resultantes.',
        afterText: 'Tabla de coordenadas clara con retroalimentación cinemática en tiempo real.'
      },
      it: {
        title: 'Editor Tabella Punti Visuale con Cinematica FK/IK Live [PRO]',
        summary: 'Griglia editabile per tutti i punti E6POS/POS nel file .dat con calcolo istantaneo degli assi A1..A6.',
        howItWorks: 'krl.openPointTableEditor organizza i punti in una tabella chiara con modifica diretta X/Y/Z/A/B/C/S/T e verifica immediata di cinematica inversa.',
        useCases: [
          'Uniformare le quote Z su decine di posizioni di pallettizzazione in un colpo solo.',
          'Controllare il comportamento degli assi A1–A6 dopo modifiche alle coordinate.'
        ],
        beforeText: 'Scorrere decine di stringhe E6POS tra parentesi graffe senza vedere gli angoli giunto.',
        afterText: 'Tabella punti ordinata con calcolo cinematica inversa dal vivo.'
      },
      tr: {
        title: 'Canlı İleri/Ters Kinematik (FK/IK) Destekli Nokta Tablosu [PRO]',
        summary: '.dat dosyasındaki tüm E6POS/POS noktalarını düzenlenebilir tabloda gösterir ve A1..A6 eksen açılarını canlı hesaplar.',
        howItWorks: 'krl.openPointTableEditor tüm noktaları tablo görünümünde açar; X/Y/Z/A/B/C/S/T düzenlemelerinde anında ters kinematik (IK) eksen açılarını ve erişilebilirliği hesaplar.',
        useCases: [
          'Onlarca paletleme noktasının Z yüksekliğini tek tabloda hızlıca eşitlemek.',
          'Koordinat değiştirdikten sonra robotun eklem limitlerine çarpıp çarpmayacağını önceden görmek.'
        ],
        beforeText: '.dat içinde karmaşık süslü parantez satırlarını tek tek düzenleyip eksen açılarını görememek.',
        afterText: 'Canlı A1–A6 kinematik hesaplamalı düzenli nokta tablosu.'
      }
    }
  },
  {
    key: 'pro/smart-duplicate-and-path-point',
    domain: 'motion-splines',
    tier: 'pro',
    codeBefore: 'LIN XP10 Vel=0.5 m/s CPDAT10\nLIN XP20 Vel=0.5 m/s CPDAT20',
    codeAfter: 'LIN XP10 Vel=0.5 m/s CPDAT10\nLIN XP15 Vel=0.5 m/s CPDAT15 ; Auto-interpolated midpoint\nLIN XP20 Vel=0.5 m/s CPDAT20',
    i18n: {
      en: {
        title: 'Smart Duplicate Fold, Midpoint Path Inserter & Point Deviation Audit [PRO]',
        summary: 'Duplicates motion folds safely with unique point names, interpolates midpoint poses cleanly along 3D paths, and audits anomalous point jumps.',
        howItWorks: 'Three precision trajectory helpers: krl.smartDuplicateMotionFold clones a motion fold with fresh .dat declarations; krl.insertPointOnPath computes the 3D/orientation midpoint between adjacent points; krl.analyzePointDeviations flags abrupt jumps or orphan spacing anomalies.',
        useCases: [
          'Inserting a safe via-point halfway between two distant moves to avoid clamp collisions without teaching from scratch.',
          'Spotting accidental single-axis or millimeter spikes among dozens of taught seam points.'
        ],
        beforeText: 'Duplicating folds by copy-paste and accidentally sharing one E6POS name across two moves.',
        afterText: 'Conflict-free fold cloning, interpolated via-points, and statistical jump detection.'
      },
      ru: {
        title: 'Умное дублирование FOLD, вставка промежуточной точки и анализ отклонений [PRO]',
        summary: 'Клонирует фолд движения с новым именем точки в .dat, вставляет интерполированную промежуточную точку и находит аномальные скачки координат.',
        howItWorks: 'krl.smartDuplicateMotionFold дублирует ;FOLD движения без конфликта имён в .dat; krl.insertPointOnPath рассчитывает 6D-середину пути между двумя точками; krl.analyzePointDeviations выявляет резкие выбросы.',
        useCases: [
          'Добавление обходной промежуточной точки между двумя движениями при обнаружении риска задевания оснастки.',
          'Аудит длинных рядов точек на случайные выбросы после ночных коррекций на пульте.'
        ],
        beforeText: 'Обычный Copy-Paste фолда приводит к тому, что две точки правят одну координату в .dat.',
        afterText: 'Чистое клонирование с новыми структурами .dat, точная интерполяция и поиск выбросов.'
      },
      de: {
        title: 'Smart-Duplizieren, Zwischenpunkt-Generator & Punktabweichungsanalyse [PRO]',
        summary: 'Dupliziert Bewegungs-Folds mit eindeutigen .dat-Punkten, interpoliert exakte Zwischenpunkte und deckt Ausreißer auf.',
        howItWorks: 'krl.smartDuplicateMotionFold klont Inline-Formulare konfliktfrei inklusive neuer .dat-Variablen; krl.insertPointOnPath berechnet Zwischenposen; krl.analyzePointDeviations meldet plötzliche Sprünge.',
        useCases: [
          'Schnelles Einfügen eines Ausweichpunkts zwischen zwei bestehende Verfahrpunkte.',
          'Erkennung einzelner fehlerhaft nachteachter Punkte in langen Schweiß- oder Klebefolgen.'
        ],
        beforeText: 'Copy-Paste von Folds erzeugt doppelte Punktverweise auf dieselbe E6POS-Variable.',
        afterText: 'Eindeutige geklonte Punkte, berechnete Zwischenposen und Ausreißerprüfung.'
      },
      es: {
        title: 'Duplicado Inteligente, Punto Intermedio en Ruta y Análisis de Desviaciones [PRO]',
        summary: 'Clona bloques FOLD de movimiento con nuevos nombres .dat, interpola puntos medios 6D y detecta saltos anómalos.',
        howItWorks: 'krl.smartDuplicateMotionFold duplica FOLDs sin colisiones; krl.insertPointOnPath inserta un punto medio interpolado; krl.analyzePointDeviations localiza saltos geométricos.',
        useCases: [
          'Insertar un punto de paso seguro a mitad de camino para esquivar una brida.',
          'Detectar desviaciones bruscas tras correcciones manuales en turno.'
        ],
        beforeText: 'Copiar y pegar FOLDs hace que dos movimientos apunten accidentalmente al mismo punto .dat.',
        afterText: 'Clonado limpio, puntos medios calculados e informe de desviaciones.'
      },
      it: {
        title: 'Duplicazione Intelligente FOLD, Punto Intermedio e Analisi Deviazioni [PRO]',
        summary: 'Clona blocchi movimento creando nuovi nomi univoci in .dat, calcola punti intermedi lungo il percorso e scova salti anomali.',
        howItWorks: 'krl.smartDuplicateMotionFold duplica il movimento aggiornando il .dat; krl.insertPointOnPath interpola la posa intermedia 6D; krl.analyzePointDeviations evidenzia scostamenti sospetti.',
        useCases: [
          'Inserire rapidamente un punto di passaggio per evitare collisioni con dime intermedie.',
          'Identificare punti anomali ritoccati erroneamente in produzione.'
        ],
        beforeText: 'Copia-incolla manuale con duplicazione involontaria dello stesso riferimento E6POS.',
        afterText: 'Clonazione sicura, punti intermedi interpolati e analisi deviazioni.'
      },
      tr: {
        title: 'Akıllı FOLD Çoğaltma, Yol Ara Noktası Ekleme ve Sapma Analizi [PRO]',
        summary: 'Hareket bloklarını benzersiz .dat noktalarıyla klonlar, iki nokta arasına 6D ara nokta ekler ve ani koordinat sapmalarını yakalar.',
        howItWorks: 'krl.smartDuplicateMotionFold yeni .dat yapılarıyla güvenli klonlama yapar; krl.insertPointOnPath orta nokta hesaplar; krl.analyzePointDeviations sıra dışı sıçramaları tespit eder.',
        useCases: [
          'İki uzak nokta arasına engele çarpmamak için güvenli bir ara geçiş noktası eklemek.',
          'Vardiya sonrası yapılan dokunuşlardaki anormal koordinat sapmalarını bulmak.'
        ],
        beforeText: 'Kopyala-yapıştır yapınca iki hareketin aynı .dat noktasına bağlı kalması.',
        afterText: 'Çakışmasız klonlama, ara nokta ekleme ve sapma analizi.'
      }
    }
  },
  {
    key: 'pro/status-turn-and-arrays',
    domain: 'kinematics-cam',
    tier: 'pro',
    codeBefore: 'DECL E6POS XP1 = {X 800,Y 0,Z 900,A 0,B 90,C 0,S 2,T 35}\n; Need 3x4x2 pallet grid loops',
    codeAfter: '; Visual Status/Turn bitmask decoded (S=2 Overhead/Arm, T=35 axis signs)\nDECL INT rGridPos[3,4,2]\nFOR i=1 TO 3\n  FOR j=1 TO 4 ...',
    i18n: {
      en: {
        title: 'Status (S) / Turn (T) Bitmask Editor & 1D–3D Array Assistant [PRO]',
        summary: 'Decodes opaque S/T integers into explicit robot arm configuration checkboxes and scaffolds 1D/2D/3D KRL arrays with matching nested FOR loops.',
        howItWorks: 'krl.editStatusTurn lets you toggle exact Status (Shoulder/Elbow/Wrist flip) and Turn (Axis 1..6 sign) bits interactively and updates the E6POS value. krl.arrayAssistant generates initialized 1D–3D arrays plus nested FOR iteration scaffolding.',
        useCases: [
          'Resolving awkward cable wind-up or arm-flip configurations without converting binary integers in your head.',
          'Scaffolding multi-dimensional palletizing/rack matrices cleanly with valid KRL array bounds.'
        ],
        beforeText: 'Computing binary bitmasks for S=6 / T=43 manually on a programmer calculator.',
        afterText: 'Visual bit-by-bit S/T checkbox editor and instant 3D array + nested FOR generator.'
      },
      ru: {
        title: 'Визуальный редактор битов Status (S) / Turn (T) и ассистент массивов (1D–3D) [PRO]',
        summary: 'Расшифровывает числовые S и T в понятные галочки конфигурации манипулятора и генерирует 1D–3D массивы вместе с вложенными циклами FOR.',
        howItWorks: 'krl.editStatusTurn отображает побитовый разбор S (плечо/локоть/кисть) и T (знаки осей A1..A6) прямо для выбранного E6POS. krl.arrayAssistant создаёт объявления массивов [X,Y,Z] и циклы обхода.',
        useCases: [
          'Устранение перекрута кабелей или переворота руки за счёт явной корректировки битов Status/Turn.',
          'Быстрая генерация матриц паллетирования 3×4×2 с правильными вложенными циклами FOR.'
        ],
        beforeText: 'Перевод чисел T=35 в двоичный вид вручную на калькуляторе.',
        afterText: 'Интуитивный чекбокс-редактор S/T и готовые 1D/2D/3D массивы с циклами.'
      },
      de: {
        title: 'Status-(S) / Turn-(T)-Bitmasken-Editor & 1D–3D-Array-Assistent [PRO]',
        summary: 'Decodiert numerische S/T-Werte in verständliche Achskonfigurations-Checkboxen und generiert 1D–3D-Arrays samt verschachtelter FOR-Schleifen.',
        howItWorks: 'krl.editStatusTurn macht alle Status- und Turn-Bits direkt schaltbar und schreibt das E6POS zurück; krl.arrayAssistant erstellt dimensionierte Arrays und FOR-Schleifen.',
        useCases: [
          'Gezieltes Vermeiden von Schlauchpaket-Verdrillung oder Handachsen-Umschlägen.',
          'Schneller Aufbau mehrdimensionaler Palettenraster inklusive Schleifenstruktur.'
        ],
        beforeText: 'Umrechnen binärer Turn-Masken im Kopf oder auf dem Taschenrechner.',
        afterText: 'Visuelle S/T-Bitauswahl und fertige mehrdimensionale Array-/Schleifen-Vorlagen.'
      },
      es: {
        title: 'Editor Visual de Máscaras Status (S) / Turn (T) y Asistente de Arrays [PRO]',
        summary: 'Traduce los enteros S/T a casillas comprensibles de brazo y muñeca, y genera arrays 1D–3D con bucles FOR anidados.',
        howItWorks: 'krl.editStatusTurn abre casillas por cada bit S y T sobre el punto activo; krl.arrayAssistant crea matrices KRL multi-índice y su código de recorrido.',
        useCases: [
          'Corregir giros inesperados de muñeca o enrollamiento de manguera ajustando bits T.',
          'Generar rejillas de paletizado 3D con bucles FOR sin errores de límites.'
        ],
        beforeText: 'Convertir enteros binarios S y T manualmente para cada punto.',
        afterText: 'Selector visual bit a bit de S/T y generador instantáneo de matrices KRL.'
      },
      it: {
        title: 'Editor Visuale Bitmask Status (S) / Turn (T) e Assistente Array 1D–3D [PRO]',
        summary: 'Decodifica i valori interi S/T in caselle chiare di configurazione braccio e genera array 1D–3D completi di cicli FOR annidati.',
        howItWorks: 'krl.editStatusTurn trasforma S e T in interruttori bit-per-bit; krl.arrayAssistant genera dichiarazioni matrice KRL e cicli FOR corrispondenti.',
        useCases: [
          'Evitare torsioni dei cavi o ribaltamenti del polso agendo esattamente sui bit S/T.',
          'Creare rapidamente griglie di pallettizzazione 3D senza errori di indice.'
        ],
        beforeText: 'Conversione binaria manuale di valori come T=35.',
        afterText: 'Editor visuale Status/Turn e scaffolding automatico per array e cicli FOR.'
      },
      tr: {
        title: 'Görsel Status (S) / Turn (T) Bit Düzenleyici ve 1D–3D Dizi Asistanı [PRO]',
        summary: 'Sayısal S/T değerlerini anlaşılır kol konfigürasyonu kutucuklarına çevirir ve 1D–3D KRL dizilerini iç içe FOR döngüleriyle üretir.',
        howItWorks: 'krl.editStatusTurn seçili noktanın S ve T bitlerini görsel olarak düzenler; krl.arrayAssistant çok boyutlu dizi ve FOR tarama kodunu oluşturur.',
        useCases: [
          'Kablo burkulmasını veya beklenmedik kol terslenmelerini S/T bitleriyle düzeltmek.',
          'Paletleme ve raf matrisleri için hatasız çok boyutlu dizi ve FOR döngüsü kurmak.'
        ],
        beforeText: 'S ve T sayılarını ikili (binary) düzene el ile çevirmek.',
        afterText: 'Görsel bit kutucukları ile S/T kontrolü ve hazır çok boyutlu dizi üretimi.'
      }
    }
  },
  {
    key: 'pro/tool-base-and-svd-calibration',
    domain: 'kinematics-cam',
    tier: 'pro',
    codeBefore: '; 4+ measured base points with real mechanical measurement noise',
    codeAfter: 'BASE_DATA[2] = {X 1200.04,Y 349.98,Z 510.02,A 0.01,B -0.02,C 0.00}\n; Residual RMS error: 0.084 mm',
    i18n: {
      en: {
        title: 'Tool & Base Frame Overview + N-Point SVD Kabsch Calibration [PRO]',
        summary: 'Lists every non-zero TOOL_DATA and BASE_DATA frame with CSV export, and computes best-fit BASE_DATA frames from N≥3 points via SVD Kabsch.',
        howItWorks: 'krl.toolBaseOverview inspects all frames across $config.dat and local .dat files. krl.calibrateBaseNPointSvd solves rigid 6D alignment using Singular Value Decomposition (Kabsch) and reports exact residual RMS error in mm.',
        useCases: [
          'Achieving high-precision best-fit base calibration from 4–6 CAD reference pins instead of relying on noisy 3-point touch-up.',
          'Auditing all configured cell frames before cell relocation or backup restoration.'
        ],
        beforeText: '3-point touch-up magnifying measurement noise across large fixtures without residual error visibility.',
        afterText: 'Best-fit SVD Kabsch BASE_DATA calibration displaying exact millimeter RMS fit accuracy.'
      },
      ru: {
        title: 'Обзор Tool/Base фреймов и N-точечная калибровка SVD (метод Кабша) [PRO]',
        summary: 'Показывает все заданные TOOL_DATA и BASE_DATA (с экспортом CSV) и вычисляет оптимальный BASE_DATA по N≥3 точкам через SVD с оценкой RMS.',
        howItWorks: 'krl.toolBaseOverview собирает все фреймы проекта в таблицу. krl.calibrateBaseNPointSvd решает задачу жёсткого 6D-совмещения по методу SVD Кабша, минимизируя погрешность по всем измеренным точкам и выводя ошибку RMS (мм).',
        useCases: [
          'Высокоточная привязка крупных деталей/кондукторов по 4–8 реперным точкам вместо чувствительного к шуму метода 3 точек.',
          'Контроль точности калибровки по остаточной ошибке RMSE до запуска сварки или фрезеровки.'
        ],
        beforeText: 'При калибровке по 3 точкам погрешность на первой точке искажает весь большой стол.',
        afterText: 'Оптимальный SVD-расчёт по N точкам с явным отображением точности RMS в миллиметрах.'
      },
      de: {
        title: 'Tool/Base-Übersicht & N-Punkt-SVD-Kabsch-Kalibrierung [PRO]',
        summary: 'Übersicht aller belegten TOOL_DATA/BASE_DATA-Frames inklusive CSV-Export sowie bestmögliche SVD-Kabsch-Einmessung ab N≥3 Punkten.',
        howItWorks: 'krl.toolBaseOverview erfasst alle Frames im Projekt; krl.calibrateBaseNPointSvd löst die 6D-Ausgleichstransformation per Singular Value Decomposition (Kabsch) inkl. Restfehler-RMS in mm.',
        useCases: [
          'Hochgenaue Vorrichtungsvermessung über 4–8 Referenzbohrungen statt anfälliger 3-Punkt-Methode.',
          'Sofortige Qualitätskontrolle der Basisvermessung über den berechneten RMS-Fehler.'
        ],
        beforeText: 'Messfehler bei der klassischen 3-Punkt-Methode pflanzen sich über große Bauteile fort.',
        afterText: 'Ausgeglichener 6D-Base-Frame per SVD-Kabsch mit exakter RMS-Genauigkeitsangabe.'
      },
      es: {
        title: 'Resumen Tool/Base y Calibración N-Puntos SVD Kabsch [PRO]',
        summary: 'Lista todos los marcos TOOL_DATA/BASE_DATA con exportación CSV y calcula bases óptimas desde N≥3 puntos mediante SVD Kabsch.',
        howItWorks: 'krl.toolBaseOverview muestra todos los frames activos; krl.calibrateBaseNPointSvd optimiza la matriz rígida 6D y reporta el error residual RMS en mm.',
        useCases: [
          'Calibración de gran precisión sobre utillajes grandes usando 4–6 pines de referencia.',
          'Evaluar cuantitativamente el error RMS antes de mecanizar o soldar.'
        ],
        beforeText: 'La calibración clásica de 3 puntos amplifica cualquier pequeño error del operario.',
        afterText: 'Base optimizada por mínimos cuadrados SVD con precisión RMS visible en milímetros.'
      },
      it: {
        title: 'Panoramica Tool/Base e Calibrazione N-Punti SVD Kabsch [PRO]',
        summary: 'Elenca tutti i frame TOOL_DATA/BASE_DATA con export CSV e calcola il miglior BASE_DATA da N≥3 punti tramite algoritmo SVD Kabsch.',
        howItWorks: 'krl.toolBaseOverview ispeziona i frame del progetto; krl.calibrateBaseNPointSvd calcola la trasformazione rigida 6D ottimale riportando l\'errore RMS residuo in mm.',
        useCases: [
          'Taratura ad alta precisione su dime estese utilizzando 4–8 punti di riferimento CAD.',
          'Verifica immediata della bontà dell\'allineamento tramite valore RMS.'
        ],
        beforeText: 'L\'allineamento classico a 3 punti amplifica gli errori di misura sulle grandi dimensioni.',
        afterText: 'Frame BASE_DATA ottimizzato SVD con errore residuo RMS misurato.'
      },
      tr: {
        title: 'Tool/Base Genel Bakışı ve N-Nokta SVD Kabsch Kalibrasyonu [PRO]',
        summary: 'Projede tanımlı tüm TOOL_DATA/BASE_DATA çerçevelerini CSV çıkışıyla listeler ve N≥3 noktadan SVD Kabsch ile en iyi Base çerçevesini hesaplar.',
        howItWorks: 'krl.toolBaseOverview tüm frame tanımlarını çıkarır; krl.calibrateBaseNPointSvd çoklu ölçüm noktasından RMS hatalı en uygun 6D BASE_DATA çözümünü üretir.',
        useCases: [
          'Büyük fikstürlerde 3 nokta hatasını azaltmak için 4–8 referans noktasıyla hassas kalibrasyon.',
          'Kaynak veya işleme öncesi kalan milimetrik RMS sapmasını doğrulamak.'
        ],
        beforeText: 'Klasik 3 noktalı yöntemde tek bir ölçüm hatasının tüm fikstürü kaydırması.',
        afterText: 'Milimetre cinsinden RMS hata raporuyla SVD Kabsch Base kalibrasyonu.'
      }
    }
  },
  {
    key: 'pro/production-motion-automation',
    domain: 'motion-splines',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Production Motion Optimization & Safety Sweep [PRO]',
        summary: 'Runs a coordinated industrial audit & transformation pass unifying jerk/approximation blending, speed limits, and safety motion checks.',
        howItWorks: 'krl.productionMotionAutomation analyzes mixed motion segments across the active module, removes conflicting blending parameters (e.g. Vorlaufstopp triggers and micro $APO.CDIS settings), and opens a unified diff preview.',
        useCases: [
          'Smoothing production robot cycle times by eliminating unintended advance-run stops between blended moves.',
          'Preparing high-speed multi-part cycles for long-term mechanical durability on gearboxes.'
        ],
        beforeText: 'Hidden Vorlaufstopp pauses and inconsistent approximation values jerking the arm at corners.',
        afterText: 'Unified production-ready motion optimization presented through safe Diff review.'
      },
      ru: {
        title: 'Комплексная оптимизация производственных движений [PRO]',
        summary: 'Проводит единый аудит и сглаживание траекторий, устраняя скрытые остановки предпросмотра (Vorlaufstopp) и рывки на переходах.',
        howItWorks: 'krl.productionMotionAutomation анализирует связку движений в файле, исправляет конфликты сглаживания ($APO.CDIS/C_DIS) и выдает единый предпросмотр Diff для безопасного применения.',
        useCases: [
          'Сокращение времени цикла за счёт устранения незапланированных остановов Advance Run перед сигналами/подпрограммами.',
          'Снижение ударных нагрузок на редукторы осей при серийной работе линии.'
        ],
        beforeText: 'Микро-остановки на углах и несогласованные уставки сглаживания по ходу программы.',
        afterText: 'Оптимизированная и плавная циклограмма движений через безопасный Diff.'
      },
      de: {
        title: 'Produktions-Bewegungsautomatisierung & Überschliff-Optimierung [PRO]',
        summary: 'Analysiert und glättet Bewegungsabläufe ganzheitlich durch Beseitigung versteckter Vorlaufstopps und inkonsistenter Überschleifparameter.',
        howItWorks: 'krl.productionMotionAutomation prüft den gesamten Bewegungsfluss im Modul, harmonisiert $APO-Parameter und präsentiert alle Verbesserungen im Diff.',
        useCases: [
          'Verkürzung der Taktzeit durch Eliminierung ungewollter Vorlaufstopps.',
          'Schonung von Getrieben und Mechanik im 3-Schicht-Dauerbetrieb.'
        ],
        beforeText: 'Ruckartiges Abbremsen an Überschleifpunkten durch Vorlaufstopp-Konflikte.',
        afterText: 'Durchgängig geglättete Produktionsbahnen mit Diff-Bestätigung.'
      },
      es: {
        title: 'Automatización y Optimización de Movimiento en Producción [PRO]',
        summary: 'Audita y optimiza secuencias completas eliminando paradas ocultas de Advance Run (Vorlaufstopp) y suavizados incoherentes.',
        howItWorks: 'krl.productionMotionAutomation unifica criterios de aproximación ($APO) y presenta el parche completo mediante Diff.',
        useCases: [
          'Reducir tiempos de ciclo suprimiendo paradas invisibles entre desplazamientos.',
          'Disminuir vibraciones mecánicas en células de alta cadencia.'
        ],
        beforeText: 'Frenazos intermedios y tirones por mezcla de parámetros de aproximación.',
        afterText: 'Ciclo de producción fluido revisable antes de guardar mediante Diff.'
      },
      it: {
        title: 'Automazione e Ottimizzazione Movimenti di Produzione [PRO]',
        summary: 'Esegue una revisione coordinata dei movimenti rimuovendo arresti nascosti di Advance Run (Vorlaufstopp) e raccordi incoerenti.',
        howItWorks: 'krl.productionMotionAutomation analizza l\'intera sequenza nel file uniformando l\'approssimazione ($APO) con anteprima Diff.',
        useCases: [
          'Riduzione del tempo ciclo eliminando pause involontarie tra un movimento e l\'altro.',
          'Minore usura meccanica sui riduttori nei cicli continui h24.'
        ],
        beforeText: 'Micro-frenate e strappi agli spigoli per conflitti di approssimazione.',
        afterText: 'Traiettoria di produzione fluida proposta tramite Diff sicuro.'
      },
      tr: {
        title: 'Üretim Hareket Otomasyonu ve Yumuşatma Optimizasyonu [PRO]',
        summary: 'Gizli Advance Run (Vorlaufstopp) duraklamalarını ve tutarsız yaklaşım parametrelerini temizleyerek çevrimi akıcı hale getirir.',
        howItWorks: 'krl.productionMotionAutomation aktif modüldeki hareket akışını inceler, $APO tutarsızlıklarını giderir ve güvenli Diff önizlemesi sunar.',
        useCases: [
          'İstenmeyen dur-kalkları kaldırarak üretim çevrim süresini kısaltmak.',
          'Yüksek tempolu hatlarda redüktör ve mekanik aşınmayı azaltmak.'
        ],
        beforeText: 'Köşelerde fark edilmeyen Vorlaufstopp kaynaklı sarsıntılar.',
        afterText: 'Diff ile onaylanan akıcı ve optimize edilmiş üretim yörüngesi.'
      }
    }
  }
]
