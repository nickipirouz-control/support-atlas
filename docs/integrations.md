# Lokale Basis, Notion und SharePoint

## Jetzt vorhanden

Die lokale CLI arbeitet mit Dateien. Unter `sample-exports/notion` liegt ein selbst
geschriebener fiktiver Markdown-Export. Er zeigt ein mögliches Eingabeformat und wird nicht automatisch
als freigegebene Lösung verwendet. Die Suche verwendet nur Artikel mit Freigabestatus.

Die dateibasierte Cowork- und SharePoint-Anbindung wurde manuell getestet. Den Status hält
`evaluation/manual-integration-check.json` fest. Eine Schritt-für-Schritt-Anleitung steht in
[sharepoint-setup.md](sharepoint-setup.md).

## SharePoint-Ablauf

Ein eigener Microsoft-365-Testbereich kann eine Dokumentbibliothek per OneDrive lokal bereitstellen.
Der synchronisierte Ordner muss vollständig heruntergeladen sein und in Cowork verbunden werden;
alternativ kann Claude Code darauf zugreifen. Der Git-Checkout und seine `.git`-Daten werden
unabhängig von der synchronisierten Demo-Arbeitskopie geführt. Die Arbeitskopie enthält die
zusammengehörenden Wissensdateien und Demo-Codequellen. Neue Inhalte müssen vor ihrer
Verwendung als Lösung fachlich geprüft werden.

Die Synchronisierung hält Dateien aktuell. Sie prüft keine fachliche Richtigkeit und ist kein Training
des Sprachmodells. Gleichzeitige Änderungen müssen bei Konflikten aufgelöst werden.

Die öffentliche Version enthält keine Konten, Mandantenadressen oder Zugangsdaten. Die
SharePoint-Anbindung erfolgt über Dateien, nicht über einen implementierten Microsoft-Graph-
Connector. Notion wird durch einen fiktiven Export dargestellt.

## Offizielle Dokumentation

- Cowork: https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork
- Cowork-Einrichtung im Projekt: [cowork-setup.md](cowork-setup.md)
- Claude Code: https://code.claude.com/docs/en/memory
- Obsidian Graph: https://obsidian.md/help/plugins/graph
- Microsoft OneDrive und SharePoint: https://support.microsoft.com/en-us/sharepoint/sync/sync-sharepoint-and-teams-files-with-your-computer
