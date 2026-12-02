// GET /health — data freshness per stream, and the data checks (#128). 200 when everything is
// fresh and no price file failed a hard data check; 503 when a stream missed its last scheduled
// run or the data gate held a file back (rules in monitoring/freshness.js).
// An external uptime monitor polls this and emails when it returns 503.
import { dataChecks, evaluate, parseAsOf } from '../monitoring/freshness.js';

// Theme folders that still have their own prices and signal run (#88 retired Biotech, Energy, Mega-Cap and Tech)
const SECTORS = ['AI', 'Defence', 'Crypto'];
const THEME_SIGNALS = SECTORS;
// #88: the groups with their own signal runs (generate_group_signals.py)
const GROUP_SIGNALS = ['markets/ftse100', ...['communication-services', 'consumer-discretionary', 'consumer-staples',
  'energy', 'financials', 'health-care', 'industrials', 'materials', 'real-estate', 'technology', 'utilities']
  .map(s => 'sectors/' + s)];

export async function onRequestGet({ request, env }) {
  const getJson = async path => {
    try {
      const r = await env.ASSETS.fetch(new URL(path, request.url));
      return r.ok ? await r.json() : null;
    } catch { return null; }
  };
  // Oldest sector wins: one sector failing to update must show as stale.
  const oldest = values => {
    const ms = values.map(parseAsOf);
    return ms.some(v => v === null) ? null : Math.min(...ms);
  };

  const [prices, signals, market, news, manifest, situations, status, flags] = await Promise.all([
    // the theme groups' price files, plus the market + sector groups' (#88: groups/status.json)
    Promise.all([...SECTORS.map(s => `/${s}/prices.json`), '/groups/status.json'].map(getJson)),
    Promise.all([...THEME_SIGNALS, ...GROUP_SIGNALS].map(s => getJson(`/${s}/signals-local.json`))),
    getJson('/market.json'),
    getJson('/News/news-feed.json'),
    getJson('/exports/manifest.json'),
    getJson('/situations/situations.json'),
    getJson('/groups/status.json'),     // data gate result (#128)
    getJson('/data-flags.json'),        // nightly history flags (#128)
  ]);

  const result = evaluate(Date.now(), {
    prices:  oldest(prices.map(d => d && d.updated)),
    signals: oldest(signals.map(d => d && d.updated)),
    market:  parseAsOf(market && market.updated),
    news:    parseAsOf(news && news.generated_utc),
    export:  parseAsOf(manifest && manifest.snapshots && manifest.snapshots[0] && manifest.snapshots[0].generated),
    situations: parseAsOf(situations && situations.updated),
  }, undefined, dataChecks(status, flags));

  return new Response(JSON.stringify(result, null, 2), {
    status: result.ok ? 200 : 503,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
