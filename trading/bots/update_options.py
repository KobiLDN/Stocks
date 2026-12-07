#!/usr/bin/env python3
"""
Options toolkit data updater (Decision #24, Trading Hub Phase 3).

Source: CBOE's free delayed option quotes (no API key), one JSON file per ETF:
    https://cdn-api.cboe.com/api/global/delayed_quotes/options/{TICKER}.json

Core ETFs covered: SPY, QQQ, IWM, GLD, USO, SLV.

Computes per ticker:
  - Underlying price, daily change, and CBOE 30-day IV (iv30)
  - Put/Call volume & open-interest ratios across active contracts
  - Expected moves (ATM straddle × 0.85 rule of thumb) for nearest weekly,
    monthly (~20–45 DTE), and quarterly (~60–100 DTE) expiries
  - Key Call OI wall, Put OI wall, Max Pain, and top Gamma Exposure (GEX)
    strike walls across near-term expiries (<= 45 DTE)
  - Unusual options activity prints (volume > 3× OI, volume >= 500, > 7 DTE,
    premium >= ticker minimum) — backwards-compatible with trading/index.html

Writes:
  - options-data.js -> window.OPTIONS_DATA = { ... }
  - options.json    -> same JSON payload

Usage (from trading/data/):
    python ../bots/update_options.py
"""

import re
import sys
import json
import requests
from collections import defaultdict
from datetime import datetime, timezone, date, timedelta

if sys.stdout.encoding and sys.stdout.encoding.lower() not in ('utf-8', 'utf-8-sig'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

OUTPUT_JS = 'options-data.js'
OUTPUT_JSON = 'options.json'

URLS = [
    'https://cdn-api.cboe.com/api/global/delayed_quotes/options/{ticker}.json',
    'https://cdn.cboe.com/api/global/delayed_quotes/options/{ticker}.json',
]
HEADERS = {
    'User-Agent': ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
                   '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'),
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'en-GB,en;q=0.9',
    'Referer': 'https://www.cboe.com/',
    'Origin': 'https://www.cboe.com',
}

VOL_OI_RATIO     = 3
MIN_VOLUME       = 500
TOP_N            = 10
EXPIRY_SKIP_DAYS = 7   # skip contracts expiring within this many calendar days (#30)
WALLS_MAX_DTE    = 45  # near-term window for OI / GEX walls & max pain

TICKERS = {
    # ticker: (dashboard asset slug, display name, minimum unusual premium in USD)
    'SPY': ('spx',     'S&P 500 ETF',      1_000_000),
    'QQQ': ('nasdaq',  'Nasdaq-100 ETF',   1_000_000),
    'IWM': ('russell', 'Russell 2000 ETF',   500_000),
    'GLD': ('xauusd',  'Gold ETF',           250_000),
    'USO': ('oil',     'WTI Crude Oil ETF',  100_000),
    'SLV': ('xagusd',  'Silver ETF',         100_000),
}

# OCC option symbol: root + YYMMDD + C/P + strike x 1000 (8 digits)
OCC_RE = re.compile(r'^(?P<root>[A-Z.]+?)(?P<yymmdd>\d{6})(?P<cp>[CP])(?P<strike>\d{8})$')


def num(v):
    try:
        f = float(v)
        return f if f == f else None   # drop NaN
    except (TypeError, ValueError):
        return None


def parse_occ(symbol):
    m = OCC_RE.match((symbol or '').strip().replace(' ', ''))
    if not m:
        return None
    y, mo, d = m.group('yymmdd')[:2], m.group('yymmdd')[2:4], m.group('yymmdd')[4:]
    try:
        expiry = date(2000 + int(y), int(mo), int(d))
    except ValueError:
        return None
    return {'expiry': expiry.isoformat(), 'type': 'call' if m.group('cp') == 'C' else 'put',
            'strike': int(m.group('strike')) / 1000}


def contract_price(o):
    """Last trade price, else the bid/ask midpoint."""
    last = num(o.get('last_trade_price'))
    if last and last > 0:
        return last
    bid, ask = num(o.get('bid')), num(o.get('ask'))
    if bid is not None and ask is not None and ask > 0:
        return (bid + ask) / 2
    return None


