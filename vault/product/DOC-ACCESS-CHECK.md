---
id: "DOC-ACCESS-CHECK"
title: "Exportprüfung"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/permissions.mjs"
sourceSha256: "4adb4f186e42f1c5c63e4128a5e5dba6dca53200fff6a1f4a10274f460e48797"
---
# Exportprüfung

assertExportAccess prüft sowohl den Arbeitsbereich als auch canExport. Wenn eine Bedingung nicht erfüllt ist, wirft die Funktion EXPORT_ACCESS_DENIED. Die interne Kennung ist für die technische Analyse bestimmt.

## Produktquelle
`software/reportdesk/src/permissions.mjs`

```javascript
throw new Error('EXPORT_ACCESS_DENIED');
```

## Verbindungen
[[COMP-ACCESS]] · [[KB-101]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
