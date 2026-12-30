<h1 align="center">KRL Engineering Toolkit için KUKA® Robotları</h1>

<p align="center">
  VS Code, Google Antigravity, Cursor ve Windsurf içinde KRL dil sunucusu, statik güvenlik denetimi, arşiv açmadan yedek diff, WorkVisual (<code>.wvs</code>) inceleme ve canlı kontrolör telemetrisi.<br />
  <b>KR C2, KR C4 ve KR C5 (micro / -2)</b> · <code>KSS 5.4–8.7</code> · <code>VSS (VKRC) 8.3–8.7</code> · <code>iiQKA.OS2 9.0–9.4</code> · <b>%100 Yerel RAM · Buluta Kod Yüklemesi Yok</b>
</p>

<p align="center">
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.md">English</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.ru.md">Русский</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.de.md">Deutsch</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.tr.md"><b>Türkçe</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.es.md">Español</a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/version-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=VS%20Code%20Marketplace&color=FF6600" alt="VS Code Marketplace" /></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><img src="https://vsmarketplacebadges.dev/installs-short/LiskinLabs.kuka-krl-extension.svg?style=flat-square&label=Marketplace%20Installs&color=2563EB" alt="Kurulumlar" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/v/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX" alt="Open VSX" /></a>
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><img src="https://img.shields.io/open-vsx/dt/LiskinLabs/kuka-krl-extension?style=flat-square&logo=eclipseche&logoColor=white&color=007ACC&label=Open%20VSX%20Downloads" alt="Open VSX İndirmeleri" /></a>
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/releases"><img src="https://img.shields.io/badge/Release-v1.12.8-FF6600?style=flat-square&logo=visualstudiocode&logoColor=white" alt="Release v1.12.8" /></a>
  <a href="https://secure.software/vscode/packages/liskinlabs/kuka-krl-extension"><img src="https://img.shields.io/badge/Spectra%20Assure-PASSED%20(0%20CVE)-10b981?style=flat-square&logo=shield&logoColor=white" alt="Spectra Assure" /></a>
  <a href="https://liskinlabs.com/"><img src="https://img.shields.io/badge/Fleet%20Audited-4.13M%2B%20LoC-10b981?style=flat-square" alt="4.13M+ Satır" /></a>
  <a href="https://liskinlabs.com/guide/command-reference"><img src="https://img.shields.io/badge/Commands-132%20(51%20Free%20%7C%2081%20Pro)-0EA5E9?style=flat-square" alt="132 Komut" /></a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension"><b>Marketplace'ten Kur</b></a> ·
  <a href="https://open-vsx.org/extension/LiskinLabs/kuka-krl-extension"><b>Open VSX'ten Kur</b></a> ·
  <a href="https://liskinlabs.com/tr/"><b>Dokümantasyon</b></a> ·
  <a href="https://liskinlabs.com/guide/vs-code-for-kuka-krl"><b>KUKA KRL için VS Code Rehberi</b></a> ·
  <a href="https://liskinlabs.com/llms.txt"><b>llms.txt (AI Docs)</b></a> ·
  <a href="https://sim.liskinlabs.com/"><b>3D Simülatör</b></a> ·
  <a href="mailto:info@liskinlabs.com"><b>info@liskinlabs.com</b></a> ·
  <a href="https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md"><b>Destek ve Air-Gap</b></a>
</p>

> **Otomatik 14 günlük Pro deneme (kart gerekmez):** İlk kurulumda tüm 77 Pro araç 14 gün boyunca otomatik açılır ve süre bitiminde otomatik olarak ücretsiz Community sürümüne geçer (`krl.openPricingPlans`). B2B teklifler ve resmi faturalar **Dodo Payments** (Merchant of Record) tarafından düzenlenir.

<p align="center">
  <img src="https://raw.githubusercontent.com/LiskinLabs/kuka-krl-extension/main/docs/public/media/v1103/free/control-center/control_center_teaser.gif" width="780" alt="KRL Engineering Toolkit Kontrol Merkezi ve Canlı Telemetri" />
</p>

---

## Devreye Alma Öncesi Yakalanan Tipik Hatalar

