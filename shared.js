/* shared.js — common functions loaded on every page (deferred, non-critical)
   nav.js handles buildNav() and runs synchronously before first paint.
   Heatmap pages set window._onThemeChange to trigger re-render after theme switch. */

// ── Theme toggle ──────────────────────────────────────────────────────────────
function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    document.getElementById('theme-toggle').textContent = '☾';
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    document.getElementById('theme-toggle').textContent = '☀';
  }
  if (typeof window._onThemeChange === 'function') window._onThemeChange();
}

// ── Price formatting ─────────────────────────────────────────────────────────
// Variable precision to match the site's compact numeric style: whole
// numbers ≥ $10, 2dp ≥ $1, 3dp below (e.g. sub-$1 meme coins).
function fmtUsd(v) {
  const n = parseFloat(v);
  if (isNaN(n)) return '—';
  if (n >= 10) return String(Math.round(n));
  if (n >= 1)  return n.toFixed(2);
  return n.toFixed(3);
}

// ── Ticker tape ───────────────────────────────────────────────────────────────
function buildTape(stocks) {
  const track = document.getElementById('tape-track');
  if (!track || !stocks || !stocks.length) return;
  const items = stocks.map(s => {
    // #130: change_1d is a number (legacy text still reads); missing says so, never a made-up +0.00% (#128)
    const val      = typeof s.change_1d === 'number' ? s.change_1d : parseFloat(String(s.change_1d ?? '').replace(/[%+\s]/g, ''));
    const known    = !isNaN(val);
    const change   = known ? (val >= 0 ? '+' : '') + val.toFixed(2) + '%' : '—';
    const isNeg    = known && val < 0;
    const isFlat   = !known || val === 0;
    const cls      = isFlat ? 'flat' : isNeg ? 'neg' : 'pos';
    const arrow    = isFlat ? '—'   : isNeg ? '▼'   : '▲';
    const price    = parseFloat(s.price_usd) || 0;
    const priceStr = price <= 0 ? '—' : '$' + fmtUsd(price);
    return `<span class="tape-item"><span class="tape-t">${s.ticker}</span><span class="tape-p">${priceStr}</span><span class="tape-r ${cls}">${arrow} ${change}</span></span>`;
  }).join('');
  track.innerHTML = items + items;
  track.style.animationDuration = Math.max(30, stocks.length * 1.6) + 's';
  track.classList.add('running');
}

// ── Data bar — "Prices Last Updated" info block ────────────────────────────────
function buildDataBar() {
  if (document.querySelector('.data-bar') || document.querySelector('.refresh-banner')) return;
  let ts = null;
  if (window.SIGNALS_DATA && window.SIGNALS_DATA.generated) {
    ts = window.SIGNALS_DATA.generated;
  } else if (window.PRICES_DATA && window.PRICES_DATA.updated) {
    ts = window.PRICES_DATA.updated;
  } else {
    for (const s of ['AI', 'Defence', 'Biotech', 'Tech', 'Crypto', 'Energy', 'MegaCap']) {
      const pd = window['__pd_' + s];
      if (pd && pd.updated) { ts = pd.updated; break; }
    }
  }
  if (!ts) return;
  const el = document.getElementById('data-bar-ts');
  if (el) el.textContent = (typeof fmtDate === 'function') ? fmtDate(ts) : ts;
}

// ── Sticky header+nav wrapper ─────────────────────────────────────────────────
function buildStickyTop() {
  if (document.body.dataset.layout === 'rail') return;
  const header = document.querySelector('header');
  const nav    = document.querySelector('nav');
  if (!header || header.closest('.sticky-top')) return;
  const wrapper = document.createElement('div');
  wrapper.className = 'sticky-top';
  header.parentNode.insertBefore(wrapper, header);
  wrapper.appendChild(header);
  if (nav) wrapper.appendChild(nav);
}