def mid_or_last_price(o):
    """Prefer bid/ask midpoint for cleaner ATM straddle pricing, else last trade."""
    bid, ask = num(o.get('bid')), num(o.get('ask'))
    if bid is not None and ask is not None and bid > 0 and ask > 0:
        return (bid + ask) / 2
    return contract_price(o)


def compute_expected_moves(parsed_contracts, spot, today_dt):
    """Compute ATM straddle expected moves for key upcoming expiry buckets."""
    if not spot or spot <= 0:
        return []

    by_expiry = defaultdict(lambda: {'call': {}, 'put': {}})
    for item in parsed_contracts:
        dte = item['dte']
        if dte < 1:
            continue
        px = item['mid_price']
        if px is None or px <= 0:
            continue
        by_expiry[item['expiry']][item['type']][item['strike']] = (px, item['iv'])

    # Pick representative expiries: nearest (1-12 DTE), monthly (18-45 DTE), quarterly (55-110 DTE)
    buckets = [
        ('Weekly / Nearest', 1, 12, 5),
        ('Monthly (~30 DTE)', 18, 45, 30),
        ('Quarterly (~75 DTE)', 55, 110, 75),
    ]
    expiries_with_dte = []
    for exp_str, sides in by_expiry.items():
        common = set(sides['call'].keys()) & set(sides['put'].keys())
        if not common:
            continue
        dte = (date.fromisoformat(exp_str) - today_dt).days
        expiries_with_dte.append((exp_str, dte, common, sides))

    chosen = []
    used = set()
    for label, lo, hi, target in buckets:
        candidates = [e for e in expiries_with_dte if lo <= e[1] <= hi and e[0] not in used]
        if not candidates:
            continue
        best = min(candidates, key=lambda e: abs(e[1] - target))
        used.add(best[0])
        chosen.append((label, best))

    # Fallback: if no bucket matched, pick the earliest valid expiry
    if not chosen and expiries_with_dte:
        first = min(expiries_with_dte, key=lambda e: e[1])
        chosen.append(('Nearest', first))

    moves = []
    for label, (exp_str, dte, common, sides) in chosen:
        atm = min(common, key=lambda s: abs(s - spot))
        c_px, c_iv = sides['call'][atm]
        p_px, p_iv = sides['put'][atm]
        straddle = c_px + p_px
        em = straddle * 0.85
        em_pct = (em / spot) * 100
        ivs = [v for v in (c_iv, p_iv) if v is not None and v > 0]
        atm_iv = round(sum(ivs) / len(ivs) * 100, 1) if ivs else None
        moves.append({
            'label': label,
            'expiry': exp_str,
            'dte': dte,
            'atm_strike': atm,
            'straddle': round(straddle, 2),
            'expected_move': round(em, 2),
            'expected_move_pct': round(em_pct, 2),
            'upper': round(spot + em, 2),
            'lower': round(spot - em, 2),
            'atm_iv': atm_iv,
        })
    return moves


