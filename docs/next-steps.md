# Nächste Schritte

## Den manuellen Integrationstest wiederholen

Verbinden Sie den Projektordner in Cowork, hinterlegen Sie die Ordneranweisungen und nutzen
Sie `prompts/start-cowork.md` für `TKT-1001`. Claude Code bleibt eine Alternative.
Die Cowork- und SharePoint-Anbindung wurde manuell getestet; die Einrichtung ist unter
`docs/sharepoint-setup.md` beschrieben.
Prüfen Sie, ob der interne Befund den Code richtig zitiert und der Antwortentwurf ohne
technische Interna auskommt. Danach kann der noch nicht durch einen Artikel abgedeckte
Fall `TKT-1005` bearbeitet werden.

## Den Wissenskreislauf vorführen

Prüfen Sie den fiktiv gelösten Fall `TKT-1004` und den zugehörigen Wissensvorschlag.
Geben Sie ihn nach eigener Prüfung lokal frei und stellen Sie mit `TKT-1005` eine ähnliche
Frage. Vergleichen Sie die herangezogenen Quellen und die fachliche Qualität der Antworten.

## Gemeinsame Portfolio-Beiträge

Mögliche fachliche Schwerpunkte wären Supportablauf, Artikelstruktur, reproduzierbare
Fehleranalysen und Eskalation sowie Auswertung, Qualitätssicherung und die kaufmännischen
Regeln des Demo-Produkts. Luca und Nicki können eigene Änderungen, Tests und Entscheidungen
im jeweiligen Git-Verlauf dokumentieren. Diese Liste beschreibt mögliche Beiträge.

## Wirkung tatsächlich messen

Die Datei `evaluation/scorecard.csv` ist eine leere Erfassungsvorlage. Nutzen Sie vergleichbare
Tickets mit vorab festgehaltener erwarteter Lösung. Bewerten Sie Belegtreue, fachliche Richtigkeit,
Vollständigkeit und Bearbeitungszeit. Trennen Sie Fallvorbereitung, Antwortentwurf und Reviewzeit.
Die Zeitangaben müssen gemessen werden. Ein Suchtreffer oder ein bestandener Unit-Test sagt
noch nichts über eingesparte Arbeitszeit oder die Richtigkeit einer Modellantwort aus.

Nutzen Sie zusätzlich die acht Fälle in `evaluation/optimizer-cases.json`, um die Antwortregeln
zu prüfen. Erfassen Sie echte Verbrauchswerte aus der verwendeten Laufzeit sowie Antwortumfang,
Unternehmensbezug und Vollständigkeit. Vergleichen Sie nur Läufe mit gleichem Modell und
Wissensstand. Die Quellenlimits und ihr Zeichenbudget sind in `docs/ai-optimizer.md` beschrieben.

## Danach

Auf dieser geprüften Basis können ein eigener Notion-Testexport und weitergehende Messreihen
hinzukommen. Das öffentliche Repository kann auf
einem Account mit dokumentierten Beiträgen beider Personen geführt oder geforkt werden.
Die lokale Laufzeitablage bleibt von der Veröffentlichung ausgeschlossen.