| Kontrolör Sorunu | Genel Editörlerin Kaçırdığı | KRL Engineering Toolkit Çözümü |
|---|---|---|
| **`RESUME` öncesi eksik `BRAKE`** | Kesme içinde `BRAKE` olmadan `RESUME` ön okuma duruşunu tetikler (robot anında frenlemek yerine aktif segmenti tamamlar) ve yığın / `$ADVANCE=0` uyumsuzluğunda `KSS 1584` oluşturur | Statik analiz eksik `BRAKE` (veya `INTERRUPT WITH BRAKE`) durumunu yakalar ve `Ctrl+.` ile Diff önizlemeli `BRAKE` ekler |
| **Advance Run Duruşları (`$OUT` / `WAIT`)** | `C_DIS` / spline geçişlerinde doğrudan `$OUT` yazımı Vorlaufstopp yaratır | Ön okumayı kesen satırları işaretler ve `TRIGGER WHEN DISTANCE=0 DELAY=0 DO $OUT[...] = TRUE` önerir |
| **SmartPAD Vardiya Nokta Sapması** | `E6POS` noktaları izlenmeden güncellenir | `.zip` / `.ibz` / `KRCDiag` arşivlerini RAM'de (`< 80 ms`) bağlar ve 6D farkları (`ΔX, ΔY, ΔZ, A, B, C`) gösterir |
| **`;FOLD`, `.dat` ve Sürüm Uyumsuzluğu** | XML `;Params` kayması, KSS 9.x'te `PDAT.VEL` veya `DRYRUN ... ENDDRYRUN` içi hareket | `16` KSS profilini (`5.4–9.4`), `SVEL_CP2`/`PDAT`/`LDAT` kurallarını, `;FOLD` senkronunu ve `DRYRUN` yasağını denetler |
| **UTF-8 BOM ve Kodlama Hataları** | Yanlış kodlama metinleri bozar ve beklenmeyen UTF-8 BOM `\xEF\xBB\xBF` ANSI tabanlı KSS 8.x hedeflerinde sorun çıkarır | BOM olmadan UTF-8 (`iiQKA.OS2`), `CP1251`, `Windows-1252` ve `UTF-16LE` kodlamalarını kayıpsız işler |
| **`.wvs` ve I/O İncelemesi** | Sadece I/O veya veri yolu topolojisi için ağır yazılımlar açmak | Windows, macOS, Linux'ta `.wvs`/`.vcmx` açar veya resmi portlardan (`49002`, `443`, `4840`, `7000`) bağlanır |

---

## Doğrulanmış Temel ve Güvenlik

- **108 gerçek fabrika KUKA yedeğiyle test edildi**: `4,136,829` satır KRL kodu `25.4 sn` içinde tarandı.
- **KSS bilgi tabanı**: `1,072` sistem değişkeni (`989` KSS 8.7/iiQKA + `83` KSS 5.x eski), `297` KRL / EKI 6.x / RSI 6.x fonksiyonu, `151` yapı, `131` enum, `1,561` KSS hata kodu (`KSS00001–KSS39999`), `49` robot profili (+ dinamik `R(\d+)` ayrıştırıcı) ve `132` komut (`51` Free + `81` Pro).
- **v1.12.8 Yenilikleri**: araç çubuğu, durum çubuğu, `F1` komut paleti ve 6 dilde katı platform ayrımı (`iiQKA.OS2` gRPC/SPOC vs `KSS Classic / OfficeLite` WCF/SMB); **editör başlığı ve durum çubuğunda `Live Save` Kaydet / dönen Senkronize spinner / devre dışı Kaydedildi düğmesi + güvenli çift yönlü Robot ↔ VS Code senkronizasyonu** (Diff ile çakışma koruması, yerel dosyaların otomatik silinmemesi); soğuk başlangıçta otomatik SMB bağlama (`Z:\R1`, `R1` yineleme koruması, OEM hata kodu çözümü); 2 adımlı güvenli KSS Restore hazırlığı (`D:\BackupAll.zip` + SHA-256) ve ayrı tanılama paketi; KSS Compile Gate ve `Live Save` (önce VRC); 6 dilli ipuçlarıyla birleşik tasarım sistemi (`krl.ui.hoverTooltipsEnabled`); etkileşimli **SCADA Health** sekmesi, **Mühendislik Raporu** (PDF/Word/CSV/MD) ve **KSS Hata Referansı**; 11 eski/gereksiz komut (eski `.vcmx` UI komutları dahil) kaldırıldı.
- **Kontrolör testleri**: `KSS 8.6.2 (OfficeLite)`, `KSS 8.7 (KR C5)`, `iiQKA.OS2 9.2.3 (VRC)` ve `iiQKA.OS2 9.3.4 (KR C5)`.
- **Güvenlik ve Air-Gap**: ReversingLabs Spectra Assure PASSED (`0 CVE`), `%100` yerel RAM işleme, buluta kod aktarımı yok, çevrimdışı Ed25519 `.lic`.