def compute_walls(parsed_contracts, spot):
    """Compute Call OI wall, Put OI wall, Max Pain, and top GEX strike walls."""
    near = [c for c in parsed_contracts if 0 <= c['dte'] <= WALLS_MAX_DTE]
    pool = near if near else parsed_contracts
    if not pool or not spot or spot <= 0:
        return {
            'window_dte': WALLS_MAX_DTE,
            'call_wall': None,
            'put_wall': None,
            'max_pain': None,
            'top_call_oi': [],
            'top_put_oi': [],
            'gamma_walls': [],
        }

    call_oi = defaultdict(int)
    put_oi = defaultdict(int)
    call_vol = defaultdict(int)
    put_vol = defaultdict(int)
    net_gex = defaultdict(float)

    for c in pool:
        k = c['strike']
        oi = c['oi']
        vol = c['vol']
        gamma = c['gamma'] or 0.0
        # Dealer GEX per 1% spot move in USD: calls positive, puts negative
        gex = gamma * oi * 100.0 * spot * spot * 0.01
        if c['type'] == 'call':
            call_oi[k] += oi
            call_vol[k] += vol
            net_gex[k] += gex
        else:
            put_oi[k] += oi
            put_vol[k] += vol
            net_gex[k] -= gex

    top_call = sorted(((k, v) for k, v in call_oi.items() if v > 0), key=lambda x: -x[1])[:5]
    top_put = sorted(((k, v) for k, v in put_oi.items() if v > 0), key=lambda x: -x[1])[:5]

    call_wall = {'strike': top_call[0][0], 'oi': top_call[0][1], 'vol': call_vol[top_call[0][0]]} if top_call else None
    put_wall = {'strike': top_put[0][0], 'oi': top_put[0][1], 'vol': put_vol[top_put[0][0]]} if top_put else None

    # Max pain: strike within ±20% of spot that minimizes total intrinsic payout to holders
    all_strikes = sorted(set(call_oi.keys()) | set(put_oi.keys()))
    lo, hi = spot * 0.80, spot * 1.20
    cand_strikes = [k for k in all_strikes if lo <= k <= hi] or all_strikes
    max_pain = None
    if cand_strikes:
        best_strike = None
        best_payout = None
        for settle in cand_strikes:
            payout = 0.0
            for k, oi in call_oi.items():
                if settle > k and oi > 0:
                    payout += (settle - k) * oi * 100.0
            for k, oi in put_oi.items():
                if settle < k and oi > 0:
                    payout += (k - settle) * oi * 100.0
            if best_payout is None or payout < best_payout:
                best_payout = payout
                best_strike = settle
        max_pain = best_strike

    # Top 6 strikes by absolute dealer GEX
    gex_ranked = sorted(
        ((k, g) for k, g in net_gex.items() if abs(g) > 0),
        key=lambda x: -abs(x[1])
    )[:6]
    gamma_walls = [
        {
            'strike': k,
            'net_gex': round(g),
            'call_oi': call_oi[k],
            'put_oi': put_oi[k],
        }
        for k, g in gex_ranked
    ]

    return {
        'window_dte': WALLS_MAX_DTE,
        'call_wall': call_wall,
        'put_wall': put_wall,
        'max_pain': max_pain,
        'top_call_oi': [{'strike': k, 'oi': v} for k, v in top_call],
        'top_put_oi': [{'strike': k, 'oi': v} for k, v in top_put],
        'gamma_walls': gamma_walls,
    }


