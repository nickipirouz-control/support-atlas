---
id: "DOC-PRODUCT"
title: "ReportDesk verstehen"
status: "reference"
synthetic: true
sourceSystem: "synthetic-product-document"
sourceFile: "software/reportdesk/src/permissions.mjs"
sourceSha256: "4adb4f186e42f1c5c63e4128a5e5dba6dca53200fff6a1f4a10274f460e48797"
---
# ReportDesk verstehen

ReportDesk ist ein fiktives B2B-Kundenportal für monatliche Umsatzberichte, Rechnungen, gespeicherte Filter und CSV-Exporte. Es läuft lokal mit synthetischen Daten und getrennten Demo-Arbeitsbereichen. Ein Hilfezentrum und ein quellenbasierter Support nutzen ausschließlich freigegebene Kundenartikel. Es handelt sich um eine offene Demo ohne produktive Anmeldung.

## Oberfläche und Wissenspflege
`npm start` öffnet den lokalen Dienst auf Port 4185. Analysten und Administratoren dürfen Berichte speichern und exportieren, lesende Profile dürfen auswerten. Das getrennte Redaktionsprofil verwaltet Entwürfe, Reviews, Freigaben und Wissenslücken. Neue Kundenartikel erscheinen nach Freigabe auch in [[HUB-CUSTOMER]].

## Produktquelle
`software/reportdesk/src/permissions.mjs`

```javascript
export function canExport(role)
```

## Verbindungen
[[DOC-ROLES]] · [[DOC-REPORTS]] · [[DOC-CSV]]

[[HUB-PRODUCT]] · [[HUB-DOCS]]
