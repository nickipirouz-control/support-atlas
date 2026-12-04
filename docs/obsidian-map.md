# Die Wissenslandkarte öffnen

Öffnen Sie in Obsidian den Ordner `runtime/vault` als Vault. Die Datei `START` führt zum
zentralen Knoten `ReportDesk` und zum Bereich `Support`.

## Referenz für die GitHub-Dokumentation

![Gewünschte Darstellung des Support-Atlas-Graphen](images/obsidian-support-atlas-graph.png)

Dieser vom Nutzer ausgewählte Screenshot ist die visuelle Referenz für die öffentliche
Dokumentation: Wissensseiten und Codekomponenten um `ReportDesk`, ein angeschlossener
Support-Zweig und separate Bereiche für Lösungswissen, Fälle und Wissenspflege. Das Bild
ist unverändert gespeichert und zeigt ausschließlich die fiktive Demo. Es dokumentiert eine
Ansicht einschließlich des KI Optimizers; es ist keine Datei mit gespeicherten Graph-Positionen.

Öffnen Sie nicht den gesamten Projektordner als Vault. Dort stehen Quelldateien und erzeugte
Notizen nebeneinander; dadurch entstehen im Graphen zwei Netze mit unterschiedlichen Namen.
Falls der gesamte Projektordner bereits geöffnet ist, begrenzen Sie die Graph-Suche auf
`path:"runtime/vault" -file:START -file:Wissenslandkarte -file:Wissensgehirn`.

## Feste Punktkarte mit einem Mittelpunkt

Öffnen Sie die Notiz `Wissensgehirn` in der Leseansicht. Sie zeigt eine SVG-Karte mit einem
zentralen Produktknoten, siebzehn Wissens- und Codeknoten im exakten Kreis sowie einem
Support-Zweig. Jede Linie wird gegen die vorhandenen Notizlinks geprüft. Die native Graph-Ansicht
verwendet dieselbe Hierarchie. Die Karte hat feste Positionen, während Obsidian die Punkte in
der Graph-Ansicht automatisch anordnet.

An `Produktwissen` hängt außerdem der Bereich `KI Optimizer` mit der Notiz `Antwortregeln`.
Hier sind die Vorgaben für die Antwortvorbereitung sichtbar, ohne zusätzliche Querlinien
zwischen den einzelnen Wissensseiten zu erzeugen.

![Aktuelle Brain-Übersicht mit KI Optimizer und Antwortregeln](images/support-atlas-brain.png)

Die exportierte Grafik liegt auch als `docs/images/support-atlas-brain.svg` vor. Sie enthält keine
lokalen Dateipfade. `node scripts/export-brain.mjs` erzeugt diese SVG aus dem aktuellen Vault.
Mit dem optionalen lokalen Modul `sharp` erzeugt `node scripts/export-brain.mjs --png` zusätzlich
die PNG und aktualisiert die Vorschau. Die normale Fallbearbeitung benötigt dieses Modul nicht.

## Graph-Ansicht mit Punkten

Die Graph-Ansicht berechnet die Anordnung automatisch aus den Links. `ReportDesk` ist der
einzige Produktkern: zwölf Grundlagen, drei Codekomponenten und die beiden Bereichsnotizen
Produktwissen und Quellcode sind direkt daran angebunden. Ein eigener Support-Zweig führt
zu Lösungswissen, Fällen und Wissenspflege. Die 43 Dokumente haben im Ausgangsstand insgesamt 42 Verbindungen,
einschließlich des angehängten KI Optimizers.
Die Position eines einzelnen Punkts wird in dieser Ansicht nicht festgesetzt.

Fachliche Hinweise auf weitere Dokumente bleiben als normale Obsidian-URI-Links anklickbar.
Sie erzeugen keine weiteren Linien im Graphen. Zusätzlich stehen ihre IDs in `related_ids`.
Die ursprünglichen Quelldokumente in `vault/` behalten alle fachlichen Querverweise für Claude
und die Fallbearbeitung. Der erzeugte Obsidian-Vault ist eine übersichtliche Darstellung davon.

Schließen und öffnen Sie eine bereits angezeigte Graph-Ansicht nach dem Neuaufbau des Vaults.
Falls es unübersichtlich wirkt, öffnen Sie rechts die Graph-Einstellungen. Mit Abstoßung,
Verbindungslänge und Zentrierung lässt sich die Darstellung anpassen.

Für Farbgruppen stehen folgende Tags bereit:

| Suchabfrage | Inhalt | Mögliche Farbe |
|---|---|---|
| `tag:#atlas/hub` | Bereichsknoten | Gold |
| `tag:#atlas/product` | Produktgrundlagen | Blau |
| `tag:#atlas/code` | Softwarekomponenten | Violett |
| `tag:#atlas/knowledge` | Freigegebenes Lösungswissen | Grün |
| `tag:#atlas/ticket` | Fiktive Supportfälle | Rosa |
| `tag:#atlas/process` | Prozess | Türkis |
| `tag:#atlas/config` | KI-Antwortregeln und Konfiguration | Grün |

Fügen Sie die Gruppen im Abschnitt Farbgruppen der Graph-Einstellungen hinzu. Die generierte
Konfiguration legt sinnvolle Abstände als Ausgangspunkt an, sobald noch keine eigene Graph-
Konfiguration existiert. Vorhandene Einstellungen werden beim Neuaufbau beibehalten.

## Kreisübersicht mit festen Positionen

Öffnen Sie `Wissenslandkarte.canvas` im Dateibaum. Diese Ansicht ordnet zwölf Produktgrundlagen
im Kreis um ReportDesk an. Rechts verzweigt der Support in Lösungswissen, Fälle und Wissenspflege;
unten liegen die Codekomponenten. Die Elemente sind Dokumentkarten. Die Punktdarstellung bleibt
die separate Graph-Ansicht.

Falls Obsidian die Canvas-Datei nicht als Übersicht öffnet, aktivieren Sie unter Einstellungen →
Integrierte Erweiterungen (Core plugins) die Erweiterung Canvas.

Die Übersicht ist generiert. Dauerhafte inhaltliche Änderungen gehören in `vault/` und werden
anschließend mit `npm run vault` übernommen. Eigene zusätzliche Notizen im generierten Vault
bleiben beim Neuaufbau erhalten. Bereits generierte Notizen und die generierte Canvas werden
aus ihren Quelldateien neu geschrieben.

Offizielle Dokumentation: https://obsidian.md/help/plugins/graph und https://obsidian.md/help/plugins/canvas
