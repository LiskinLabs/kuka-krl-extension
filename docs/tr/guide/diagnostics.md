# Endüstriyel Güvenlik ve Teşhisler

<span class="badge pro">Pro Özellik</span>

Gerçek robot kontrol ünitesinde kod çalıştırmadan önce sözdizimi çökmelerini, başlatılmamış koordinat sistemlerini ve fiziksel çarpışma risklerini tespit edin.

## Blok Kapanış Dengesi (Block Balance)

Eksik veya yetim kalmış blok sonlarını (`IF/ENDIF`, `FOR/ENDFOR`, `LOOP/ENDLOOP`) işaretler.

## Tip Doğrulama ve Çarpışma Koruması

Geçerli yordamda aktif `$TOOL` veya `$BASE` değerleri başlatılmadan önce hareket komutları (`PTP`, `LIN`, `CIRC`) tanımlanırsa uyarır.

## Sessiz Hata Engelleyici (ASCII Dışı / Kiril Karakterler)

Yürütülebilir satırların içindeki Kiril veya görünmeyen ASCII dışı karakterler KRC denetleyicilerinde sessiz derleme çökmelerine neden olur. Pro güvenlik denetimi bunları anında işaretler.

![Endüstriyel Teşhisler](/media/v1932/free/control-center/control_center_teaser.gif)

---

## v1.9.33 Stüdyo Kanıtları: Sözdizimi ve LSP, Safety Lens, Otomatik Onarım ve Teşhis

![KRL Akıllı Otomatik Tamamlama ve Sistem Değişkenleri](/media/v1932/free/syntax-and-lsp/lsp_autocomplete.png)
![Gerçek Zamanlı Sözdizimi ve Anlamsal Hata Tanılaması](/media/v1932/free/syntax-and-lsp/lsp_syntax_error_before.png)
![KRL Sözdizimi, Hover, Referanslar, Katlama ve Hızlı Düzeltme Demosu](/media/v1932/free/syntax-and-lsp/syntax_and_lsp_demo.gif)
![Safety Lens Crimson Overlays](/media/v1932/pro/safety-lens/safety_lens.png)
![Auto-Repair Side-by-Side Diff](/media/v1932/pro/safe-autorepair-and-cleanup/autorepair_preview.png)
![Full Workspace Problems Panel](/media/v1932/free/workspace-validation/workspace_problems_panel.png)
![Inline Error Lens](/media/v1932/free/error-lens/error_lens_inline.gif)


> [Tam Komut Başvuru Kılavuzuna Git →](/tr/guide/command-reference#suite-pro-safety-lens)
> [Sözdizimi ve LSP Demosunu Aç →](/tr/guide/command-reference#suite-free-syntax-and-lsp)
