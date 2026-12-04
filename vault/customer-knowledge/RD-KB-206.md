---
id: "RD-KB-206"
title: "Warum zeigt mein Bericht null Umsatz?"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "null leer keine Daten kein Umsatz Zeitraum Monat Dezember Vorperiode Filter Buchungsmonat"
synthetic: true
evidence: [{"file":"software/reportdesk/src/revenue.mjs","quote":"invoice.postedMonth === month","sha256":"f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"}]
---
# Warum zeigt mein Bericht null Umsatz?

## Kurzantwort
Prüfen Sie zuerst den gewählten Monat und die Währung. Null Umsatz bedeutet, dass dafür keine gebuchten Rechnungen mit einem passenden Betrag vorhanden sind. Auch vorhandene Entwürfe erhöhen den Umsatz nicht. Die Beispieldaten der Demo reichen von Januar bis November 2026.

## Problem
Eine Auswertung enthält keine Rechnungen oder zeigt null als gebuchten Umsatz.

## Gültigkeitsbereich
Der Monatsfilter bezieht sich auf den Buchungsmonat. Eine Auswertung enthält nur Rechnungen aus Ihrem aktuellen Arbeitsbereich.

## Bearbeitungsweg
Wählen Sie zum Gegenprüfen November 2026 und EUR. Prüfen Sie danach den ursprünglichen Monat und die Währung. Öffnen Sie gegebenenfalls die Rechnungsübersicht und prüfen Sie die Statusangaben. Fehlt der Vorperiodenwert, wird keine prozentuale Veränderung berechnet.

## Ausnahmen
Null ist allein kein Nachweis für einen Fehler. Die Demo hat keine Daten für Dezember und keine automatische Datenanbindung. Rechnungen können im Portal nicht neu gebucht oder importiert werden.

