---
id: "DOC-AMOUNTS"
title: "Beträge in Cent"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/revenue.mjs"
sourceSha256: "f4304dc6656577bb03b8ed8d85748ec599858462f35f00fb4abe2357d6301c14"
---
# Beträge in Cent

netAmountCents ist in den Demo-Daten eine Ganzzahl in Cent. Die ausgewählten Beträge werden addiert. Die Funktion prüft den Datentyp nicht selbst. Eine produktive Umsetzung bräuchte zusätzliche Eingabeprüfungen und definierte Rundungsregeln.

## Produktquelle
`software/reportdesk/src/revenue.mjs`

```javascript
total + invoice.netAmountCents
```

## Verbindungen
[[COMP-REVENUE]] · [[DOC-REPORTS]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