def scan(payload, min_premium, today=None):
    """Return (summary, flagged) from one CBOE payload."""
    data = payload.get('data') or {}
    options = data.get('options') or []
    today_dt = (date.fromisoformat(today) if today else datetime.now(timezone.utc).date())
    today_iso = today_dt.isoformat()
    min_expiry = (today_dt + timedelta(days=EXPIRY_SKIP_DAYS)).isoformat()
    spot = num(data.get('current_price')) or num(data.get('close'))

    flagged = []
    parsed_active = []
    total_call_oi = 0
    total_put_oi = 0
    total_call_vol = 0
    total_put_vol = 0

    for o in options:
        c = parse_occ(o.get('option'))
        if not c or c['expiry'] < today_iso:
            continue
        vol = int(num(o.get('volume')) or 0)
        oi = int(num(o.get('open_interest')) or 0)
        px = contract_price(o)
        mid_px = mid_or_last_price(o)
        iv = num(o.get('iv'))
        gamma = num(o.get('gamma'))
        dte = (date.fromisoformat(c['expiry']) - today_dt).days

        if c['type'] == 'call':
            total_call_oi += oi
            total_call_vol += vol
        else:
            total_put_oi += oi
            total_put_vol += vol

        parsed_active.append({
            'expiry': c['expiry'],
            'dte': dte,
            'type': c['type'],
            'strike': c['strike'],
            'vol': vol,
            'oi': oi,
            'mid_price': mid_px,
            'iv': iv,
            'gamma': gamma,
        })

        # Unusual volume/OI filter (>7 DTE, vol >= 500, vol > 3x OI, premium >= min_premium)
        if px is None or vol < MIN_VOLUME:
            continue
        if c['expiry'] <= min_expiry:
            continue
        if oi > 0 and vol <= VOL_OI_RATIO * oi:
            continue
        premium = vol * px * 100
        if premium < min_premium:
            continue
        flagged.append(dict(c, volume=vol, open_interest=oi,
                            ratio=None if oi == 0 else round(vol / oi, 1),
                            price=round(px, 2), premium=round(premium),
                            iv=iv, dte=dte))

    flagged.sort(key=lambda x: -x['premium'])

    iv30 = num(data.get('iv30'))
    iv30_chg = num(data.get('iv30_change'))
    p_chg = num(data.get('price_change'))
    p_chg_pct = num(data.get('price_change_percent'))

    summary = {
        'price':                spot,
        'price_change':         round(p_chg, 2) if p_chg is not None else None,
        'price_change_pct':     round(p_chg_pct, 2) if p_chg_pct is not None else None,
        'iv30':                 round(iv30, 2) if iv30 is not None else None,
        'iv30_change':          round(iv30_chg, 2) if iv30_chg is not None else None,
        'as_of':                payload.get('timestamp') or data.get('last_trade_time'),
        'contracts':            len(options),
        'total_call_oi':        total_call_oi,
        'total_put_oi':         total_put_oi,
        'total_call_vol':       total_call_vol,
        'total_put_vol':        total_put_vol,
        'put_call_oi_ratio':    round(total_put_oi / total_call_oi, 2) if total_call_oi > 0 else None,
        'put_call_vol_ratio':   round(total_put_vol / total_call_vol, 2) if total_call_vol > 0 else None,
        'expected_moves':       compute_expected_moves(parsed_active, spot, today_dt),
        'walls':                compute_walls(parsed_active, spot),
        'flagged_count':        len(flagged),
        'flagged_call_premium': sum(x['premium'] for x in flagged if x['type'] == 'call'),
        'flagged_put_premium':  sum(x['premium'] for x in flagged if x['type'] == 'put'),
    }
    return summary, flagged[:TOP_N]


def fetch(ticker):
    """Try each CBOE address in turn; raise the last error if none works."""
    last = None
    for url in URLS:
        try:
            resp = requests.get(url.format(ticker=ticker), headers=HEADERS, timeout=30)
            resp.raise_for_status()
            return resp.json()
        except Exception as e:
            print(f'    {url.split("/")[2]}: {e.__class__.__name__}: {str(e)[:120]}')
            last = e
    raise last


def main():
    out = {}
    for ticker, (slug, name, min_premium) in TICKERS.items():
        print(f'  {ticker}: fetching CBOE delayed option chain ...')
        try:
            summary, flagged = scan(fetch(ticker), min_premium)
        except Exception as e:
            print(f'    failed: {e}')
            out[ticker] = {'ok': False, 'slug': slug, 'name': name, 'error': str(e)[:200]}
            continue
        out[ticker] = dict(summary, ok=True, slug=slug, name=name,
                           min_premium=min_premium, flagged=flagged)
        em0 = summary['expected_moves'][0] if summary['expected_moves'] else None
        em_txt = f"EM ±{em0['expected_move_pct']}%" if em0 else 'no EM'
        print(f"    {summary['contracts']} contracts, IV30={summary['iv30']}, {em_txt}, {summary['flagged_count']} flagged")

    payload = {
        'generated': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'source':    'CBOE delayed quotes (previous session totals)',
        'rule':      {'vol_oi_ratio': VOL_OI_RATIO, 'min_volume': MIN_VOLUME,
                      'expiry_skip_days': EXPIRY_SKIP_DAYS},
        'tickers':   out,
    }
    with open(OUTPUT_JS, 'w', encoding='utf-8') as f:
        f.write(f'window.OPTIONS_DATA = {json.dumps(payload, indent=2)};\n')
    with open(OUTPUT_JSON, 'w', encoding='utf-8') as f:
        json.dump(payload, f, indent=2)
        f.write('\n')
    print(f'  Written: {OUTPUT_JS}, {OUTPUT_JSON}')


if __name__ == '__main__':
    main()
