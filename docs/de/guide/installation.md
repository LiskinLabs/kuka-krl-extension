# Installations- und Einrichtungsleitfaden

Schnellstartanleitung zur Installation, Konfiguration und Offline-Aktivierung von KRL Engineering Toolkit.

---

## 1. Installation über den VS Code Marketplace
1. Öffnen Sie VS Code.
2. Gehen Sie zur Ansicht "Erweiterungen" (`Ctrl + Shift + X`).
3. Suchen Sie nach `KRL Engineering Toolkit` (Liskin Labs).
4. Klicken Sie auf **Installieren**.

---

## 2. Installation aus VSIX-Datei (Air-Gapped Offline-Installation)
1. Laden Sie das neueste Paket `kuka-krl-extension-1.10.4.vsix` aus dem offiziellen Release-Repository herunter.
2. Klicken Sie im Erweiterungsbereich von VS Code (`Ctrl + Shift + X`) auf das Drei-Punkte-Menü `...` oben rechts.
3. Wählen Sie **Aus VSIX installieren...** und wählen Sie die `.vsix`-Datei aus.
4. Kein Editor-Neustart erforderlich — alle Sprachserver und Parser starten sofort.

---

## 3. KUKA-Farbthema auswählen
1. Drücken Sie `Ctrl + K`, dann `Ctrl + T`.
2. Wählen Sie eines der 6 technischen Themes:
   * **Industrial Dark** (kontraststarkes dunkles Theme für Industriehallen)
   * **WorkVisual Dark** (KUKA WorkVisual-Farbpalette)
   * **WorkVisual Light** (Tageslicht-WorkVisual-Design)
   * **Midnight OLED** (tiefes Schwarz für OLED-Stromersparnis)
   * **Blueprint** (technischer CAD-Schaltplanstil)
   * **Industrial Light** (klassisches helles Industriedesign)

---

## 4. Online Pro-Lizenz aktivieren
1. Öffnen Sie das **KUKA Control Center**, indem Sie auf das KUKA-Symbol in der Aktivitätsleiste klicken oder `KRL: Open Control Center` (`Ctrl + Shift + P`) ausführen.
2. Klicken Sie auf **Enter License Key**.
3. Fügen Sie Ihren Lizenzschlüssel von Dodo Payments ein und bestätigen Sie die Eingabe.
4. **Vorab kostenlos testen?** Klicken Sie auf das **KUKA**-Symbol in der linken Aktivitätsleiste -> **Compare Pro Plans (-30% LAUNCH30)** -> **Start 14-Day Pro Trial via Dodo Checkout — $0 today** (`krl.startTrial`), um alle **71 Pro-Werkzeuge** 14 Tage lang zu testen (**$0 heute fällig**, jederzeit mit 1 Klick kündbar).

---

## 5. Offline-Aktivierung in isolierten Fabriknetzwerken (Air-Gap .lic)

Für sicherheitskritische Produktionsanlagen ohne Internetverbindung wird der asymmetrische kryptografische Lizenzaustausch (Ed25519) mittels `.lic`-Dateien unterstützt:

### Schritt 1: Hardware-ID-Anforderungsdatei (.lic) exportieren
1. Öffnen Sie auf dem Offline-Programmierlaptop **KUKA Control Center** -> Reiter **Einstellungen & Konto** (`Settings & Account`).
2. Klicken Sie im Bereich **Air-Gapped Offline Activation** auf **[Hardware-ID-Anforderung exportieren (.lic)]** oder führen Sie `krl.exportHardwareIdFile` aus.
3. Speichern Sie die Datei `liskin-hardware-id.lic` auf einem USB-Stick.

### Schritt 2: Signierte Lizenz im Webportal generieren
1. Schließen Sie den USB-Stick an einen PC mit Internetzugang an.
2. Rufen Sie das Liskin Labs-Aktivierungsportal auf:  
**[Air-Gap Offline-Lizenzportal](https://api.liskinlabs.com/airgap)**
3. Ziehen Sie Ihre Datei `liskin-hardware-id.lic` in das Upload-Feld — der Hardware-Fingerabdruck wird automatisch eingetragen.
4. Geben Sie Ihren Lizenzschlüssel ein und klicken Sie auf **Offline-Lizenz generieren**.
5. Laden Sie die signierte Datei `liskin-krl-license.lic` auf den USB-Stick herunter.

### Schritt 3: Lizenzdatei in VS Code importieren
1. Kehren Sie zum Offline-Laptop im Werk zurück.
2. Klicken Sie im KUKA Control Center auf **[Offline-Lizenzdatei laden (.lic)]** oder führen Sie `krl.importOfflineLicenseFile` aus.
3. Wählen Sie die Datei `liskin-krl-license.lic` aus.
4. Die Ed25519-Signatur wird sofort offline geprüft und schaltet dauerhaft alle **71 Pro-Werkzeuge** frei.

---

## 6. Lizenzierungsmodelle & Preise

| Tarif | Preis | Arbeitsplatz-Aktivierungen | Hauptmerkmale |
| :--- | :--- | :--- | :--- |
| **Engineer Pro (Monatlich)** | $19 / Monat | 1 Arbeitsplatz | KRC2/KRC4/KRC5-Unterstützung, Inbetriebnahme-Sprints |
| **Engineer Pro (Jährlich)** | $149 / Jahr | 1 Arbeitsplatz | 35% Ersparnis, 1 Jahr Air-Gapped Offline-Zertifikat, 71 Pro-Werkzeuge |
| **Engineer Pro (Lifetime)** | $699 einmalig | 1 Arbeitsplatz | Dauerhafte Einzellizenz, lebenslange Updates, permanentes Air-Gap-Zertifikat |
| **Team Edition** | $499 / Jahr | Bis zu 5 Arbeitsplätze | B2B-Rechnung, 5 Arbeitsplätze Werk/Büro, KRC2–KRC5 |
| **Department / Integrator** | $1,499 / Jahr | Bis zu 20 Arbeitsplätze | Bis zu 20 Arbeitsplätze, unbegrenzte Integrationsprojekte |
| **Enterprise Plant Site** | $4.999 / Jahr | Bis zu 100 Arbeitsplätze | 100 Werksarbeitsplätze, Prioritäts-Support-Gateway, Offline Air-Gap-Lizenz, OEM-Prüfprotokolle |

> **Startrabatt (`LAUNCH30`) & B2B-Bestellung:** Mit dem Gutscheincode **`LAUNCH30`** erhalten Sie **30% Rabatt ausschließlich auf den ersten Abrechnungszyklus** (1. Monat, 1. Jahr bzw. einmalig Lifetime; einheitlicher globaler USD-Tarif, automatische MwSt./USt-IdNr.-Prüfung über VIES). Für den Enterprise Plant Site Tarif fordern Sie ein Angebot / PO über `krl.requestCorporateInvoice` an.

---

## Visuelle Lizenzierung & alle 140 Befehle (v1.10.3)

In der [Vollständigen Befehlsreferenz (140 Befehle)](/de/guide/command-reference) finden Sie Videos, GIFs und Praxisbeispiele für alle **61 Free- + 71 Pro-Befehle**.

![Pro-Tarife & Testlizenz](/media/v1103/free/licensing-and-trial/pricing_plans_view.png)
![Air-Gap Offline-Aktivierung](/media/v1103/free/airgap-offline-licensing/airgap_dialog.png)

<video src="/media/v1103/free/licensing-and-trial/licensing_flow.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:12px;"></video>
