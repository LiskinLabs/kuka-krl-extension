# KUKA.RSI Echtzeit-Suite und CAM CNC G-Code / SVG Importer

Harte Echtzeit-Sensorkorrektur (4ms IPO-Zyklus) und automatische KRL-Codegenerierung aus CNC- und Vektordateien.

---

## Übersicht

Die **KUKA.RSI Real-Time Suite** (`krl.validateRsiXml`, `krl.generateRsiCode`) automatisiert die Erstellung von RobotSensorInterface-Korrekturschleifen (4 ms / 12 ms), während die **CAM Tooling Suite** CNC-Programme und SVG-Vektoren direkt in KRL umwandelt.

---

## KUKA.RSI (RobotSensorInterface)

* **4ms / 12ms Echtzeit-Korrektur**: Unterstützung für `#IPO_FAST` (4 ms / 250 Hz) und `#IPO` (12 ms / 83 Hz).
* **XML-Schemavalidator (`krl.validateRsiXml`)**: Prüft `SensorInterface/*.xml`-Dateien auf syntaktische und typbezogene Korrektheit.
* **Treiber-Generator (`krl.generateRsiCode`)**: Generiert fertige Module für kartesische (`#POSCORR`) oder Achskorrektur (`#AXISCORR` / ROS 2).

---

## CAM CNC G-Code & SVG-Vektor-Importer (`krl.importGcodeToKrl`)

* **ISO G-Code**: Konvertiert `G0`/`G1`/`G2`/`G3` mit Berechnung räumlicher Zwischenpunkte (`AuxPoint`) und Zuordnung von Vorschubwerten und M-Befehlen.
* **SVG-Vektoren**: Zerlegt Pfade und Kurven mit Bezier-Approximation, setzt Sicherheitsebenen `Z_Safe` und Bearbeitungsebenen `Z_Work`.

---

## Hand-Auge-Kamerakalibrierung (`krl.generateVisionCalibration`)

* **9-Punkt-Pyramide**: Look-At Rotationsmatrix zur Berechnung der KUKA Euler-Winkel (A, B, C) für `Eye-in-Hand` und `Eye-to-Hand`.

---

## v1.9.33 Praxisbeispiele: RSI, EKI, G-Code/SVG, LIN→CIRC & Vision

![KUKA.RSI Real-Time Driver Code](/media/v1932/pro/rsi-validator-and-codegen/rsi_driver_code.png)
![EthernetKRL XML Validator](/media/v1932/pro/eki-validator-and-codegen/eki_xml_check.png)
![LIN to CIRC 3D Arc Fitting](/media/v1932/pro/cam-program-optimization/lin_to_circ_fitting.png)
![9-Pose Vision Hand-Eye Calibration](/media/v1932/pro/vision-and-plc-export/vision_calibration_9pt.png)

<video src="/media/v1932/pro/gcode-svg-import/gcode_svg_to_krl.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/cam-program-optimization/cam_optimization.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Zur vollständigen Befehlsreferenz →](/de/guide/command-reference#suite-pro-cam-program-optimization)
