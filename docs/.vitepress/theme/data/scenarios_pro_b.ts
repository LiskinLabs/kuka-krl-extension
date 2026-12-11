import type { ScenarioDoc } from './scenarios_types'

export const SCENARIOS_PRO_B: ScenarioDoc[] = [
  {
    key: 'pro/kss-migration-and-splines',
    domain: 'motion-splines',
    tier: 'pro',
    codeBefore: 'PTP XHOME Vel=100 % DEFAULT\nLIN XP1 CONT Vel=0.5 m/s CPDAT1\nLIN XP2 Vel=0.5 m/s CPDAT2',
    codeAfter: 'SPTP XHOME WITH $VEL_AXIS[1]=100\nSPLINE\n  SLIN XP1 WITH $VEL.CP=0.5\n  SLIN XP2 WITH $VEL.CP=0.5\nENDSPLINE',
    i18n: {
      en: {
        title: 'KSS 8.6+/8.7 & iiQKA.OS2 Spline Migration & System File Guard (SS9705) [PRO]',
        summary: 'Upgrades legacy PTP/LIN/CIRC programs into modern SPTP/SLIN/SCIRC blocks, enforces SS9705 System File Guard during KSS 8.x -> iiQKA.OS2 9.3 migration, and wraps sections into SPLINE blocks.',
        howItWorks: 'Combines krl.convertLegacyToSpline, krl.insertSplineBlock, and krl.convertToIiqkaFold. Enforces KSS Spline kinematic rules plus the v1.10.3 SS9705 System File Guard (refusing blind overwrite of $machine.dat, STEU/Mada/*, $config.dat, and sps.sub while emitting a structured manual-transfer checklist for ;FOLD USER GLOBALS).',
        useCases: [
          'Modernizing legacy KRC2/KRC4 cells to KSS 8.6+/8.7 or iiQKA.OS2 9.x spline motion architecture.',
          'Wrapping multi-point adhesive/laser trajectories cleanly inside continuous Cartesian SPLINE ... ENDSPLINE blocks.'
        ],
        beforeText: 'Legacy PTP/LIN routines failing migration rules or mixing C_DIS inside Spline blocks.',
        afterText: 'KSS 8.6+/8.7 & iiQKA compliant SPTP/SLIN/SCIRC and SPLINE blocks ready for controller compile.'
      },
      ru: {
        title: 'Миграция на сплайны KSS 8.6+/8.7, iiQKA.OS2 9.3 и System File Guard (SS9705) [PRO]',
        summary: 'Переводит PTP/LIN/CIRC в SPTP/SLIN/SCIRC, защищает системные файлы контроллера по правилам SS9705 при миграции на iiQKA.OS2 9.3 и оборачивает траектории в SPLINE.',
        howItWorks: 'Объединяет krl.convertLegacyToSpline, krl.insertSplineBlock и krl.convertToIiqkaFold. Включает защиту SS9705 System File Guard (блокирует перезапись $machine.dat, STEU/Mada/*, $config.dat, sps.sub и формирует чек-лист ручного переноса ;FOLD USER GLOBALS).',
        useCases: [
          'Модернизация старых программ KRC2/KRC4 при переносе на контроллеры KSS 8.6+/8.7 и iiQKA.OS2.',
          'Объединение сегментов наплавки/склейки в непрерывный блок SPLINE ... ENDSPLINE.'
        ],
        beforeText: 'Устаревшие PTP/LIN не используют плавность сплайн-планировщика и конфликтуют при переносе.',
        afterText: 'Валидные современные SPTP/SLIN/SCIRC и чистые блоки SPLINE.'
      },
      de: {
        title: 'KSS 8.6+/8.7 & iiQKA.OS2 Spline-Migration [PRO]',
        summary: 'Konvertiert klassische PTP/LIN/CIRC-Programme in SPTP/SLIN/SCIRC, migriert Backups auf Ziel-KSS und erzeugt SPLINE-Blöcke.',
        howItWorks: 'Verbindet krl.convertLegacyToSpline, krl.insertSplineBlock und krl.convertToIiqkaFold unter strenger Einhaltung der KSS-Spline-Regeln.',
        useCases: [
          'Modernisierung älterer KRC2-/KRC4-Programme bei Anlagenerneuerung auf KSS 8.7 oder iiQKA.OS2.',
          'Bündelung mehrerer Klebe- oder Schweißbahnsegmente in stetige SPLINE-Blöcke.'
        ],
        beforeText: 'Klassische Fahrbefehle mit veralteter Überschleiflogik und Migrationsfehlern.',
        afterText: 'KSS-konforme moderne Splines (SPTP/SLIN/SCIRC) und saubere SPLINE-Blöcke.'
      },
      es: {
        title: 'Migración a Splines Modernos KSS 8.6+/8.7 e iiQKA.OS2 [PRO]',
        summary: 'Actualiza rutinas heredadas PTP/LIN/CIRC a SPTP/SLIN/SCIRC, migra copias al KSS destino y envuelve segmentos en bloques SPLINE.',
        howItWorks: 'Integra krl.convertLegacyToSpline, krl.insertSplineBlock y krl.convertToIiqkaFold evitando mezclar parámetros incompatibles ($APO.CDIS) en bloques SPLINE.',
        useCases: [
          'Migrar células heredadas KRC2/KRC4 a nuevos controladores KSS 8.7 o iiQKA.OS2.',
          'Agrupar trayectorias continuas de sellado o corte dentro de bloques SPLINE.'
        ],
        beforeText: 'Código antiguo incompatible con planificación Spline y errores de parámetros mezclados.',
        afterText: 'Movimientos SPTP/SLIN/SCIRC validados y bloques SPLINE listos para KSS.'
      },
      it: {
        title: 'Migrazione Spline KSS 8.6+/8.7 e iiQKA.OS2 [PRO]',
        summary: 'Converte programmi PTP/LIN/CIRC in SPTP/SLIN/SCIRC, migra backup alla KSS di destinazione e racchiude sequenze in blocchi SPLINE.',
        howItWorks: 'Unisce krl.convertLegacyToSpline, krl.insertSplineBlock e krl.convertToIiqkaFold prevenendo errori cinematici all\'interno dei blocchi SPLINE.',
        useCases: [
          'Aggiornamento di linee KRC2/KRC4 verso controllori KSS 8.6+/8.7 o iiQKA.OS2.',
          'Conversione di cordoni di sigillatura in traiettorie SPLINE continue.'
        ],
        beforeText: 'Movimenti tradizionali con parametri obsoleti incompatibili con i nuovi controllori.',
        afterText: 'Blocchi SPTP/SLIN/SCIRC e SPLINE conformi a KSS e iiQKA.OS2.'
      },
      tr: {
        title: 'KSS 8.6+/8.7 ve iiQKA.OS2 Spline Geçiş Paketi [PRO]',
        summary: 'Eski PTP/LIN/CIRC komutlarını modern SPTP/SLIN/SCIRC yapısına çevirir, yedekleri hedef KSS sürümüne taşır ve SPLINE blokları oluşturur.',
        howItWorks: 'krl.convertLegacyToSpline, krl.insertSplineBlock ve krl.convertToIiqkaFold komutlarını SPLINE kinematik kurallarına tam uyumla uygular.',
        useCases: [
          'Eski KRC2/KRC4 hatlarını KSS 8.6+/8.7 veya iiQKA.OS2 kontrolörlerine taşımak.',
          'Yapıştırma ve kesim yollarını pürüzsüz SPLINE ... ENDSPLINE bloklarına almak.'
        ],
        beforeText: 'Eski hareket blokları yeni kontrolörlerde uyumluluk hatası verir.',
        afterText: 'Hedef KSS ile uyumlu modern SPTP/SLIN/SCIRC ve SPLINE kod yapısı.'
      }
    }
  },
  {
    key: 'pro/kfd-command-dialog',
    domain: 'motion-splines',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Interactive KFD Option-Package Command Dialog [PRO]',
        summary: 'Presents a searchable KFD catalog to insert GripperTech, SpotTech, ArcTech, and custom SmartPAD option package inline commands.',
        howItWorks: 'krl.openKfdCommandDialog reads workspace .kfd definitions alongside built-in technology packages and inserts parameterized ;FOLD instructions right into the active .src file.',
        useCases: [
          'Inserting vendor SpotTech or GripperTech commands offline without running KUKA WorkVisual.',
          'Testing custom KFD inline-form syntax authored for customer-specific end effectors.'
        ],
        beforeText: 'Recalling obscure KFD fold syntax or booting WorkVisual just to add one gripper fold.',
        afterText: 'Interactive KFD Command Catalog inserting parameterized option-package folds immediately.'
      },
      ru: {
        title: 'Диалог команд технологических пакетов KFD [PRO]',
        summary: 'Интерактивный каталог KFD для вставки Inline-форм GripperTech, SpotTech, ArcTech и пользовательских KFD-пакетов.',
        howItWorks: 'krl.openKfdCommandDialog считывает .kfd-описания проекта и встроенные каталоги опций, генерируя параметризованные ;FOLD-строки прямо в активный .src файл.',
        useCases: [
          'Быстрая вставка команд GripperTech или SpotTech офлайн без запуска WorkVisual.',
          'Отладка и вставка собственных корпоративных KFD-диалогов захвата.'
        ],
        beforeText: 'Необходимость помнить параметры техпакетов наизусть или открывать WorkVisual.',
        afterText: 'Удобный каталог KFD-команд с генерацией готовых Inline-форм.'
      },
      de: {
        title: 'Interaktiver KFD-Technologiepaket-Dialog [PRO]',
        summary: 'Durchsuchbarer KFD-Katalog zum Einfügen von GripperTech-, SpotTech-, ArcTech- und benutzerdefinierten Inline-Befehlen.',
        howItWorks: 'krl.openKfdCommandDialog liest .kfd-Definitionen des Projekts ein und fügt parametrierte Technologiepaket-Folds direkt in die aktive .src-Datei ein.',
        useCases: [
          'Einfügen von GripperTech-/SpotTech-Kommandos offline ohne WorkVisual-Start.',
          'Testen eigener kundenspezifischer KFD-Greiferdialoge.'
        ],
        beforeText: 'Nachschlagen spezieller Technologiepaket-Tags oder Umweg über WorkVisual.',
        afterText: 'KFD-Befehlskatalog mit direkter Erzeugung gültiger Options-Folds.'
      },
      es: {
        title: 'Catálogo Interactivo de Comandos KFD [PRO]',
        summary: 'Catálogo de paquetes tecnológicos GripperTech, SpotTech, ArcTech y archivos .kfd personalizados para insertar bloques inline.',
        howItWorks: 'krl.openKfdCommandDialog analiza los ficheros .kfd del proyecto e inserta instrucciones ;FOLD parametrizadas directamente en el .src.',
        useCases: [
          'Insertar bloques GripperTech o SpotTech offline sin abrir WorkVisual.',
          'Validar formularios KFD personalizados para garras especiales.'
        ],
        beforeText: 'Recordar manualmente la sintaxis interna de cada paquete tecnológico.',
        afterText: 'Inserción guiada desde el catálogo KFD en un clic.'
      },
      it: {
        title: 'Dialogo Interattivo Comandi Pacchetti KFD [PRO]',
        summary: 'Catalogo ricercabile per inserire comandi Inline Form di GripperTech, SpotTech, ArcTech e file .kfd personalizzati.',
        howItWorks: 'krl.openKfdCommandDialog legge i file .kfd del workspace inserendo istruzioni ;FOLD già parametrizzate nel modulo .src attivo.',
        useCases: [
          'Inserire istruzioni GripperTech o SpotTech offline senza avviare WorkVisual.',
          'Verificare e usare moduli KFD aziendali per pinze speciali.'
        ],
        beforeText: 'Memorizzare parametri tecnologici o dover aprire WorkVisual per una singola istruzione.',
        afterText: 'Catalogo interattivo KFD con inserimento diretto di FOLD validi.'
      },
      tr: {
        title: 'Etkileşimli KFD Teknoloji Paketi Komut Diyaloğu [PRO]',
        summary: 'GripperTech, SpotTech, ArcTech ve özel .kfd eklentileri için aranabilir KFD kataloğu ile parametre bazlı ;FOLD komutları ekler.',
        howItWorks: 'krl.openKfdCommandDialog çalışma alanındaki .kfd tanımlarını okuyarak doğrudan aktif .src dosyasına parametreli ;FOLD blokları yerleştirir.',
        useCases: [
          'WorkVisual açmadan çevrimdışı olarak GripperTech veya SpotTech adımları eklemek.',
          'Özel tutucular için yazılan kurumsal KFD formlarını hızlıca kullanmak.'
        ],
        beforeText: 'Teknoloji paketi komut sözdizimini ezberden yazmaya çalışmak.',
        afterText: 'KFD komut kataloğundan doğrudan parametreli Inline Form ekleme.'
      }
    }
  },
  {
    key: 'pro/eki-validator-and-codegen',
    domain: 'protocols-sim',
    tier: 'pro',
    codeBefore: '<ETHERNETKRL>\n  <CONFIGURATION><INTERNAL><IP>192.168.1.50</IP><PORT>54600</PORT></INTERNAL></CONFIGURATION>\n</ETHERNETKRL>',
    codeAfter: 'RET = EKI_Init("CameraSensor")\nRET = EKI_Open("CameraSensor")\nRET = EKI_Send("CameraSensor", SendStr[])\nRET = EKI_GetString("CameraSensor", "Buffer", RxBuf[])',
    i18n: {
      en: {
        title: 'EthernetKRL (EKI) XML Validator & KRL Handler Generator [PRO]',
        summary: 'Validates EKI TCP/UDP XML channel configs against KSS port rules and scaffolds complete EKI_Init / Open / Send / Close handlers.',
        howItWorks: 'krl.validateEkiXml verifies EKI XML schemas, buffer names, types, and port ranges (54600–54615). krl.generateEkiCode scaffolds error-checked KRL communication routines directly matching the XML element tags.',
        useCases: [
          'Integrating vision cameras, barcode scanners, or MES servers with KRC controllers over TCP/UDP XML.',
          'Catching mismatched XML tag names before deploying EKI channels on the factory floor.'
        ],
        beforeText: 'Mismatched XML element paths causing silent EKI_GetString failures during commissioning.',
        afterText: 'Validated EKI XML configs paired with matching, error-handled KRL socket code.'
      },
      ru: {
        title: 'Валидатор XML EthernetKRL (EKI) и генератор KRL-драйвера [PRO]',
        summary: 'Проверяет XML-конфигурации каналов EKI по схеме KUKA и генерирует готовый код EKI_Init / Open / Send / GetString / Close.',
        howItWorks: 'krl.validateEkiXml инспектирует схему EKI XML, буферы, типы и порты (54600–54615). krl.generateEkiCode создаёт синхронизированный KRL-обработчик обмена данными.',
        useCases: [
          'Интеграция камер машинного зрения, сканеров и MES-систем с контроллером по EthernetKRL.',
          'Исключение опечаток в именах XML-тегов до запуска обмена на объекте.'
        ],
        beforeText: 'Несовпадение путей в XML и коде приводит к пустым строкам при EKI_GetString.',
        afterText: 'Проверенная XML-схема и готовый обработчик сокетов EthernetKRL.'
      },
      de: {
        title: 'EthernetKRL (EKI) XML-Validator & KRL-Handler-Generator [PRO]',
        summary: 'Prüft EKI-XML-Kanalkonfigurationen gegen KSS-Regeln und generiert komplette EKI_Init/Open/Send/Close-Routinen.',
        howItWorks: 'krl.validateEkiXml validiert Schema, Puffernamen, Typen und Portbereiche (54600–54615); krl.generateEkiCode erzeugt passenden KRL-Kommunikationscode.',
        useCases: [
          'Anbindung von Vision-Kameras, Scannern oder Leitsystemen per TCP/UDP-XML.',
          'Vermeidung stiller Kommunikationsfehler durch exakt abgeglichene XML-Tag-Pfade.'
        ],
        beforeText: 'Abweichende XML-Tagnamen führen erst im Anlagenbetrieb zu leeren EKI-Antworten.',
        afterText: 'Validiertes EKI-XML und generierter KRL-Kommunikationsbaustein.'
      },
      es: {
        title: 'Validador XML EthernetKRL (EKI) y Generador de Manejador KRL [PRO]',
        summary: 'Valida configuraciones XML de EthernetKRL según reglas KSS y genera rutinas completas EKI_Init / Open / Send / Close.',
        howItWorks: 'krl.validateEkiXml comprueba esquema XML, tipos, buffers y puertos (54600–54615); krl.generateEkiCode genera la lógica KRL coincidente.',
        useCases: [
          'Conectar cámaras de visión, lectores o servidores MES al robot mediante TCP/UDP XML.',
          'Detectar discrepancias de etiquetas XML antes de probar en célula.'
        ],
        beforeText: 'Errores sutiles de nombres XML provocan fallos silenciosos en EKI_GetString.',
        afterText: 'Configuración EKI validada acompañada del código KRL correspondiente.'
      },
      it: {
        title: 'Validatore XML EthernetKRL (EKI) e Generatore Handler KRL [PRO]',
        summary: 'Valida i profili XML EthernetKRL (EKI) e genera routine complete EKI_Init / Open / Send / GetString / Close.',
        howItWorks: 'krl.validateEkiXml verifica schema, buffer, tipi e porte (54600–54615); krl.generateEkiCode genera il codice di comunicazione KRL sincronizzato.',
        useCases: [
          'Integrazione di telecamere di visione, lettori o MES con robot KUKA.',
          'Prevenire discrepanze tra percorsi XML e chiamate KRL in avviamento.'
        ],
        beforeText: 'Tag XML disallineati che bloccano la comunicazione in produzione.',
        afterText: 'Schema EKI verificato e driver KRL generato automaticamente.'
      },
      tr: {
        title: 'EthernetKRL (EKI) XML Doğrulayıcı ve KRL Sürücü Oluşturucu [PRO]',
        summary: 'EKI TCP/UDP XML kanal şemalarını KSS kurallarına göre doğrular ve hazır EKI_Init / Open / Send / Close kodu üretir.',
        howItWorks: 'krl.validateEkiXml XML yapısını, tampon adlarını ve port aralığını (54600–54615) kontrol eder; krl.generateEkiCode buna birebir uyan KRL kodu oluşturur.',
        useCases: [
          'Görüntü işleme kameraları veya MES sunucularını EKI TCP/UDP üzerinden robota bağlamak.',
          'Sahada sessiz iletişim hatalarına yol açan XML etiket uyuşmazlıklarını önlemek.'
        ],
        beforeText: 'XML yol hatalarının ancak gerçek kamera haberleşmesinde fark edilmesi.',
        afterText: 'Doğrulanmış EKI XML ve hazır hata kontrollü KRL iletişim modülü.'
      }
    }
  },
  {
    key: 'pro/rsi-validator-and-codegen',
    domain: 'protocols-sim',
    tier: 'pro',
    codeBefore: 'RSI_CREATE("RSI_Config.xml")\n; Missing INDX="1..N" validation or 4ms #IPO_FAST setup',
    codeAfter: 'err = RSI_CREATE("SensorBridge.rsi", contId, TRUE)\nerr = RSI_ON(#RELATIVE, #IPO_FAST)\nRSI_MOVECORR()\nerr = RSI_OFF()',
    i18n: {
      en: {
        title: 'KUKA.RSI Real-Time Validator & 4ms/12ms Driver Generator [PRO]',
        summary: 'Validates SensorInterface XML descriptors and generates real-time #IPO_FAST (4ms) / #IPO (12ms) RSI_CREATE/ON/MOVECORR/OFF drivers.',
        howItWorks: 'krl.validateRsiXml checks <ROOT>/<CONFIG>/<IP_NUMBER>/<PORT> tags, data types, and contiguous INDX numbering. krl.generateRsiCode scaffolds Cartesian (#POSCORR) or joint (#AXISCORR) real-time control loops.',
        useCases: [
          'Setting up 250 Hz (#IPO_FAST) optical seam tracking or force-torque closed-loop control.',
          'Connecting ROS 2 kuka_rsi_driver external joint trajectories reliably without XML index gaps.'
        ],
        beforeText: 'Debugging silent RSI timeouts caused by a single skipped INDX attribute in SensorInterface XML.',
        afterText: 'Verified RSI XML descriptors paired with ready-to-compile 4ms/12ms KRL driver code.'
      },
      ru: {
        title: 'Валидатор KUKA.RSI XML и генератор драйвера реального времени (4 мс / 12 мс) [PRO]',
        summary: 'Проверяет схемы SensorInterface/*.xml (непрерывность INDX, порты, типы) и генерирует KRL-цикл RSI_CREATE / RSI_ON / RSI_MOVECORR / RSI_OFF.',
        howItWorks: 'krl.validateRsiXml проверяет структуру XML, типы BOOL/LONG/DOUBLE и последовательность индексов INDX="1..N". krl.generateRsiCode создаёт драйвер под коррекцию #POSCORR (декартова) или #AXISCORR (осевая, например, ROS 2).',
        useCases: [
          'Настройка 4 мс (250 Гц) контура слежения лазерного/силомоментного датчика на шве.',
          'Быстрый старт управления роботом KUKA через ROS 2 (kuka_rsi_driver).'
        ],
        beforeText: 'Отладка таймаутов RSI на пульте из-за пропущенного индекса INDX в XML.',
        afterText: 'Проверенная схема SensorInterface XML и готовый KRL-драйвер 4 мс / 12 мс.'
      },
      de: {
        title: 'KUKA.RSI Echtzeit-Validator & 4ms/12ms-Treiber-Generator [PRO]',
        summary: 'Validiert SensorInterface-XML-Dateien und erzeugt echtzeitfähige #IPO_FAST (4 ms) / #IPO (12 ms) RSI-KRL-Schleifen.',
        howItWorks: 'krl.validateRsiXml prüft XML-Tags, Datentypen und lückenlose INDX-Nummern; krl.generateRsiCode erstellt #POSCORR- oder #AXISCORR-Routinen (z. B. für ROS 2).',
        useCases: [
          'Aufbau hochdynamischer 250-Hz-Nahtverfolgungs- oder Kraft-Momenten-Regelkreise.',
          'Fehlerfreie Konfiguration von ROS-2-kuka_rsi_driver-Schnittstellen.'
        ],
        beforeText: 'Zeitaufwendige Fehlersuche durch kleine Lücken in INDX-Attributen.',
        afterText: 'Geprüfte RSI-XML-Konfiguration samt sofort einsatzbereiter 4ms/12ms-KRL-Routine.'
      },
      es: {
        title: 'Validador KUKA.RSI XML y Generador Tiempo Real 4ms/12ms [PRO]',
        summary: 'Valida esquemas SensorInterface XML y genera controladores RSI_CREATE / ON / MOVECORR / OFF en #IPO_FAST (4ms) o #IPO (12ms).',
        howItWorks: 'krl.validateRsiXml verifica etiquetas, tipos y continuidad de INDX; krl.generateRsiCode crea bucles #POSCORR o #AXISCORR listos para ROS 2 o sensores.',
        useCases: [
          'Implementar seguimiento de junta láser o control fuerza-par a 250 Hz.',
          'Conectar ROS 2 kuka_rsi_driver sin fallos en índices XML.'
        ],
        beforeText: 'Bloqueos RSI en el robot por saltos en la numeración INDX del archivo XML.',
        afterText: 'XML RSI validado junto al controlador KRL de tiempo real.'
      },
      it: {
        title: 'Validatore KUKA.RSI e Generatore Driver Tempo Reale 4ms/12ms [PRO]',
        summary: 'Valida file XML SensorInterface e genera routine real-time RSI_CREATE / RSI_ON / MOVECORR / OFF a 4 ms o 12 ms.',
        howItWorks: 'krl.validateRsiXml controlla schema, tipi e indici INDX continui; krl.generateRsiCode genera driver #POSCORR o #AXISCORR (anche per ROS 2).',
        useCases: [
          'Configurazione di inseguimento giunto o controllo di forza a 250 Hz (#IPO_FAST).',
          'Integrazione rapida con driver ROS 2 kuka_rsi_driver.'
        ],
        beforeText: 'Timeout RSI difficili da diagnosticare causati da errori negli indici XML.',
        afterText: 'Configurazione XML validata e codice KRL di controllo real-time pronto.'
      },
      tr: {
        title: 'KUKA.RSI Gerçek Zamanlı Doğrulayıcı ve 4ms/12ms Sürücü Oluşturucu [PRO]',
        summary: 'SensorInterface XML dosyalarını doğrular ve 4 ms (#IPO_FAST) / 12 ms (#IPO) RSI_CREATE / ON / MOVECORR / OFF sürücü kodu üretir.',
        howItWorks: 'krl.validateRsiXml XML etiketlerini, veri tiplerini ve kesintisiz INDX sırasını denetler; krl.generateRsiCode #POSCORR veya #AXISCORR döngüsü oluşturur.',
        useCases: [
          '250 Hz lazer dikiş takibi veya kuvvet-tork geri beslemeli taşlama kurmak.',
          'ROS 2 kuka_rsi_driver entegrasyonunu XML hatasız başlatmak.'
        ],
        beforeText: 'XML içindeki küçük bir INDX atlaması yüzünden RSI zaman aşımı hataları yaşamak.',
        afterText: 'Doğrulanmış RSI XML ve kullanıma hazır 4ms/12ms gerçek zamanlı KRL kodu.'
      }
    }
  },
  {
    key: 'pro/fieldbus-topology-wvs',
    domain: 'protocols-sim',
    tier: 'pro',
    i18n: {
      en: {
        title: 'WorkVisual (.wvs / .wvps) Fieldbus Topology Inspector [PRO]',
        summary: 'Parses binary .wvs/.wvps project files directly in memory to inspect KOP option packages, EtherCAT/PROFINET buses, and mapped I/O slices.',
        howItWorks: 'krl.inspectFieldbusTopology opens WorkVisual archives without unpacking them or installing WorkVisual, decoding metadata XML, installed KOP packages, and EtherCAT/Profinet device trees.',
        useCases: [
          'Quickly verifying installed KOP packages and PROFINET/EtherCAT device names inside a customer .wvs project on any laptop (even Linux/macOS or non-WorkVisual machines).',
          'Auditing physical bus slot addresses against KRL $IN/$OUT declarations.'
        ],
        beforeText: 'Booting multi-gigabyte KUKA WorkVisual Windows software just to inspect one fieldbus mapping.',
        afterText: 'Instant in-memory Fieldbus Topology, KOP catalog, and device breakdown inside VS Code.'
      },
      ru: {
        title: 'Инспектор шинной топологии WorkVisual (.wvs / .wvps) [PRO]',
        summary: 'Читает проекты .wvs/.wvps в памяти без установки WorkVisual: показывает KOP-пакеты, шины EtherCAT/PROFINET и карту слотов I/O.',
        howItWorks: 'krl.inspectFieldbusTopology декодирует метаданные WorkVisual, установленные опции (SafeOperation, Profinet, EKI, GripperTech) и дерево полевых шин без распаковки на диск.',
        useCases: [
          'Проверка списка установленных KOP-пакетов и имён PROFINET/EtherCAT устройств на ноутбуке без установленного WorkVisual.',
          'Сверка шинных адресов проекта .wvs с программой контроллера.'
        ],
        beforeText: 'Необходимость ставить и долго запускать WorkVisual только ради просмотра шин и опций.',
        afterText: 'Мгновенная панель топологии .wvs с опциями KOP и картой шины в VS Code.'
      },
      de: {
        title: 'WorkVisual (.wvs / .wvps) Feldbus-Topologie-Inspektor [PRO]',
        summary: 'Analysiert binäre .wvs/.wvps-Projekte im Arbeitsspeicher ohne WorkVisual-Installation: KOP-Pakete, EtherCAT/PROFINET und E/A-Module.',
        howItWorks: 'krl.inspectFieldbusTopology decodiert Metadaten, KOP-Kataloge und Feldbus-Gerätebäume direkt aus dem Archiv.',
        useCases: [
          'Schnelle Prüfung von installierten KOP-Optionen und Profinet-Gerätenamen ohne WorkVisual-Start.',
          'Abgleich von Busadressen im .wvs-Projekt mit den KRL-E/A-Zuordnungen.'
        ],
        beforeText: 'Starten des großen WorkVisual-Programms für eine kurze Topologieprüfung.',
        afterText: 'Direkte Feldbus- und KOP-Übersicht innerhalb von Sekunden in VS Code.'
      },
      es: {
        title: 'Inspector de Topología de Bus WorkVisual (.wvs / .wvps) [PRO]',
        summary: 'Lee archivos .wvs/.wvps en memoria sin necesidad de WorkVisual: paquetes KOP, buses EtherCAT/PROFINET y módulos E/S.',
        howItWorks: 'krl.inspectFieldbusTopology decodifica metadatos, opciones KOP instaladas y dispositivos de campo sin extraer archivos temporales.',
        useCases: [
          'Revisar opciones KOP y nombres PROFINET de un cliente en cualquier portátil sin instalar WorkVisual.',
          'Comprobar direcciones de bus frente a señales $IN/$OUT del programa.'
        ],
        beforeText: 'Instalar y abrir pesado software WorkVisual solo para consultar una topología.',
        afterText: 'Panel inmediato de buses de campo, módulos y KOP dentro de VS Code.'
      },
      it: {
        title: 'Ispettore Topologia Fieldbus WorkVisual (.wvs / .wvps) [PRO]',
        summary: 'Legge progetti .wvs/.wvps in memoria senza avviare WorkVisual: pacchetti KOP, bus EtherCAT/PROFINET e mappature I/O.',
        howItWorks: 'krl.inspectFieldbusTopology estrae metadati XML, pacchetti opzionali e dispositivi di campo direttamente dall\'archivio.',
        useCases: [
          'Verificare rapidamente opzioni KOP e nodi PROFINET/EtherCAT su qualsiasi PC senza WorkVisual.',
          'Controllare la corrispondenza tra indirizzi bus e segnali $IN/$OUT.'
        ],
        beforeText: 'Dover avviare WorkVisual pesante solo per controllare una configurazione di rete.',
        afterText: 'Topologia .wvs completa e catalogo KOP leggibili istantaneamente in VS Code.'
      },
      tr: {
        title: 'WorkVisual (.wvs / .wvps) Saha Veriyolu Topoloji Denetçisi [PRO]',
        summary: 'WorkVisual kurulu olmadan ikili .wvs/.wvps dosyalarını bellekte açarak KOP paketlerini, EtherCAT/PROFINET yapısını ve I/O adreslerini gösterir.',
        howItWorks: 'krl.inspectFieldbusTopology arşivden KOP seçeneklerini, KSS sürümünü ve saha veriyolu düğümlerini diske açmadan okur.',
        useCases: [
          'WorkVisual yüklü olmayan bilgisayarda müşteri .wvs dosyasındaki KOP ve Profinet adlarını incelemek.',
          'Veriyolu modül adreslerini KRL sinyal haritasıyla doğrulamak.'
        ],
        beforeText: 'Sadece veriyolu haritasına bakmak için ağır WorkVisual yazılımını açmak.',
        afterText: 'VS Code içinde saniyeler içinde açılan .wvs topoloji ve KOP paneli.'
      }
    }
  },
  {
    key: 'pro/event-log-inspector',
    domain: 'quick-actions',
    tier: 'pro',
    i18n: {
      en: {
        title: 'KRC Binary Event Log (.evt / KRCDiag) Decoder [PRO]',
        summary: 'Decodes KUKA binary .evt logs and merges workspace KRCDiag histories into a searchable, filterable error timeline.',
        howItWorks: 'krl.openEventLog decodes individual binary KRC .evt files cleanly; krl.openAllEventLogs aggregates workspace/KRCDiag logs into a unified filterable severity table.',
        useCases: [
          'Root-causing overnight robot stops from customer-emailed KRCDiag ZIP logs offline in the office.',
          'Filtering exact timestamps of safety stops and acknowledge events during commissioning.'
        ],
        beforeText: 'Opaque binary .evt blobs unreadable without specialized controller log viewers.',
        afterText: 'Searchable severity-tagged KUKA Event Log table right in VS Code.'
      },
      ru: {
        title: 'Декодер бинарных журналов событий KRC (.evt / KRCDiag) [PRO]',
        summary: 'Декодирует бинарные файлы .evt и сводит журналы KRCDiag в удобную фильтруемую таблицу аварий и сообщений.',
        howItWorks: 'krl.openEventLog открывает отдельный бинарный журнал .evt, а krl.openAllEventLogs объединяет все журналы рабочей области / KRCDiag с поиском и фильтром по критичности (ERROR/WARNING/INFO).',
        useCases: [
          'Разбор причин ночных остановов робота в офисе по присланному заказчиком KRCDiag.',
          'Поиск точного времени срабатывания защитных остановов и квитирования ошибок.'
        ],
        beforeText: 'Бинарные .evt невозможно открыть обычным текстовым редактором.',
        afterText: 'Читаемая таблица событий с временными метками, кодами KSS и быстрой фильтрацией.'
      },
      de: {
        title: 'KRC Binär-Ereignisprotokoll-(.evt / KRCDiag)-Decoder [PRO]',
        summary: 'Decodiert binäre KRC-.evt-Dateien und führt KRCDiag-Logs in eine durchsuchbare Zeitleiste nach Schweregrad zusammen.',
        howItWorks: 'krl.openEventLog dekodiert einzelne .evt-Dateien; krl.openAllEventLogs vereint sämtliche Logs im Projekt/KRCDiag zu einer filterbaren Störungstabelle.',
        useCases: [
          'Offline-Ursachenanalyse nächtlicher Anlagenstillstände anhand eingesandter KRCDiag-Archive.',
          'Gezieltes Filtern nach Sicherheitsstopps und Quittierungen nach Uhrzeit.'
        ],
        beforeText: 'Binäre .evt-Dateien sind im Texteditor nicht lesbar.',
        afterText: 'Durchsuchbare Ereignistabelle mit Zeitstempeln, Meldungscodes und Filter.'
      },
      es: {
        title: 'Decodificador de Logs Binarios KRC (.evt / KRCDiag) [PRO]',
        summary: 'Decodifica archivos binarios .evt de KUKA y agrupa registros KRCDiag en una tabla filtrable por severidad y texto.',
        howItWorks: 'krl.openEventLog abre un .evt concreto y krl.openAllEventLogs consolida todos los registros del proyecto/KRCDiag.',
        useCases: [
          'Investigar paradas nocturnas en oficina a partir de un KRCDiag enviado por el cliente.',
          'Localizar marcas horarias exactas de paros de seguridad y alarmas.'
        ],
        beforeText: 'Archivos binarios .evt ilegibles sin visor específico de controlador.',
        afterText: 'Tabla cronológica limpia con filtros por gravedad, módulo y búsqueda.'
      },
      it: {
        title: 'Decodificatore Log Binari KRC (.evt / KRCDiag) [PRO]',
        summary: 'Decodifica i log binari KUKA .evt e unisce gli archivi KRCDiag in una tabella ricercabile e filtrabile.',
        howItWorks: 'krl.openEventLog legge il singolo file .evt; krl.openAllEventLogs aggrega tutti i log presenti in KRCDiag/workspace.',
        useCases: [
          'Analisi offline in ufficio di fermi linea notturni tramite pacchetti KRCDiag.',
          'Filtro rapido per orario ed errori di sicurezza durante la messa in servizio.'
        ],
        beforeText: 'File binari .evt illeggibili con normali editor di testo.',
        afterText: 'Tabella eventi leggibile con severità, timestamp e filtro istantaneo.'
      },
      tr: {
        title: 'KRC İkili Olay Günlüğü (.evt / KRCDiag) Çözücü [PRO]',
        summary: 'İkili KUKA .evt günlüklerini çözer ve çalışma alanı/KRCDiag kayıtlarını aranabilir hata tablosunda birleştirir.',
        howItWorks: 'krl.openEventLog tekil .evt dosyasını çözer; krl.openAllEventLogs tüm KRCDiag günlüklerini önem derecesi ve zaman damgasıyla tablolar.',
        useCases: [
          'Müşteriden gelen KRCDiag arşivinden gece vardiyası duruş nedenlerini ofiste incelemek.',
          'Güvenlik duruşu ve onay zaman damgalarını filtreleyerek izlemek.'
        ],
        beforeText: 'İkili .evt dosyalarının metin editörlerinde okunamaması.',
        afterText: 'Saat, modül ve hata kodlarıyla filtrelenebilir olay günlüğü tablosu.'
      }
    }
  },
  {
    key: 'pro/backup-zip-explorer',
    domain: 'backups-git',
    tier: 'pro',
    i18n: {
      en: {
        title: 'SmartPAD Archive (.zip) Explorer, Completeness Score (PASS/WARN) & Auto-Sync [PRO]',
        summary: 'Inspects KRC/KRCDiag ZIP archives in memory with v1.10.3 Completeness Scoring (0-100 PASS/WARN), mounts them directly as live editable VS Code projects, and syncs edits safely back to ZIP.',
        howItWorks: 'krl.openBackupZipExplorer previews SmartPAD archives with PB14657 completeness scoring (All/Applications/iiQKA Backup/KRCDiag, 0-100 PASS/WARN badge); krl.mountBackupZipAsProject opens the archive directly via krlzip:// with Ctrl+S auto-save; krl.syncAllToBackupZip exports workspace changes back into a clean KRC backup ZIP.',
        useCases: [
          'Editing a customer backup ZIP cleanly without polluting your laptop with extracted folders.',
          'Reviewing $config.dat and KRC/R1 modules straight inside zipped KRCDiag/archive bundles.'
        ],
        beforeText: 'Extracting dozens of SmartPAD ZIP archives onto Desktop and forgetting which folder changed.',
        afterText: 'Zero-unpack archive explorer plus live krlzip:// editing synced back into the .zip.'
      },
      ru: {
        title: 'Обозреватель бэкапов KRC (.zip), скоринг полноты (PASS/WARN) и авто-синхронизация [PRO]',
        summary: 'Открывает архивы KRC/KRCDiag без распаковки, рассчитывает индекс полноты (0-100 PASS/WARN), монтирует ZIP как рабочий проект и экспортирует правки обратно в архив.',
        howItWorks: 'krl.openBackupZipExplorer анализирует структуру архива в памяти с оценкой полноты по PB14657 (PASS / WARN / UNKNOWN и список отсутствующих каталогов); krl.mountBackupZipAsProject монтирует проект по виртуальной схеме; krl.syncAllToBackupZip пакует правки обратно в .zip.',
        useCases: [
          'Правка и аудит бэкапов заказчика без захламления диска десятками распакованных папок.',
          'Подготовка обновлённого бэкапа SmartPAD .zip прямо из рабочей области VS Code.'
        ],
        beforeText: 'Десятки распакованных папок «Backup_Robot1_v2_final» на рабочем столе.',
        afterText: 'Прямая работа с содержимым ZIP-архива в памяти и управляемый Sync обратно в .zip.'
      },
      de: {
        title: 'SmartPAD-Archiv-Explorer (.zip), Live-Mount & Auto-Sync [PRO]',
        summary: 'Durchsucht KRC-/KRCDiag-ZIPs direkt im Speicher, bindet sie editierbar als Projekt ein und schreibt Änderungen sauber ins Archiv zurück.',
        howItWorks: 'krl.openBackupZipExplorer zeigt den Archivbaum ohne Entpacken; krl.mountBackupZipAsProject mountet direkt editierbar; krl.syncAllToBackupZip aktualisiert Ziel-ZIPs konsistent.',
        useCases: [
          'Bearbeiten von Anlagen-Backups ohne verstreute entpackte Temporärordner.',
          'Direktes Prüfen von $config.dat und KRC/R1-Modulen in zugesandten KRCDiag-Archiven.'
        ],
        beforeText: 'Unzählige manuell entpackte Backup-Ordner auf dem Laptop.',
        afterText: 'Entpackungsfreier ZIP-Explorer, virtuelles Projekt-Mounting und direkter Rück-Sync.'
      },
      es: {
        title: 'Explorador de Archivos KRC (.zip), Montaje en Vivo y Sincronización [PRO]',
        summary: 'Inspecciona ZIPs KRC/KRCDiag en memoria, móntalos como proyecto vivo editable y sincroniza los cambios de vuelta al archivo.',
        howItWorks: 'krl.openBackupZipExplorer explora sin descomprimir; krl.mountBackupZipAsProject monta el ZIP en el editor con guardado automático; krl.syncAllToBackupZip actualiza el archivo ZIP.',
        useCases: [
          'Editar copias SmartPAD .zip sin dejar múltiples carpetas extraídas en disco.',
          'Auditar $config.dat y módulos R1 directamente dentro de paquetes KRCDiag.'
        ],
        beforeText: 'Decenas de carpetas descomprimidas y riesgo de editar la copia equivocada.',
        afterText: 'Explorador en memoria y montaje directo editable sobre el propio .zip.'
      },
      it: {
        title: 'Esploratore Backup KRC (.zip), Mount Live e Sync Automatico [PRO]',
        summary: 'Ispeziona archivi KRC/KRCDiag in memoria, montali come progetto modificabile e sincronizza le modifiche nel file ZIP.',
        howItWorks: 'krl.openBackupZipExplorer esplora senza estrarre; krl.mountBackupZipAsProject monta il backup direttamente editabile; krl.syncAllToBackupZip aggiorna lo ZIP.',
        useCases: [
          'Modificare backup SmartPAD senza riempire il PC di cartelle estratte.',
          'Ispezionare moduli R1 e $config.dat dentro archivi KRCDiag ricevuti dai clienti.'
        ],
        beforeText: 'Decine di cartelle di backup decompresse manualmente sul desktop.',
        afterText: 'Navigazione senza estrazione, editing su progetto montato e sync diretto in .zip.'
      },
      tr: {
        title: 'KRC Yedek Arşivi (.zip) Gezgini, Canlı Bağlama ve Otomatik Eşitleme [PRO]',
        summary: 'KRC/KRCDiag ZIP dosyalarını açmadan bellekte inceler, doğrudan düzenlenebilir proje olarak bağlar ve değişiklikleri arşive geri yazar.',
        howItWorks: 'krl.openBackupZipExplorer içeriği diske çıkarmadan gösterir; krl.mountBackupZipAsProject arşivi canlı düzenlenebilir klasör gibi açar; krl.syncAllToBackupZip güncellemeleri ZIP içine aktarır.',
        useCases: [
          'Masaüstünde onlarca geçici yedek klasörü biriktirmeden .zip üzerinde çalışmak.',
          'Müşteriden gelen KRCDiag içindeki $config.dat ve R1 modüllerini anında incelemek.'
        ],
        beforeText: 'Her inceleme için yedek dosyalarını ayrı klasörlere çıkarmak.',
        afterText: 'Çıkarmadan çalışan arşiv gezgini ve Ctrl+S ile arşive geri kayıt.'
      }
    }
  },
  {
    key: 'pro/krc-backup-diff',
    domain: 'backups-git',
    tier: 'pro',
    i18n: {
      en: {
        title: 'KRC Backup Diff & 6-Axis Point Delta Inspector [PRO]',
        summary: 'Compares your active module against any SmartPAD .zip archive and computes exact millimeter & degree coordinate deltas (ΔX..ΔC).',
        howItWorks: 'krl.compareKrcBackup parses companion .src/.dat entries inside a target KRC backup ZIP, isolates real trajectory shifts from controller noise, and highlights ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC changes in a delta table and side-by-side diff.',
        useCases: [
          'Checking exactly which points night-shift operators touched up on the SmartPAD since Friday\'s baseline backup.',
          'Verifying whether a crash/replacement altered fixture coordinates beyond acceptable millimeter tolerances.'
        ],
        beforeText: 'Extracting two giant backups and comparing raw .dat coordinates by hand.',
        afterText: 'Instant 6-axis ΔX/ΔY/ΔZ/ΔA/ΔB/ΔC delta table directly from the .zip archive.'
      },
      ru: {
        title: 'Сравнение с бэкапом KRC (.zip) и калькулятор 6D-дельт точек [PRO]',
        summary: 'Сравнивает текущий файл с эталонным ZIP-архивом SmartPAD и вычисляет точный сдвиг координат E6POS (ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC).',
        howItWorks: 'krl.compareKrcBackup сопоставляет модуль с версией внутри .zip без распаковки, рассчитывает 6D-дельты всех изменённых точек и открывает таблицу отклонений + Diff.',
        useCases: [
          'Выявление точных точек, которые ночная смена подкорректировала с пульта после сдачи линии.',
          'Контроль величины сдвига траектории (на 0.5 мм или на 15 мм!) перед слиянием изменений.'
        ],
        beforeText: 'Распаковка двух архивов и визуальное сравнение строк E6POS в текстовом Diff.',
        afterText: 'Наглядная таблица 6-координатных дельт (ΔX..ΔC) в миллиметрах и градусах.'
      },
      de: {
        title: 'KRC Backup-Diff & 6-Achsen-Punktdelta-Inspektor [PRO]',
        summary: 'Vergleicht aktive Module direkt mit KRC-Backup-.zip-Archiven und berechnet exakte Abweichungen (ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC).',
        howItWorks: 'krl.compareKrcBackup liest Vergleichsstände direkt aus dem .zip-Backup, berechnet 6D-Koordinatendeltas aller verschobenen Punkte und öffnet die Delta-Tabelle samt Diff.',
        useCases: [
          'Kontrolle nach der Nachtschicht, welche Punkte am SmartPAD um wie viele Millimeter nachteacht wurden.',
          'Prüfung vor Freigabe, ob Koordinatenänderungen innerhalb der Prozesstoleranz liegen.'
        ],
        beforeText: 'Entpacken zweier Archive und mühsames Abgleichen langer E6POS-Zahlenreihen.',
        afterText: 'Präzise 6D-Delta-Tabelle (mm / Grad) und direkter Dateivergleich.'
      },
      es: {
        title: 'Diff de Backups KRC e Inspector de Deltas de Puntos 6D [PRO]',
        summary: 'Compara tus archivos actuales frente a un backup SmartPAD .zip y calcula exactamente los desplazamientos ΔX..ΔC.',
        howItWorks: 'krl.compareKrcBackup analiza las versiones dentro del ZIP sin descomprimir, calcula deltas de coordenadas E6POS y abre la tabla comparativa.',
        useCases: [
          'Ver qué puntos fueron retocados en turno de noche y exactamente cuántos milímetros se movieron.',
          'Auditar variaciones tras reajustes mecánicos antes de actualizar el respaldo maestro.'
        ],
        beforeText: 'Extraer dos copias completas y calcular restas de coordenadas manualmente.',
        afterText: 'Tabla de deltas 6D (ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC) directamente desde el .zip.'
      },
      it: {
        title: 'Confronto Backup KRC (.zip) e Ispettore Delta Punti 6D [PRO]',
        summary: 'Confronta i file correnti con un backup SmartPAD .zip calcolando le variazioni esatte ΔX..ΔC su ogni punto.',
        howItWorks: 'krl.compareKrcBackup legge l\'archivio senza estrarlo, isola le modifiche reali delle coordinate e mostra i delta millimetrici e angolari in tabella.',
        useCases: [
          'Verificare esattamente quali punti sono stati ritoccati dagli operatori sullo SmartPAD.',
          'Quantificare gli scostamenti di posizione prima di approvare il nuovo backup.'
        ],
        beforeText: 'Estrazione di due archivi e calcolo manuale delle differenze E6POS.',
        afterText: 'Tabella delta 6D chiara con variazioni ΔX..ΔC direttamente dal file .zip.'
      },
      tr: {
        title: 'KRC Yedek Farkı (Diff) ve 6 Eksenli Nokta Delta Denetçisi [PRO]',
        summary: 'Aktif programı SmartPAD .zip yedeğiyle karşılaştırır ve koordinat kaymalarını (ΔX..ΔC) milimetre ve derece olarak hesaplar.',
        howItWorks: 'krl.compareKrcBackup arşivi açmadan karşılaştırır; değişen tüm E6POS noktalarının 6 boyutlu delta değerlerini ve yan yana kod farkını çıkarır.',
        useCases: [
          'Gece vardiyasında operatörlerin SmartPAD\'den hangi noktayı kaç mm kaydırdığını görmek.',
          'Mekanik müdahale sonrası oluşan koordinat farklarını doğrulamak.'
        ],
        beforeText: 'İki büyük yedeği çıkarıp E6POS koordinatlarını tek tek hesaplamak.',
        afterText: 'Doğrudan .zip içinden ΔX..ΔC delta tablosu ve kod Diff görünümü.'
      }
    }
  },
  {
    key: 'pro/git-graph-and-blame',
    domain: 'backups-git',
    tier: 'pro',
    i18n: {
      en: {
        title: 'KRL Revision Graph, File History & Git Blame Details [PRO]',
        summary: 'Interactive Git branch/commit graph with .DAT point touch-up filters, file history timeline, and rich line-by-line Git Blame inspector.',
        howItWorks: 'krl.viewGitGraph renders a SVG commit-lane graph filterable by .DAT (point touch-ups) or .SRC (logic mods) with click-to-diff/checkout/branch. krl.viewFileHistory and krl.showLineBlameDetails inspect revisions per file and line.',
        useCases: [
          'Tracking whether a plant commit modified robot logic (.SRC) or touched up taught points (.DAT).',
          'Checking full author, date, and parent-commit diff details on any critical safety line.'
        ],
        beforeText: 'Generic Git logs hiding whether a commit altered .DAT points or .SRC logic.',
        afterText: 'KRL-aware SVG Revision Graph with .DAT/.SRC filters, inspector drawer, and Blame details.'
      },
      ru: {
        title: 'Граф ревизий KRL, история файла и детали Git Blame [PRO]',
        summary: 'Визуальный Git-граф с фильтрами «Правки точек (.DAT)» / «Правки логики (.SRC)», историей файла и инспектором авторства строк.',
        howItWorks: 'krl.viewGitGraph рисует SVG-граф веток с фильтрацией по типу изменений (.DAT/.SRC) и встроенным инспектором файлов; krl.viewFileHistory и krl.showLineBlameDetails показывают историю файла и детали автора строки.',
        useCases: [
          'Быстрое разделение истории на корректировки точек (.DAT) и правки алгоритма (.SRC).',
          'Просмотр диффов и чекаут любой ревизии ячейки прямо из интерактивного графа.'
        ],
        beforeText: 'Обычный список git log не показывает, затрагивались ли точки .DAT или логика .SRC.',
        afterText: 'Наглядный SVG-граф коммитов с бейджами .DAT/.SRC/.XML и инспектором.'
      },
      de: {
        title: 'KRL-Revisionsgraph, Dateiverlauf & Git-Blame-Details [PRO]',
        summary: 'Interaktiver Git-Graph mit Filtern für Punkt-Touch-ups (.DAT) vs. Logikänderungen (.SRC) sowie Zeilen-Blame-Inspektor.',
        howItWorks: 'krl.viewGitGraph visualisiert Branches als SVG-Graph inklusive .DAT/.SRC-Filter und Diff-Inspektor; krl.viewFileHistory und krl.showLineBlameDetails zeigen detaillierte Dateiverläufe.',
        useCases: [
          'Sofortige Unterscheidung zwischen reinen Punktanpassungen (.DAT) und Codeänderungen (.SRC).',
          'Nachvollziehen von Autor, Datum und Diff jeder kritischen Zeile.'
        ],
        beforeText: 'Standard-Git-Historien ohne KRL-Unterscheidung nach .DAT- und .SRC-Änderungen.',
        afterText: 'KRL-spezifischer Revisionsgraph mit SVG-Lanes, Datei-Inspektor und Blame-Details.'
      },
      es: {
        title: 'Gráfico de Revisiones KRL, Historial de Archivo y Detalles Blame [PRO]',
        summary: 'Grafo Git interactivo con filtros específicos de retoques .DAT vs lógica .SRC e inspector detallado de cada commit y línea.',
        howItWorks: 'krl.viewGitGraph muestra ramas SVG filtrables por .DAT/.SRC con inspector de archivos y Diff; krl.viewFileHistory y krl.showLineBlameDetails detallan autor y cambios por archivo o línea.',
        useCases: [
          'Distinguir al instante si un commit tocó coordenadas (.DAT) o secuencia (.SRC).',
          'Revisar autoría e historial de modificaciones directamente desde el grafo.'
        ],
        beforeText: 'Historial Git genérico sin distinción clara entre .DAT y .SRC.',
        afterText: 'Grafo SVG de revisiones con insignias .DAT/.SRC e inspector de commit.'
      },
      it: {
        title: 'Grafico Revisioni KRL, Cronologia File e Dettagli Git Blame [PRO]',
        summary: 'Grafo Git interattivo con filtri dedicati tra ritocchi punti (.DAT) e logica (.SRC), più ispettore storico file e riga.',
        howItWorks: 'krl.viewGitGraph renderizza rami SVG filtrabili per .DAT/.SRC con pannello ispezione; krl.viewFileHistory e krl.showLineBlameDetails mostrano revisioni di file e autore per riga.',
        useCases: [
          'Capire subito se un commit riguarda solo punti (.DAT) o modifiche logiche (.SRC).',
          'Verificare autore, data e Diff di ogni revisione con un clic.'
        ],
        beforeText: 'Log Git generici poco leggibili per progetti misti .SRC/.DAT.',
        afterText: 'Grafico revisioni SVG KRL con filtri .DAT/.SRC e pannello dettagli.'
      },
      tr: {
        title: 'KRL Revizyon Grafiği, Dosya Geçmişi ve Git Blame Detayları [PRO]',
        summary: '.DAT nokta düzenlemeleri ile .SRC mantık değişikliklerini ayıran etkileşimli Git grafiği ve satır/dosya geçmişi denetçisi.',
        howItWorks: 'krl.viewGitGraph; .DAT ve .SRC filtreli SVG dal grafiğini açar; krl.viewFileHistory ve krl.showLineBlameDetails dosya ve satır bazlı commit detaylarını gösterir.',
        useCases: [
          'Bir commit\'in sadece nokta (.DAT) mı yoksa program mantığını (.SRC) mı değiştirdiğini hemen görmek.',
          'Kritik güvenlik satırlarının kim tarafından ne zaman değiştiğini denetlemek.'
        ],
        beforeText: 'Klasik git log çıktısında .DAT ve .SRC etkilerini ayırt edememek.',
        afterText: '.DAT/.SRC filtreli SVG revizyon grafiği ve alt commit inceleme çekmecesi.'
      }
    }
  },
  {
    key: 'pro/mcp-bridge-status',
    domain: 'licensing-ai-support',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Local MCP Bridge Status & PRO AI Deep Analysis Endpoints [PRO]',
        summary: 'Runs a token-authenticated local HTTP/MCP bridge empowering AI assistants to execute PRO deep safety audits, CFG extraction, and live telemetry.',
        howItWorks: 'krl.mcp.status displays the local bridge port and sanitized config location (~/...); while authenticated PRO endpoints (/api/v1/safety/deep_audit, /api/v1/control_flow, /api/v1/live/telemetry) run analyzer queries safely for AI IDEs.',
        useCases: [
          'Allowing Claude or Cursor to run deterministic KRL AST safety audits instead of guessing syntax.',
          'Streaming sanitized control-flow graphs and read-only live controller state to AI copilots.'
        ],
        beforeText: 'AI assistants hallucinating KRL variables because they can only read raw text files.',
        afterText: 'Token-secured local MCP bridge returning deterministic PRO AST safety and CFG JSON payloads.'
      },
      ru: {
        title: 'Статус локального моста MCP и PRO API для ИИ (deep_audit / control_flow) [PRO]',
        summary: 'Запускает защищённый токеном локальный мост для ИИ-ассистентов с PRO-инструментами глубокого аудита безопасности, CFG и телеметрии.',
        howItWorks: 'krl.mcp.status (доступна в FREE) показывает порт и путь конфигурации моста (~), а PRO-эндпоинты (/api/v1/safety/deep_audit, /api/v1/control_flow, /api/v1/live/telemetry) отдают ИИ-агентам точные результаты анализатора.',
        useCases: [
          'Подключение ИИ к реальному KRL AST-анализатору, чтобы исключить галлюцинации по переменным и безопасности.',
          'Автоматический аудит больших модулей и получение графа потока управления через Claude/Cursor.'
        ],
        beforeText: 'ИИ видит только сырой текст KRL и не знает о реальных ошибках безопасности и связях.',
        afterText: 'Защищённый локальный мост с реальными JSON-отчётами /deep_audit и /control_flow.'
      },
      de: {
        title: 'Lokaler MCP-Bridge-Status & PRO-KI-Analyse-Endpunkte [PRO]',
        summary: 'Betreibt eine token-gesicherte lokale MCP-Bridge, über die KI-Assistenten echte PRO-Sicherheitsaudits, CFGs und Live-Telemetrie abrufen.',
        howItWorks: 'krl.mcp.status zeigt Port und maskierten Konfigurationspfad (~); PRO-Endpunkte (/api/v1/safety/deep_audit, /control_flow, /live/telemetry) liefern deterministische AST-Ergebnisse an KI-Clients.',
        useCases: [
          'KI-Code-Reviews auf Basis echter KRL-AST-Diagnosen statt bloßer Textheuristik.',
          'Abruf strukturierter Kontrollflussdaten in Claude oder Cursor.'
        ],
        beforeText: 'KI-Assistenten übersehen KUKA-spezifische Sicherheitsregeln im Rohtext.',
        afterText: 'Abgesicherte lokale MCP-Bridge mit echten JSON-Diagnosen des KRL-Analysators.'
      },
      es: {
        title: 'Estado del Puente MCP Local y Endpoints PRO para IA [PRO]',
        summary: 'Ejecuta un puente local protegido por token que permite a asistentes IA lanzar auditorías profundas, flujos CFG y telemetría.',
        howItWorks: 'krl.mcp.status informa puerto y ruta enmascarada (~); los endpoints PRO (/api/v1/safety/deep_audit, /control_flow, /live/telemetry) devuelven análisis reales en JSON.',
        useCases: [
          'Permitir que Claude o Cursor validen código KRL contra el analizador AST real.',
          'Obtener diagramas de flujo y diagnósticos de seguridad directamente en el agente IA.'
        ],
        beforeText: 'La IA solo lee texto plano y alucina límites de variables KSS.',
        afterText: 'Puente MCP local autenticado sirviendo análisis PRO deterministas en JSON.'
      },
      it: {
        title: 'Stato Bridge MCP Locale ed Endpoint PRO per Assistenti AI [PRO]',
        summary: 'Esegue un bridge HTTP/MCP locale protetto da token che abilita audit di sicurezza PRO, grafi CFG e telemetria per agenti AI.',
        howItWorks: 'krl.mcp.status mostra porta e percorso config mascherato (~); gli endpoint PRO (/api/v1/safety/deep_audit, /control_flow, /live/telemetry) forniscono analisi AST deterministiche.',
        useCases: [
          'Far verificare agli assistenti AI il codice KRL usando l\'analizzatore reale anziché ipotesi.',
          'Estrarre flussi di controllo e audit di sicurezza in JSON dentro Claude o Cursor.'
        ],
        beforeText: 'Assistenti AI limitati a file di testo grezzi senza validazione KSS reale.',
        afterText: 'Bridge MCP locale sicuro con risposte JSON verificate da /deep_audit.'
      },
      tr: {
        title: 'Yerel MCP Köprüsü Durumu ve PRO Yapay Zeka Uç Noktaları [PRO]',
        summary: 'Yapay zeka ajanlarının PRO güvenlik denetimi, akış grafiği ve canlı telemetri çağırabilmesi için token korumalı yerel köprü çalıştırır.',
        howItWorks: 'krl.mcp.status köprü portunu ve maskelenmiş ayar yolunu (~) gösterir; PRO uç noktaları (/api/v1/safety/deep_audit, /control_flow, /live/telemetry) ajanlara kesin JSON yanıtları döndürür.',
        useCases: [
          'Claude veya Cursor\'ın KRL kurallarını tahmin etmek yerine gerçek AST analizörünü kullanması.',
          'Karmaşık modüller için derin güvenlik denetimini yapay zeka üzerinden otomatikleştirmek.'
        ],
        beforeText: 'Yapay zekanın yalnızca düz metin okuyarak KRL kurallarını yanlış yorumlaması.',
        afterText: 'Gerçek /deep_audit ve /control_flow JSON çıktıları veren token korumalı MCP köprüsü.'
      }
    }
  },
  {
    key: 'pro/vision-and-plc-export',
    domain: 'kinematics-cam',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Vision Hand-Eye 9-Pose Calibration & PLC Tag Exporter (TIA / TwinCAT / EPLAN) [PRO]',
        summary: 'Generates 9-point Look-At camera calibration sweeps and converts KRL $IN/$OUT dictionaries into Siemens TIA Portal, TwinCAT 3, and EPLAN tag tables.',
        howItWorks: 'krl.generateVisionCalibration builds a 9-pose calibration pyramid (Eye-in-Hand or Eye-to-Hand) with computed ABC Look-At frames. krl.exportPlcTags exports mapped signals directly to Siemens TIA, Beckhoff TwinCAT GVL, and EPLAN formats.',
        useCases: [
          'Commissioning 2D/3D bin-picking cameras without hand-calculating rotation matrices for calibration targets.',
          'Keeping robot $config.dat signals synchronized with PLC engineers in TIA Portal or TwinCAT 3.'
        ],
        beforeText: 'Retyping hundreds of KUKA I/O comments into TIA Portal or teaching camera poses by trial and error.',
        afterText: 'Ready-to-run 9-point KRL vision routine and cross-platform PLC tag export files.'
      },
      ru: {
        title: 'Калибровка зрения (9 поз) и экспорт тегов ПЛК (TIA / TwinCAT / EPLAN) [PRO]',
        summary: 'Создаёт 9-точечную пирамиду калибровки камеры и экспортирует сигналы KRL $IN/$OUT в форматы Siemens TIA Portal, Beckhoff TwinCAT и EPLAN.',
        howItWorks: 'krl.generateVisionCalibration генерирует 9-позиционную программу калибровки (Eye-in-Hand / Eye-to-Hand) с ориентациями Look-At. krl.exportPlcTags выгружает таблицу сигналов в XML/GVL/CSV для ПЛК и САПР.',
        useCases: [
          'Быстрый запуск калибровки 2D/3D-камер технического зрения на роботе без ручной геометрии.',
          'Передача точных таблиц I/O в Siemens TIA Portal, Beckhoff TwinCAT 3 или схемы EPLAN.'
        ],
        beforeText: 'Ручной перенос сотен тегов между роботом и ПЛК и подбор поз калибровки камеры.',
        afterText: 'Готовый KRL-код калибровки камеры и согласованные экспортные файлы для ПЛК.'
      },
      de: {
        title: 'Vision-Hand-Auge-Kalibrierung (9 Posen) & SPS-Tag-Export (TIA / TwinCAT / EPLAN) [PRO]',
        summary: 'Generiert 9-Punkte-Kamerakalibrierprogramme und exportiert KRL-E/A-Signale direkt für TIA Portal, TwinCAT 3 und EPLAN.',
        howItWorks: 'krl.generateVisionCalibration erzeugt eine kalibrierte 9-Posen-Bewegungsfolge; krl.exportPlcTags überführt $IN/$OUT-Listen direkt in Siemens-, Beckhoff- und EPLAN-Importformate.',
        useCases: [
          'Schnelle Inbetriebnahme von 2D/3D-Kamerasystemen ohne manuelle Orientierungsmatrizen.',
          'Fehlerfreie E/A-Synchronisation zwischen Roboterprogrammierer und SPS-Team (TIA / TwinCAT).'
        ],
        beforeText: 'Händisches Abtippen hunderter Signalnamen in TIA Portal oder EPLAN.',
        afterText: 'Sofort einsetzbares 9-Posen-Vision-Modul und abgestimmte SPS-Exportdateien.'
      },
      es: {
        title: 'Calibración Visión 9 Poses y Exportación PLC (TIA / TwinCAT / EPLAN) [PRO]',
        summary: 'Genera rutinas de calibración cámara 9 poses y exporta las señales $IN/$OUT a Siemens TIA Portal, Beckhoff TwinCAT 3 y EPLAN.',
        howItWorks: 'krl.generateVisionCalibration calcula la pirámide Look-At de 9 puntos; krl.exportPlcTags genera archivos de tags listos para importar en el PLC.',
        useCases: [
          'Calibración ágil de cámaras Eye-in-Hand o fijas sin cálculos manuales de rotación.',
          'Mantener sincronizados los mapas de señales entre KUKA y PLC.'
        ],
        beforeText: 'Copiar manualmente centenares de direcciones E/S entre el robot y TIA Portal.',
        afterText: 'Programa de calibración de visión y tablas PLC generados automáticamente.'
      },
      it: {
        title: 'Calibrazione Visione 9 Pose ed Export Tag PLC (TIA / TwinCAT / EPLAN) [PRO]',
        summary: 'Genera sequenze di taratura camera a 9 pose ed esporta la mappa $IN/$OUT verso TIA Portal, Beckhoff TwinCAT e EPLAN.',
        howItWorks: 'krl.generateVisionCalibration crea la piramide a 9 punti con orientamento calcolato; krl.exportPlcTags converte i segnali KRL per ambienti PLC e schemi elettrici.',
        useCases: [
          'Avviamento rapido di sistemi di visione 2D/3D senza calcoli trigonometrici manuali.',
          'Allineamento diretto delle liste I/O tra KUKA e PLC Siemens/Beckhoff.'
        ],
        beforeText: 'Inserimento manuale di centinaia di segnali tra KUKA, TIA Portal ed EPLAN.',
        afterText: 'Modulo KRL di calibrazione a 9 pose e file di scambio PLC pronti.'
      },
      tr: {
        title: '9 Pozlu Kamera Kalibrasyonu ve PLC Etiket Dışa Aktarma (TIA / TwinCAT / EPLAN) [PRO]',
        summary: 'El-Göz 9 nokta kamera kalibrasyon programı üretir ve KRL $IN/$OUT sinyallerini Siemens TIA Portal, TwinCAT 3 ve EPLAN formatına aktarır.',
        howItWorks: 'krl.generateVisionCalibration 9 pozlu Look-At kalibrasyon piramidi üretir; krl.exportPlcTags sinyal listesini PLC/CAD yazılımlarına hazır olarak kaydeder.',
        useCases: [
          '2B/3B kamera sistemlerini matris hesabı yapmadan hızlıca kalibre etmek.',
          'Robot $config.dat sinyallerini PLC tarafındaki TIA/TwinCAT etiketleriyle eşitlemek.'
        ],
        beforeText: 'Yüzlerce I/O sinyalini TIA Portal veya EPLAN\'a tek tek elle girmek.',
        afterText: 'Hazır 9 pozlu kamera kalibrasyon rutini ve PLC dışa aktarım dosyaları.'
      }
    }
  },
  {
    key: 'pro/vkrc-and-vass-suite',
    domain: 'protocols-sim',
    tier: 'pro',
    i18n: {
      en: {
        title: 'VKRC / VASS 26 Industrial Suite, KRC ↔ VKRC Converter & Interlock Diff [PRO]',
        summary: 'Comprehensive automotive VW/VASS toolkit: workspace VASS readiness check, bidirectional KRC↔VKRC dialect converter, interlock comparison, and central VKRC hub.',
        howItWorks: 'Combines 4 automotive commands: krl.vkrcIndustrialSuite, krl.checkVkrcStatus (validates FOLGE/UP/MAKRO/VW_USER/VASS signals), krl.convertKrcVkrc (translates PTP↔VW PTP, Makros, flags/markers), and krl.semanticInterlockDiff (compares Verriegelung / interlock zones).',
        useCases: [
          'Migrating standard KUKA KRC modules to VW Group VKRC4 (VSS 8.x / VASS) syntax or vice versa.',
          'Comparing safety interlock zones (F-flags / Verriegelung E1..E16) across car-body welding cells.'
        ],
        beforeText: 'Manual translation between KRC syntax and VW FOLGE/MAKRO/FB ON dialects causing plant acceptance delays.',
        afterText: 'One-stop VKRC/VASS hub converting dialects and auditing interlock zones cleanly.'
      },
      ru: {
        title: 'Промышленный пакет VKRC / VASS 26: статус, конвертер KRC↔VKRC и Diff блокировок [PRO]',
        summary: 'Набор для автопрома VW/VASS: аудит структуры FOLGE/UP/MAKRO, конвертация диалектов KRC↔VKRC, сравнение зон блокировок и единая панель VKRC.',
        howItWorks: 'Объединяет krl.vkrcIndustrialSuite, krl.checkVkrcStatus (проверка VASS/FOLGE/MAKRO), krl.convertKrcVkrc (перевод стандартного KRL в VW-синтаксис и обратно) и krl.semanticInterlockDiff (семантический diff зон блокировок).',
        useCases: [
          'Конвертация стандартных KRC-программ в стандарт концерна VW / VASS (FOLGE, UP, MAKRO) и обратно.',
          'Сверка зон взаимных блокировок (Verriegelung) между соседними роботами сварочной линии.'
        ],
        beforeText: 'Медленный ручной перенос программ между диалектами KRC и VKRC с риском пропуска блокировок.',
        afterText: 'Готовый комплекс VKRC/VASS с конвертацией и семантическим сравнением блокировок.'
      },
      de: {
        title: 'VKRC / VASS 26 Suite, KRC ↔ VKRC Konverter & Verriegelungs-Diff [PRO]',
        summary: 'Automobil-Werkzeugkasten für VW/VASS: Strukturprüfung (FOLGE/UP/MAKRO), bidirektionaler KRC↔VKRC-Konverter und semantischer Verriegelungs-Diff.',
        howItWorks: 'Vereint krl.vkrcIndustrialSuite, krl.checkVkrcStatus, krl.convertKrcVkrc und krl.semanticInterlockDiff für sichere Karosseriebau-Projekte.',
        useCases: [
          'Umsetzung von Standard-KRC-Programmen auf VW-VKRC/VASS-Richtlinien (FOLGE, MAKRO, FB ON).',
          'Gezielter Abgleich von Verriegelungsbereichen zwischen zwei Projektständen oder Zellen.'
        ],
        beforeText: 'Zeitintensive Handarbeit bei der Dialektumstellung KRC/VKRC und Verriegelungsprüfung.',
        afterText: 'Automatisierte VKRC/VASS-Suite inklusive semantischem Interlock-Diff.'
      },
      es: {
        title: 'Suite Industrial VKRC / VASS 26, Conversor KRC ↔ VKRC y Diff de Enclavamientos [PRO]',
        summary: 'Herramientas específicas de automoción VW/VASS: validación FOLGE/UP/MAKRO, conversión bidireccional KRC↔VKRC y comparación semántica de enclavamientos.',
        howItWorks: 'Integra krl.vkrcIndustrialSuite, krl.checkVkrcStatus, krl.convertKrcVkrc y krl.semanticInterlockDiff para proyectos automotrices.',
        useCases: [
          'Convertir módulos KRC estándar al formato Volkswagen VKRC (FOLGE/MAKRO) y viceversa.',
          'Comparar zonas de interferencia (Verriegelung) entre versiones de célula.'
        ],
        beforeText: 'Traducción manual tediosa entre dialectos KRC y VKRC.',
        afterText: 'Suite unificada VKRC/VASS con conversión rápida y auditoría de zonas.'
      },
      it: {
        title: 'Suite Industriale VKRC / VASS 26, Convertitore KRC ↔ VKRC e Diff Interblocchi [PRO]',
        summary: 'Toolkit automotive VW/VASS: audit FOLGE/UP/MAKRO, conversione bidirezionale KRC↔VKRC e confronto semantico delle zone di interblocco.',
        howItWorks: 'Riunisce krl.vkrcIndustrialSuite, krl.checkVkrcStatus, krl.convertKrcVkrc e krl.semanticInterlockDiff per linee di saldatura e montaggio.',
        useCases: [
          'Tradurre moduli standard KRC nel dialetto VW VKRC / VASS (FOLGE, UP, MAKRO).',
          'Verificare le zone di interferenza tra robot adiacenti prima del collaudo.'
        ],
        beforeText: 'Conversione manuale soggetta ad errori tra sintassi KRC e VKRC.',
        afterText: 'Suite VKRC/VASS completa con conversione e verifica interblocchi.'
      },
      tr: {
        title: 'VKRC / VASS 26 Otomotiv Paketi, KRC ↔ VKRC Dönüştürücü ve Kilit Farkı [PRO]',
        summary: 'VW/VASS standartları için FOLGE/UP/MAKRO denetimi, çift yönlü KRC↔VKRC dönüştürme ve semantik bölge kilitleme karşılaştırması.',
        howItWorks: 'krl.vkrcIndustrialSuite, checkVkrcStatus, convertKrcVkrc ve semanticInterlockDiff komutlarını tek merkezde toplar.',
        useCases: [
          'Standart KRC programlarını otomotiv VW VKRC / VASS yapısına çevirmek.',
          'Kaynak hatlarındaki robotlar arası çarpışma kilit bölgelerini (Verriegelung) karşılaştırmak.'
        ],
        beforeText: 'KRC ve VKRC diyalektleri arasında el ile dönüşüm yaparken hata yapmak.',
        afterText: 'Entegre VKRC/VASS paneli, otomatik dönüştürücü ve kilit denetimi.'
      }
    }
  },
  {
    key: 'pro/workcell-simulator-vcmx',
    domain: 'protocols-sim',
    tier: 'pro',
    i18n: {
      en: {
        title: 'KUKA.Sim / Visual Components (.vcmx) Inspector, Validator & KRL Exporter [PRO]',
        summary: 'Reads .vcmx 3D cell archives in memory, detects & auto-repairs simulation deadlocks (VCMX001–004), and exports simulation paths cleanly to KRL.',
        howItWorks: 'krl.inspectWorkcellLayout parses .vcmx / layout.rsc signals, robots, conveyors, and components. krl.validateWorkcellSimulation audits edge-triggered waits and product leaks with safe auto-repair; krl.exportWorkcellToKrl outputs matching .src + .dat programs.',
        useCases: [
          'Fixing frozen 3D KUKA.Sim conveyor cells caused by IWaitSignalStatement order or dangling signal bugs.',
          'Converting validated 3D simulation motions directly into structured KRL starter code for commissioning.'
        ],
        beforeText: 'Hours spent guessing why a KUKA.Sim layout freezes on cycle 2 without opening internals.',
        afterText: 'Clear VCMX001–004 deadlock diagnostics, 1-click auto-repair, and clean KRL export.'
      },
      ru: {
        title: 'Инспектор симулятора KUKA.Sim (.vcmx), авто-ремонт и экспорт в KRL [PRO]',
        summary: 'Разбирает .vcmx без запуска 3D-среды, находит и исправляет тупики симуляции (VCMX001–004) и генерирует KRL-модули из 3D-логики.',
        howItWorks: 'krl.inspectWorkcellLayout извлекает роботов, конвейеры и сигналы из .vcmx / layout.rsc. krl.validateWorkcellSimulation выявляет гонки (IWaitSignal/TransportOut) и утечки продуктов; krl.exportWorkcellToKrl выгружает готовый код KRL.',
        useCases: [
          'Поиск причины зависания 3D-модели KUKA.Sim на втором такте конвейера без ручного перебора компонентов.',
          'Выгрузка проверенных траекторий симуляции в стартовые .src/.dat файлы для пусконаладки.'
        ],
        beforeText: 'Долгий поиск зависшего сигнала внутри десятков скрытых скриптов модели .vcmx.',
        afterText: 'Точные коды VCMX001–004 с автоисправлением и прямым экспортом траектории в KRL.'
      },
      de: {
        title: 'KUKA.Sim / Visual Components (.vcmx) Inspektor, Validator & KRL-Export [PRO]',
        summary: 'Liest .vcmx-3D-Zellen im Speicher, findet und behebt Simulations-Deadlocks (VCMX001–004) und exportiert Abläufe nach KRL.',
        howItWorks: 'krl.inspectWorkcellLayout liest layout.rsc-Komponenten und Signale; krl.validateWorkcellSimulation prüft Deadlocks und Produktlecks samt Auto-Repair; krl.exportWorkcellToKrl generiert KRL.',
        useCases: [
          'Diagnose blockierender KUKA.Sim-Förderstrecken durch falsch platzierte WaitSignal-Anweisungen.',
          'Übernahme validierter 3D-Simulationspfade als sauber strukturierte KRL-Basismodule.'
        ],
        beforeText: 'Langwierige Fehlersuche in verschachtelten .vcmx-Verhaltensskripten.',
        afterText: 'Strukturierter VCMX-Layout-Überblick, Deadlock-Check und direkter KRL-Export.'
      },
      es: {
        title: 'Inspector KUKA.Sim (.vcmx), Validador de Bloqueos y Exportador KRL [PRO]',
        summary: 'Inspecciona celdas .vcmx en memoria, detecta y repara interbloqueos de simulación (VCMX001–004) y exporta rutinas a KRL.',
        howItWorks: 'krl.inspectWorkcellLayout analiza layout.rsc; krl.validateWorkcellSimulation corrige fallos de sincronización en transportadores y señales; krl.exportWorkcellToKrl genera .src/.dat.',
        useCases: [
          'Resolver celdas 3D KUKA.Sim que se congelan tras el primer ciclo de pieza.',
          'Exportar movimientos de simulación directamente como plantilla KRL limpia.'
        ],
        beforeText: 'Depuración lenta dentro de modelos 3D complejos sin herramientas de auditoría.',
        afterText: 'Diagnóstico VCMX001–004, reparación automática y exportación KRL.'
      },
      it: {
        title: 'Ispettore KUKA.Sim (.vcmx), Validatore Deadlock ed Export KRL [PRO]',
        summary: 'Legge archivi 3D .vcmx in memoria, individua e ripara deadlock di simulazione (VCMX001–004) ed esporta percorsi in KRL.',
        howItWorks: 'krl.inspectWorkcellLayout estrae segnali e componenti da layout.rsc; krl.validateWorkcellSimulation risolve errori su WaitSignal/TransportOut; krl.exportWorkcellToKrl genera moduli KRL.',
        useCases: [
          'Sbloccare simulazioni 3D KUKA.Sim che si fermano dopo il primo pezzo.',
          'Generare rapidamente codice KRL iniziale dalle traiettorie della cella 3D.'
        ],
        beforeText: 'Ricerca manuale di bug di sincronismo dentro componenti 3D.',
        afterText: 'Controllo automatico VCMX001–004, auto-repair e generazione KRL.'
      },
      tr: {
        title: 'KUKA.Sim (.vcmx) Hücre Denetçisi, Simülasyon Doğrulayıcı ve KRL Aktarıcı [PRO]',
        summary: '.vcmx 3B hücre dosyalarını bellekte okur, simülasyon kilitlenmelerini (VCMX001–004) tespit edip onarır ve hareketleri KRL\'ye aktarır.',
        howItWorks: 'krl.inspectWorkcellLayout layout.rsc bileşenlerini listeler; krl.validateWorkcellSimulation WaitSignal/TransportOut kilitlerini otomatik onarır; krl.exportWorkcellToKrl hazır KRL üretir.',
        useCases: [
          'İlk çevrimden sonra donan 3B KUKA.Sim konveyör hatlarının neden kilitlendiğini bulmak.',
          'Doğrulanmış 3B simülasyon yollarını doğrudan KRL başlangıç koduna dönüştürmek.'
        ],
        beforeText: '.vcmx içindeki donma hatalarını saatlerce deneme-yanılma ile aramak.',
        afterText: 'Otomatik VCMX001–004 onarımı ve temiz KRL kod çıktısı.'
      }
    }
  },
  {
    key: 'pro/virtual-controller-run',
    domain: 'live-vrc',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Launch Virtual KRC Controller & One-Click Program Deploy [PRO]',
        summary: 'Launches discovered KUKA OfficeLite / VMware virtual controllers and deploys active .src + .dat modules to the virtual R1 directory.',
        howItWorks: 'krl.launchVirtualController boots the selected virtual machine profile configured in setup, while krl.deployToVirtualController copies validated active .src/.dat pairs straight into the configured krl.virtualController.deployPath with overwrite safeguards.',
        useCases: [
          'Testing newly edited modules immediately inside a local OfficeLite 8.5/8.6 VM.',
          'Deploying updated .src + .dat pairs in one click instead of manually navigating nested C:\\KRC\\Roboter\\KRC\\R1 shares.'
        ],
        beforeText: 'Manually copying modified .src and .dat pairs over VMware shared folders on every edit.',
        afterText: '1-click VM launch and synchronized .src/.dat deploy right from the VS Code sidebar.'
      },
      ru: {
        title: 'Запуск виртуального контроллера KRC и деплой программ [PRO]',
        summary: 'Запускает настроенные образы OfficeLite / VMware и выгружает активную пару .src + .dat в каталог развёртывания виртуального контроллера.',
        howItWorks: 'krl.launchVirtualController открывает выбранную ВМ из списка обнаруженных, а krl.deployToVirtualController копирует активный модуль (.src и .dat) в заданный krl.virtualController.deployPath с защитой от случайной перезаписи.',
        useCases: [
          'Быстрая проверка скомпилированности и логики программы в локальном OfficeLite 8.5/8.6.',
          'Выгрузка правки в общую папку виртуального контроллера без ручного копирования в Проводнике.'
        ],
        beforeText: 'Постоянное перетаскивание файлов мышью в папку KRC/R1 виртуальной машины.',
        afterText: 'Быстрый запуск ВМ и синхронная выгрузка .src/.dat одной кнопкой.'
      },
      de: {
        title: 'Virtuelle KRC-Steuerung starten & Programm-Deploy [PRO]',
        summary: 'Startet eingerichtete OfficeLite-/VMware-Instanzen und überträgt aktive .src/.dat-Paare direkt in den Deploy-Ordner.',
        howItWorks: 'krl.launchVirtualController startet die gewählte VM; krl.deployToVirtualController kopiert aktive .src/.dat-Module sicher in den konfigurierten krl.virtualController.deployPath.',
        useCases: [
          'Sofortiger Test geänderter Module in der lokalen OfficeLite-VM.',
          '1-Klick-Bereitstellung ohne manuelles Kopieren in verschachtelte R1-Freigaben.'
        ],
        beforeText: 'Manuelles Hin- und Herkopieren geänderter Dateien über Explorer-Fenster.',
        afterText: 'Direkter VM-Start und synchronisierter Modul-Deploy aus VS Code.'
      },
      es: {
        title: 'Lanzamiento de Controlador Virtual KRC y Despliegue Rápido [PRO]',
        summary: 'Inicia imágenes configuradas de OfficeLite / VMware y despliega módulos activos .src + .dat con un clic.',
        howItWorks: 'krl.launchVirtualController arranca la VM elegida y krl.deployToVirtualController copia el par activo .src/.dat hacia krl.virtualController.deployPath con confirmación segura.',
        useCases: [
          'Probar cambios al instante dentro de un OfficeLite local.',
          'Evitar copiar archivos manualmente por carpetas compartidas de máquina virtual.'
        ],
        beforeText: 'Copiar manualmente pares .src/.dat al directorio compartido en cada cambio.',
        afterText: 'Arranque rápido de VM y despliegue sincronizado en un clic.'
      },
      it: {
        title: 'Avvio Controllore Virtuale KRC e Deploy Immediato [PRO]',
        summary: 'Avvia le VM OfficeLite / VMware configurate e distribuisce la coppia attiva .src + .dat nella cartella di deploy.',
        howItWorks: 'krl.launchVirtualController avvia la VM selezionata; krl.deployToVirtualController copia i file .src/.dat con controllo di sovrascrittura.',
        useCases: [
          'Test rapido di programmi modificati su OfficeLite locale.',
          'Evitare copie manuali continue nelle cartelle condivise KRC/R1.'
        ],
        beforeText: 'Trascinamento manuale continuo dei file nelle cartelle della macchina virtuale.',
        afterText: 'Avvio VM e distribuzione sincronizzata .src/.dat direttamente da VS Code.'
      },
      tr: {
        title: 'Sanal KRC Kontrolör Başlatma ve Tek Tıkla Dağıtım [PRO]',
        summary: 'Tanımlı OfficeLite / VMware sanal kontrolörlerini başlatır ve aktif .src + .dat modül çiftini hedef R1 klasörüne gönderir.',
        howItWorks: 'krl.launchVirtualController seçilen sanal makineyi açar; krl.deployToVirtualController aktif modülleri üzerine yazma korumasıyla deployPath dizinine kopyalar.',
        useCases: [
          'Düzenlenen programları yerel OfficeLite 8.5/8.6 ortamında anında test etmek.',
          'VM paylaşımlı klasörlerine el ile dosya kopyalamadan hızlı dağıtım yapmak.'
        ],
        beforeText: 'Her değişiklikten sonra .src/.dat dosyalarını elle sanal makine klasörüne taşımak.',
        afterText: 'VS Code üzerinden tek tıkla VM başlatma ve senkronize dosya dağıtımı.'
      }
    }
  },
  {
    key: 'pro/kuka-live-bridge',
    domain: 'live-vrc',
    tier: 'pro',
    i18n: {
      en: {
        title: 'Live KRC Controller Bridge, SCADA Dashboard, SmartPAD Messages & Network Tools [PRO]',
        summary: 'Connects live (read-only) to physical or virtual KRC2/KRC4/KRC5/iiQKA controllers for real-time TCP/axes, I/O matrix, SmartPAD messages, discovery, and hot backups.',
        howItWorks: 'Covers all 8 live controller commands: krl.live.openDashboard, krl.live.openMessages, krl.live.connect, krl.live.disconnect, krl.live.fetchBackup, krl.live.scan (subnet discovery), krl.live.restoreDhcp, and krl.live.changeCredentials. Supports WCF (49002), iiQKA gRPC (443), and KUKAVARPROXY (7000) cleanly.',
        useCases: [
          'Monitoring live $POS_ACT Cartesian TCP, joint positions, $MODE_OP, $OV_PRO, and $IN/$OUT bank states directly in VS Code during debugging.',
          'Pulling a hot controller backup or reading up to 200 live SmartPAD messages without leaving your chair.'
        ],
        beforeText: 'Walking back and forth to the teach pendant to check coordinates, active program lines, or SmartPAD errors.',
        afterText: 'Live read-only SCADA Monitor, SmartPAD Message Viewer, and auto-discovery inside VS Code.'
      },
      ru: {
        title: 'Онлайн-мост к контроллеру KRC: SCADA-панель, сообщения SmartPAD и поиск в сети [PRO]',
        summary: 'Живое read-only подключение к KRC2/KRC4/KRC5/iiQKA: координаты $POS_ACT, оси, I/O, поток сообщений SmartPAD, сканирование сети и горячий бэкап.',
        howItWorks: 'Включает 8 live-команд: krl.live.openDashboard, krl.live.openMessages, krl.live.connect, krl.live.disconnect, krl.live.fetchBackup, krl.live.scan, krl.live.restoreDhcp и krl.live.changeCredentials. Работает по WCF (49002), iiQKA gRPC (443) и KUKAVARPROXY (7000).',
        useCases: [
          'Наблюдение за координатами TCP ($POS_ACT), режимом $MODE_OP, оверрайдом $OV_PRO и сигналами $IN/$OUT при отладке на ячейке.',
          'Просмотр до 200 сообщений SmartPAD и выгрузка онлайн-бэкапа по Ethernet без подхода к пульту.'
        ],
        beforeText: 'Постоянные переходы к физическому SmartPAD для просмотра текущих координат или текста ошибки.',
        afterText: 'Единый read-only SCADA-монитор и окно сообщений SmartPAD прямо на ноутбуке.'
      },
      de: {
        title: 'Live-KRC-Bridge, SCADA-Dashboard, SmartPAD-Meldungen & Netzwerk-Scan [PRO]',
        summary: 'Schreibgeschützte Live-Verbindung zu KRC2/KRC4/KRC5/iiQKA für Echtzeit-TCP/Achsen, E/A-Signale, SmartPAD-Meldungen, Netzwerksuche und Online-Backups.',
        howItWorks: 'Umfasst alle 8 Live-Befehle (openDashboard, openMessages, connect, disconnect, fetchBackup, scan, restoreDhcp, changeCredentials) über WCF (49002), iiQKA gRPC (443) oder KUKAVARPROXY (7000).',
        useCases: [
          'Live-Kontrolle von $POS_ACT, Achspositionen, $OV_PRO und $IN/$OUT-Banken direkt am Engineering-Laptop.',
          'Abruf von bis zu 200 SmartPAD-Meldungen sowie Online-Archivierung über Ethernet.'
        ],
        beforeText: 'Ständiges Nachsehen am SmartPAD bei Fehlersuche oder Signalverfolgung.',
        afterText: 'Live-SCADA-Dashboard, SmartPAD-Meldungsfenster und automatische Steuerungssuche in VS Code.'
      },
      es: {
        title: 'Puente en Vivo KRC, Panel SCADA, Mensajes SmartPAD y Red [PRO]',
        summary: 'Conexión en vivo (solo lectura) con KRC2/KRC4/KRC5/iiQKA para TCP/ejes, matriz E/S, mensajes SmartPAD, descubrimiento de red y backup online.',
        howItWorks: 'Reúne los 8 comandos en vivo (openDashboard, openMessages, connect, disconnect, fetchBackup, scan, restoreDhcp, changeCredentials) sobre WCF, iiQKA gRPC o KUKAVARPROXY.',
        useCases: [
          'Supervisar $POS_ACT, modo operativo, override y señales $IN/$OUT desde el portátil durante pruebas.',
          'Consultar hasta 200 mensajes recientes del SmartPAD o descargar copia en línea sin levantarse al armario.'
        ],
        beforeText: 'Desplazarse al teach pendant cada vez que hay que consultar coordenadas o alarmas.',
        afterText: 'Monitor SCADA read-only y visor de mensajes SmartPAD integrados en VS Code.'
      },
      it: {
        title: 'Bridge Live KRC, Dashboard SCADA, Messaggi SmartPAD e Scansione Rete [PRO]',
        summary: 'Connessione live (solo lettura) a KRC2/KRC4/KRC5/iiQKA per TCP/assi, I/O, messaggi SmartPAD, scansione rete e backup online.',
        howItWorks: 'Integra tutti gli 8 comandi live (openDashboard, openMessages, connect, disconnect, fetchBackup, scan, restoreDhcp, changeCredentials) via WCF (49002), iiQKA gRPC (443) o KUKAVARPROXY (7000).',
        useCases: [
          'Monitoraggio in tempo reale di $POS_ACT, $OV_PRO e segnali $IN/$OUT durante il debug.',
          'Consultazione fino a 200 messaggi SmartPAD ed export backup via Ethernet.'
        ],
        beforeText: 'Controlli ripetuti sullo SmartPAD per leggere coordinate correnti o allarmi.',
        afterText: 'Monitor SCADA live e finestra messaggi SmartPAD direttamente in VS Code.'
      },
      tr: {
        title: 'Canlı KRC Kontrolör Köprüsü, SCADA Paneli, SmartPAD Mesajları ve Ağ Araçları [PRO]',
        summary: 'KRC2/KRC4/KRC5/iiQKA sistemlerine salt okunur canlı bağlantı ile anlık TCP/eksen, I/O matrisi, SmartPAD mesajları, ağ taraması ve çevrimiçi yedekleme sunar.',
        howItWorks: '8 canlı kontrolör komutunu kapsar (openDashboard, openMessages, connect, disconnect, fetchBackup, scan, restoreDhcp, changeCredentials); WCF, iiQKA gRPC ve KUKAVARPROXY destekler.',
        useCases: [
          'Devreye alma sırasında bilgisayar başından ayrılmadan $POS_ACT, $OV_PRO ve $IN/$OUT sinyallerini izlemek.',
          '200 adede kadar güncel SmartPAD mesajını görmek ve ağ üzerinden canlı yedek çekmek.'
        ],
        beforeText: 'Koordinat veya hata mesajı görmek için sürekli robot kumandasına gitmek.',
        afterText: 'VS Code içinde canlı SCADA izleme paneli ve SmartPAD mesaj penceresi.'
      }
    }
  },
  {
    key: 'pro/live-sync-deploy-compile-gate',
    domain: 'live-vrc',
    tier: 'pro',
    codeBefore: '; Manual R1 folder copy over SMB without KOP check, Compile Gate, or rollback snapshot',
    codeAfter: '; [VIRTUAL CONTROLLER 127.0.0.1:5018] KOP PASS · SPOC Locked · SHA-256 Readback PASS · KSS Compile Gate 0 errors',
    i18n: {
      en: {
        title: 'Two-Way Live Sync, Diff-Deploy with SPOC & KSS Compile Gate [PRO]',
        summary: 'Pull controller edits via Diff Review, deploy changed files only with VIRTUAL/PHYSICAL badges, Info.xml KOP checks, SPOC lock, SHA-256 readback, KSS Compile Gate, and 1-click Rollback.',
        howItWorks: 'Combines the three v1.10.3 safe write-path commands: krl.live.syncFromController (canonicalized controller-to-workspace Diff Review), krl.live.deployToController (changed-only upload guarded by #T1/#T2 + drives OFF, KOP inventory verification, SPOC lock, SHA-256 readback, and JSON Deployment Manifest), and krl.live.runCompileGate (baseline-aware R1/Program + R1/System compile check with 1-click SPOC Rollback deploy).',
        useCases: [
          'Pulling field teach-pendant point updates back into VS Code via interactive Accept/Reject diff without overwriting local comments.',
          'Validating KRL edits against the live Virtual Controller (127.0.0.1:5018) KSS Compile Gate and rolling back cleanly in 1 click if a compiler error occurs.'
        ],
        beforeText: 'Blindly copying full R1 folders to the controller, overwriting teammate edits, or discovering INTERNAL compile errors only on the SmartPAD.',
        afterText: 'Changed-only Diff Review, explicit VIRTUAL CONTROLLER badge, KOP/SPOC/SHA-256 verification, KSS Compile Gate PASS, and 1-click SPOC rollback.'
      },
      ru: {
        title: 'Двусторонняя Live-синхронизация, Diff-деплой с SPOC и KSS Compile Gate [PRO]',
        summary: 'Вытягивание правок с контроллера через Diff Review, точечный деплой изменённых файлов с проверкой KOP по Info.xml, захватом SPOC, SHA-256 readback, KSS Compile Gate и откатом в 1 клик.',
        howItWorks: 'Объединяет три команды v1.10.3: krl.live.syncFromController (двусторонний Diff с контроллера в workspace), krl.live.deployToController (загрузка только изменённых файлов с проверкой #T1/#T2 и drives OFF, KOP, SPOC, SHA-256 и записью JSON Deployment Manifest) и krl.live.runCompileGate (проверка компиляции R1/Program и R1/System с кнопкой Rollback deploy).',
        useCases: [
          'Безопасное вытягивание подправленных на пульте точек обратно в VS Code с построчным Accept/Reject.',
          'Проверка правок на локальном виртуальном контроллере (127.0.0.1:5018) через KSS Compile Gate с автоматическим или ручным SPOC-откатом за 1 клик.'
        ],
        beforeText: 'Слепое копирование всей папки R1, риск затереть чужие правки и поиск причины INTERNAL-ошибок вручную на SmartPAD.',
        afterText: 'Точечный Diff перед Sync/Deploy, явный бейдж VIRTUAL CONTROLLER, KOP/SPOC/SHA-256, KSS Compile Gate PASS и откат в 1 клик.'
      },
      de: {
        title: 'Bidirektionaler Live-Sync, Diff-Deploy mit SPOC & KSS Compile Gate [PRO]',
        summary: 'Steuerungsänderungen per Diff Review holen, nur geänderte Dateien mit KOP-Check, SPOC-Sperre, SHA-256-Readback, KSS Compile Gate und 1-Klick-Rollback deployen.',
        howItWorks: 'Vereint krl.live.syncFromController, krl.live.deployToController (mit #T1/#T2 + Antriebe AUS, Info.xml-KOP-Prüfung, SPOC, SHA-256 und JSON-Manifest) sowie krl.live.runCompileGate inklusive 1-Klick-SPOC-Rollback.',
        useCases: [
          'Gezieltes Übernehmen von am smartPAD nachgeteachten Punkten in den VS-Code-Workspace per Diff Review.',
          'Sofortige KSS-Compile-Gate-Prüfung auf dem Virtual Controller (127.0.0.1:5018) mit sicherem 1-Klick-Rollback.'
        ],
        beforeText: 'Komplettes Kopieren von R1-Ordnern ohne Diff, fehlende KOP-Prüfung und manuelle Fehlersuche nach Compile-Abbruch.',
        afterText: 'Änderungsbasiertes Diff-Deploy, VIRTUAL-CONTROLLER-Kennzeichnung, SPOC/SHA-256-Schutz und KSS Compile Gate PASS.'
      },
      es: {
        title: 'Sincronización Bidireccional en Vivo, Diff-Deploy con SPOC y KSS Compile Gate [PRO]',
        summary: 'Extrae cambios del controlador por Diff Review, despliega solo archivos modificados con validación KOP, bloqueo SPOC, lectura SHA-256, KSS Compile Gate y Rollback en 1 clic.',
        howItWorks: 'Integra krl.live.syncFromController, krl.live.deployToController (protegido por #T1/#T2, motores OFF, KOP en Info.xml, SPOC y SHA-256) y krl.live.runCompileGate con botón Rollback deploy.',
        useCases: [
          'Sincronizar puntos ajustados en el SmartPAD hacia VS Code revisando cada línea antes de aplicar.',
          'Validar compilación KSS en el controlador virtual (127.0.0.1:5018) con reversión SPOC instantánea ante errores.'
        ],
        beforeText: 'Copia manual de carpetas R1 completas sin revisión de diferencias ni verificación de compilación.',
        afterText: 'Diff Review previo a Sync/Deploy, distintivo VIRTUAL CONTROLLER, SHA-256 y KSS Compile Gate PASS.'
      },
      it: {
        title: 'Sync Live Bidirezionale, Diff-Deploy con SPOC e KSS Compile Gate [PRO]',
        summary: 'Importa modifiche dal controllore via Diff Review, distribuisci solo i file modificati con verifica KOP, blocco SPOC, readback SHA-256, KSS Compile Gate e Rollback in 1 clic.',
        howItWorks: 'Unisce krl.live.syncFromController, krl.live.deployToController (#T1/#T2, azionamenti OFF, KOP Info.xml, SPOC e SHA-256) e krl.live.runCompileGate con Rollback deploy immediato.',
        useCases: [
          'Recuperare in VS Code i punti corretti sullo SmartPAD tramite Diff Review riga per riga.',
          'Verificare la compilazione KSS sul Virtual Controller (127.0.0.1:5018) con rollback SPOC in 1 clic.'
        ],
        beforeText: 'Copia manuale dell\'intera cartella R1 senza diff né controllo di compilazione o rollback.',
        afterText: 'Diff selettivo, badge VIRTUAL CONTROLLER, protezione SPOC/SHA-256 e KSS Compile Gate PASS.'
      },
      tr: {
        title: 'Çift Yönlü Canlı Eşitleme, SPOC Destekli Diff-Deploy ve KSS Compile Gate [PRO]',
        summary: 'Kontrolör değişikliklerini Diff Review ile alın; KOP kontrolü, SPOC kilidi, SHA-256 doğrulaması, KSS Compile Gate ve tek tıkla Rollback ile yalnızca değişen dosyaları gönderin.',
        howItWorks: 'v1.10.3 kapsamındaki krl.live.syncFromController, krl.live.deployToController (#T1/#T2, sürücüler KAPALI, Info.xml KOP kontrolü, SPOC ve SHA-256) ve krl.live.runCompileGate komutlarını birleştirir.',
        useCases: [
          'SmartPAD üzerinde düzeltilen noktaları yerel yorumları ezmeden Diff Review ile VS Code projesine çekmek.',
          'Sanal kontrolörde (127.0.0.1:5018) KSS Compile Gate doğrulaması yapıp hata halinde tek tıkla SPOC geri alma uygulamak.'
        ],
        beforeText: 'Tüm R1 klasörünü körlemesine kopyalamak ve derleme hatalarını ancak SmartPAD üzerinde görmek.',
        afterText: 'Yalnızca değişen dosyalar için Diff Review, VIRTUAL CONTROLLER etiketi, SHA-256 doğrulaması ve tek tıkla Rollback.'
      }
    }
  }
]
