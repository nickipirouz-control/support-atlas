// ReportDesk demo rules: revenue is based on posted invoices in one currency.
export function sumRevenue(invoices, { month, currency = 'EUR' }) {
  const selected = invoices.filter(invoice =>
    invoice.status === 'posted' &&
    invoice.postedMonth === month &&
    invoice.currency === currency
  );
  return selected.reduce((total, invoice) => total + invoice.netAmountCents, 0);
}
