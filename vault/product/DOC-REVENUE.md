---
id: "DOC-REVENUE"
title: "Gebuchte Umsätze"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/revenue.mjs"
sourceSha256: "f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"
---
# Gebuchte Umsätze

In der Demo wird eine Rechnung nur dann berücksichtigt, wenn status den Wert posted hat. Eine Rechnung mit created genügt nicht. Zusätzlich müssen Buchungsmonat und Währung übereinstimmen. Das ist eine eigens definierte Demo-Regel, keine allgemeine Bilanzierungsanweisung.

## Produktquelle
`software/reportdesk/src/revenue.mjs`

```javascript
invoice.status === 'posted'
```

## Verbindungen
[[COMP-REVENUE]] · [[DOC-PERIODS]] · [[DOC-CURRENCY]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
