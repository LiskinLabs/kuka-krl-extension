# Punkttabellen-Engine & .DAT-Dateisynchronisierer

Verwaltung von Punktkoordinaten, automatische Datenstruktursynchronisation und kinematische Transformationen.

---

## Übersicht

In KRL verweisen Bewegungsbefehle in `.src`-Dateien auf räumliche Koordinaten (`E6POS`, `POS`, `FRAME`) und Technologieparameter (`FDAT`, `PDAT`, `LDAT`) in `.dat`-Dateien.

Der **Punkttabellen-Engine & Auto-Synchronisierer** (`krl.syncPointsToDat`, `krl.batchShiftPoints`, `krl.mirrorTrajectory`) garantiert vollständige Datenintegrität, findet verwaiste Punkte und berechnet 6D-Transformationen.

---

## Kernfunktionen

* **Automatische .DAT-Punkteabgleichung (`krl.syncPointsToDat`)**: Analysiert Bewegungsbefehle im `.src` und injiziert fehlende Deklarationen in den companion `.dat`.
* **Split-View Punkttabelle**: Gleichzeitige Ansicht von Bewegungsbefehlen und Vektorkoordinaten.
* **Erkennung verwaister Punkte**: Identifiziert nicht genutzte Punkte zur Speicherbereinigung.
* **SVD Kabsch Werkzeug- und Basiskalibrierung**: Präzise Berechnung von `TOOL_DATA` und `BASE_DATA` über Singulärwertzerlegung.
* **6D-Trajektorienspiegelung und Batch-Shift**: Spiegelung von Trajektorien an X/Y/Z-Ebenen und räumliches Verschieben von Punktegruppen.

---

## v1.9.32 Screenshots & Video-Walkthrough

![Point Table Editor with Live FK/IK](/media/v1932/pro/point-table-and-fk-ik/point_table_ui.png)
![SVD Kabsch Base Calibration RMS](/media/v1932/pro/tool-base-and-svd-calibration/svd_rms_result.png)
![Auto-Sync Missing Points to .DAT](/media/v1932/pro/data-integrity-sync/sync_points_to_dat.png)
![3D Frame Calculator](/media/v1932/free/frame-calculator/frame_calculator_ui.png)

<video src="/media/v1932/pro/point-table-and-fk-ik/point_table_editor.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/tool-base-and-svd-calibration/svd_calibration.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Zur vollständigen Befehlsreferenz →](/de/guide/command-reference#suite-pro-point-table-and-fk-ik)
