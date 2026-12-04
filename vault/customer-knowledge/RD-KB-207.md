---
id: "RD-KB-207"
title: "Arbeitsbereiche und sichtbare Rechnungen"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "Arbeitsbereich Firma Unternehmen Rechnung nicht sichtbar anderer Kunde Zugang Daten Mandant"
synthetic: true
evidence: [{"file":"software/reportdesk/src/report-service.mjs","quote":"invoice.workspaceId===workspace.id","sha256":"4c9d6c3172575c944450fd2bd3427ae9a551df9955926d16fa98cd9bfb234fbd"}]
---
# Arbeitsbereiche und sichtbare Rechnungen

## Kurzantwort
ReportDesk zeigt nur Rechnungen und gespeicherte Berichte des aktuellen Arbeitsbereichs. Eine bekannte Rechnungsnummer gibt keinen Zugriff auf die Daten eines anderen Unternehmens. Prüfen Sie bei einer fehlenden Rechnung zuerst Ihr Profil und den angezeigten Arbeitsbereich.

## Problem
Eine erwartete Rechnung oder ein Bericht ist unter dem aktuellen Profil nicht sichtbar.

## Gültigkeitsbereich
Diese Demo trennt die Daten von Nordlicht Consulting und Hafenwerk Studio. Das Redaktionsprofil hat keine freigegebenen Kundenrechnungen.

## Bearbeitungsweg
Prüfen Sie den Arbeitsbereich im Kopfbereich. Vergleichen Sie ihn mit dem Arbeitsbereich, zu dem die Rechnung gehört. Die Demo-Einstellungen bieten fiktive Profile, um den Unterschied zu zeigen. Für eine echte Freigabe wäre die zuständige Administration verantwortlich.

## Ausnahmen
Der Demo-Profilwechsel ist offen und keine produktive Anmeldung. Artikel sind allgemeines Kundenwissen; aktuelle Rechnungsdaten werden separat und auf den aktuellen Arbeitsbereich begrenzt abgefragt.

