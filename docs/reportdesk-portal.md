# ReportDesk: Kundenportal und Wissenskreislauf

ReportDesk ist ein vollständig fiktives B2B-Reportingprodukt. Das Portal macht seine Produktregeln
bedienbar und verbindet Kundenhilfe mit der internen Wissensarbeit in Support Atlas. Ideen für
Hilfecenter, quellenbasierte Antworten und Wissenspflege wurden aus dem eigenen RaumPilot-Projekt
übernommen und für ReportDesk neu umgesetzt. RaumPilot wurde nicht verändert.

## Start und Vorführung

1. Im Projektordner `npm start` ausführen oder unter Windows `Start-ReportDesk.cmd` öffnen.
2. `http://127.0.0.1:4185` öffnen. Das Terminal bleibt während der Nutzung geöffnet.
3. Mit Mara Weber im Arbeitsbereich Nordlicht Consulting starten. November 2026 und EUR zeigen
   12.930,00 Euro gebuchten Nettoumsatz aus drei Rechnungen und 7.050,00 Euro Entwürfe.
4. Einen Bericht speichern, unter „Gespeicherte Berichte“ öffnen und den gesamten Monat als CSV exportieren.
5. Rechnung INV-1042 öffnen und im Support besprechen. Die Rechnung ist ein Entwurf und zählt nicht zum Umsatz.
6. Im Profilmenü Ben Fischer wählen: Übersicht und Rechnungen sind lesbar, Speichern und Export gesperrt.
7. Mit Lena Sommer zu Hafenwerk Studio wechseln: eigene Rechnungen und eigene gespeicherte Berichte.
8. Mit Robin Keller die interne Wissenspflege öffnen. Dieses Profil hat keinen Kundenarbeitsbereich.

Die Daten sind deterministische Ausgangsdaten für Januar bis November 2026. Dezember ist bewusst
leer. Gespeicherte Berichte, Artikeländerungen und Feedback werden lokal in `runtime/reportdesk`
gespeichert. „Demo zurücksetzen“ legt vorher eine JSON-Sicherung unter `backups` an.

## Produktregeln

| Funktion | Tatsächliches Verhalten |
| --- | --- |
| Umsatz | Summe ausschließlich gebuchter Nettobeträge im gewählten Buchungsmonat und in der gewählten Währung |
| Währungen | EUR und USD getrennt, ohne Wechselkursumrechnung |
| Rechnungen | Einsicht und Filterung im eigenen Arbeitsbereich; kein Buchen oder Bearbeiten |
| Vormonatsvergleich | Prozentwert nur bei vorhandenem Vormonatsumsatz; sonst kein Prozentwert |
| Berichte | Namen, Monat und Währung speichern; beim Öffnen aktuelle Daten auswerten |
| CSV | Gesamter Monat und Währung, einschließlich Entwürfen; lokale Tabellensuche und Statusfilter begrenzen den Export nicht |
| Excel | UTF-8 mit BOM, Semikolon, CRLF und Dezimalkomma; keine XLSX-Erstellung |
| Rollen | Analyst und Administrator dürfen speichern/exportieren; Viewer liest; Redaktion verwaltet Kundenwissen |

## Kundenchat und Informationsgrenzen

```mermaid
flowchart LR
  A[Freigegebene Kundenartikel] --> R[Semantische Suche oder Stichwortsuche]
  Q[Kundenfrage] --> R
  Q --> P[Server prüft Rechnungsnummern und Arbeitsbereich]
  P --> D[Berechtigte Berichtsdaten]
  R --> C[Artikelantwort oder lokales Ollama-Modell]
  D --> C
  C --> U[Antwort mit Quellen]
  U --> F[Feedback oder Wissenslücke]
  F --> B[Internes Cowork-Paket]
  B --> E[Artikelentwurf als JSON]
  E --> H[Fachliche Prüfung und Freigabe]
  H --> A
  H --> O[Obsidian-Kundenhilfe]
```

`GET /api/articles` gibt nur freigegebene kundenfähige Artikel aus. Interne KB-Artikel, Code,
Konfiguration, Entwürfe, archivierte und ersetzte Versionen gelangen nicht über diese Route an
Kunden. Die Auswahl entsteht aus dem Wissensstand, nicht aus einer fest eingetragenen Antwort-ID.

