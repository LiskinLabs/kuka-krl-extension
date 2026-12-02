# Suite KUKA.RSI en Tiempo Real y Módulo CAM G-Code / SVG

Control en tiempo real estricto (ciclo de 4 ms) e importación de mecanizado CNC y gráficos vectoriales a KRL.

---

## Descripción general

La suite **KUKA.RSI Real-Time** (`krl.validateRsiXml`, `krl.generateRsiCode`) facilita la creación de lazos de corrección `#IPO_FAST` (4 ms) y `#IPO` (12 ms) para corrección cartesiana (`#POSCORR`) o control de ejes ROS 2 (`#AXISCORR`).

El módulo **CAM Tooling** (`krl.importGcodeToKrl`, `krl.generateVisionCalibration`, `krl.exportPlcTags`) convierte código ISO G-Code y curvas SVG en trayectorias KRL listas para producción.

---

## Vídeos y Capturas v1.9.32: RSI, EKI, G-Code/SVG, LIN→CIRC y Visión

![KUKA.RSI Real-Time Driver Code](/media/v1932/pro/rsi-validator-and-codegen/rsi_driver_code.png)
![EthernetKRL XML Validator](/media/v1932/pro/eki-validator-and-codegen/eki_xml_check.png)
![LIN to CIRC 3D Arc Fitting](/media/v1932/pro/cam-program-optimization/lin_to_circ_fitting.png)
![9-Pose Vision Hand-Eye Calibration](/media/v1932/pro/vision-and-plc-export/vision_calibration_9pt.png)

<video src="/media/v1932/pro/gcode-svg-import/gcode_svg_to_krl.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/cam-program-optimization/cam_optimization.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Ver en la Referencia Completa de Comandos →](/es/guide/command-reference#suite-pro-cam-program-optimization)
