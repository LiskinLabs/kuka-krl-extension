# KRC Backup Diff ve Nokta Delta İnceleyicisi

<span class="badge pro">Pro Özellik</span>

Mevcut çalışma alanı mantığını ve nokta koordinatlarını fiziksel robot SmartPAD yedek ZIP arşivleri (KRC4 / KRC5) ile karşılaştırın.

![KRC Backup Diff Demo](/media/v1932/pro/krc-backup-diff/krc_backup_diff.gif)

## Yetenekler

* **ZIP Yedekleme Ayrıştırması**: SmartPAD `.zip` arşivini manuel olarak açmadan doğrudan seçin ve inceleyin.
* **Bileşen Nokta Delta Hesaplaması**: `E6POS`, `POS`, `E6AXIS` ve `AXIS` koordinatları için kesin ofset farklarını (ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC) hesaplar.
* **Yan Yana Diff Görüntüleyici**: Eklemeleri, silmeleri ve koordinat kaymalarını gerçek zamanlı olarak görselleştirir.

---

## v1.9.33 Önizlemeler: Delta Tablosu, ZIP Gezgini, Olay Günlüğü ve Git Grafiği

![KRC Backup 6D Point Delta Table](/media/v1932/pro/krc-backup-diff/krc_backup_delta_table.png)
![Backup ZIP Explorer UI](/media/v1932/pro/backup-zip-explorer/backup_zip_ui.png)
![KUKA Binary Event Log Decoder](/media/v1932/pro/event-log-inspector/event_log_table.png)
![KRL Revision Git Graph](/media/v1932/pro/git-graph-and-blame/git_graph_panel.png)

<video src="/media/v1932/pro/backup-zip-explorer/backup_zip_explorer.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/git-graph-and-blame/git_graph_krl.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Tam Komut Başvuru Kılavuzuna Git →](/tr/guide/command-reference#suite-pro-krc-backup-diff)
