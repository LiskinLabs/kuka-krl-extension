<h1 align="center">KRL Engineering Toolkit para Robótica KUKA®</h1>

<p align="center">
  Servidor de lenguaje KRL, análisis estático de seguridad, diff de backups sin descomprimir, inspector WorkVisual (<code>.wvs</code>) y telemetría en vivo en VS Code, Google Antigravity, Cursor y Windsurf.<br />
  Compatible con <b>KR C2, KR C4 y KR C5 (micro / -2)</b> · <code>KSS 5.4–8.7</code> · <code>VSS (VKRC) 8.3–8.7</code> · <code>iiQKA.OS2 9.0–9.4</code> · <b>100% Local en RAM · Cero subidas a la nube</b>
</p>

<p align="center">
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.md">English</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.ru.md">Русский</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.de.md">Deutsch</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.tr.md">Türkçe</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.es.md"><b>Español</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/version-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=VS%20Code%20Marketplace&color=FF6600" alt="VS Code Marketplace" /></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/installs-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=Marketplace%20Installs&color=2563EB" alt="Instalaciones" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/v/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX" alt="Open VSX" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/dt/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX%20Downloads" alt="Descargas Open VSX" /></a>
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/releases"><img src="https://img.shields.io/badge/Release-v1.12.9-FF6600?style=flat-square&logo=visualstudiocode&logoColor=white" alt="Release v1.12.9" /></a>
  <a href="https://secure.software/vscode/packages/liskinlabs/kuka-krl-extension"><img src="https://img.shields.io/badge/Spectra%20Assure-PASSED%20(0%20CVE)-10b981?style=flat-square&logo=shield&logoColor=white" alt="Spectra Assure" /></a>
  <a href="https://liskinlabs.com/"><img src="https://img.shields.io/badge/Fleet%20Audited-4.13M%2B%20LoC-10b981?style=flat-square" alt="4.13M+ líneas" /></a>
  <a href="https://liskinlabs.com/guide/command-reference"><img src="https://img.shields.io/badge/Commands-132%20(51%20Free%20%7C%2081%20Pro)-0EA5E9?style=flat-square" alt="132 comandos" /></a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><b>Instalar desde Marketplace</b></a> ·
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><b>Instalar desde Open VSX</b></a> ·
  <a href="https://liskinlabs.com/es/"><b>Documentación</b></a> ·
  <a href="https://liskinlabs.com/guide/vs-code-for-kuka-krl"><b>Guía: VS Code para KUKA KRL</b></a> ·
  <a href="https://liskinlabs.com/llms.txt"><b>llms.txt (AI Docs)</b></a> ·
  <a href="https://sim.liskinlabs.com/"><b>Simulador 3D</b></a> ·
  <a href="mailto:info@liskinlabs.com"><b>info@liskinlabs.com</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md"><b>Soporte y Air-Gap</b></a>
</p>

> **Prueba Pro automática de 14 días (sin tarjeta):** Al instalar por primera vez, las 77 herramientas Pro se activan automáticamente durante 14 días y luego vuelven al modo gratuito Free Community (`krl.openPricingPlans`). Las facturas fiscales B2B se emiten mediante **Dodo Payments** (Merchant of Record).

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/free/control-center/control_center_teaser.gif" width="780" alt="Centro de Control y Telemetría en Vivo KRL Engineering Toolkit" />
</p>

---

## Fallos habituales detectados antes de subir el código al controlador

| Fallo en célula | Lo que omiten editores genéricos | Respuesta de KRL Engineering Toolkit |
|---|---|---|
| **Falta `BRAKE` antes de `RESUME`** | Llamar a `RESUME` sin `BRAKE` provoca una parada de lectura anticipada (el robot completa el segmento activo en vez de frenar al instante) y dispara `KSS 1584` si falla la pila / `$ADVANCE=0` | El analizador detecta la ausencia de `BRAKE` (o `INTERRUPT WITH BRAKE`) y `Ctrl+.` lo inserta con vista previa Diff |
| **Parada de Advance Run (`$OUT` / `WAIT`)** | Escribir `$OUT` en movimientos `C_DIS` / spline genera un Vorlaufstopp | Señala las líneas conflictivas y sugiere `TRIGGER WHEN DISTANCE=0 DELAY=0 DO $OUT[...] = TRUE` |
| **Deriva de puntos en SmartPAD** | Retoques de `E6POS` entre turnos sin control de diferencias | Monta `.zip` / `.ibz` / `KRCDiag` en memoria (`< 80 ms`) y calcula deltas 6D (`ΔX, ΔY, ΔZ, A, B, C`) en Diff |
| **Desincronización `;FOLD` / `.dat` / KSS** | `;Params` obsoletos, `PDAT.VEL` en KSS 9.x o movimiento en `DRYRUN ... ENDDRYRUN` | Valida `16` perfiles KSS (`5.4–9.4`), `SVEL_CP2`/`PDAT`/`LDAT`, `;FOLD` y prohíbe movimientos dentro de `DRYRUN` |
| **UTF-8 BOM y codificación** | Una codificación incorrecta rompe comentarios y un UTF-8 BOM `\xEF\xBB\xBF` inesperado afecta a destinos ANSI de KSS 8.x | Conserva UTF-8 sin BOM (`iiQKA.OS2`), `CP1251`, `Windows-1252` y `UTF-16LE` sin pérdida de datos |
| **Revisión `.wvs` e I/O sin WorkVisual** | Abrir suites pesadas en Windows solo para ver buses o señales | Abre `.wvs` / `.vcmx` en Windows, macOS y Linux o conecta por puertos oficiales (`49002`, `443`, `4840`, `7000`) |

