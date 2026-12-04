# Support Atlas

Eine lokale Wissensablage für einen Support-Assistenten mit **Claude Cowork**, verknüpftem Wissen
und nachvollziehbaren Lösungen. Claude Code kann alternativ verwendet werden.
Das fiktive SaaS-Produkt **ReportDesk** erstellt Umsatzberichte und CSV-Exporte für Geschäftskunden.
Produkt, Unternehmen, Rechnungen, Tickets und sämtliche Beispieldaten wurden für dieses
Portfolio-Projekt frei erfunden. Die Dokumentation und Wissensgrafiken zeigen ausschließlich die Demo.

## ReportDesk lokal öffnen

Unter Windows `Start-ReportDesk.cmd` doppelklicken oder im Projektordner `npm start` ausführen.
Das Kundenportal läuft unter **http://127.0.0.1:4185**. Node.js ab Version 20 genügt;
es gibt keine Paketinstallation und keine externen CDN-Abhängigkeiten.

- Monatsübersicht mit gebuchtem Nettoumsatz, Vormonatsvergleich, Rechnungen und Entwürfen.
- Getrennte Auswertungen für EUR und USD, gespeicherte Filter und Excel-kompatibler CSV-Export.
- Zwei fiktive Kundenarbeitsbereiche und fünf Profile zum Vorführen der Rollen.
- Acht freigegebene Hilfeartikel und ein Support-Chat mit sichtbaren Quellen.
- Optional lokaler Ollama-Chat und semantische Suche; die Artikelantwort funktioniert auch ohne Modell.
- Redaktion mit Wissenslücken, Entwurf, Prüfung, Freigabe, Versionen, Archiv und Protokoll.
- Interne Cowork-Quellenpakete und JSON-Entwurfsimport als Verbindung zu Support Atlas.

Das Portal ist eine **offene lokale Demo mit synthetischen Daten**, keine produktive Anmeldung.
Die fachlichen Regeln und Arbeitsbereichsgrenzen werden im Backend geprüft. Ein Wechsel zwischen
Demo-Profilen ist absichtlich frei möglich. Laufzeitdaten, private Konfiguration und Zugangsdaten
sind vom veröffentlichten Quellstand ausgeschlossen. Die Anwendung wird lokal gestartet.
RaumPilot bleibt ein eigenständiges Projekt. [Bedienung und Architektur](docs/reportdesk-portal.md).

Support Atlas verbindet freigegebene Hilfeartikel mit lesbarem Produktcode und synthetischen Tickets.
Nach einem gelösten Fall kann eine geprüfte Erkenntnis für die nächste Anfrage erhalten bleiben.
Die Wissensbeziehungen lassen sich in Obsidian öffnen.

![Obsidian-Graph der fiktiven ReportDesk-Demo mit Produktwissen, KI Optimizer, Lösungswissen, Supportfällen und Wissenspflege.](docs/images/obsidian-support-atlas-graph.png)

Die Graph-Ansicht zeigt den Produktkern **ReportDesk** mit Wissensseiten und Codekomponenten.
Der angeschlossene **Support** verzweigt in freigegebenes Lösungswissen, synthetische Fälle
und Wissenspflege. Der Screenshot zeigt die lokale Demo in Obsidian; alle dargestellten Inhalte
sind fiktiv. Die Anordnung dient als visuelle Referenz und wird von Obsidian nicht automatisch
positionsgetreu gespeichert. Unter **Produktwissen → KI Optimizer → Antwortregeln** sind die
Regeln zur Antwortvorbereitung angebunden.

![Brain-Übersicht: Produktkern mit Wissensseiten im Kreis, einem KI-Optimizer-Zweig und dem angeschlossenen Support.](docs/images/support-atlas-brain.png)

Die feste Übersicht zeigt im Ausgangsstand 43 Dokumente und 42 Verbindungen mit einer lesbaren,
farblich gegliederten Anordnung. [Brain-Grafik als SVG](docs/images/support-atlas-brain.svg).

## Was in dieser ersten Version funktioniert

