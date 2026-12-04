---
id: "RD-KB-201"
title: "Einen Umsatzbericht nach Monat und Währung erstellen"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "Bericht erstellen Monat Zeitraum Filter EUR USD Dashboard Monatsumsatz"
synthetic: true
evidence: [{"file":"software/reportdesk/src/report-service.mjs","quote":"return {month,currency};","sha256":"4c9d6c3172575c944450fd2bd3427ae9a551df9955926d16fa98cd9bfb234fbd"}]
---
# Einen Umsatzbericht nach Monat und Währung erstellen

## Kurzantwort
Wählen Sie in der Umsatzübersicht den gewünschten Monat und die Währung. Die Kennzahlen und die Rechnungsübersicht werden für diese Auswahl neu geladen. Wenn Sie die Auswahl später erneut verwenden möchten, können Sie den Bericht mit einer Analysten- oder Administratorrolle speichern.

## Problem
Sie möchten einen Monatsbericht erstellen oder die dargestellten Zahlen auf einen anderen Zeitraum eingrenzen.

## Gültigkeitsbereich
Die lokale ReportDesk-Demo bietet Monatsauswertungen für 2026 in EUR oder USD. Die Beispieldaten reichen von Januar bis November.

## Bearbeitungsweg
Öffnen Sie die Umsatzübersicht. Wählen Sie oben den Berichtsmonat und die Währung. Prüfen Sie die Kennzahlen und die darunter aufgeführten Rechnungen. Über Bericht speichern können berechtigte Personen die Auswahl unter einem eigenen Namen ablegen.

## Ausnahmen
Es werden nur Daten des aktuellen Arbeitsbereichs verwendet. Eine gespeicherte Auswahl ist kein unveränderlicher Abschlussbericht. Für Monate ohne passende Daten wird null angezeigt.

