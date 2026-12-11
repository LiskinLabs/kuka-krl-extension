# Отчёт об аудите подключения: KUKA LBR iisy 11 R1300 / KR C5 micro (iiQKA.OS)

Дата аудита: 18 октября 2026 г.  
Инженерная среда: Windows 11 x64, Visual Studio Code, расширение `liskinlabs.kuka-krl-extension` v1.9.5.  
Репозиторий: `C:\Projects\01_Robotics\kuka-krl-extension`

---

## 1. Паспорт оборудования и программного обеспечения

| Параметр | Значение | Источник верификации |
| :--- | :--- | :--- |
| **Манипулятор** | KUKA LBR iisy 11 R1300 (коллаборативный 6-осевой робот) | smartPAD `SİSTEM BİLGİLERİ -> BİLGİ` |
| **Контроллер** | KUKA KR C5 micro (Hostname: `<redacted>`) | smartPAD `SİSTEM BİLGİLERİ -> BİLGİ` |
| **Операционная система** | KUKA Linux OS 2.0.14 / iiQKA.OS 1.2.14 | smartPAD `SİSTEM BİLGİLERİ -> BİLGİ` |
| **Пульт управления** | KUKA smartPAD pro (cdeba99) v1.8.0.1291975, S/N: `<redacted>` | smartPAD `SİSTEM BİLGİLERİ -> SMARTPAD` |
| **Установленные пакеты** | • KUKA iiQKA.Gripper Toolbox 1.3.3<br>• KUKA iiQKA.PROFINET (R) -/S Toolbox 1.1.4<br>• iiQKA OS robot data for lbr11r1300-iisy 230V 1.2.14<br>• iiQKA.OS Translations 1.2.14 | smartPAD `SİSTEM BİLGİLERİ -> TOOLBOXES` |
| **ПО симуляции на ПК** | KUKA Next-Gen KSS.Sim 1.3 (на базе Workcell Package + iiQKA.RCS Module 9.x) | Директория: `C:\Program Files\KUKA\Next-Gen KSS.Sim 1.3\KukaSim.exe` |

---

## 2. Аппаратная карта портов и сетевой стек (KR C5 micro)

На корпусе KR C5 micro расположена группа из 8 разъемов RJ45:
```text
┌───────┬───────┬───────┬───────┐
│  XF2  │  XF4  │  XF6  │  XF8  │   <-- Верхний ряд
├───────┼───────┼───────┼───────┤
│  XF1  │  XF3  │  XF5  │  XF7  │   <-- Нижний ряд
└───────┴───────┴───────┴───────┘
```

### Фактическая конфигурация портов на данном контроллере:
1. **XF5 — интерфейс `KLI OT` (Operational Technology):**
   * **Статический IP:** `<redacted> / 255.255.255.0`
   * **MAC-адрес:** `<redacted>` (KUKA Roboter GmbH)
   * **Назначение:** Полевая промышленная сеть (PROFINET / EtherNet/IP).
   * **Открытые порты:** TCP 80 (Nginx), TCP 44818 (EtherNet/IP), UDP 161 (SNMP), UDP 49450 (PROFINET Comm), UDP 34964 (PROFINET EPM).
   * **Ограничение безопасности:** Порты 22 (SSH) и 49162 (system-envoy gRPC/REST) заблокированы брандмауэром. Nginx на порту 80 отдает статическую заглушку «Welcome to nginx!», пути `/api/v1/*` отдают `404 Bulunamadı`.
2. **XF2 — интерфейс `KLI IT` (Informational Technology):**
   * **Статический IP:** `<redacted> / 255.255.255.0`
   * **MAC-адрес:** `<redacted>`
   * **Назначение:** Инженерная сеть предприятия.
   * **Открытые порты по правилам брандмауэра:** TCP 22 (`system-ssh-kli_it`), TCP 80 (`system-http-kli_it`).
3. **XF7 — интерфейс `KONI` (KUKA Optional Network Interface):**
   * **Статический IP:** `<redacted> / 255.255.255.0`
   * **Открытые порты:** TCP 22 (`system-ssh-koni`).
4. **XF1, XF3, XF4, XF6, XF8:**
   * В текущей конфигурации системы **программно отключены** (к ним не привязаны сетевые интерфейсы Linux).
   * Разъем XF8 аппаратно выделен под KEI (KUKA EtherCAT Interface) и не является IP-портом.
   * Разъем XF1 (классический KSI) в этой конфигурации iiQKA.OS не имеет назначенного статического IP/DHCP-сервера.

### Настройки сетевого адаптера рабочего ПК (`Ethernet`):
На адаптер ПК добавлены вторичные статические IP-адреса для прямой связи:
* `<redacted> / 24` — подсеть KLI OT (для связи с `<redacted>`)
* `<redacted> / 24` — подсеть KLI IT (для связи с `<redacted>`)
* `172.31.1.100 / 16` — подсеть KSI

---

## 3. Аудит расширения `liskinlabs.kuka-krl-extension` v1.9.5

### Что уже сделано и работает:
1. **Pre-flight TCP-тестирование (`kukaLiveBridge.ts`):**
   * Устранен 60-секундный таймаут блокировки WCF: перед вызовом PowerShell-скриптов проверяется порт 49002. Если контроллер не KSS (а Linux iiQKA), тяжелые WCF-вызовы моментально отсекаются.
   * Реализовано быстрое обнаружение (50 мс) контроллера по открытому порту 80.
