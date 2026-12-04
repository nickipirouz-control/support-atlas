---
id: "DOC-ENCODING"
title: "Umlaute und Codierung"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/csv.mjs"
sourceSha256: "aab38c2f9572f4b2f4f704e9cdd2c7dbae0b3f53e614a400c4567262994fee14"
---
# Umlaute und Codierung

Die erzeugte Zeichenfolge beginnt mit U+FEFF als BOM und verwendet CRLF zwischen Zeilen. Beim Schreiben einer Datei muss zusätzlich eine passende Codierung gewählt werden. Eine BOM allein ersetzt keine korrekt konfigurierte Datei-Ausgabe.

## Produktquelle
`software/reportdesk/src/csv.mjs`

```javascript
return '\uFEFF' + rows.map(row => row.map(quote).join(delimiter)).join('\r\n');
```

## Verbindungen
[[COMP-CSV]] · [[DOC-CSV]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
