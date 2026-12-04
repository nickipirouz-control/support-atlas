---
id: "RD-KB-203"
title: "Welche Rolle wird für den CSV-Export benötigt?"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "Export Berechtigung gesperrt fehlt Rolle Betrachter Viewer Analyst Administrator CSV"
synthetic: true
evidence: [{"file":"software/reportdesk/src/permissions.mjs","quote":"return ['admin', 'analyst'].includes(role);","sha256":"4adb4f186e42f1c5c63e4128a5e5dba6dca53200fff6a1f4a10274f460e48797"}]
---
# Welche Rolle wird für den CSV-Export benötigt?

## Kurzantwort
Für einen CSV-Export benötigen Sie im aktuellen Arbeitsbereich eine Analysten- oder Administratorrolle. Eine Betrachterrolle darf die Berichte und Rechnungen ansehen, aber keine CSV-Datei exportieren oder neue Berichtsauswahlen speichern. Bitte lassen Sie Ihre Rolle bei Bedarf durch die zuständige Administration prüfen.

## Problem
Der Bericht ist sichtbar, aber der CSV-Export ist nicht verfügbar oder wird abgelehnt.

## Gültigkeitsbereich
Die Rollen gelten innerhalb des jeweiligen Arbeitsbereichs. Berechtigungen eines anderen Arbeitsbereichs genügen nicht.

## Bearbeitungsweg
Prüfen Sie Ihr Profil und den gewählten Arbeitsbereich. Mit der passenden Rolle steht Monat als CSV in der Umsatz- und Rechnungsübersicht bereit. Die Datei enthält die Rechnungen des ausgewählten Monats und der ausgewählten Währung, einschließlich als Entwurf gekennzeichneter Einträge.

## Ausnahmen
Die Such- und Statusauswahl innerhalb der Tabelle verändert die angezeigte Liste, nicht den Umfang des Monats-CSV. In dieser Demo werden Rollen über Demo-Profile veranschaulicht; eine echte Benutzerverwaltung ist nicht implementiert.