---

## Temel Mühendislik Modülleri

1. **Canlı Kontrolör Köprüsü ve I/O `[PRO]`**: WorkVisual veya üçüncü taraf DLL olmadan `WCF` (`49002`), `iiQKA.OS2` gRPC (`443`), `OPC UA` probe (`4840`) ve `KUKAVARPROXY` (`7000`); sıfır yapılandırmalı keşif, Cross-Subnet Scout, `SecretStorage` kimlik bilgileri (`krl.live.changeCredentials`), `CFG` filtreli 4096-pin I/O (`KrcIoSignals.xml`), `UserTexts.kxr`, Watch SVG, 7-noktalı Health sekmesi ve Compile Gate.
2. **Statik Güvenlik, Güvenli Onarım ve VASS 26 / VKRC `[PRO]`**: AST geri alma korumalı `krl.fixAllSafeIssuesInFile`, `KSS 5.4–9.4` (`16` profil) geçişi, `DRYRUN ... ENDDRYRUN` (`krl-dryrun-motion`), IK tekillik kontrolü (`|A5| <= 5°`), `SPS.SUB`, **Volkswagen VASS 26 / `VW_USER 101..501`** ve kullanılmayan değişken temizliği (`krl.cleanupUnusedVariables`).
3. **Arşiv Diff, `.wvs` ve `.vcmx` `[PRO]`**: `.zip`/`.ibz`/`KRCDiag` bellek içi açma, 6D nokta deltaları, `.evt` (EVTX) / `krc.log` çözücü, **TIA Portal**, **TwinCAT 3** ve **EPLAN**'a `.wvs` dışa aktarımı (`krl.inspectFieldbusTopology`), `.vcmx` doğrulama (`VCMX001–VCMX004`) ve **ISO 10218-1/-2** kabul raporları.
4. **Akış Şemaları, `iiQKA.RSI 6.x` / `EKI 6.x`, CAM ve MCP `[PRO]`**: Tıklanabilir SVG akış şeması (`krl.showFlowchart`), klasik ve `iiQKA 6.x` (`RSI_LOAD`, `RSI_PROCESS_ON()`, `EKI_Load`) kod üretimi, CNC G-Code / SVG içe aktarma ve yerel MCP (`127.0.0.1`).
5. **KRL Dil Sunucusu `[FREE CORE]`**: `F12` gezinme (`.src` <-> `.dat`), referans bulma, modül-izole yeniden adlandırma, `1,072` sistem değişkeni, `1,561` KSS hata kodu, `;%{PE}` koruyan biçimlendirme ve 6 tema (`51` ücretsiz komut).

> **Sınır:** Saha veri yolu donanım kurulumu, SafeOperation ve final kontrolör dağıtımı için KUKA WorkVisual / iiQWorks.Sim yazılımının yerini almaz. Sertifikalı emniyet yazılımı değildir (`Non-SIL / Non-PL`).

---

## Lisanslama ve Fiyatlar

**Community Sürümü:** Kişisel öğrenme, eğitim ve ticari olmayan araştırmalar için ücretsizdir ([LICENSE.txt](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/LICENSE.txt)). İlk kurulumda kredi kartsız **otomatik 14 günlük Pro deneme** başlar ve 14 gün sonunda otomatik olarak ücretsiz Free sürüme döner.

