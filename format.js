/* format.js — number formatting every page shares (#130). Loaded in <head>, before the page's own code.
   Since #130 the data files hold numbers (1.23 for +1.23%, null when unknown) and the pages format
   them here. Older text values ("+1.23%", "+45%*") still read correctly, so a page never breaks on a
   file written before the change. */

// A move as a number, or null when unknown: 1.23, "+1.23%", "+45%*" -> 1.23 / 45; null, "", "N/A" -> null
function pctNum(v) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number') return isFinite(v) ? v : null;
  const n = parseFloat(String(v).replace(/[%*+,\s]/g, ''));
  return isNaN(n) ? null : n;
}

// A move for display: 1.234 -> "+1.23%" (digits 0 -> "+45%"); unknown -> "—"
function pctText(v, digits = 2) {
  const n = pctNum(v);
  if (n === null) return '—';
  return (n >= 0 ? '+' : '') + n.toFixed(digits) + '%';
}
