# WorkVisual (.wvs) und KUKA.Sim (.vcmx) Suites

Prüfung von WorkVisual-Bustopologien, Feldbus-Signalen und Validierung von 3D-Simulationen ohne CAD-Start.

---

## Übersicht

Inbetriebnahme-Ingenieure arbeiten täglich mit **KUKA WorkVisual** (`.wvs`, `.wvps`) und **KUKA.Sim / Visual Components** (`.vcmx`, `layout.rsc`).

Diese Suites analysieren Projektarchive direkt im Arbeitsspeicher, exportieren SPS-Variablen, reparieren Simulations-Deadlocks und wandeln Simulationen in KRL-Code um.

---

## WorkVisual-Topologie-Inspektor (`krl.inspectFieldbusTopology`)

* **In-Memory-Analyse**: Direktes Auslesen binärer WorkVisual-Projekte im RAM.
* **KOP-Pakete & Steuerung**: Extrahiert KOP-Optionen, KSS-Version und Robotermodelle aus `Solution.MetaData`.
* **Feldbus-Topologie**: Analysiert EtherCAT-Koppler, Virtual I/O und Profinet-Netzwerke.
* **Export für SPS-CAD**: Signaltabellen (`$IN`, `$OUT`) nach **Siemens TIA Portal XML/SDF**, **Beckhoff TwinCAT 3 GVL** und **EPLAN CSV**.

---

## KUKA.Sim & Visual Components (.vcmx)

* **Zellen-Inspektor (`krl.inspectWorkcellLayout`)**: Liest Kinematiken, Signale und Prozesse aus `layout.rsc`.
* **Deadlock- & Race-Validator (`krl.validateWorkcellSimulation`)**: Behebt Deadlocks (`VCMX001`–`VCMX004`) mit Backup-Sicherheit.
* **VCMX-zu-KRL Postprozessor (`krl.exportWorkcellToKrl`)**: Wandelt Simulationsschritte in `.src` und `.dat` Module um.

---

## v1.9.33 WorkVisual (.wvs) & KUKA.Sim (.vcmx) Vorschau

![WorkVisual Fieldbus Topology Panel](/media/v1932/pro/fieldbus-topology-wvs/fieldbus_wvs_panel.png)
![Workcell VCMX Layout Inspector](/media/v1932/pro/workcell-simulator-vcmx/workcell_layout_inspector.png)
![VCMX Simulation Audit & Repair](/media/v1932/pro/workcell-simulator-vcmx/workcell_vcmx_audit.png)
![VKRC VASS Industrial Suite](/media/v1932/pro/vkrc-and-vass-suite/vkrc_industrial_panel.png)

<video src="/media/v1932/pro/fieldbus-topology-wvs/fieldbus_topology_wvs.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/workcell-simulator-vcmx/workcell_vcmx_suite.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Zur vollständigen Befehlsreferenz →](/de/guide/command-reference#suite-pro-workcell-simulator-vcmx)
