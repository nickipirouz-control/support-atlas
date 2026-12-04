---
id: "DOC-PERIODS"
title: "Buchungsmonate"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/revenue.mjs"
sourceSha256: "f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"
---
# Buchungsmonate

Die Demo vergleicht postedMonth mit month als Zeichenfolge, zum Beispiel 2026-12. Zeitzonen, Datumsumrechnung und Validierung des Datumsformats sind nicht implementiert. Die Eingabedaten müssen zum vereinbarten Demo-Format passen.

## Produktquelle
`software/reportdesk/src/revenue.mjs`

```javascript
invoice.postedMonth === month
```

## Verbindungen
[[COMP-REVENUE]] · [[DOC-REPORTS]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
