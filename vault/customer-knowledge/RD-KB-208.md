---
id: "RD-KB-208"
title: "Gespeicherte Berichte wiederverwenden"
status: "approved"
audience: "customer"
revision: 1
scope: "reportdesk-help"
search_description: "Berichte speichern gespeicherter Bericht wieder öffnen teilen Team Auswahl Filter Name löschen"
synthetic: true
evidence: [{"file":"software/reportdesk/src/report-service.mjs","quote":"this.savedReports.filter(report=>report.workspaceId===workspace.id)","sha256":"4c9d6c3172575c944450fd2bd3427ae9a551df9955926d16fa98cd9bfb234fbd"}]
---
# Gespeicherte Berichte wiederverwenden

## Kurzantwort
Unter Gespeicherte Berichte finden Sie die Berichtsauswahlen Ihres Arbeitsbereichs. Öffnen Sie einen Eintrag, um Monat und Währung erneut anzuwenden. Berechtigte Personen können neue Auswahlen speichern oder vorhandene entfernen. Gespeichert werden die Filter, keine Kopie der Rechnungsdaten.

## Problem
Sie möchten einen wiederkehrenden Bericht aufrufen oder eine Auswahl für Ihr Team ablegen.

## Gültigkeitsbereich
Gespeicherte Berichte gehören zum Arbeitsbereich und sind für dessen Demo-Profile sichtbar. Speichern und Entfernen benötigen eine Analysten- oder Administratorrolle.

## Bearbeitungsweg
Wählen Sie Monat und Währung in der Umsatzübersicht. Klicken Sie auf Bericht speichern und vergeben Sie einen Namen. Öffnen Sie später Gespeicherte Berichte und wählen Sie den Eintrag. Die aktuelle Datenbasis wird mit den gespeicherten Filtern angezeigt.

## Ausnahmen
Ein gespeicherter Bericht ist keine unveränderliche Momentaufnahme. Andere Arbeitsbereiche erhalten keinen Zugriff. Das Zurücksetzen der Demo entfernt selbst angelegte Berichte und legt zuvor eine lokale Sicherung an.

