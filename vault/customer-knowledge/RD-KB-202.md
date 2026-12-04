---
id: "RD-KB-202"
title: "Warum fehlt eine Rechnung im Umsatz?"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "Rechnung fehlt erstellt Entwurf gebucht Umsatz Nettobetrag Status Differenz"
synthetic: true
evidence: [{"file":"software/reportdesk/src/revenue.mjs","quote":"invoice.status === 'posted'","sha256":"f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"}]
---
# Warum fehlt eine Rechnung im Umsatz?

## Kurzantwort
In den Umsatz zählen nur Rechnungen mit dem Status Gebucht im gewählten Buchungsmonat und in der gewählten Währung. Ein Entwurf erscheint gegebenenfalls in der Rechnungsübersicht, erhöht aber den gebuchten Umsatz nicht. Prüfen Sie daher Status, Berichtsmonat und Währung.

## Problem
Eine Rechnung ist in der Übersicht sichtbar, ihr Betrag fehlt jedoch in der Umsatzkennzahl.

## Gültigkeitsbereich
Diese Regel gilt für die fiktive Umsatzberechnung in ReportDesk. Die ausgewiesenen Beträge sind Nettobeträge.

## Bearbeitungsweg
Öffnen Sie die Rechnung in der Rechnungsübersicht. Vergleichen Sie ihren Status und die Währung mit den Filtern der Umsatzübersicht. Prüfen Sie den Buchungsmonat. Die Demo zeigt Rechnungen zur Einsicht; eine Buchung oder Statusänderung kann hier nicht ausgelöst werden.

## Ausnahmen
Eine erstellte Rechnung ist noch keine gebuchte Rechnung. Die CSV-Rechnungsübersicht kann auch Entwürfe enthalten und lässt sich deshalb nicht ohne Statusfilter mit der Umsatzkennzahl gleichsetzen.

