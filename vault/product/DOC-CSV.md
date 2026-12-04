---
id: "DOC-CSV"
title: "CSV-Format"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/csv.mjs"
sourceSha256: "aab38c2f9572f4b2f4f704e9cdd2c7dbae0b3f53e614a400c4567262994fee14"
---
# CSV-Format

Bei de-DE trennt der Export die Spalten durch ein Semikolon. Für andere locale-Werte wird ein Komma verwendet. Alle Felder werden in doppelte Anführungszeichen eingeschlossen; enthaltene Anführungszeichen werden verdoppelt.

## Produktquelle
`software/reportdesk/src/csv.mjs`

```javascript
const delimiter = locale === 'de-DE' ? ';' : ',';
```

## Verbindungen
[[COMP-CSV]] · [[DOC-ENCODING]] · [[KB-102]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
