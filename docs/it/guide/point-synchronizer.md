# Motore Tabella Punti e Sincronizzatore .DAT

Gestione delle coordinate spaziali, sincronizzazione automatica dei file dati e trasformazioni 6D.

---

## Panoramica

In KRL, le istruzioni di movimento nei file `.src` richiedono strutture coordinate (`E6POS`, `POS`, `FRAME`) e parametri (`FDAT`, `PDAT`, `LDAT`) dichiarati nei file `.dat`.

Il **Motore Tabella Punti e Auto-Sincronizzatore** (`krl.syncPointsToDat`, `krl.batchShiftPoints`, `krl.mirrorTrajectory`) garantisce l'integrità dei dati, individua punti orfani e permette la calibrazione cinematica mediante SVD Kabsch.

---

## Screenshot e Video Dimostrativo (v1.10.3)

![Point Table Editor with Live FK/IK](/media/v1103/pro/point-table-and-fk-ik/point_table_ui.png)
![SVD Kabsch Base Calibration RMS](/media/v1103/pro/tool-base-and-svd-calibration/svd_rms_result.png)
![Auto-Sync Missing Points to .DAT](/media/v1103/pro/data-integrity-sync/sync_points_to_dat.png)
![3D Frame Calculator](/media/v1103/free/frame-calculator/frame_calculator_ui.png)

<video src="/media/v1103/pro/point-table-and-fk-ik/point_table_editor.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1103/pro/tool-base-and-svd-calibration/svd_calibration.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Apri nel Riferimento Completo Comandi →](/it/guide/command-reference#suite-pro-point-table-and-fk-ik)
