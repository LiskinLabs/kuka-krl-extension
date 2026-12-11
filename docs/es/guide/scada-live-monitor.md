# Monitor Live Monitor Industrial y Conexión en Tiempo Real

Telemetría en tiempo real y puente de conexión para controladores KUKA KRC2, KRC4 y KRC5.

---

## Descripción general

El **Monitor Monitor en Vivo** (`krl.live.connect`, `krl.live.openDashboard`) establece una conexión Ethernet bidireccional y de alta frecuencia entre VS Code y controladores KUKA reales.

Integra telemetría de planta, retroalimentación de par de los 6 ejes, seguimiento de TCP cartesiano, una matriz de E/S de 4096 pines y subtítulos multilingües de alarmas KSS.

---

## Novedades de 1.9.17

- **Telemetría completa de iiQKA.OS**: frames Tool/Base, enclavamientos de seguridad, par/temperatura/corriente/velocidad por eje, límites software, detalles de PGNO, paquetes KOP instalados y `$V_ROBCOR`.
- **Ventana de mensajes SmartPAD**: el panel muestra los últimos tres mensajes; el historial completo (hasta 200, más recientes primero) se abre en una ventana dedicada con filtros, búsqueda y actualización en vivo (`krl.live.openMessages`).
- **Compile gate del KSS destino**: la tarjeta de iiQKA.OS ejecuta `SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos` y muestra el veredicto real por módulo. KSS 9.3 requiere patrones explícitos `*.src` / `*.dat` (el patrón `*` devuelve `13 INTERNAL: BSCmdNA`).
- **Transportes validados**: WCF 49002 en KSS 8.6.2 (OfficeLite) y KSS 8.7 (KR C5); iiQKA gRPC en KSS 9.2.3 (VRC) y KSS 9.3.4 (KRC5).

---

## Demostración v1.10.3: Monitor en Vivo, SmartPAD y Controlador Virtual

![Live Controller Monitor Dashboard](/media/v1103/pro/kuka-live-bridge/live_dashboard.png)
![Live SmartPAD Messages](/media/v1103/pro/kuka-live-bridge/live_smartpad_messages.png)
![Virtual Controller Status](/media/v1103/free/virtual-controller-setup/virtual_controller_status.png)

<video src="/media/v1103/pro/kuka-live-bridge/kuka_live_bridge.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


## Tutorial v1.10.x: Conexión online, Backup, Deploy y Sincronización bidireccional

Recorrido completo en un controlador virtual **KUKA KR 50 R2500 (`iiQKA.OS 9.3.4` VRC)** directamente desde VS Code:

1. **Conexión online** mediante `KUKA Live Controller Monitor` (`127.0.0.1:5018`) con telemetría en vivo, enclavamientos de seguridad, `SPS.SUB` y mensajes de SmartPAD.
2. **Online Backup** (`2,824` archivos vía `iiQKA_InstanceBackup_gRPC`) y apertura inmediata del proyecto limpio en VS Code.
3. **Editar y `Deploy → Robot`**: protegido por Workspace Trust, diálogo de confirmación (`T1, drives OFF`, mapeo `R1/cell.src → KRC:/R1/cell.src`), verificación **SHA-256** y confirmación **SPOC**.
4. **Editar en el controlador (`iiQKA.UI`)** y usar **`Sync ← Robot`** para revisar los cambios en VS Code mediante una vista Diff interactiva con **Accept / Reject**.

<video src="/media/v1103/pro/live-sync-deploy-compile-gate/live_sync_deploy_compile_gate.mp4" controls playsinline preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>

---

> [Ver en la Referencia Completa de Comandos →](/es/guide/command-reference#suite-pro-kuka-live-bridge)