- Lokale Fallvorbereitung mit einer transparenten Stichwortsuche in freigegebenen Artikeln.
- Relevante Codeausschnitte mit Dateipfad, Zeilennummern und Inhaltsfingerabdruck.
- Ein Kontextpaket für Cowork oder Claude Code und vorbereitete Cowork-Ordneranweisungen.
- Neue Wissensvorschläge mit Fallbezug und überprüfbaren Codebelegen.
- Getrennter Vorschlags- und Freigabeprozess. Änderungen am belegten Code machen einen Vorschlag ungültig.
- Eine generierte Obsidian-Ablage mit Links zwischen Artikeln, Softwarekomponenten und Fällen.
- Ein KI Optimizer mit Antwortregeln, Unternehmensbezug und konfigurierbaren Quellenlimits.
- Automatisierte Tests mit fiktiven Daten.

Die interne CLI selbst ruft kein Sprachmodell auf. **Claude Cowork übernimmt Analyse und Antwortentwurf**
mit dem verbundenen Projektordner. Die dateibasierte Cowork- und SharePoint-Anbindung wurde
manuell getestet; zusätzlich bestehen 32 automatisierte lokale Tests. Das Kundenportal verwendet
eine eigene Suche über freigegebene Kundenartikel: optional lokale Embeddings, andernfalls
Stichwortsuche. Sein Chat kann ein installiertes lokales Ollama-Modell verwenden.
Die lokale Dateiablage bedeutet keine rein lokale Modellverarbeitung.

## KI Optimizer

Unter **Produktwissen → KI Optimizer → Antwortregeln** steht, wie Claude Antworten vorbereitet:
standardmäßig im ReportDesk-Kontext, kurz und belegt, mit ausdrücklich allgemeinen Fragen als
Ausnahme. Die Zielwerte stehen in [config/answer-policy.json](config/answer-policy.json).
Die Voreinstellung umfasst ein Ziel von 100 Wörtern für den Kundenentwurf und zunächst höchstens
zwei Artikel sowie zwei Codequellen mit zusammen 12.000 Zeichen. Notwendige Bedingungen bleiben
erhalten; weitere Quellen werden bei Bedarf gezielt nachgeladen.

Das Werkzeug prüft die Grenzen des Quellenpakets. Antwortstil und Kontextbezug sind Anweisungen
an Claude; tatsächliche Antwortqualität und Tokenersparnis wurden noch nicht gemessen.
Siehe [Regelartikel](vault/configuration/CFG-ANSWER.md) und
[Recherche, Umsetzung und Messplan](docs/ai-optimizer.md).

## Start

Für **Cowork** öffnen Sie Claude Desktop und verbinden den gesamten Projektordner. Hinterlegen
Sie [die Ordneranweisungen](prompts/cowork-folder-instructions.txt) und verwenden Sie
[den Cowork-Startauftrag](prompts/start-cowork.md). [COWORK.md](COWORK.md) beschreibt den Ablauf.
Die Einrichtung und die Unterschiede zur lokalen CLI stehen in [docs/cowork-setup.md](docs/cowork-setup.md).

Die folgenden Befehle dienen der lokalen Vorbereitung und Prüfung des Projekts:

Node.js ab Version 20 genügt. Es werden keine npm-Pakete und keine Cloud-Ressourcen benötigt.

```bash
npm test
npm run check
npm run demo
npm run vault
npm start
```

Alternativ öffnen Sie **diesen Projektordner** in Claude Code, beispielsweise mit `claude` im Terminal.
Die Datei `CLAUDE.md` beschreibt den Arbeitsablauf. Verwenden Sie den Starttext aus
[prompts/start-ticket.md](prompts/start-ticket.md).
Unter Windows öffnet `Start-SupportAtlas.cmd` Claude Code im richtigen Ordner, wenn `claude`
installiert und über den Suchpfad erreichbar ist. Anmeldung und Modellnutzung laufen über Ihr
eigenes Claude-Konto und dessen Tarif; das lokale Projekt stellt keinen kostenlosen Claude-Zugang bereit.

Falls die eingeschränkte Ausführungsumgebung mit Node 24 den Testprozess mit `spawn EPERM`
abweist, kann der Test ohne separaten Unterprozess ausgeführt werden:

```bash
node --test --test-isolation=none tests/atlas.test.mjs
```

