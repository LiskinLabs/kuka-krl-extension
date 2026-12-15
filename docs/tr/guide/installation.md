# Kurulum ve Ayarlar Kılavuzu

KRL Engineering Toolkit eklentisini kurmak, yapılandırmak ve çevrimdışı etkinleştirmek için hızlı başlangıç kılavuzu.

---

## 1. VS Code Marketplace Üzerinden Kurulum
1. VS Code'u açın.
2. Eklentiler görünümüne gidin (`Ctrl + Shift + X`).
3. `KRL Engineering Toolkit` (Liskin Labs) aramasını yapın.
4. **Install** düğmesine tıklayın.

---

## 2. VSIX Dosyası İle Kurulum (Air-Gapped Çevrimdışı Kurulum)
1. Resmi yayın deposundan en güncel `kuka-krl-extension-1.10.6.vsix` paketini indirin.
2. VS Code'da Eklentiler panelinin (`Ctrl + Shift + X`) sağ üst köşesindeki `...` menüsünü tıklayın.
3. **Install from VSIX...** seçeneğini seçip indirilen `.vsix` dosyasını belirleyin.
4. Yeniden başlatma gerektirmez — tüm ayrıştırıcılar ve dil sunucuları derhal devreye girer.

---

## 3. KUKA Teması Seçimi
1. `Ctrl + K`, ardından `Ctrl + T` tuşlarına basın.
2. 6 özel mühendislik temasından birini seçin:
   * **Industrial Dark** (fabrika aydınlatması için yüksek kontrastlı karanlık tema)
   * **WorkVisual Dark** (KUKA WorkVisual ortam renkleri)
   * **WorkVisual Light** (gündüz kullanımına uygun açık renk paleti)
   * **Midnight OLED** (maksimum OLED enerji tasarrufu sağlayan derin siyah)
   * **Blueprint** (mühendislik CAD şematik stili)
   * **Industrial Light** (klasik açık tema)

---

## 4. Çevrimiçi Pro Lisansı Etkinleştirme
1. Activity Bar'daki KUKA simgesine tıklayarak veya `KRL: Open Control Center` (`Ctrl + Shift + P`) komutunu çalıştırarak **KUKA Control Center**'ı açın.
2. Başlıktaki **Enter License Key** düğmesine tıklayın.
3. Dodo Payments lisans anahtarınızı yapıştırın ve onaylayın. Eklenti ağ üzerinden doğrulamayı tamamlayıp PRO modunu etkinleştirir.
4. **İlk kurulumda otomatik 14 günlük Pro denemesi:** İlk kurulumda kredi kartı gerekmeden tüm **71 Pro aracı** 14 gün otomatik açılır ve 15. günde kendiliğinden ücretsiz Community sürümüne döner. İstediğiniz zaman **`krl.openPricingPlans`** veya **`krl.requestCorporateInvoice`** ile planları görebilir ya da Dodo B2B teklifi oluşturabilirsiniz.

---

## 5. İzole Fabrika Ağlarında Çevrimdışı Etkinleştirme (Air-Gap .lic Dosya Değişimi)

İnternet bağlantısı bulunmayan otomotiv fabrikaları ve kapalı OT ağları için Ed25519 asimetrik şifrelemeli `.lic` dosya protokolü desteklenir:

### Adım 1: Donanım Kimliği İstek Dosyasını (.lic) Dışa Aktarma
1. Çevrimdışı mühendislik bilgisayarınızda **KUKA Control Center** -> **Ayarlar ve Hesap** sekmesine gidin.
2. **Air-Gapped Offline Activation** bölümünde **[Donanım Kimliği İsteğini Dosyaya Aktar (.lic)]** düğmesine tıklayın veya komut paletinden `krl.exportHardwareIdFile` komutunu çalıştırın.
3. Oluşturulan `liskin-hardware-id.lic` dosyasını güvenli bir USB belleğe kaydedin.