---

## Base verificada y seguridad

- **Auditado en 108 backups reales**: `4,136,829` líneas de código KRL analizadas en `25.4 s`.
- **Referencia KSS integrada**: `1,072` variables de sistema (`989` KSS 8.7/iiQKA + `83` KSS 5.x), `297` funciones KRL / EKI 6.x / RSI 6.x, `151` estructuras, `131` enums, `1,561` códigos de error KSS (`KSS00001–KSS39999`), `49` perfiles de robot (+ parser dinámico `R(\d+)`) y `132` comandos (`51` Free + `81` Pro).
- **Novedades en v1.12.8**: separación estricta de plataformas (`iiQKA.OS2` gRPC/SPOC vs `KSS Classic / OfficeLite` WCF/SMB) en barra de herramientas, barra de estado, paleta `F1` y 6 idiomas; **botón Guardar / spinner Sincronizando / Guardado deshabilitado en el editor y barra de estado (`Live Save`) + sincronización bidireccional segura Robot ↔ VS Code** (protección de conflictos con Diff, sin borrado automático local); montaje SMB automático en frío (`Z:\R1`, guardia de duplicados en `R1`, decodificación OEM); staging seguro de Restore KSS en 2 pasos (`D:\BackupAll.zip` + SHA-256) y paquete de diagnóstico; KSS Compile Gate y `Live Save` (primero VRC); sistema de diseño unificado con tooltips en 6 idiomas (`krl.ui.hoverTooltipsEnabled`); pestaña **SCADA Health**, **Informe de Ingeniería** (PDF/Word/CSV/MD) y **Referencia de Errores KSS**; eliminados 11 comandos obsoletos (incl. antiguos comandos UI `.vcmx`).
- **Validado en controlador**: `KSS 8.6.2 (OfficeLite)`, `KSS 8.7 (KR C5)`, `iiQKA.OS2 9.2.3 (VRC)` y `iiQKA.OS2 9.3.4 (KR C5)`.
- **Seguridad y Air-Gap**: ReversingLabs Spectra Assure PASSED (`0 CVE`), procesamiento `100%` local en RAM, cero subidas de código y activación offline Ed25519 `.lic`.

---

## Módulos principales

1. **Puente Live e I/O de bus `[PRO]`**: Transporte Node.js nativo para `WCF` (`49002`), `iiQKA.OS2` gRPC (`443`), sonda `OPC UA` (`4840`) y `KUKAVARPROXY` (`7000`) sin WorkVisual ni DLLs externas; autodescubrimiento, Cross-Subnet Scout, credenciales en `SecretStorage` (`krl.live.changeCredentials`), I/O de 4096 pines con filtro `CFG` (`KrcIoSignals.xml`), `UserTexts.kxr`, tendencias SVG Watch, pestaña Health (7 comprobaciones) y Compile Gate.
2. **Auditoría estática, reparación segura y VASS 26 / VKRC `[PRO]`**: `krl.fixAllSafeIssuesInFile` con rollback AST, migración `KSS 5.4–9.4` (`16` perfiles), `DRYRUN ... ENDDRYRUN` (`krl-dryrun-motion`), singularidad de muñeca (`|A5| <= 5°`), `SPS.SUB`, linter **Volkswagen VASS 26 / `VW_USER 101..501`** y limpieza de variables no usadas (`krl.cleanupUnusedVariables`).
3. **Diff sin descomprimir, `.wvs` y `.vcmx` `[PRO]`**: Montaje en RAM de `.zip`/`.ibz`/`KRCDiag`, deltas 6D, decodificador EVTX `.evt`/`krc.log`, exportación `.wvs` a **TIA Portal**, **TwinCAT 3** y **EPLAN** (`krl.inspectFieldbusTopology`), validación `.vcmx` (`VCMX001–VCMX004`) e informes **ISO 10218-1/-2**.
4. **Diagramas SVG, `iiQKA.RSI 6.x` / `EKI 6.x`, CAM y MCP `[PRO]`**: Grafo interactivo (`krl.showFlowchart`), generación y validación clásica e `iiQKA 6.x` (`RSI_LOAD`, `RSI_PROCESS_ON()`, `EKI_Load`), importador CNC G-Code / SVG y puente local MCP (`127.0.0.1`).
5. **Servidor de lenguaje KRL `[FREE CORE]`**: Navegación `F12` (`.src` <-> `.dat`), referencias, renombrado aislado al módulo, `1,072` variables, `1,561` códigos de error KSS, formateo que respeta `;%{PE}` y 6 temas (`51` comandos gratuitos).

