# SharePoint und Cowork einrichten

Die dateibasierte Cowork- und SharePoint-Anbindung wurde manuell getestet. Diese Anleitung
beschreibt die Einrichtung einer eigenen Demo-Umgebung. Der öffentliche Stand enthält keine
Tenant-Adressen, Zugangsdaten oder Kopie der angebundenen Bibliothek.

## 1. Einen eigenen Bereich anlegen

Öffnen Sie SharePoint in Ihrem Microsoft-365-Geschäfts- oder Schulkonto. Legen Sie mit den
erforderlichen Berechtigungen eine eigene Teamwebsite für die Demo an oder verwenden Sie
eine dafür freigegebene Testwebsite. Erstellen Sie dort eine Dokumentbibliothek, beispielsweise
`SupportAtlas`. Nutzen Sie nur die fiktiven Projektdateien.
[SharePoint-Einstieg](https://support.microsoft.com/en-us/sharepoint/get-started-with-sharepoint/get-started-with-sharepoint),
[Dokumentbibliothek erstellen](https://support.microsoft.com/en-us/sharepoint/documents-and-library/create-a-document-library-in-sharepoint).

Die Bibliothek erhält eine Arbeitskopie der Demo. Dazu gehören `vault`, `software`, `fixtures`,
`config`, `scripts`, `prompts`, `COWORK.md` und die zugehörigen Projektdateien. Der ursprüngliche
Git-Checkout bleibt außerhalb der synchronisierten Bibliothek. Kopieren Sie den `.git`-Ordner,
Zugangsdaten oder private Dateien nicht mit. Die Versionsstände des Demo-Codes und der dazu
gehörenden Artikel müssen zusammenpassen.

## 2. Zuständigkeiten und Versionsverlauf festlegen

Vergeben Sie Zugang für die vorgesehenen Testpersonen. Lesende Personen benötigen Lesezugriff;
Redaktion und Reviewer erhalten die für ihre Aufgaben erforderlichen Rechte. Prüfen Sie in den
Bibliothekseinstellungen die Versionierung und rufen Sie testweise den Versionsverlauf einer
Datei auf. Das hilft, Änderungen an Artikeln nachzuvollziehen oder zurückzunehmen.
[Versionierung konfigurieren](https://support.microsoft.com/en-gb/sharepoint/lists/documents-and-library/enable-and-configure-versioning-for-a-list-or-library),
[Versionsverlauf anzeigen](https://support.microsoft.com/en-us/sharepoint/data-and-lists/view-the-version-history-of-an-item-or-file-in-a-list-or-library).

Die fachliche Artikelprüfung des Projekts bleibt ein eigener Schritt. Ein synchronisierter oder
gespeicherter Entwurf gilt dadurch noch nicht als freigegebene Lösung. Das Projektwerkzeug prüft
Freigabestatus und Codebelege, authentifiziert aber keine Reviewer-Identität.

## 3. Bibliothek über OneDrive synchronisieren

Öffnen Sie die Bibliothek und wählen Sie je nach Oberfläche **Verknüpfung zu OneDrive hinzufügen**
oder **Synchronisieren**. Verwenden Sie für denselben Bestand einen der beiden Wege. Melden
Sie OneDrive mit dem dafür vorgesehenen Konto an und öffnen Sie den entstehenden Ordner im
Explorer. Der tatsächliche lokale Pfad hängt von Organisation und Bibliothek ab.
[Microsoft-Anleitung zur Synchronisierung](https://support.microsoft.com/en-us/sharepoint/sync/sync-sharepoint-and-teams-files-with-your-computer).

Markieren Sie den Demo-Arbeitsordner im Explorer mit **Immer auf diesem Gerät behalten** und
warten Sie auf den abgeschlossenen Download. Dateien mit einem reinen Wolkensymbol sind
Platzhalter. Die lokale Verfügbarkeit ist wichtig, bevor Werkzeuge die Dateien lesen.
[OneDrive-Dateistatus und lokale Verfügbarkeit](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows).

## 4. Die Demo-Arbeitskopie vorbereiten

Führen Sie in der synchronisierten Arbeitskopie bei vorhandener lokaler Node.js-Laufzeit aus:

```bash
npm test
npm run check
node scripts/atlas.mjs triage TKT-1001
```

Das erstellt die Obsidian-Ansicht und ein aktuelles Quellenpaket unter `runtime/bundles`.
Der Laufzeitordner ist für diese Demo eine private Arbeitsablage und bleibt aus dem öffentlichen
GitHub-Upload ausgeschlossen. Bei echter Teamnutzung sind persönliche Obsidian-Einstellungen,
gleichzeitige Änderungen und die Ablage von Laufzeitdaten separat zu organisieren.

## 5. Ordner in Cowork verbinden

Öffnen Sie Claude Desktop mit Cowork-Zugang. Verbinden Sie die synchronisierte Arbeitskopie
als Arbeitsordner, nicht nur den generierten Obsidian-Vault. Hinterlegen Sie den Text aus
`prompts/cowork-folder-instructions.txt` als Ordner- oder Projektanweisungen. Starten Sie mit
`prompts/start-cowork.md` und lassen Sie die Desktop-App für lokale Dateizugriffe geöffnet.
[Cowork-Einrichtung](cowork-setup.md).

Cowork liest die tatsächlich zugänglichen Dateien. Es entsteht dadurch keine direkte
Microsoft-Graph-API-Verbindung. Eine lokale Node.js-Installation ist auch nicht automatisch in
der Cowork-Laufzeit verfügbar; das vorbereitete Quellenpaket ermöglicht den dateibasierten Start.

## 6. Funktionsprüfung reproduzieren

Die manuelle Integrationsprüfung ist in `evaluation/manual-integration-check.json` festgehalten.
Für eine Wiederholung empfiehlt sich folgender Ablauf:

1. Einen Demo-Artikel bearbeiten und den synchronisierten Dateistand sowie den Versionsverlauf prüfen.
2. Cowork eine passende Frage stellen und die verwendete Artikelversion und Codebelege kontrollieren.
3. Einen neuen Wissensvorschlag fachlich prüfen und freigeben, bevor er als Lösung wiederverwendet wird.
4. Bei einer Codeänderung prüfen, ob der betreffende Beleg eine erneute Artikelprüfung auslöst.
5. Bei Synchronisierungskonflikten die Version klären und das Ticketpaket vor der nächsten Nutzung neu erzeugen.

Diese Wiederholungsanleitung ist kein Protokoll einzelner bereits gemessener Teilschritte.
Ein erfolgreicher Integrationstest belegt weder eine bestimmte Tokenersparnis noch die Qualität
aller denkbaren Antworten. Dafür gibt es den gesonderten Messplan in `docs/ai-optimizer.md`.
