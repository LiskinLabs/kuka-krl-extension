# Çalışma Alanı Genelinde Kullanılmayan Kod Analizi (Dead-Code Analysis)

<span class="badge pro">Pro Özelliği</span>

Kod tabanınızın otomotiv üreticilerinin (VASS, BMW, Stellantis) yüksek standartlarını karşıladığından emin olun. Endüstriyel standartlar, sıfır kullanılmayan değişken içeren temiz ve optimize edilmiş kod tabanları gerektirir.

![Kullanılmayan Kod Analizi Gösterimi](/media/v1103/pro/safe-autorepair-and-cleanup/cleanup_unused_vars.gif)

## Nasıl Çalışır

KRL Engineering Toolkit, kapsamlı bir bağımlılık grafiği oluşturmak için tüm çalışma alanınızı (tüm `.src`, `.dat` ve `.sub` dosyalarını) dizine ekler:

* **Kullanılmayan Yerel Değişkenler**: Alt programlar içinde bildirilen ancak hiçbir yerde kullanılmayan yerel değişkenleri tarar.
* **Kullanılmayan Global Alt Programlar**: Bildirilen ancak çalışma alanında hiçbir zaman çağrılmayan `GLOBAL DEF` alt programlarını tanımlar.
* **Sahipsiz Sinyaller**: `.dat` dosyalarında tanımlanan ancak hiçbir zaman tetiklenmeyen veya okunmayan G/Ç sinyallerini vurgular.

## Kod Kalitesi Raporları

Kodun optimize edilmiş, temiz ve güvenli olduğunu müşterinize veya baş mühendisinize göstermek için yapılandırılmış bir kod tabanı sağlık raporu oluşturun. Komut Paletinden (`Ctrl+Shift+P`) `KRL: Generate Analysis Report` komutunu çalıştırın.

---

## v1.10.3 Ölü Kod Temizliği, Sıralama ve Git Hijyeni

![Otomatik Onarım ve Ölü Kod Önizlemesi](/media/v1103/pro/safe-autorepair-and-cleanup/autorepair_preview.png)
![Declarations Before Sorting](/media/v1103/free/sort-declarations/sort_before.png)
![Declarations After Sorting](/media/v1103/free/sort-declarations/sort_after.png)
![Acceptance Report ISO 10218](/media/v1103/pro/reports-and-acceptance/acceptance_report.png)


> [Tam Komut Başvuru Kılavuzuna Git →](/tr/guide/command-reference#suite-pro-safe-autorepair-and-cleanup)
