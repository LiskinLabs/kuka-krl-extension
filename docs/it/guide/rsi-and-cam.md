# Suite KUKA.RSI in Tempo Reale e Modulo CAM G-Code / SVG

Controllo sensoriale in tempo reale deterministico (ciclo da 4 ms) e conversione automatica di percorsi CNC e vettoriali in KRL.

---

## Panoramica

La suite **KUKA.RSI Real-Time** (`krl.validateRsiXml`, `krl.generateRsiCode`) supporta cicli ad anello chiuso `#IPO_FAST` (4 ms) e `#IPO` (12 ms) per correzione cartesiana (`#POSCORR`) o controllo assi ROS 2 (`#AXISCORR`).

Il modulo **CAM Tooling** (`krl.importGcodeToKrl`, `krl.generateVisionCalibration`, `krl.exportPlcTags`) converte programmi ISO G-Code e contorni SVG in traiettorie KRL pronte per l'officina.

---

## Video e Screenshot v1.9.33: RSI, EKI, G-Code/SVG, LIN→CIRC e Visione

![KUKA.RSI Real-Time Driver Code](/media/v1932/pro/rsi-validator-and-codegen/rsi_driver_code.png)
![EthernetKRL XML Validator](/media/v1932/pro/eki-validator-and-codegen/eki_xml_check.png)
![LIN to CIRC 3D Arc Fitting](/media/v1932/pro/cam-program-optimization/lin_to_circ_fitting.png)
![9-Pose Vision Hand-Eye Calibration](/media/v1932/pro/vision-and-plc-export/vision_calibration_9pt.png)

<video src="/media/v1932/pro/gcode-svg-import/gcode_svg_to_krl.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/cam-program-optimization/cam_optimization.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Apri nel Riferimento Completo Comandi →](/it/guide/command-reference#suite-pro-cam-program-optimization)
