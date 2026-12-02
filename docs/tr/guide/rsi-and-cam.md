# KUKA.RSI Gerçek Zamanlı ve CAM G-Code / SVG İçe Aktarıcı

Katı gerçek zamanlı sensör kontrolü (4 ms IPO döngüsü) ve CNC G-Code / 2D vektörlerden otomatik KRL yörünge üretimi.

---

## Genel Bakış

Lazer kesim, frezeleme, ark kaynağı ve mastik uygulama gibi yüksek hassasiyetli işlemler, harici sensörlerin gerçek zamanlı entegrasyonunu ve CAD sistemlerinden karmaşık eğrilerin aktarılmasını gerektirir.

**KUKA.RSI Real-Time Suite** (`krl.validateRsiXml`, `krl.generateRsiCode`) 4 ms / 12 ms döngülerini otomatikleştirirken, **CAM Tooling Suite** (`krl.importGcodeToKrl`, `krl.generateVisionCalibration`, `krl.exportPlcTags`) CNC ve vektör çizimlerini doğrudan KRL koduna dönüştürür.

---

## KUKA.RSI (RobotSensorInterface) Paketi

* **Katı Gerçek Zamanlı Kontrol**: `#IPO_FAST` (4 ms / 250 Hz) ve `#IPO` (12 ms / 83 Hz) çevrim desteği.
* **XML Şema Doğrulayıcısı (`krl.validateRsiXml`)**: `SensorInterface/*.xml` yapılarını, soket parametrelerini ve veri tiplerini denetleme.
* **Gerçek Zamanlı Sürücü Üreticisi (`krl.generateRsiCode`)**:
  - **Kartezyen Düzeltme (`#POSCORR`)**: Dikiş izleme ve kuvvet-tork sensörleri için.
  - **Eksenel Düzeltme (`#AXISCORR`)**: ROS 2 (`kuka_rsi_driver`) eksen kontrolü için.

---

## CAM CNC G-Code ve SVG Vektör İçe Aktarıcısı (`krl.importGcodeToKrl`)

* **ISO G-Code Dönüştürme**: `G0` → `PTP`, `G1` → `LIN`, `G2`/`G3` dairesel hareketlerini `CIRC` komutuna çevirme ve `I, J` parametrelerinden ara yay noktasını (`XAUX`) hesaplama. İlerleme hızını `$VEL.CP` (m/s) değerine ve M kodlarını (`M3`, `M5`) çıkışlara bağlama.
* **SVG Vektör İçe Aktarma**: `<path>`, `<polyline>`, `<polygon>`, `<circle>` elemanlarını Bezier yaklaşımıyla işleme, güvenli yaklaşma `Z_Safe` ve işleme `Z_Work` düzlemlerini oluşturma.

---

## Görsel El-Göz (Hand-Eye) Kalibrasyon Sihirbazı (`krl.generateVisionCalibration`)

* **9 Pozlu Kalibrasyon Piramidi**: `Eye-in-Hand` ve `Eye-to-Hand` kameralar için dokunma kalibrasyon ızgarası üretir.
* **Euler Açıları Hesaplama**: Kamera optik eksen yönelimini doğrudan KUKA Euler (A, B, C) açılarına dönüştürür.

---

## v1.9.33 Görsel Kanıtlar: RSI, EKI, G-Kodu/SVG, LIN→CIRC ve Kamera

![KUKA.RSI Real-Time Driver Code](/media/v1932/pro/rsi-validator-and-codegen/rsi_driver_code.png)
![EthernetKRL XML Validator](/media/v1932/pro/eki-validator-and-codegen/eki_xml_check.png)
![LIN to CIRC 3D Arc Fitting](/media/v1932/pro/cam-program-optimization/lin_to_circ_fitting.png)
![9-Pose Vision Hand-Eye Calibration](/media/v1932/pro/vision-and-plc-export/vision_calibration_9pt.png)

<video src="/media/v1932/pro/gcode-svg-import/gcode_svg_to_krl.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/cam-program-optimization/cam_optimization.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Tam Komut Başvuru Kılavuzuna Git →](/tr/guide/command-reference#suite-pro-cam-program-optimization)
