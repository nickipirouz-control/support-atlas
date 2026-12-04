# KI Optimizer

Im Graphen ist der Bereich über **Produktwissen → KI Optimizer → Antwortregeln** erreichbar.
Der Bereich hält Unternehmenskontext, Antwortstil und den Umgang mit begrenztem Kontext fest.
Er ist eine interne Konfiguration und wird nicht als Hilfeartikel für Kunden durchsucht.

## Was tatsächlich eingebunden ist

Für Cowork verweisen die hinterlegten Ordneranweisungen und `COWORK.md` auf
`vault/configuration/CFG-ANSWER.md`. Bei der optionalen Claude-Code-Nutzung übernimmt dies
`CLAUDE.md`. Claude soll diesen kurzen Regelartikel einmal pro Support-Sitzung lesen.
Setup-Dokumentation wird nur bei Setup-Fragen
geladen, der Wissensworkflow erst bei Vorschlägen und Reviews. Im jeweiligen Ticketpaket stehen
die aktuellen Werte und der Fingerabdruck aus `config/answer-policy.json`.

Die Voreinstellung bezieht mehrdeutige Fragen auf ReportDesk. Ausdrücklich allgemeine Fragen
bleiben allgemein; unbelegte Vermutungen werden nicht als Produktverhalten ausgegeben. Ein
Kundenentwurf beginnt mit der Antwort, verwendet Sie/Ihnen und enthält die erforderlichen Schritte.
Die Zielgröße von 100 Wörtern und höchstens drei ersten Schritten ist eine Vorgabe mit fachlichen
Ausnahmen. Eine ausführliche Erklärung auf Wunsch und wichtige Einschränkungen bleiben möglich.

## Technische Grenzen des anfänglichen Quellenpakets

Die lokale Suche lädt standardmäßig höchstens zwei passende freigegebene Artikel und zwei
Codequellen in das Paket. Zusammen dürfen ihre Textinhalte höchstens 12.000 Zeichen enthalten.
Quellen werden vollständig übernommen oder mit Pfad zurückgestellt, nie mittendrin abgeschnitten.
Zurückgestellte Quellen können bei Bedarf gezielt nachgeladen werden. Die Grenzen betreffen die
Quelltexte, nicht den gesamten Prompt, die Sitzung oder die Modellabrechnung.

Diese Grenzen werden vom Projektwerkzeug geprüft. Antwortstil, Unternehmensbezug und das
Nachladen nach Bedarf sind Modellanweisungen. Die CLI kann nicht garantieren, dass Claude sie
befolgt, und begrenzt keine zusätzlichen Dateizugriffe von Claude Code. Zugriffsrechte gehören
in die jeweilige Laufzeit und Berechtigungskonfiguration.

## Recherche und weitere Optimierungen

- **Gezielt nachladen:** Anthropic beschreibt das Laden passender Informationen über kleine
  Referenzen und Dateipfade statt das Einfügen großer vollständiger Datenbestände. Wir verwenden
  dafür begrenzte Quellenpakete und die Pfade zurückgestellter Quellen.
  [Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- **Dauerhafte Anweisungen klein halten:** Claude Code lädt `CLAUDE.md` in jede Sitzung. Der
  Projektablauf verweist deshalb auf kurze fachliche Regeln und lädt größere Anleitungen bei Bedarf.
  Prompts steuern Verhalten, erzwingen es aber nicht wie deterministische Prüfungen.
  [Claude Code Best Practices](https://code.claude.com/docs/en/best-practices)
- **Erwartetes Ergebnis konkret beschreiben:** Für den Entwurf trennen wir Befund, notwendige
  Rückfrage und Kundenantwort. Die lokale Vorgabe nennt Umfang und Unternehmensbezug ausdrücklich.
  [Prompting Best Practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

Für spätere größere Bestände sind kurze Quellenbeschreibungen, begrenzte Suchausgaben und
abschnittsweises Lesen weitere Ansatzpunkte. Bei langen Sitzungen sollen belegte Ergebnisse und
offene Fragen knapp festgehalten werden; der vollständige Gesprächsverlauf gehört nicht in jeden
neuen Fall. Modellwahl oder Caching erfordern eine eigene Messung im tatsächlich genutzten Tarif
und sind hier nicht als Einsparung implementiert.

## Wirkung messen

`evaluation/optimizer-cases.json` enthält acht noch nicht mit Claude bewertete Prüffälle.
Prüfen Sie Unternehmensbezug, Umgang mit allgemeinen Fragen, fehlenden Quellen, untrusted
Ticketanweisungen und der Unterscheidung zwischen internem Befund und Kundenentwurf.
Vergleichen Sie denselben Fall mit und ohne die Optimierung bei gleichem Modell und Wissensstand.
Erfassen Sie Belegtreue, Vollständigkeit, Wortzahl, Bearbeitungszeit sowie gemeldete Ein- und
Ausgabetokens in `evaluation/scorecard.csv`. Dokumentieren Sie, woher die Verbrauchswerte stammen
und ob Kontext bereits zwischengespeichert war. Zeichenanzahl und Unit-Tests belegen keine
Tokenersparnis oder fachliche Qualität einer Modellantwort. Solche Messwerte liegen noch nicht vor.
