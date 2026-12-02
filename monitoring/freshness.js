// Data-freshness rules for /health (functions/health.js) and its tests.
// A stream is stale when a scheduled run is due (slot time + grace has passed)
// but the stream's as_of is older than that slot.

export const STREAMS = {
  // All bots are started by cron-job.org in London time (jobs: cron-job-stocks*,
  // stocks-news, stocks-signals, stocks-export). Keep these slots in sync with it.
  // Grace covers run time plus queueing behind another bot (measured Nov 2026:
  // prices ~8 min, news up to 27 min, signals up to 22 min, export <1 min).
  prices:  { label: 'Prices',               tz: 'Europe/London', days: [1, 2, 3, 4, 5], times: ['07:30', '15:30', '20:30'], graceMin: 45 },
  market:  { label: 'Market (SPY/QQQ/VIX)', tz: 'Europe/London', days: [1, 2, 3, 4, 5], times: ['07:30', '15:30', '20:30'], graceMin: 45 },
  news:    { label: 'News feed',            tz: 'Europe/London', days: [1, 2, 3, 4, 5], times: ['08:35', '15:35', '20:35'], graceMin: 45 },
  signals: { label: 'AI signals',           tz: 'Europe/London', days: [1, 3, 5],       times: ['08:00'],                   graceMin: 60 },
  export:  { label: 'Daily export',         tz: 'Europe/London', days: [1, 2, 3, 4, 5], times: ['21:30'],                   graceMin: 45 },
  // generate-situations.yml runs after each price run (workflow_run): price slot + its own few minutes
  situations: { label: 'Situations',        tz: 'Europe/London', days: [1, 2, 3, 4, 5], times: ['07:30', '15:30', '20:30'], graceMin: 75 },
};

function tzParts(ms, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return { y: +p.year, mo: +p.month, d: +p.day, h: +p.hour, mi: +p.minute, s: +p.second };
}

// Wall-clock time in `tz` -> epoch ms (handles BST/GMT changes).
export function zonedToUtc(y, mo, d, h, mi, tz) {
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  if (tz === 'UTC') return wall;
  let guess = wall;
  for (let i = 0; i < 2; i++) {
    const p = tzParts(guess, tz);
    const offset = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s) - guess;
    guess = wall - offset;
  }
  return guess;
}

// "YYYY-MM-DD HH:MM" (optionally followed by GMT/BST) in London time, or ISO 8601 with Z.
export function parseAsOf(value) {
  if (!value) return null;
  const s = String(value).trim();
  if (/T.*(Z|[+-]\d\d:?\d\d)$/.test(s)) {
    const ms = Date.parse(s);
    return Number.isNaN(ms) ? null : ms;
  }
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  return m ? zonedToUtc(+m[1], +m[2], +m[3], +m[4], +m[5], 'Europe/London') : null;
}

// Latest slot whose grace period has fully passed by `nowMs`.
export function lastDueSlot(stream, nowMs) {
  const graceMs = stream.graceMin * 60000;
  let best = null;
  for (let back = 0; back <= 9; back++) {
    const p = tzParts(nowMs - back * 86400000, stream.tz);
    const weekday = new Date(Date.UTC(p.y, p.mo - 1, p.d)).getUTCDay();
    if (!stream.days.includes(weekday)) continue;
    for (const t of stream.times) {
      const [h, mi] = t.split(':').map(Number);
      const slot = zonedToUtc(p.y, p.mo, p.d, h, mi, stream.tz);
      if (slot + graceMs <= nowMs && (best === null || slot > best)) best = slot;
    }
  }
  return best;
}

// Data checks (#128): the data gate's result (groups/status.json "gate", written by data_gate.py on
// every price run) and the nightly history flags (data-flags.json, history/flags.py).
// Hard failures make /health unhealthy; soft ones and flags are listed but keep it 200.
export function dataChecks(status, flags) {
  const gate = status && status.gate;
  const soft = (gate && gate.soft) || [];
  const counts = {};
  for (const i of soft) counts[i.check] = (counts[i.check] || 0) + 1;
  const flagList = (flags && flags.flags) || [];
  const flagKinds = {};
  for (const f of flagList) flagKinds[f.kind] = (flagKinds[f.kind] || 0) + 1;
  const hard = (gate && gate.hard) || [];
  return {
    // no gate result yet (before #128's first run) counts as passing, not as a failure
    ok: hard.length === 0,
    checked_at: (gate && gate.checked_at) || null,
    hard,
    kept_files: (gate && gate.kept_files) || [],
    soft_counts: counts,
    soft: soft.slice(0, 100),
    flags: { since: (flags && flags.since) || null, count: flagList.length, kinds: flagKinds, recent: flagList.slice(0, 50) },
  };
}

// asOf: { streamKey: epoch ms | null }. Returns the /health payload.
export function evaluate(nowMs, asOf, streams = STREAMS, data = null) {
  const iso = ms => (ms === null || ms === undefined ? null : new Date(ms).toISOString());
  const out = {};
  for (const [key, stream] of Object.entries(streams)) {
    const due = lastDueSlot(stream, nowMs);
    const as = asOf[key] ?? null;
    const stale = due !== null && (as === null || as < due);
    out[key] = { label: stream.label, as_of: iso(as), last_due_run: iso(due), grace_min: stream.graceMin, stale };
  }
  const fresh = Object.values(out).every(s => !s.stale);
  const dataOk = !data || data.ok;
  const status = !fresh ? 'stale' : !dataOk ? 'bad_data' : 'ok';
  const result = { ok: fresh && dataOk, status, checked_at: iso(nowMs), streams: out };
  if (data) result.data = data;
  return result;
}
