# Vom Ticket zum wiederverwendbaren Wissen

1. `node scripts/atlas.mjs triage TKT-1001` erstellt ein Kontextpaket unter `runtime/bundles`.
2. Claude liest das Paket und prüft die passenden Originaldateien. Er gibt eine interne Analyse,
   einen höflichen Antwortentwurf und gegebenenfalls Rückfragen aus.
3. Der Support prüft die Lösung und hält den reproduzierten Befund fest. Ein Entwurf allein ist
   noch keine bestätigte Lösung.
4. Aus einer bestätigten Lösung entsteht eine JSON-Datei nach `examples/resolution.example.json`.
5. `node scripts/atlas.mjs propose <dateipfad>` legt einen Vorschlag unter `runtime/candidates` ab.
6. Ein Mensch liest den Vorschlag, prüft die Reproduktion und die Quellen. Erst dann führt er aus:

```bash
node scripts/atlas.mjs approve LESSON-104 --reviewer "Ihr Name" --confirm-reviewed
```

7. `npm run vault` aktualisiert die lokale Obsidian-Ablage. Neue Fallvorbereitungen durchsuchen
   die freigegebene Ergänzung, sofern ihre Codebelege weiterhin aktuell sind.

`--confirm-reviewed` ist eine bewusste Bestätigung des Aufrufenden, keine Authentifizierung.
Claude soll diesen Schritt nicht für seinen eigenen Vorschlag ausführen.

## Beispiel zum Nachvollziehen

```bash
node scripts/atlas.mjs triage TKT-1004
node scripts/atlas.mjs propose examples/resolution.example.json
```

Prüfen Sie danach `runtime/candidates/LESSON-104.json`, die Funktion `sumRevenue` und das
angegebene Reproduktionsbeispiel. Wenn Sie den Befund selbst nachvollzogen haben, können Sie ihn
mit dem obenstehenden Befehl freigeben. Fragen Sie anschließend mit `TKT-1005` einen ähnlichen Fall ab.
Der neu freigegebene Artikel soll nun in den Belegen erscheinen. Das demonstriert Wissenswiederverwendung,
keine statistisch gemessene Verbesserung der gesamten Supportleistung.

## Regelmäßige Pflege

Prüfen Sie wiederkehrende Fragen, veraltete Codebelege, offene Wissenslücken und doppelte Artikel.
Ändern Sie bei Bedarf den Artikel, die Produktdokumentation oder den Produktcode. Halten Sie fest,
welche fachliche Änderung vorgenommen wurde. So lässt sich auch der KCS Outer Loop sichtbar machen.
