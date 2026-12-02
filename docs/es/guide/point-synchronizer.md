# Motor de Tabla de Puntos y Sincronizador .DAT

Gestión de coordenadas espaciales, sincronización automática de archivos de datos y transformaciones 6D.

---

## Descripción general

En la arquitectura KRL, las instrucciones de movimiento de los archivos `.src` hacen referencia a puntos (`E6POS`, `POS`, `FRAME`) y parámetros (`FDAT`, `PDAT`, `LDAT`) declarados en los archivos `.dat`.

El **Motor de Tabla de Puntos y Autosincronizador** (`krl.syncPointsToDat`, `krl.batchShiftPoints`, `krl.mirrorTrajectory`) garantiza la integridad de los datos, detecta puntos huérfanos y realiza calibraciones cinemáticas mediante SVD Kabsch.

---

## Capturas y Vídeo Demostrativo (v1.9.32)

![Point Table Editor with Live FK/IK](/media/v1932/pro/point-table-and-fk-ik/point_table_ui.png)
![SVD Kabsch Base Calibration RMS](/media/v1932/pro/tool-base-and-svd-calibration/svd_rms_result.png)
![Auto-Sync Missing Points to .DAT](/media/v1932/pro/data-integrity-sync/sync_points_to_dat.png)
![3D Frame Calculator](/media/v1932/free/frame-calculator/frame_calculator_ui.png)

<video src="/media/v1932/pro/point-table-and-fk-ik/point_table_editor.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/tool-base-and-svd-calibration/svd_calibration.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Ver en la Referencia Completa de Comandos →](/es/guide/command-reference#suite-pro-point-table-and-fk-ik)