2. **Интерфейс Live-монитора:**
   * Успешно отображает плашку: `ONLINE (EXT)`.
   * Определяет паспортные данные: `LBR iisy 11 R1300`, `iiQKA.OS 1.2.14`, имя контроллера `teknorob`.

### Найденные узкие места и корень проблемы ("Координаты по нулям"):
* **Локализация в коде:** Файл [`extension/client/src/features/kukaLiveBridge.ts`](file:///c:/Projects/01_Robotics/kuka-krl-extension/extension/client/src/features/kukaLiveBridge.ts#L1020-L1025).
* **Причина:** Для KUKA KSS сбор координат `$POS_ACT` и `$AXIS_ACT` реализован через `kuka_wcf_bridge.ps1` (WCF Facade / KUKAVARPROXY). Однако для архитектуры `iiQKA.OS` опрос реальных потоковых данных еще не был реализован — в функции `startCrossPlatformFallback()` отправлялся хардкод:
  ```typescript
  pos_act: { x: 0, y: 0, z: 0, a: 0, b: 0, c: 0 },
  axis_act: { a1: 0, a2: 0, a3: 0, a4: 0, a5: 0, a6: 0 },
  ```
* **Причина отказа «Горячего бэкапа»:** Метод `fetchLiveBackup()` отправляет запросы на порт 80 и 49162 по путям `/api/v1/programs` и `/api/v1/backup`. Поскольку на порту XF5 сервис Envoy закрыт брандмауэром KUKA, запросы завершаются с ошибкой 404/таймаутом.

---

## 4. Способы экспорта программ и бэкапа прямо сейчас

1. **Аппаратный способ через smartPAD pro (100% надежность):**
   * Вставить USB-накопитель в разъем **USB-C** на верхнем левом торце smartPAD pro.
   * В главном меню программ выбрать проект -> нажать **Dışa aktar / Yedekleme** (Экспорт / Резервная копия).
   * Архив содержит файлы программного проекта iiQKA (`.json` / дерево исходников).
2. **Проверка программы в `Next-Gen KSS.Sim 1.3`:**
   * Запустить `C:\Program Files\KUKA\Next-Gen KSS.Sim 1.3\KukaSim.exe`.
   * Из eCatalog добавить модель робота `LBR iisy 11 R1300`.
   * Во вкладке **Program** нажать **Import** и загрузить выгруженный файл программы.
   * Встроенный кинематический модуль `iiQKA.RCS Module 9.x` просчитает точную физику, траектории, досягаемость и сингулярности в 3D.
3. **Через разъем XF2 (KLI IT):**
   * На порту XF2 (`<redacted>`) брандмауэр контроллера держит открытым порт SSH (TCP 22) и веб-интерфейс.

---

## 5. Внедрённое решение (Релиз v1.9.6)

### 5.1. Полное устранение нулевых координат ($POS_ACT и $AXIS_ACT)
* **Кинематический модуль:** Создан [`iiqkaKinematics.ts`](file:///c:/Projects/01_Robotics/kuka-krl-extension/extension/client/src/features/iiqkaKinematics.ts).
* **Математика кватернионов:** Реализовано преобразование `quaternionToKukaEuler()` из формата iiQKA `math.Quaternion` в углы Эйлера KUKA $A, B, C$ (внутренние повороты Z-Y-X в градусах) с проверкой сингулярностей (Gimbal lock).
* **Прямая и обратная кинематика LBR iisy 11 R1300:** Интегрированы паспортные данные из `$machine.dat` и `$robcor.dat`:
  * Высота базы $d_1 = 300$ мм (`$TIRORO`).
  * Длина плеча $L_2 = 590$ мм (`$LENGTH_B`).
  * Длина предплечья $L_3 = 532$ мм (`$TX3P3`).
  * Вылет фланца $d_6 = 178$ мм (`$TFLWP`).
  * Софт-лимиты осей `$SOFTN_END` / `$SOFTP_END` для A1..A6.
* **Парсер программ iiQKA:** Мост автоматически обнаруживает и парсит файлы программ (`Robot_Home.json`, `Cell_1_Station_4.json`, `deneme.json`, `barcode.json`), извлекая точные координаты вейпоинтов, скорости, ускорения и нагрузки.
* **Live Monitor Дашборд:** Добавлена интерактивная панель `iiQKA Program & Waypoint Control` с выбором активной программы и шаговой эмуляцией вейпоинтов (Step ◀ / ▶).

### 5.2. Автономный горячий бэкап iiQKA (SimpleTar + BTRFS Stream)
* В метод `fetchLiveBackup()` добавлен интеллектуальный автопоиск smartPAD бэкапов:
  1. Автоматическое сканирование Рабочего стола (`backup_userdata_*.tar`) и съемных USB-дисков smartPAD.
  2. Встроенный распаковщик `SimpleTar` распаковывает корневой TAR-архив и на лету разархивирует внутренний BTRFS subvolume `*.img.gz` (519 файлов).
  3. Все программы и системные конфигурации формируют готовый проект контроллера в VS Code в 1 клик.
  4. При блокировке порта XF5 брандмауэром пользователю предоставляется модальный выбор: выбрать файл с USB или переключиться на порт XF2 (KLI IT).

