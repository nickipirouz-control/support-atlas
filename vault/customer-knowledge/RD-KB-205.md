---
id: "RD-KB-205"
title: "EUR und USD getrennt auswerten"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "Währung Währungen EUR USD Dollar Euro Wechselkurs Umrechnung Gesamtbetrag"
synthetic: true
evidence: [{"file":"software/reportdesk/src/revenue.mjs","quote":"invoice.currency === currency","sha256":"f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"}]
---
# EUR und USD getrennt auswerten

## Kurzantwort
Wählen Sie EUR oder USD im Währungsfilter. ReportDesk berechnet die Umsätze der gewählten Währung getrennt. Es erfolgt keine automatische Umrechnung und keine gemeinsame Summe aus Euro und US-Dollar. Für einen Vergleich wechseln Sie zwischen den beiden Auswertungen.

## Problem
Rechnungen in unterschiedlichen Währungen erscheinen nicht gemeinsam in einer Umsatzsumme.

## Gültigkeitsbereich
Die Demo unterstützt EUR und USD als getrennte Berichtsfilter.

## Bearbeitungsweg
Prüfen Sie die Währung der Rechnung. Wählen Sie die passende Währung in der Umsatzübersicht. Der Monatsverlauf und die Rechnungsübersicht werden auf dieselbe Währung begrenzt. Speichern Sie bei Bedarf je Währung einen eigenen Bericht.

## Ausnahmen
Ein konsolidierter Wert benötigt zusätzliche fachlich definierte Wechselkurse und einen Stichtag. Wechselkurse und Umrechnungen sind in diesem Produktstand nicht vorhanden.

