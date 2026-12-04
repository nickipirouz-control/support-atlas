---
id: "DOC-EMPTY"
title: "Leere Ergebnismengen"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/revenue.mjs"
sourceSha256: "f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"
---
# Leere Ergebnismengen

Wenn nach den Filtern keine Rechnung übrig bleibt, ist die Summe null Cent. Ein solcher Wert kann durch Status, Zeitraum oder Währung entstehen und bedeutet nicht automatisch einen Softwarefehler.

## Produktquelle
`software/reportdesk/src/revenue.mjs`

```javascript
return selected.reduce((total, invoice) => total + invoice.netAmountCents, 0);
```

## Verbindungen
[[DOC-REVENUE]] · [[DOC-CURRENCY]] · [[DOC-PERIODS]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
