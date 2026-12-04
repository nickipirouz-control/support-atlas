import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {ROOT,noteText} from './atlas.mjs';

const definitions=[
  ['DOC-PRODUCT','ReportDesk verstehen','ReportDesk ist ein fiktiver Produktkern für Berichte und Exporte. Die Demo besteht aus Funktionen für Exportberechtigungen, Umsatzberechnung und CSV-Ausgabe. Sie enthält keinen laufenden SaaS-Produktivdienst.','permissions.mjs',"export function canExport(role)",'[[DOC-ROLES]] · [[DOC-REPORTS]] · [[DOC-CSV]]'],
  ['DOC-WORKSPACES','Arbeitsbereiche','Die Exportprüfung vergleicht den Arbeitsbereich der Person mit dem angefragten Arbeitsbereich. Eine passende Rolle in einem anderen Arbeitsbereich genügt nicht. Die Daten in den Beispielen sind fiktiv.','permissions.mjs',"user.workspaceId !== workspaceId",'[[COMP-ACCESS]] · [[DOC-ROLES]]'],
  ['DOC-ROLES','Rollenmodell','Die Rollen admin und analyst dürfen exportieren. Andere Rollen, etwa viewer, erfüllen canExport nicht. In einem echten Produkt müssten Rollen aus einer authentifizierten Quelle kommen; die Demo prüft übergebene Werte.','permissions.mjs',"return ['admin', 'analyst'].includes(role);",'[[COMP-ACCESS]] · [[DOC-WORKSPACES]]'],
  ['DOC-REPORTS','Berichtsdaten','Die Umsatzfunktion verarbeitet eine Liste von Rechnungsobjekten. Verwendet werden status, postedMonth, currency und netAmountCents. Aus diesen Werten wird für eine ausgewählte Periode und Währung eine Summe gebildet.','revenue.mjs',"const selected = invoices.filter(invoice =>",'[[DOC-AMOUNTS]] · [[DOC-PERIODS]] · [[DOC-CURRENCY]]'],
  ['DOC-REVENUE','Gebuchte Umsätze','In der Demo wird eine Rechnung nur dann berücksichtigt, wenn status den Wert posted hat. Eine Rechnung mit created genügt nicht. Zusätzlich müssen Buchungsmonat und Währung übereinstimmen. Das ist eine eigens definierte Demo-Regel, keine allgemeine Bilanzierungsanweisung.','revenue.mjs',"invoice.status === 'posted'",'[[COMP-REVENUE]] · [[DOC-PERIODS]] · [[DOC-CURRENCY]]'],
  ['DOC-PERIODS','Buchungsmonate','Die Demo vergleicht postedMonth mit month als Zeichenfolge, zum Beispiel 2026-12. Zeitzonen, Datumsumrechnung und Validierung des Datumsformats sind nicht implementiert. Die Eingabedaten müssen zum vereinbarten Demo-Format passen.','revenue.mjs',"invoice.postedMonth === month",'[[COMP-REVENUE]] · [[DOC-REPORTS]]'],
  ['DOC-CURRENCY','Währungen','Standardmäßig wird EUR ausgewählt. Die Funktion berücksichtigt nur Rechnungen mit exakt passendem Währungscode. Es findet keine automatische Umrechnung oder Zusammenführung unterschiedlicher Währungen statt.','revenue.mjs',"invoice.currency === currency",'[[COMP-REVENUE]] · [[KB-103]]'],
  ['DOC-AMOUNTS','Beträge in Cent','netAmountCents ist in den Demo-Daten eine Ganzzahl in Cent. Die ausgewählten Beträge werden addiert. Die Funktion prüft den Datentyp nicht selbst. Eine produktive Umsetzung bräuchte zusätzliche Eingabeprüfungen und definierte Rundungsregeln.','revenue.mjs',"total + invoice.netAmountCents",'[[COMP-REVENUE]] · [[DOC-REPORTS]]'],
  ['DOC-CSV','CSV-Format','Bei de-DE trennt der Export die Spalten durch ein Semikolon. Für andere locale-Werte wird ein Komma verwendet. Alle Felder werden in doppelte Anführungszeichen eingeschlossen; enthaltene Anführungszeichen werden verdoppelt.','csv.mjs',"const delimiter = locale === 'de-DE' ? ';' : ',';",'[[COMP-CSV]] · [[DOC-ENCODING]] · [[KB-102]]'],
  ['DOC-ENCODING','Umlaute und Codierung','Die erzeugte Zeichenfolge beginnt mit U+FEFF als BOM und verwendet CRLF zwischen Zeilen. Beim Schreiben einer Datei muss zusätzlich eine passende Codierung gewählt werden. Eine BOM allein ersetzt keine korrekt konfigurierte Datei-Ausgabe.','csv.mjs',"return '\\uFEFF' + rows.map(row => row.map(quote).join(delimiter)).join('\\r\\n');",'[[COMP-CSV]] · [[DOC-CSV]]'],
  ['DOC-ACCESS-CHECK','Exportprüfung','assertExportAccess prüft sowohl den Arbeitsbereich als auch canExport. Wenn eine Bedingung nicht erfüllt ist, wirft die Funktion EXPORT_ACCESS_DENIED. Die interne Kennung ist für die technische Analyse bestimmt.','permissions.mjs',"throw new Error('EXPORT_ACCESS_DENIED');",'[[COMP-ACCESS]] · [[KB-101]]'],
  ['DOC-EMPTY','Leere Ergebnismengen','Wenn nach den Filtern keine Rechnung übrig bleibt, ist die Summe null Cent. Ein solcher Wert kann durch Status, Zeitraum oder Währung entstehen und bedeutet nicht automatisch einen Softwarefehler.','revenue.mjs',"return selected.reduce((total, invoice) => total + invoice.netAmountCents, 0);",'[[DOC-REVENUE]] · [[DOC-CURRENCY]] · [[DOC-PERIODS]]'],
];
const productIds=definitions.map(d=>d[0]);
const hubs=[
  ['HUB-PRODUCT','ReportDesk','# ReportDesk\n\nDer zentrale Produktknoten verbindet Grundlagen und den technischen Produktkern mit dem Support. Alle Inhalte beschreiben die fiktive Demo.\n\n## Grundlagen\n'+productIds.map(id=>`- [[${id}]]`).join('\n')+'\n\n## Bereiche\n[[HUB-DOCS]] · [[HUB-CODE]] · [[HUB-SUPPORT]]'],
  ['HUB-DOCS','Produktwissen','# Produktwissen\n\nDie Grundlagen sind als einzelne, miteinander verknüpfte Markdown-Seiten aufgebaut. Sie wurden für die Demo erstellt. Eine echte Notion-Anbindung folgt später.\n\n'+productIds.map(id=>`- [[${id}]]`).join('\n')+'\n\n## Antwortvorbereitung\n\n[[HUB-OPTIMIZER]]\n\n[[HUB-PRODUCT]]'],
  ['HUB-CODE','Quellcode','# Quellcode\n\nJede Komponentennotiz verweist auf eine echte Datei des fiktiven Produktcodes. Claude kann die Originaldatei mit Zeilennummern prüfen.\n\n- [[COMP-ACCESS]]\n- [[COMP-REVENUE]]\n- [[COMP-CSV]]\n\n[[HUB-PRODUCT]]'],
  ['HUB-SUPPORT','Support','# Support\n\nHier führt der Produktkern in die tägliche Fallarbeit.\n\n- [[HUB-ARTICLES]]\n- [[HUB-TICKETS]]\n- [[HUB-LEARNING]]\n\n[[HUB-PRODUCT]]'],
  ['HUB-ARTICLES','Lösungswissen','# Lösungswissen\n\nFreigegebene Hilfeartikel enthalten geprüfte Lösungen und Codebelege. Noch ungeprüfte Vorschläge gehören nicht dazu.\n\n[[HUB-SUPPORT]]'],
  ['HUB-TICKETS','Supportfälle','# Supportfälle\n\nSechs synthetische Fälle demonstrieren Berechtigungen, CSV, Währungen und neues Wissen.\n\n'+Array.from({length:6},(_,i)=>`- [[TKT-${1001+i}]]`).join('\n')+'\n\n[[HUB-SUPPORT]]'],
  ['HUB-LEARNING','Wissenspflege','# Wissenspflege\n\nEine bestätigte Lösung kann als Vorschlag gespeichert, fachlich geprüft und für spätere Fälle freigegeben werden. Änderungen am belegten Code erfordern eine erneute Prüfung.\n\n[[FLOW-SUPPORT]] · [[HUB-ARTICLES]] · [[HUB-SUPPORT]]'],
];
async function writeOnce(dir,id,title,body,extra={}) {
  const folder=path.join(ROOT,'vault',dir);
  await fs.mkdir(folder,{recursive:true});
  try { await fs.writeFile(path.join(folder,id+'.md'),noteText({id,title,status:'reference',synthetic:true,...extra},body),{flag:'wx'}); }
  catch(error) { if(error.code!=='EEXIST') throw error; }
}
for (const [id,title,text,file,quote,links] of definitions) {
  const source='software/reportdesk/src/'+file;
  const content=await fs.readFile(path.join(ROOT,source),'utf8');
  if (!content.includes(quote)) throw new Error('Grundlagenbeleg fehlt: '+id);
  const hash=crypto.createHash('sha256').update(content).digest('hex');
  await writeOnce('product',id,title,`# ${title}\n\n${text}\n\n## Produktquelle\n\`${source}\`\n\n\`\`\`javascript\n${quote}\n\`\`\`\n\n## Verbindungen\n${links}\n\n[[HUB-PRODUCT]] · [[HUB-DOCS]]`,{sourceSystem:'synthetic-product-document',sourceFile:source,sourceSha256:hash});
}
for (const [id,title,body] of hubs) await writeOnce('maps',id,title,body);
console.log('Produktkern, zwölf belegte Grundlagen und sieben Bereichsknoten sind vorhanden.');