### Adım 2: Çevrimiçi Web Portalında Lisans Üretme
1. USB belleği internete bağlı bir bilgisayara takın.
2. Liskin Labs güvenli etkinleştirme kapısına gidin:  
**[Air-Gap Çevrimdışı Lisans Portalı](https://api.liskinlabs.com/airgap)**
3. `liskin-hardware-id.lic` dosyanızı yükleme alanına sürükleyin — donanım parmak izi otomatik olarak doldurulacaktır.
4. Lisans Anahtarınızı girin ve **Çevrimdışı Lisans Oluştur** düğmesine basın.
5. İmzalanan `liskin-krl-license.lic` dosyasını USB belleğe indirin.

### Adım 3: Lisans Dosyasını VS Code'a İçe Aktarma
1. Fabrikadaki çevrimdışı iş istasyonunuza geri dönün.
2. KUKA Control Center'da **[Çevrimdışı Lisans Dosyası Yükle (.lic)]** düğmesine tıklayın veya `krl.importOfflineLicenseFile` komutunu çalıştırın.
3. `liskin-krl-license.lic` dosyasını seçin.
4. Eklenti Ed25519 asimetrik imzasını ağ gereksinimi olmadan derhal doğrular ve tüm **71 Pro mühendislik aracını** kalıcı olarak açar.

---

## 6. Lisans Planları ve Mimarisi

| Plan | Fiyat | Cihaz Aktivasyonu | Temel Farklılaştırıcı |
| :--- | :--- | :--- | :--- |
| **Engineer Pro (Aylık)** | $19 / ay | 1 İş İstasyonu | KRC2/KRC4/KRC5 desteği, kısa vadeli devreye alma projeleri |
| **Engineer Pro (Yıllık)** | $149 / yıl | 1 İş İstasyonu | %35 tasarruf, 1 Yıllık Air-Gapped çevrimdışı sertifika, 71 Pro araç ve KRC yedek diff |
| **Engineer Pro (Ömür Boyu)** | $699 tek seferlik | 1 İş İstasyonu | Kalıcı lisans, ömür boyu güncellemeler, kalıcı Air-Gapped sertifika |
| **Team Edition** | $499 / yıl | 5 İş İstasyonuna Kadar | Merkezi B2B fatura, 5 fabrika/ofis cihazı, KRC2–KRC5 |
| **Department / Integrator** | $1,499 / yıl | 20 İş İstasyonuna Kadar | 20 iş istasyonuna kadar, sınırsız entegrasyon projesi |
| **Kurumsal Fabrika (Site)** | $4,999 / yıl | 100 İş İstasyonuna Kadar | 100 tesis iş istasyonu, Öncelikli Destek Kapısı, çevrimdışı Air-Gap lisansı |

### Pro Lifetime (USD 699) vs Enterprise Site (USD 4,999/yıl)
- **Pro Lifetime ($699 tek seferlik)**: 1 iş istasyonu için ömür boyu geçerli, aboneliksiz kalıcı lisanstır. İzole fabrika ağlarında internet olmadan çalışmak üzere kişisel kriptografik Air-Gapped `.lic` dosyası üretimini destekler.
- **Enterprise Site ($4,999/yıl)**: Tüm üretim tesisi veya sistem entegratörü için 100 cihaza kadar kurumsal fabrika lisansıdır. KUKA Filo Yedekleme Merkezi ve kurumsal satınalma/fatura (`krl.requestCorporateInvoice`) desteğini içerir.

> Tüm dünyada tek USD tarifesi **Dodo Payments** (Merchant of Record) güvencesiyle işlenir. Kurumsal B2B fatura ve teklif talebi için VS Code içinden **`krl.requestCorporateInvoice`** komutunu kullanın.

---

## Görsel Lisanslama ve 140 Komut Rehberi (v1.10.6)

Tüm **61 Ücretsiz + 71 Pro** komutun adım adım videolarını, GIF animasyonlarını ve saha örneklerini [Eksiksiz 140 Komut Referansı](/tr/guide/command-reference) sayfasında inceleyin.

![Pro Paketler ve Deneme Sürümü](/media/v1103/free/licensing-and-trial/pricing_plans_view.png)
![Air-Gap Çevrimdışı Etkinleştirme](/media/v1103/free/airgap-offline-licensing/airgap_dialog.png)

<video src="/media/v1103/free/licensing-and-trial/licensing_flow.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:12px;"></video>