Vor der Suche prüft der Server jede erkannte Rechnungsnummer gegen den Arbeitsbereich des Profils.
Unzugängliche Rechnungen führen zu einer neutralen Zugriffsantwort, ohne Modellaufruf. Bis zu drei
berechtigte Rechnungen dürfen pro Frage einbezogen werden. Das Modell sieht nur eine kleine
Projektion dieser Rechnungen sowie die Kennzahlen des gewählten Monats und der Währung.

Im Modus **Artikelantwort** wird die Kurzantwort des stärksten freigegebenen Treffers ausgegeben,
ohne Sprachmodell. Diese Antwort kann weniger differenziert auf eine Frage eingehen. Bei fehlendem
Treffer wird eine Wissenslücke erfasst, statt eine Produkteigenschaft zu erfinden.

Der optionale **Ollama-Modus** fragt ausschließlich `127.0.0.1:11434` ab. Das Modell muss bereits
lokal installiert sein und im Auswahlfeld erscheinen. Modelle werden nicht automatisch geladen
oder heruntergeladen. Für Semantik wird `qwen3-embedding:0.6b` benötigt. Ohne aktuellen Index
oder bei einem Verbindungsfehler verwendet das Portal die aktuellen Artikel per Stichwortsuche.
Nach einem Neustart wird der Vektorindex im Speicher neu aufgebaut.
Der Chat fordert kurze Antworten ohne zusätzliche Thinking-Ausgabe an und begrenzt den Aufruf
auf 90 Sekunden. Die Bedeutung von `think: false` ist in der
[offiziellen Ollama-Dokumentation](https://docs.ollama.com/capabilities/thinking) beschrieben.

Der Chat übernimmt die Wort- und Quellenbudgets aus `config/answer-policy.json`. Das anfängliche
Quellenpaket umfasst höchstens zwei Artikel und 12.000 Quelltextzeichen. Zu große Pakete,
Modellfehler oder ungültige Quellen-IDs führen zur kenntlich gemachten Artikelantwort. Eine
zwischenzeitlich archivierte oder ersetzte Quelle wird vor der Ausgabe erneut geprüft.
Das prüft Quellenzugehörigkeit, nicht automatisch jede Behauptung des Modells. Belegtreue und
fachliche Antwortqualität bleiben Gegenstand einer separaten Modellbewertung.

## Wissenspflege und Cowork

Die acht Ausgangsartikel liegen unter `vault/customer-knowledge`. Sie beschreiben die tatsächlich
implementierten Funktionen und tragen Codebelege in den internen Metadaten. Laufende Versionen,
Feedback, Wissenslücken und das Prüfprotokoll liegen in `runtime/reportdesk/knowledge.json`.

1. Eine unbeantwortbare Kundenfrage oder negatives Feedback erzeugt eine offene Wissenslücke.
2. Robin Keller öffnet „Für Cowork vorbereiten“. Das Paket landet unter
   `runtime/reportdesk/atlas/GAP-1001.md`. Es enthält passende freigegebene Artikel und gegebenenfalls
   Ausschnitte aus passenden Produktquellen mit aktuellem SHA-256. Ohne Treffer wird kein beliebiger
   Code als vermeintlich relevant angehängt.
3. Der Mitarbeiter fügt den Projektordner in Cowork hinzu und übergibt den angezeigten Arbeitsauftrag.
   Cowork liest `COWORK.md`, Antwortregeln und benötigte Originalquellen. Der Quellenimport aus
   SharePoint erfolgt über die dokumentierte Dateisynchronisierung, nicht über einen versteckten API-Zugang.
4. Cowork liefert JSON. „Entwurf importieren“ akzeptiert beispielsweise:

```json
{
  "title": "Eine konkrete ReportDesk-Anleitung",
  "search_description": "Passende Begriffe für die Suche",
  "gapId": "GAP-1001",
  "content": "## Kurzantwort\n…\n\n## Problem\n…\n\n## Gültigkeitsbereich\n…\n\n## Bearbeitungsweg\n…\n\n## Ausnahmen\n…"
}
```

5. Der Import ist immer ein Entwurf. Ein mitgelieferter Freigabestatus wird nicht übernommen.
   Nach Bearbeitung folgen „Zur Prüfung“ und die fachliche Freigabe mit Prüfvermerk.
6. Erst dann erreicht der Artikel das Kundenportal, den Chat und den Obsidian-Zweig Kundenhilfe.
   Eine neue Version ersetzt die alte erst bei Freigabe. Archivierung entfernt den Artikel aus dem Abruf.

Das ist ein KCS-orientierter Wissensprozess mit menschlicher Prüfung, kein Training von Modellgewichten.
Der interne alte CLI-Prozess für gelöste Tickets mit SHA-Prüfung bleibt zusätzlich erhalten.
Die Portalredaktion erzwingt Struktur, Status und Prüfvermerk; sie authentifiziert in dieser offenen
Demo keine echte zweite Person und führt bei importierten Artikeln keine automatische fachliche Codeprüfung aus.

## SharePoint und Obsidian

Die dateibasierte Verbindung zu Cowork und SharePoint wurde manuell getestet; die Einrichtung
steht in `sharepoint-setup.md`. Der neue Portalübergang kann zunächst vollständig lokal demonstriert
werden. Sein Ende-zu-Ende-Durchlauf mit tatsächlicher Cowork-Antwort und erneutem SharePoint-Sync
wird separat geprüft. Der Browser-Funktionstest ersetzt diesen Durchlauf nicht.

Verwenden Sie für die spätere gemeinsame Ablage einen eigenen synchronisierten Demo-Ordner.
Der lokale Dienst und seine JSON-Dateien haben keinen verteilten Mehrbenutzer-Lock. Zwei Rechner
sollen dieselbe aktive Wissensdatenbank nicht gleichzeitig verändern. Pakete und freigegebene
Wissensstände können gezielt ausgetauscht werden.

`npm run vault` baut die Ansicht neu. Im Ausgangsstand sind 43 Dokumente und 42 Verbindungen
enthalten. Neue freigegebene Kundenartikel erweitern den Zweig automatisch. Freigabe und
Archivierung lösen den Neuaufbau ebenfalls aus. Die feste SVG-Dokumentationsgrafik wird separat
über `node scripts/export-brain.mjs` aktualisiert.

## Technischer Aufbau und Prüfung

- `software/reportdesk/src/report-service.mjs`: Berichte, Filter und Arbeitsbereichsgrenzen.
- `software/reportdesk/portal/server.mjs`: lokaler HTTP-Dienst und geschützte API-Aktionen.
- `knowledge.mjs`: persistente Artikelzustände, Versionen, Lücken und Review-Protokoll.
- `retrieval.mjs`: dynamische Suche, lokaler Vektorindex und Versionsfingerabdruck.
- `support.mjs`: Kontextprüfung, Artikelantwort und optionaler Ollama-Aufruf.
- `atlas-bridge.mjs`: internes Quellenpaket für Cowork.
- `public/`: Oberfläche ohne Build-Schritt oder CDN.

`npm test` führt die Tests aus. In eingeschränkten Windows-Laufzeiten kann
`node --test --test-isolation=none tests/atlas.test.mjs tests/portal.test.mjs` verwendet werden.
Tests prüfen unter anderem Mandantentrennung, Rollen, Importstatus, Review-Gates,
veraltete Modellquellen, persistente Berichte und die Cowork-Übergabe.

Der Chrome-Durchlauf und seine Grenzen stehen in `evaluation/reportdesk-browser-check.json`.
Das installierte Modell `qwen3.8:27b` hat bei beiden lokalen Versuchen das Zeitlimit erreicht.
Eine erfolgreiche echte Modellantwort ist damit noch nicht nachgewiesen. Die Artikelantwort,
die modellierten Fehlerfälle und die serverseitigen Zugriffsprüfungen wurden erfolgreich geprüft.

Der Dienst bindet nur an die lokale Schnittstelle. Statische Dateien enthalten keine Laufzeitdaten.
Sitzungen werden im Speicher gehalten und gehen beim Neustart verloren. Die Demo ist für fiktive
Daten vorgesehen; produktive Authentifizierung, verteilte Datenbank, robuste Personenredaktion,
Backups mit Wiederherstellungsoberfläche und echte Ticketzustellung sind nicht implementiert.
