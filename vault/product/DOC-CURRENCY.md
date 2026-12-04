---
id: "DOC-CURRENCY"
title: "Währungen"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/revenue.mjs"
sourceSha256: "f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"
---
# Währungen

Standardmäßig wird EUR ausgewählt. Die Funktion berücksichtigt nur Rechnungen mit exakt passendem Währungscode. Es findet keine automatische Umrechnung oder Zusammenführung unterschiedlicher Währungen statt.

## Produktquelle
`software/reportdesk/src/revenue.mjs`

```javascript
invoice.currency === currency
```

## Verbindungen
[[COMP-REVENUE]] · [[KB-103]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
