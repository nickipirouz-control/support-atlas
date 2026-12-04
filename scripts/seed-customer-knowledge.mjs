import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {ROOT,noteText} from './atlas.mjs';

const definitions=[
  ['201','Einen Umsatzbericht nach Monat und Währung erstellen','Bericht erstellen Monat Zeitraum Filter EUR USD Dashboard Monatsumsatz',
    'Wählen Sie in der Umsatzübersicht den gewünschten Monat und die Währung. Die Kennzahlen und die Rechnungsübersicht werden für diese Auswahl neu geladen. Wenn Sie die Auswahl später erneut verwenden möchten, können Sie den Bericht mit einer Analysten- oder Administratorrolle speichern.',
    'Sie möchten einen Monatsbericht erstellen oder die dargestellten Zahlen auf einen anderen Zeitraum eingrenzen.',
    'Die lokale ReportDesk-Demo bietet Monatsauswertungen für 2026 in EUR oder USD. Die Beispieldaten reichen von Januar bis November.',
    'Öffnen Sie die Umsatzübersicht. Wählen Sie oben den Berichtsmonat und die Währung. Prüfen Sie die Kennzahlen und die darunter aufgeführten Rechnungen. Über Bericht speichern können berechtigte Personen die Auswahl unter einem eigenen Namen ablegen.',
    'Es werden nur Daten des aktuellen Arbeitsbereichs verwendet. Eine gespeicherte Auswahl ist kein unveränderlicher Abschlussbericht. Für Monate ohne passende Daten wird null angezeigt.',
    'software/reportdesk/src/report-service.mjs','return {month,currency};'],
  ['202','Warum fehlt eine Rechnung im Umsatz?','Rechnung fehlt erstellt Entwurf gebucht Umsatz Nettobetrag Status Differenz',
    'In den Umsatz zählen nur Rechnungen mit dem Status Gebucht im gewählten Buchungsmonat und in der gewählten Währung. Ein Entwurf erscheint gegebenenfalls in der Rechnungsübersicht, erhöht aber den gebuchten Umsatz nicht. Prüfen Sie daher Status, Berichtsmonat und Währung.',
    'Eine Rechnung ist in der Übersicht sichtbar, ihr Betrag fehlt jedoch in der Umsatzkennzahl.',
    'Diese Regel gilt für die fiktive Umsatzberechnung in ReportDesk. Die ausgewiesenen Beträge sind Nettobeträge.',
    'Öffnen Sie die Rechnung in der Rechnungsübersicht. Vergleichen Sie ihren Status und die Währung mit den Filtern der Umsatzübersicht. Prüfen Sie den Buchungsmonat. Die Demo zeigt Rechnungen zur Einsicht; eine Buchung oder Statusänderung kann hier nicht ausgelöst werden.',
    'Eine erstellte Rechnung ist noch keine gebuchte Rechnung. Die CSV-Rechnungsübersicht kann auch Entwürfe enthalten und lässt sich deshalb nicht ohne Statusfilter mit der Umsatzkennzahl gleichsetzen.',
    'software/reportdesk/src/revenue.mjs',"invoice.status === 'posted'"],
  ['203','Welche Rolle wird für den CSV-Export benötigt?','Export Berechtigung gesperrt fehlt Rolle Betrachter Viewer Analyst Administrator CSV',
    'Für einen CSV-Export benötigen Sie im aktuellen Arbeitsbereich eine Analysten- oder Administratorrolle. Eine Betrachterrolle darf die Berichte und Rechnungen ansehen, aber keine CSV-Datei exportieren oder neue Berichtsauswahlen speichern. Bitte lassen Sie Ihre Rolle bei Bedarf durch die zuständige Administration prüfen.',
    'Der Bericht ist sichtbar, aber der CSV-Export ist nicht verfügbar oder wird abgelehnt.',
    'Die Rollen gelten innerhalb des jeweiligen Arbeitsbereichs. Berechtigungen eines anderen Arbeitsbereichs genügen nicht.',
    'Prüfen Sie Ihr Profil und den gewählten Arbeitsbereich. Mit der passenden Rolle steht Monat als CSV in der Umsatz- und Rechnungsübersicht bereit. Die Datei enthält die Rechnungen des ausgewählten Monats und der ausgewählten Währung, einschließlich als Entwurf gekennzeichneter Einträge.',
    'Die Such- und Statusauswahl innerhalb der Tabelle verändert die angezeigte Liste, nicht den Umfang des Monats-CSV. In dieser Demo werden Rollen über Demo-Profile veranschaulicht; eine echte Benutzerverwaltung ist nicht implementiert.',
    'software/reportdesk/src/permissions.mjs',"return ['admin', 'analyst'].includes(role);"],
  ['204','CSV-Dateien in Excel richtig öffnen','CSV Excel Spalten eine Spalte Umlaute Codierung Semikolon Trennzeichen Import Zeichen',
    'Importieren Sie die CSV-Datei in Excel über den Text- oder CSV-Import. Verwenden Sie UTF-8 als Codierung und das Semikolon als Trennzeichen. Der ReportDesk-Export ist für diese Einstellungen vorbereitet. Das direkte Öffnen per Doppelklick kann je nach Excel-Einstellung ein anderes Ergebnis liefern.',
    'Beim Öffnen der CSV-Datei steht alles in einer Spalte oder Umlaute werden falsch dargestellt.',
    'Der Download im Kundenportal verwendet das deutsche CSV-Format mit Semikolon, UTF-8-BOM und einer Kopfzeile. Beträge werden mit Dezimalkomma ausgegeben.',
    'Laden Sie den Monats-CSV herunter. Öffnen Sie in Ihrem Tabellenprogramm den Import für Text- oder CSV-Dateien und wählen Sie die gespeicherte Datei. Prüfen Sie die Vorschau mit UTF-8 und Semikolon, bevor Sie die Daten übernehmen.',
    'Bezeichnungen und Importoptionen können sich je nach Tabellenprogramm und Version unterscheiden. Der Export enthält Werte und Rechnungsstatus, keine Excel-Formeln oder XLSX-Arbeitsmappe.',
    'software/reportdesk/src/csv.mjs',"const delimiter = locale === 'de-DE' ? ';' : ',';"],
  ['205','EUR und USD getrennt auswerten','Währung Währungen EUR USD Dollar Euro Wechselkurs Umrechnung Gesamtbetrag',
    'Wählen Sie EUR oder USD im Währungsfilter. ReportDesk berechnet die Umsätze der gewählten Währung getrennt. Es erfolgt keine automatische Umrechnung und keine gemeinsame Summe aus Euro und US-Dollar. Für einen Vergleich wechseln Sie zwischen den beiden Auswertungen.',
    'Rechnungen in unterschiedlichen Währungen erscheinen nicht gemeinsam in einer Umsatzsumme.',
    'Die Demo unterstützt EUR und USD als getrennte Berichtsfilter.',
    'Prüfen Sie die Währung der Rechnung. Wählen Sie die passende Währung in der Umsatzübersicht. Der Monatsverlauf und die Rechnungsübersicht werden auf dieselbe Währung begrenzt. Speichern Sie bei Bedarf je Währung einen eigenen Bericht.',
    'Ein konsolidierter Wert benötigt zusätzliche fachlich definierte Wechselkurse und einen Stichtag. Wechselkurse und Umrechnungen sind in diesem Produktstand nicht vorhanden.',
    'software/reportdesk/src/revenue.mjs','invoice.currency === currency'],
  ['206','Warum zeigt mein Bericht null Umsatz?','null leer keine Daten kein Umsatz Zeitraum Monat Dezember Vorperiode Filter Buchungsmonat',
    'Prüfen Sie zuerst den gewählten Monat und die Währung. Null Umsatz bedeutet, dass dafür keine gebuchten Rechnungen mit einem passenden Betrag vorhanden sind. Auch vorhandene Entwürfe erhöhen den Umsatz nicht. Die Beispieldaten der Demo reichen von Januar bis November 2026.',
    'Eine Auswertung enthält keine Rechnungen oder zeigt null als gebuchten Umsatz.',
    'Der Monatsfilter bezieht sich auf den Buchungsmonat. Eine Auswertung enthält nur Rechnungen aus Ihrem aktuellen Arbeitsbereich.',
    'Wählen Sie zum Gegenprüfen November 2026 und EUR. Prüfen Sie danach den ursprünglichen Monat und die Währung. Öffnen Sie gegebenenfalls die Rechnungsübersicht und prüfen Sie die Statusangaben. Fehlt der Vorperiodenwert, wird keine prozentuale Veränderung berechnet.',
    'Null ist allein kein Nachweis für einen Fehler. Die Demo hat keine Daten für Dezember und keine automatische Datenanbindung. Rechnungen können im Portal nicht neu gebucht oder importiert werden.',
    'software/reportdesk/src/revenue.mjs','invoice.postedMonth === month'],
  ['207','Arbeitsbereiche und sichtbare Rechnungen','Arbeitsbereich Firma Unternehmen Rechnung nicht sichtbar anderer Kunde Zugang Daten Mandant',
    'ReportDesk zeigt nur Rechnungen und gespeicherte Berichte des aktuellen Arbeitsbereichs. Eine bekannte Rechnungsnummer gibt keinen Zugriff auf die Daten eines anderen Unternehmens. Prüfen Sie bei einer fehlenden Rechnung zuerst Ihr Profil und den angezeigten Arbeitsbereich.',
    'Eine erwartete Rechnung oder ein Bericht ist unter dem aktuellen Profil nicht sichtbar.',
    'Diese Demo trennt die Daten von Nordlicht Consulting und Hafenwerk Studio. Das Redaktionsprofil hat keine freigegebenen Kundenrechnungen.',
    'Prüfen Sie den Arbeitsbereich im Kopfbereich. Vergleichen Sie ihn mit dem Arbeitsbereich, zu dem die Rechnung gehört. Die Demo-Einstellungen bieten fiktive Profile, um den Unterschied zu zeigen. Für eine echte Freigabe wäre die zuständige Administration verantwortlich.',
    'Der Demo-Profilwechsel ist offen und keine produktive Anmeldung. Artikel sind allgemeines Kundenwissen; aktuelle Rechnungsdaten werden separat und auf den aktuellen Arbeitsbereich begrenzt abgefragt.',
    'software/reportdesk/src/report-service.mjs','invoice.workspaceId===workspace.id'],
  ['208','Gespeicherte Berichte wiederverwenden','Berichte speichern gespeicherter Bericht wieder öffnen teilen Team Auswahl Filter Name löschen',
    'Unter Gespeicherte Berichte finden Sie die Berichtsauswahlen Ihres Arbeitsbereichs. Öffnen Sie einen Eintrag, um Monat und Währung erneut anzuwenden. Berechtigte Personen können neue Auswahlen speichern oder vorhandene entfernen. Gespeichert werden die Filter, keine Kopie der Rechnungsdaten.',
    'Sie möchten einen wiederkehrenden Bericht aufrufen oder eine Auswahl für Ihr Team ablegen.',
    'Gespeicherte Berichte gehören zum Arbeitsbereich und sind für dessen Demo-Profile sichtbar. Speichern und Entfernen benötigen eine Analysten- oder Administratorrolle.',
    'Wählen Sie Monat und Währung in der Umsatzübersicht. Klicken Sie auf Bericht speichern und vergeben Sie einen Namen. Öffnen Sie später Gespeicherte Berichte und wählen Sie den Eintrag. Die aktuelle Datenbasis wird mit den gespeicherten Filtern angezeigt.',
    'Ein gespeicherter Bericht ist keine unveränderliche Momentaufnahme. Andere Arbeitsbereiche erhalten keinen Zugriff. Das Zurücksetzen der Demo entfernt selbst angelegte Berichte und legt zuvor eine lokale Sicherung an.',
    'software/reportdesk/src/report-service.mjs','this.savedReports.filter(report=>report.workspaceId===workspace.id)']
];
const directory=path.join(ROOT,'vault/customer-knowledge');await fs.mkdir(directory,{recursive:true});
for(const [number,title,search,answer,issue,scope,steps,exceptions,file,quote] of definitions) {
  const code=await fs.readFile(path.join(ROOT,file),'utf8');if(!code.includes(quote)) throw new Error('Codebeleg fehlt: '+number);
  const metadata={id:'RD-KB-'+number,title,status:'approved',audience:'customer',revision:1,scope:'reportdesk-help',search_description:search,synthetic:true,evidence:[{file,quote,sha256:createHash('sha256').update(code).digest('hex')}]};
  const body='# '+title+'\n\n## Kurzantwort\n'+answer+'\n\n## Problem\n'+issue+'\n\n## Gültigkeitsbereich\n'+scope+'\n\n## Bearbeitungsweg\n'+steps+'\n\n## Ausnahmen\n'+exceptions+'\n';
  try {await fs.writeFile(path.join(directory,metadata.id+'.md'),noteText(metadata,body),{flag:'wx'});}catch(error){if(error.code!=='EEXIST') throw error;}
}
console.log('Acht kundenfähige ReportDesk-Hilfeartikel vorhanden.');
