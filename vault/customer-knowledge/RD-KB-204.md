---
id: "RD-KB-204"
title: "CSV-Dateien in Excel richtig öffnen"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "CSV Excel Spalten eine Spalte Umlaute Codierung Semikolon Trennzeichen Import Zeichen"
synthetic: true
evidence: [{"file":"software/reportdesk/src/csv.mjs","quote":"const delimiter = locale === 'de-DE' ? ';' : ',';","sha256":"aab38c2f9572f4b2f4f704e9cdd2c7dbae0b3f53e614a400c4567262994fee14"}]
---
# CSV-Dateien in Excel richtig öffnen

## Kurzantwort
Importieren Sie die CSV-Datei in Excel über den Text- oder CSV-Import. Verwenden Sie UTF-8 als Codierung und das Semikolon als Trennzeichen. Der ReportDesk-Export ist für diese Einstellungen vorbereitet. Das direkte Öffnen per Doppelklick kann je nach Excel-Einstellung ein anderes Ergebnis liefern.

## Problem
Beim Öffnen der CSV-Datei steht alles in einer Spalte oder Umlaute werden falsch dargestellt.

## Gültigkeitsbereich
Der Download im Kundenportal verwendet das deutsche CSV-Format mit Semikolon, UTF-8-BOM und einer Kopfzeile. Beträge werden mit Dezimalkomma ausgegeben.

## Bearbeitungsweg
Laden Sie den Monats-CSV herunter. Öffnen Sie in Ihrem Tabellenprogramm den Import für Text- oder CSV-Dateien und wählen Sie die gespeicherte Datei. Prüfen Sie die Vorschau mit UTF-8 und Semikolon, bevor Sie die Daten übernehmen.

## Ausnahmen
Bezeichnungen und Importoptionen können sich je nach Tabellenprogramm und Version unterscheiden. Der Export enthält Werte und Rechnungsstatus, keine Excel-Formeln oder XLSX-Arbeitsmappe.