In Obsidian wählen Sie **Ordner als Vault öffnen** und öffnen `runtime/vault`.
Die Startseite heißt `START`. Die Graph-Ansicht zeigt dieselbe Hierarchie wie die Punktkarte:
`ReportDesk` verbindet Produktwissen und Code mit einem Support-Zweig für Fälle und Lösungswissen.
Im Ausgangsstand bilden alle 43 Dokumente ein zusammenhängendes Netz mit 42 Verbindungen. Fachliche Hinweise auf
weitere Dokumente sind weiterhin anklickbar, erzeugen aber keine zusätzlichen Graph-Linien.
Die kanonischen Quelldokumente behalten ihre vollständigen Querverweise für die Fallbearbeitung.
Für eine feste Punktdarstellung mit einem Mittelpunkt, Wissensseiten im Kreis und Support-Zweig
öffnen Sie `Wissensgehirn` in der Leseansicht. Die eingebettete SVG-Karte zeigt eine Auswahl
echter Notizverbindungen mit festen Positionen. Im nativen Graphen berechnet Obsidian die Anordnung
automatisch; ein exakt gleichmäßiger Kreis und die Richtung des Support-Zweigs sind nicht festgelegt.
`Wissenslandkarte.canvas` zeigt eine feste Kreisübersicht mit Dokumentkarten.
Siehe [die Anleitung zur Wissenslandkarte](docs/obsidian-map.md).

## Beispiel für den Wissensaufbau

Bei `TKT-1001` ist der Export für eine Betrachterrolle gesperrt. Der vorhandene Hilfeartikel und die
Codeprüfung erklären das Verhalten. Bei `TKT-1004` fehlen erstellte Rechnungen im Umsatzreport.
Für diesen Fall gibt es zunächst noch keinen passenden freigegebenen Artikel. Der Produktcode
zeigt, dass nur gebuchte Rechnungen berücksichtigt werden.

Nach einer fachlich geprüften Lösung kann daraus ein neuer Artikel entstehen. Eine spätere ähnliche
Anfrage findet dann auch diesen Artikel. Der Ablauf verändert die verfügbare Wissensbasis; er trainiert
keine Modellgewichte. Eine neue Erkenntnis kann sich als falsch erweisen und muss überprüft werden.

Siehe [den vollständigen Ablauf](docs/workflow.md) und [die Architektur](docs/architecture.md).

## Öffentliche Demo und spätere Anbindungen

Alle Produktnamen, Tickets, Daten, Artikel und Softwaredateien in diesem Projekt wurden eigens für
die Demo erstellt. Es wurden keine Arbeitgeber-Dokumente, Notion-Seiten, SharePoint-Inhalte,
Kundentickets oder Softwarebestandteile übernommen.

Die SharePoint-Anbindung nutzt eine über OneDrive synchronisierte Demo-Arbeitskopie, auf die
Cowork zugreifen kann. Die Einrichtung ist in [docs/sharepoint-setup.md](docs/sharepoint-setup.md)
beschrieben. Der [manuelle Integrationscheck](evaluation/manual-integration-check.json) hält den
erfolgreichen Praxistest fest. Tenant-Konfiguration und verbundene Konten sind kein Bestandteil
dieses öffentlichen Repositories. Eine direkte Notion- oder Microsoft-Graph-API-Anbindung ist
nicht implementiert; ein fiktiver Notion-Export zeigt die mögliche Quellstruktur.
Siehe [docs/integrations.md](docs/integrations.md).

`runtime/` bleibt lokal und ist von Git ausgeschlossen. Für echte Unternehmensdaten wäre zusätzlich
eine getrennte private Ablage mit passenden Zugriffsrechten nötig. Die Promptregeln und die
Review-Markierung der Demo ersetzen keine technische Berechtigungsprüfung.

## Projektbeiträge

Dies ist ein gemeinsames Portfolio-Grundgerüst für Luca und Nicki. Die erste technische Umsetzung,
Beispieldaten und Dokumentation wurden mit KI-Unterstützung erstellt. Eigene fachliche Anpassungen,
Tests und Beiträge können die beiden im weiteren Verlauf konkret dokumentieren. Eine persönliche
Autorenschaft einzelner Teile wird hier nicht vorweggenommen.

## Aufbau

```text
CLAUDE.md                  Arbeitsanweisung für Claude Code
vault/                     Freigegebenes Demo-Wissen und Komponentenbeschreibungen
software/reportdesk/src/   Eigenständig erstellter fiktiver Produktcode
fixtures/                  Synthetische Tickets
sample-exports/notion/     Fiktiver Markdown-Export, keine API-Verbindung
examples/                  Format eines neuen Wissensvorschlags
scripts/atlas.mjs          Lokale Werkzeuge
runtime/                   Lokale Kontextpakete, Vorschläge und freigegebenes Zusatzwissen
tests/                     Relevante Funktions- und Ablaufprüfungen
```
