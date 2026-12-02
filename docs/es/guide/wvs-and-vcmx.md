# Suites WorkVisual (.wvs) y KUKA.Sim (.vcmx)

Inspección de topología de buses WorkVisual y validación de simulaciones 3D sin iniciar entornos CAD pesados.

---

## Descripción general

Permite analizar archivos de proyecto **KUKA WorkVisual** (`.wvs`, `.wvps`) y modelos **KUKA.Sim / Visual Components** (`.vcmx`, `layout.rsc`) directamente en memoria.

* **Topología WorkVisual (`krl.inspectFieldbusTopology`)**: Extrae paquetes KOP, versión de KSS y genera listas de señales para **Siemens TIA Portal**, **Beckhoff TwinCAT 3** y **EPLAN**.
* **Validador de simulación VCMX (`krl.validateWorkcellSimulation`)**: Identifica y soluciona interbloqueos de señales (`VCMX001`–`VCMX004`).
* **Posprocesador (`krl.exportWorkcellToKrl`)**: Convierte procesos de simulación en código KRL `.src` y `.dat`.

---

## Capturas y Vídeos WorkVisual (.wvs) y KUKA.Sim (.vcmx) v1.9.33

![WorkVisual Fieldbus Topology Panel](/media/v1932/pro/fieldbus-topology-wvs/fieldbus_wvs_panel.png)
![Workcell VCMX Layout Inspector](/media/v1932/pro/workcell-simulator-vcmx/workcell_layout_inspector.png)
![VCMX Simulation Audit & Repair](/media/v1932/pro/workcell-simulator-vcmx/workcell_vcmx_audit.png)
![VKRC VASS Industrial Suite](/media/v1932/pro/vkrc-and-vass-suite/vkrc_industrial_panel.png)

<video src="/media/v1932/pro/fieldbus-topology-wvs/fieldbus_topology_wvs.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/workcell-simulator-vcmx/workcell_vcmx_suite.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Ver en la Referencia Completa de Comandos →](/es/guide/command-reference#suite-pro-workcell-simulator-vcmx)
