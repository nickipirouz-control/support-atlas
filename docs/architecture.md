# Architektur und Stand

```mermaid
flowchart LR
  K[Freigegebene Markdown-Artikel] --> R[Lokale Suche]
  C[Fiktiver Produktcode] --> R
  T[Synthetisches Ticket] --> R
  R --> B[Kontextpaket mit Belegen]
  B --> A[Claude Cowork oder Claude Code: Analyse und Entwurf]
  G[KI-Antwortregeln und Quellenlimits] --> R
  G --> A
  A --> P[Wissensvorschlag]
  P --> H[Menschliche Prüfung]
  H --> L[Freigegebene lokale Ergänzung]
  L --> R
  K --> O[Obsidian-Vault]
  L --> O
```

Ein Wissensvorschlag speichert den Codeausschnitt und den SHA-256-Fingerabdruck der dazugehörigen
Datei. Vor der Freigabe und vor späterer Wiederverwendung werden beide überprüft. Eine Änderung
an der Datei erfordert eine neue Prüfung. Das ist bewusst konservativ und kann auch bei einer
unbeteiligten Codeänderung eine erneute Prüfung auslösen.

Die Stichwortsuche ist deterministisch und benötigt kein Modell. Ihr Rangwert dient zum Sortieren
und ist keine Erfolgswahrscheinlichkeit. Ein Titeltreffer zählt fünf Punkte, ein weiterer Begriff
in Text oder Schlagwörtern einen Punkt. Artikel benötigen mindestens drei Punkte. Diese einfache
Schwelle unterdrückt einzelne allgemeine Worttreffer und wurde noch nicht an einem großen,
unabhängigen Testbestand kalibriert. Die Auswahl von Codeausschnitten beruht ebenfalls auf
Texttreffern; sie ist keine vollständige statische Programmanalyse.

`config/answer-policy.json` legt die Grenzen des anfänglichen Quellenpakets fest. Die Auswahl
übernimmt ganze Artikel und Codequellen bis zur konfigurierten Anzahl und zum gemeinsamen
Zeichenbudget. Ausgelassene passende Quellen werden mit Pfad und Grund aufgeführt und können
gezielt nachgeladen werden. Das Budget misst Quelltextzeichen, keine Modell-Tokens.
Der Regelartikel `vault/configuration/CFG-ANSWER.md` ist mit Produktwissen verknüpft und wird
in Cowork über hinterlegte Ordneranweisungen und `COWORK.md` einmal pro Support-Sitzung
angefordert. Die optionale Claude-Code-Nutzung verweist über `CLAUDE.md` darauf.
Er ist keine freigegebene Produktlösung.
Belegtreue, Antwortstil und Scope müssen am tatsächlichen Modell getestet werden; hierfür liegen
acht noch nicht ausgeführte Prüffälle unter `evaluation/optimizer-cases.json` vor.

Die Qualität der fachlichen Lösung bleibt eine menschliche Prüfaufgabe. Ein vorhandener Beleg kann
eine Behauptung weiterhin unvollständig stützen. In der Demo wird weder die Identität des Reviewers
authentifiziert noch eine unabhängige zweite Person technisch erzwungen. Claude Code kann mit den
Dateirechten seines Benutzers Dateien ändern; die Anweisungen sind keine harte Sicherheitsgrenze.

## Später

- Notion-Export oder autorisierte API-Abfrage mit Quellversion und Änderungsdatum.
- Die manuell getestete SharePoint-Dateianbindung mit dem neuen Kundenportal-Workflow erneut durchspielen.
- Integration mit einem fiktiven Helpdesk, dann gegebenenfalls Jira Service Management.
- Gemessene Antwortqualität anhand festgehaltener Testfragen und fachlich bewerteter Antworten.
- Versionsgrenzen, fachliche Gültigkeitszeiträume und echte Rollen für Reviews.

## Kundenportal

Das neue ReportDesk-Portal baut auf denselben Berechtigungs-, Umsatz- und CSV-Funktionen auf.
Es ergänzt einen lokalen HTTP-Dienst, synthetische Rechnungen, gespeicherte Berichte und
eine eigene kundenfähige Wissenssammlung. [Portalarchitektur und Grenzen](reportdesk-portal.md).
Die internen SHA-geprüften Fallvorschläge und die Portalredaktion bleiben getrennte Workflows.
Der Kundenchat kann interne Artikel, Codebelege und die KI-Konfiguration nicht abrufen.
