# Support Atlas mit Claude Cowork nutzen

## Einrichtung in der Desktop-App

1. Installieren oder aktualisieren Sie Claude Desktop über https://claude.com/download und
   melden Sie sich mit einem Konto mit Cowork-Zugang an.
2. Starten Sie eine Cowork-Aufgabe und verbinden Sie den gesamten Ordner `support-atlas`.
   Bei der vereinheitlichten Chat-/Cowork-Oberfläche kann die Auswahl anders aussehen.
3. Tragen Sie den Text aus `prompts/cowork-folder-instructions.txt` als Ordner- oder
   Projektanweisungen ein. Verlassen Sie sich für Cowork nicht auf das automatische Laden
   einer für Claude Code vorgesehenen `CLAUDE.md`.
4. Nutzen Sie den Auftrag aus `prompts/start-cowork.md`. Lassen Sie die Desktop-App für den
   Zugriff auf lokale Dateien geöffnet und verbunden.

Ein möglicher lokaler Projektpfad ist `C:\Projekte\support-atlas`.
Die Dateien in `runtime/vault` dienen Obsidian. Cowork benötigt zusätzlich die Quellartikel,
den Demo-Code, die Konfiguration und das vorbereitete Ticketpaket aus dem Hauptordner.

## Grenzen der Laufzeit

Die Projektdateien liegen lokal; die Modellverarbeitung ist damit nicht rein lokal. Die aktuelle
Cowork-Dokumentation beschreibt eine isolierte Ausführung auf Anthropic-Servern und den Zugriff
auf lokale Dateien über die Desktop-App. Eine lokale Node.js- oder Claude-Code-Installation wird
dadurch nicht automatisch zur Cowork-Laufzeit. Der tatsächliche Dateizugriff und verfügbare
Werkzeuge müssen im ersten Durchlauf geprüft werden.

Das Quellenpaket lässt sich vorher lokal mit `node scripts/atlas.mjs triage TKT-1001` erstellen.
Die CLI prüft dabei Freigabestatus, Codebelege und die konfigurierten Quellenlimits. Cowork kann
das Paket und die passenden Originaltexte lesen. Ein vorhandener Snapshot ist keine Garantie
dafür, dass sich die Quellen seit seiner Erstellung nicht geändert haben.

`Start-SupportAtlas.cmd` startet weiterhin die optionale Claude-Code-CLI. Für Cowork wird die
Desktop-App verwendet. Die dateibasierte Cowork- und SharePoint-Anbindung wurde manuell
getestet. Konten, Tarife und Tenant-Konfiguration werden durch den jeweiligen Benutzer eingerichtet.

## SharePoint einrichten

Die Wissensbibliothek wird in einem eigenen Testbereich per OneDrive synchronisiert.
Die vollständige Anleitung steht unter [sharepoint-setup.md](sharepoint-setup.md).
Eine direkte Microsoft-Graph-API-Anbindung ist nicht implementiert. Die Git-Ablage des Codes
bleibt von der synchronisierten Arbeitskopie getrennt.

## Offizielle Quellen

- Cowork-Einrichtung, Ordneranweisungen und Verfügbarkeit:
  https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork
- Cowork-Projekte:
  https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork
- SharePoint-Synchronisierung:
  https://support.microsoft.com/en-us/sharepoint/sync/sync-sharepoint-and-teams-files-with-your-computer
