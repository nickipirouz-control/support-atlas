---
id: "DOC-REPORTS"
title: "Berichtsdaten"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/revenue.mjs"
sourceSha256: "f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"
---
# Berichtsdaten

Die Umsatzfunktion verarbeitet eine Liste von Rechnungsobjekten. Verwendet werden status, postedMonth, currency und netAmountCents. Aus diesen Werten wird für eine ausgewählte Periode und Währung eine Summe gebildet.

## Produktquelle
`software/reportdesk/src/revenue.mjs`

```javascript
const selected = invoices.filter(invoice =>
```

## Verbindungen
[[DOC-AMOUNTS]] · [[DOC-PERIODS]] · [[DOC-CURRENCY]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
