# Suite WorkVisual (.wvs) e KUKA.Sim (.vcmx)

Analisi della topologia di bus WorkVisual e validazione di simulazioni 3D senza aprire ambienti CAD complessi.

---

## Panoramica

Consente l'analisi in memoria di progetti **KUKA WorkVisual** (`.wvs`, `.wvps`) e modelli **KUKA.Sim / Visual Components** (`.vcmx`, `layout.rsc`).

* **Topologia WorkVisual (`krl.inspectFieldbusTopology`)**: Estrae pacchetti KOP, versione runtime KSS ed esporta le tabelle di I/O per **Siemens TIA Portal**, **Beckhoff TwinCAT 3** ed **EPLAN**.
* **Validatore simulazione VCMX (`krl.validateWorkcellSimulation`)**: Individua e corregge deadlock di segnale (`VCMX001`–`VCMX004`).
* **Post-processore (`krl.exportWorkcellToKrl`)**: Converte logiche di simulazione in codice KRL `.src` e `.dat`.

---

## Anteprime WorkVisual (.wvs) e KUKA.Sim (.vcmx) v1.9.33

![WorkVisual Fieldbus Topology Panel](/media/v1932/pro/fieldbus-topology-wvs/fieldbus_wvs_panel.png)
![Workcell VCMX Layout Inspector](/media/v1932/pro/workcell-simulator-vcmx/workcell_layout_inspector.png)
![VCMX Simulation Audit & Repair](/media/v1932/pro/workcell-simulator-vcmx/workcell_vcmx_audit.png)
![VKRC VASS Industrial Suite](/media/v1932/pro/vkrc-and-vass-suite/vkrc_industrial_panel.png)

<video src="/media/v1932/pro/fieldbus-topology-wvs/fieldbus_topology_wvs.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/workcell-simulator-vcmx/workcell_vcmx_suite.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Apri nel Riferimento Completo Comandi →](/it/guide/command-reference#suite-pro-workcell-simulator-vcmx)
