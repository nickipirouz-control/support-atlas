---
id: "DOC-WORKSPACES"
title: "Arbeitsbereiche"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/permissions.mjs"
sourceSha256: "4adb4f186e42f1c5c63e4128a5e5dba6dca53200fff6a1f4a10274f460e48797"
---
# Arbeitsbereiche

Die Exportprüfung vergleicht den Arbeitsbereich der Person mit dem angefragten Arbeitsbereich. Eine passende Rolle in einem anderen Arbeitsbereich genügt nicht. Die Daten in den Beispielen sind fiktiv.

## Produktquelle
`software/reportdesk/src/permissions.mjs`

```javascript
user.workspaceId !== workspaceId
```

## Verbindungen
[[COMP-ACCESS]] · [[DOC-ROLES]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
