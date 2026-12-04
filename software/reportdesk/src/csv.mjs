// Fictional export behavior for desktop spreadsheet users.
export function exportCsv(rows, locale = 'de-DE') {
  const delimiter = locale === 'de-DE' ? ';' : ',';
  const quote = value => `"${String(value).replaceAll('"', '""')}"`;
  return '\uFEFF' + rows.map(row => row.map(quote).join(delimiter)).join('\r\n');
}