// ── Dashboard content header ──────────────────────────────────────────────
function buildDashboardHeader() {
  const parts = location.pathname.replace(/^\//, '').split('/').filter(Boolean);
  const SECTORS = ['AI', 'Biotech', 'Defence', 'Tech', 'Crypto', 'Energy', 'MegaCap'];
  const groupPath = (parts[0] === 'markets' || parts[0] === 'sectors') && parts[1] ? parts[0] + '/' + parts[1] : null;
  const sector = SECTORS.find(s => parts[0] === s) || (groupPath ? parts[1] : null);   // #88 group pages count too
  const inAll  = parts[0] === 'All';
  const rawFile = parts[parts.length - 1] || '';
  // Treat sector-name-as-last-segment (trailing-slash URLs) as index.html
  const SECTORS2 = ['AI', 'Biotech', 'Defence', 'Tech', 'Crypto', 'Energy', 'MegaCap'];
  // Normalise extensionless "clean" URLs (Cloudflare Pages): /AI/index → 'index.html'
  const _KNOWN_PAGES2 = ['index', 'metrics', 'news', 'signals', 'heatmap', 'charts', 'calculator'];
  const _extRawFile = _KNOWN_PAGES2.includes(rawFile) ? rawFile + '.html' : rawFile;
  const file = (rawFile === '' || SECTORS2.includes(rawFile) || rawFile === 'All' || (groupPath && parts.length === 2)) ? 'index.html' : _extRawFile;
  if (file !== 'index.html' || (!sector && !inAll)) return;

  const railItem = _RAIL_ITEMS.find(r => groupPath ? r.group === groupPath : r.key === (sector || 'all'));
  const name     = railItem ? railItem.label : (sector || 'All');
  const words    = name.split(' ');
  const titleHTML = words.length > 1
    ? words[0] + ' <span>' + words.slice(1).join(' ') + '</span>'
    : '<span>' + name + '</span>';

  const pd      = window.PRICES_DATA || window['__pd_' + sector] || {};
  const count   = (pd.stocks || []).length || null;
  const updated = pd.updated || null;

  const headerLeft = document.querySelector('.header-left');
  if (headerLeft && headerLeft.children.length > 0) {
    // Content already hardcoded — just refresh the dynamic spans
    const sc = document.getElementById('sector-count');
    if (sc && count) sc.textContent = count;
    const ts = document.getElementById('data-bar-ts');
    if (ts && updated) ts.textContent = (typeof fmtDate === 'function') ? fmtDate(updated) : updated;
  } else if (headerLeft) {
    const _fmt = (typeof fmtDate === 'function') ? fmtDate : function(x) { return x; };
    headerLeft.innerHTML =
      '<div class="header-label">// Market Intelligence</div>' +
      '<h1>' + titleHTML + '</h1>' +
      '<div class="header-sub">' + (count || '—') + ' stocks · Last updated ' + (updated ? _fmt(updated) : '—') + '</div>';
  }

  const headerBlocks = document.querySelector('.header-blocks');
  if (headerBlocks) headerBlocks.remove();
}

// ── Initialise on DOMContentLoaded ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Set correct theme icon
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀' : '☾';

  // Wrap header+nav in sticky shell (non-rail pages)
  buildStickyTop();

  // Inject dashboard content header (sector/All dashboard pages only)
  buildDashboardHeader();

  // Inject data bar below nav
  buildDataBar();

  // Populate ticker tape
  // #130: no more guessing at a prices.json that most folders don't have (a 404 on every All page)
  const stockPrices = (window.PRICES_DATA && Array.isArray(window.PRICES_DATA.stocks)) ? window.PRICES_DATA : null;
  const tapeData = stockPrices || window.TAPE_DATA || window.ALL_DATA;
  if (tapeData && Array.isArray(tapeData.stocks)) {
    buildTape(tapeData.stocks.slice(0, stockPrices ? undefined : 80));
  } else {
    const rows = Array.from(document.querySelectorAll('tbody tr[data-ticker]'));
    if (rows.length) buildTape(rows.map(row => ({
      ticker:    row.dataset.ticker,
      price_usd: row.dataset.priceUsd || '0',
      change_1d: row.dataset['change-1d'] || null,
    })));
  }
});


// ── Data freshness warning ───────────────────────────────────────────────────
// /health (functions/health.js) reports any data stream that missed its last
// scheduled update. When one has, show a bar at the bottom of every page.
function showFreshnessWarning() {
  if (location.protocol === 'file:') return;
  fetch('/health', { cache: 'no-store' })
    .then(r => (r.status === 200 || r.status === 503) ? r.json() : null)
    .then(h => {
      if (!h || h.ok || !h.streams) return;
      const fmt = iso => iso
        ? new Date(iso).toLocaleString('en-GB', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
        : 'never';
      const stale = Object.values(h.streams).filter(s => s.stale);
      // #128: the data gate held back a price file (bad numbers): say which stocks, not just "out of date"
      const held = h.data && !h.data.ok ? [...new Set((h.data.hard || []).map(i => i.ticker).filter(Boolean))] : [];
      const bar = document.createElement('div');
      bar.id = 'freshness-warning';
      bar.setAttribute('role', 'status');
      bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:1000;background:#b45309;color:#fff;' +
        'font:600 12px/1.4 "IBM Plex Mono",monospace;padding:8px 40px 8px 16px;box-shadow:0 -2px 8px rgba(0,0,0,.3)';
      const parts = stale.map(s => s.label + ' last updated ' + fmt(s.as_of));
      if (h.data && !h.data.ok) parts.push('some prices held back by the data checks' +
        (held.length ? ' (' + held.slice(0, 6).join(', ') + (held.length > 6 ? ' …' : '') + ')' : ''));
      bar.textContent = '⚠ Data may be out of date — ' + parts.join(' · ');
      const close = document.createElement('button');
      close.textContent = '×';
      close.setAttribute('aria-label', 'Dismiss');
      close.style.cssText = 'position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;color:#fff;font-size:18px;cursor:pointer';
      close.onclick = () => bar.remove();
      bar.appendChild(close);
      document.body.appendChild(bar);
    })
    .catch(() => {});
}
document.addEventListener('DOMContentLoaded', showFreshnessWarning);