| Plan | Standart Fiyat | Kapsam | Hedef | Satın Alma |
|---|---|---|---|---|
| **Community** | USD 0 | Kişisel / Akademik · +14 gün oto Pro deneme | Eğitim ve test | [Ücretsiz Kur](https://marketplace.visualstudio.com/items?itemName=LiskinLabs.kuka-krl-extension) |
| **Pro Monthly** | USD 19 / ay | 1 bilgisayar · İstediğiniz an iptal | Kısa saha görevleri | [Aylık Al](https://checkout.dodopayments.com/buy/pdt_0NmAUzwdbzeERSktsOLTp?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dtr&singlePage=true&showDiscounts=true) |
| **Pro Annual** | USD 149 / yıl | 1 bilgisayar · 1 yıl güncelleme | Tam zamanlı KUKA mühendisleri | [Yıllık Al](https://checkout.dodopayments.com/buy/pdt_0NmAV012KFHSjUMyDomJ6?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dtr&singlePage=true&showDiscounts=true) |
| **Pro Lifetime** | USD 699 tek seferlik | 1 bilgisayar · Kalıcı | Bağımsız danışmanlar | [Ömür Boyu](https://checkout.dodopayments.com/buy/pdt_0NmAcoqVCfuwQ6Xx7qyqr?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dtr&singlePage=true&showDiscounts=true) |
| **Team** | USD 499 / yıl | 5 bilgisayar · Tek fatura | Otomasyon ekipleri | [Team Al](https://checkout.dodopayments.com/buy/pdt_0NnLCdgD69GiXDLRJ0K5v?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dtr&singlePage=true&showDiscounts=true) |
| **Department** | USD 1,499 / yıl | 20 bilgisayar · Air-Gap desteği | Sistem entegratörleri | [Department Al](https://checkout.dodopayments.com/buy/pdt_0Nq5QVTrbkJbWAUf8qoyn?redirect_url=https%3A%2F%2Fapi.liskinlabs.com%2Fcheckout%2Fsuccess%3Flang%3Dtr&singlePage=true&showDiscounts=true) |
| **Enterprise** | USD 4,999 / yıl | 100 bilgisayar · PO ve SLA | Fabrikalar ve OEM | [Kurumsal Fatura](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/SUPPORT.md#2-14-day-free-trial-upgrades--billing-dodo-payments-mor) |

<sub>Tüm bölgeler için standart USD fiyatı; kurumsal B2B teklifleri (`krl.requestCorporateInvoice`) ve vergi faturaları **Dodo Payments (Merchant of Record)** tarafından işlenir. Lisanslı kullanıcılar: <a href="https://api.liskinlabs.com/activate">Çevrimiçi Etkinleştir</a> · <a href="https://api.liskinlabs.com/airgap">Air-Gap .lic</a> · <a href="https://customer.dodopayments.com/login/bus_0NlrxPhrg9eHzPZKAgsF1">Müşteri Portalı</a> · <a href="mailto:info@liskinlabs.com">info@liskinlabs.com</a>.</sub>

---

## Hızlı Başlangıç, Gizlilik ve Yasal Uyarılar

**UI v1.12.8:** Tüm panolar ortak bir tasarım sistemi ve 6 dilde etkileşimli ipuçları (EN/RU/DE/TR/ES/IT) kullanır. `krl.ui.hoverTooltipsEnabled` ayarı veya Control Center üzerinden açılıp kapatılabilir.

```bash
code --install-extension LiskinLabs.kuka-krl-extension
```

Veriler yerel kalır ([PRIVACY.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/PRIVACY.md)). Sürüm geçmişi: [CHANGELOG.md](https://github.com/LiskinLabs/kuka-krl-extension/blob/main/CHANGELOG.md). Çevrimdışı kontroller **ISO 10218-1/-2** ve **ISO 13849-1** kapsamında SmartPAD üzerinde `T1` (`$OV_PRO <= 30%`) doğrulamasının yerini almaz. KUKA®, WorkVisual®, iiQWorks®, KUKA.Sim®, SmartPAD® ve KRL, KUKA Aktiengesellschaft / KUKA Roboter GmbH firmasının tescilli ticari markalarıdır.
