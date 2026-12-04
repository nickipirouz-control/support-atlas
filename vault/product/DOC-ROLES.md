---
id: "DOC-ROLES"
title: "Rollenmodell"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/permissions.mjs"
sourceSha256: "4adb4f186e42f1c5c63e4128a5e5dba6dca53200fff6a1f4a10274f460e48797"
---
# Rollenmodell

Die Rollen admin und analyst dürfen exportieren. Andere Rollen, etwa viewer, erfüllen canExport nicht. In einem echten Produkt müssten Rollen aus einer authentifizierten Quelle kommen; die Demo prüft übergebene Werte.

## Produktquelle
`software/reportdesk/src/permissions.mjs`

```javascript
return ['admin', 'analyst'].includes(role);
```

## Verbindungen
[[COMP-ACCESS]] · [[DOC-WORKSPACES]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
