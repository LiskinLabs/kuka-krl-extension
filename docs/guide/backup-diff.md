# KRC Backup Diff & Point Delta Inspector

<span class="badge pro">Pro Feature</span>

Compare current workspace logic and point coordinates against physical robot SmartPAD backup ZIP archives (KRC4 / KRC5).

![KRC Backup Diff Demo](/media/v1932/pro/krc-backup-diff/krc_backup_diff.gif)

## Capabilities

* **ZIP Backup Parsing**: Select any SmartPAD `.zip` archive without extracting it manually.
* **Component Point Delta Calculation**: Computes exact offset deltas (ΔX, ΔY, ΔZ, ΔA, ΔB, ΔC) for `E6POS`, `POS`, `E6AXIS`, and `AXIS` coordinates.
* **Side-by-Side Diff Viewer**: Visualizes additions, deletions, and coordinate shifts in real-time.

---

## v1.9.33 Studio Previews: Delta Table, ZIP Explorer, Event Log & KRL Git Graph

![KRC Backup 6D Point Delta Table](/media/v1932/pro/krc-backup-diff/krc_backup_delta_table.png)
![Backup ZIP Explorer UI](/media/v1932/pro/backup-zip-explorer/backup_zip_ui.png)
![KUKA Binary Event Log Decoder](/media/v1932/pro/event-log-inspector/event_log_table.png)
![KRL Revision Git Graph](/media/v1932/pro/git-graph-and-blame/git_graph_panel.png)

<video src="/media/v1932/pro/backup-zip-explorer/backup_zip_explorer.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>
<video src="/media/v1932/pro/git-graph-and-blame/git_graph_krl.mp4" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;margin-top:10px;"></video>


> [Full Command Reference & Step-by-Step Guide →](/guide/command-reference#suite-pro-krc-backup-diff)
