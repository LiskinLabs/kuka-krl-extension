# Endüstriyel Live Monitor ve Gerçek Zamanlı Kontrolör İzleyici

KUKA KRC2, KRC4 ve KRC5 sistemleri için gerçek zamanlı telemetri ve çevrimiçi kontrolör köprüsü.

---

## Genel Bakış

**Endüstriyel Canlı Monitör İzleyici** (`krl.live.connect`, `krl.live.openDashboard`), VS Code ile KSS 5.x–8.7+ ve iiQKA 9.x çalıştıran fiziksel KUKA robot kontrolörleri arasında doğrudan, yüksek frekanslı bir Ethernet bağlantısı kurar.

Fabrika sahası telemetrisini, 6 eksenli motor tork geri bildirimini, Kartezyen TCP takibini, 4096 pinli G/Ç (I/O) matrisini ve çok dilli SmartPAD alarmlarını doğrudan mühendislik ortamınıza taşır.

---

## Mimari ve İletişim Protokolleri

canlı izleyici dayanıklı bir çift sürücülü iletişim mimarisi kullanır:

1. **WCF OnlineServices**: KRC4/KRC5 smartHMI platformlarında çalışan yerel şifreli Windows hizmeti. Sistem durumuna, kontrolör opsiyon paketlerine ve dosya sistemi arşivlerine kimlik doğrulamalı erişim sağlar.
2. **KUKAVARPROXY (Port 7000)**: Gerçek zamanlı kinematik ve G/Ç kanalları için yüksek frekanslı döngüsel sorgulama sunan ultra düşük gecikmeli değişken köprüsü.
3. **CrossComm (WinGate Port 49000)**: KRC2 ve eski KRC4 kontrolörleri için çapraz iletişim sürücüsü.

---

## Temel Yetenekler

### 1. Gerçek Zamanlı 6 Eksenli Telemetri Göstergeleri
* **Canlı Eksen Takibi**: A1–A6 eksenleri için `$AXIS_ACT` ve `$AXIS_MOT` gerçek zamanlı okuması.
* **Tork Yükü ve Hız Çubukları**: Mevcut motor torklarını `$TORQMON` sınırlarına göre dinamik göstererek eksen aşırı yüklenmelerini önceden tespit etme.
* **Yumuşak Limit Uyarıları**: Eksenler fiziksel limitlere (`$SOFTP_END`, `$SOFTN_END`) yaklaştığında renk kodlu yakınlık uyarıları.

### 2. Kartezyen TCP Konumu ve Koordinat Çerçeveleri
* **Mevcut TCP Okuması**: X, Y, Z milimetre koordinatları ve Euler yönelim açıları A, B, C ile gerçek zamanlı konum takibi (`$POS_ACT`).
* **Aktif Koordinat Durumu**: Yüklü `$TOOL` (Takım Numarası ve boyutları) ve `$BASE` (İş parçası referansı) bilgilerini canlı görüntüleme.

### 3. Dinamik Dijital ve Analog G/Ç Matrisi
* **4096 Pinli Ayrık Izgara**: `$IN[1..4096]` ve `$OUT[1..4096]` kanalları için görsel durum matrisi.
* **Dahili Bayraklar ve Zamanlayıcılar**: `$FLAG[1..1024]` ve `$TIMER[1..64]` durumlarının canlı denetimi.

### 4. SmartPAD Alarmları ve Çok Dilli Altyazılar
* Kontrolör hata kodlarını (örn. `KSS00203`, `KSS01442`) anında Türkçe, İngilizce, Almanca ve Rusça açıklamalarla görüntüleme.

---

## 1.9.17 yenilikleri

- **Tam iiQKA.OS telemetrisi**: Tool/Base çerçeveleri, güvenlik kilitlemeleri, eksen başına tork/sıcaklık/akım/hız, yazılım limitleri, PGNO ayrıntıları, kurulu KOP paketleri ve `$V_ROBCOR`.
- **SmartPAD mesaj penceresi**: panelde son üç mesaj gösterilir; tam geçmiş (en yeni önce, 200'e kadar) filtreler, arama ve canlı yenileme ile ayrı bir pencerede açılır (`krl.live.openMessages`).
- **Hedef KSS compile gate**: iiQKA.OS kartı `SynchronizeMirror -> AnalyzeAllKrlFiles -> GetModuleInfos` çalıştırır ve gerçek modül sonucunu gösterir. KSS 9.3, açık `*.src` / `*.dat` desenleri gerektirir (yalnız `*` deseni `13 INTERNAL: BSCmdNA` döndürür).
- **Doğrulanan taşıyıcılar**: KSS 8.6.2 (OfficeLite) ve KSS 8.7 (KR C5) üzerinde WCF 49002; KSS 9.2.3 (VRC) ve KSS 9.3.4 (KRC5) üzerinde iiQKA gRPC.

---

## v1.10.3 Görsel İnceleme: Canlı SCADA Paneli, SmartPAD ve Sanal Kontrolör

![Live Controller Monitor Dashboard](/media/v1103/pro/kuka-live-bridge/live_dashboard.png)
![Live SmartPAD Messages](/media/v1103/pro/kuka-live-bridge/live_smartpad_messages.png)
![Virtual Controller Status](/media/v1103/free/virtual-controller-setup/virtual_controller_status.png)

<video src="/media/v1103/pro/kuka-live-bridge/kuka_live_bridge.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


## v1.10.x Eğitimi: Çevrimiçi Bağlantı, Yedekleme, Deploy ve Çift Yönlü Senkronizasyon

Sanal **KUKA KR 50 R2500 (`iiQKA.OS 9.3.4` VRC)** kontrolörü üzerinde doğrudan VS Code içinden uçtan uca kullanım örneği:

1. **Çevrimiçi bağlantı**: `KUKA Live Controller Monitor` (`127.0.0.1:5018`) ile canlı sürücü telemetrisi, güvenlik kilitleri, `SPS.SUB` ve SmartPAD mesajları.
2. **Online Backup**: `iiQKA_InstanceBackup_gRPC` üzerinden tam kontrolör yedeği (`2.824` dosya) alma ve temiz projeyi VS Code'da açma.
3. **Düzenle ve `Deploy → Robot`**: Workspace Trust koruması, onay penceresi (`T1, drives OFF`, `R1/cell.src → KRC:/R1/cell.src`), **SHA-256 doğrulaması** ve SmartPAD üzerinde **SPOC** onayı.
4. **Kontrolör üzerinde düzenleme (`iiQKA.UI`)** ve **`Sync ← Robot`** ile değişiklikleri **Accept / Reject** destekli etkileşimli Diff görünümünden VS Code'a geri alma.

<video src="/media/v1103/pro/live-sync-deploy-compile-gate/live_sync_deploy_compile_gate.mp4" controls playsinline preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>

---

> [Tam Komut Başvuru Kılavuzuna Git →](/tr/guide/command-reference#suite-pro-kuka-live-bridge)