> **Límite técnico:** Complementa y no sustituye a **KUKA WorkVisual** ni **iiQWorks.Sim** para configuración hardware de bus de campo, SafeOperation o despliegue en controlador. No es software certificado de seguridad (`Non-SIL / Non-PL`).

---

## Licencias y tarifas

**Edición Community:** Gratuita para aprendizaje personal, docencia e investigación no comercial ([LICENSE.txt](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/LICENSE.txt)). Al instalar se activa una **prueba Pro automática de 14 días** (sin tarjeta), pasando después a modo gratuito Free.

| Plan | Precio estándar | Alcance | Uso recomendado | Contratación |
|---|---|---|---|---|
| **Community** | USD 0 | Personal / Académico · +14 días prueba Pro | Formación y pruebas | [Instalar gratis](https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension) |
| **Pro Monthly** | USD 19 / mes | 1 equipo · Cancelable en cualquier momento | Puestas en marcha puntuales | [Suscribirse](https://checkout.dodopayments.com/buy/pdt_0NmAUzwdbzeERSktsOLTp?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Des&singlePage=true&showDiscounts=true) |
| **Pro Annual** | USD 149 / año | 1 equipo · 1 año de actualizaciones | Programadores KUKA | [Plan Anual](https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Des&singlePage=true&showDiscounts=true) |
| **Pro Lifetime** | USD 699 único | 1 equipo · Perpetuo | Consultores independientes | [Lifetime](https://checkout.dodopayments.com/buy/pdt_0NmAcoqVCfuwQ6Xx7qyqr?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Des&singlePage=true&showDiscounts=true) |
| **Team** | USD 499 / año | 5 equipos · Factura única | Equipos de célula | [Comprar Team](https://checkout.dodopayments.com/buy/pdt_0NnLCdgD69GiXDLRJ0K5v?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Des&singlePage=true&showDiscounts=true) |
| **Department** | USD 1,499 / año | 20 equipos · Soporte Air-Gap | Integradores de sistemas | [Comprar Department](https://checkout.dodopayments.com/buy/pdt_0Nq5QVTrbkJbWAUf8qoyn?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Des&singlePage=true&showDiscounts=true) |
| **Enterprise** | USD 4,999 / año | 100 equipos · PO y SLA | Plantas y OEM | [Compra corporativa](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md#2-14-day-free-trial-upgrades--billing-dodo-payments-mor) |

<sub>Tarifa global única en USD; los pagos, presupuestos B2B (`krl.requestCorporateInvoice`) y facturas VAT/VIES 0% son gestionados por **Dodo Payments (Merchant of Record)**. Ya tienes licencia: <a href="https://api.liskinlabs.com/activate">Activar online</a> · <a href="https://api.liskinlabs.com/airgap">Generar .lic Air-Gap</a> · <a href="https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1">Portal cliente</a>.</sub>

---

## Inicio rápido, privacidad y avisos legales

**UI v1.12.8:** todos los paneles comparten un sistema de diseño único con tooltips interactivos en 6 idiomas (EN/RU/DE/TR/ES/IT). Actívelos con `krl.ui.hoverTooltipsEnabled` o desde el Control Center.

```bash
code --install-extension LiskinLabs.kuka-krl-extension
```

Todos los datos permanecen en local ([PRIVACY.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/PRIVACY.md)). Historial: [CHANGELOG.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/CHANGELOG.md). Las verificaciones offline no sustituyen la validación en modo `T1` (`$OV_PRO <= 30%`) sobre SmartPAD bajo **ISO 10218-1/-2** e **ISO 13849-1**. KUKA®, WorkVisual®, iiQWorks®, KUKA.Sim®, SmartPAD® y KRL son marcas registradas de KUKA Aktiengesellschaft / KUKA Roboter GmbH.
