#!/usr/bin/env python3
"""
Update prices for the Crypto sector — uses CoinMarketCap API for price data.
Run: python Crypto_update_prices.py
Requires: pip install yfinance requests tzdata vaderSentiment
CMC key: set CMC_API_KEY environment variable (GitHub Secret or local env)
"""

import os
import json
import time
import datetime as dt
import requests
from datetime import datetime
from zoneinfo import ZoneInfo
import sys

# universe.yaml (repo root) is the master list of tracked assets
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from universe import crypto_ids, sector_stocks  # noqa: E402
import yahoo_client  # noqa: E402

try:
    from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
    _VADER_OK = True
except ImportError:
    _VADER_OK = False

JSON_FILE      = "prices.json"
NEWS_JS_FILE   = "news-data.js"
JS_FILE        = "prices-data.js"
YTD_CACHE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ytd_cache.json")

DASHBOARD_TITLE = "Crypto"

# ── CoinMarketCap API ─────────────────────────────────────────────────────────
CMC_API_KEY = os.environ.get("CMC_API_KEY", "")
CMC_URL     = "https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest"
CMC_URL_V2  = "https://pro-api.coinmarketcap.com/v2/cryptocurrency/quotes/latest"

COINGECKO_API_KEY  = os.environ.get("COINGECKO_API_KEY", "")
COINGECKO_PRO_URL  = "https://pro-api.coingecko.com/api/v3"
COINGECKO_DEMO_URL = "https://api.coingecko.com/api/v3"
COINSTATS_API_KEY  = os.environ.get("COINSTATS_API_KEY", "")

# CoinGecko IDs — used for true YTD (Jan 1 → today) via /coins/{id}/history
COINGECKO_IDS, CMC_IDS = crypto_ids("Crypto")   # from universe.yaml

# CMC numeric IDs — used for quotes and YTD history (symbols are ambiguous on CMC)

# display ticker → (cmc_symbol, yf_symbol, category, exchange, company_name)
# cmc_symbol: what CMC knows it as (MATIC rebranded to POL on CMC)
STOCKS = sector_stocks("Crypto")   # from universe.yaml


def get_fx_rates():
    """Fetch GBP/USD rate."""
    try:
        rate = yahoo_client.last_price("GBPUSD=X")
        if rate:
            return rate
        raise ValueError("no GBPUSD=X price")
    except Exception:
        import urllib.request, json as _json
        with urllib.request.urlopen(
            "https://api.frankfurter.app/latest?from=GBP&to=USD", timeout=10
        ) as r:
            return _json.loads(r.read())["rates"]["USD"]


def fetch_cmc_quotes():
    """
    Single bulk call to CMC for all coins, by numeric ID (CMC_IDS).
    Returns dict: cmc_symbol → quote dict (price, changes, market_cap, volume).

    Looked up by ID, not symbol: several coins share a symbol (e.g. AGIX), and a
    symbol query returns whichever match CMC lists first, which flipped between
    unrelated coins run to run. Each returned symbol is checked against the
    expected one; a mismatch (wrong ID in CMC_IDS) or a coin with no ID falls
    back to a deterministic symbol lookup (_cmc_quotes_by_symbol) and is logged.
    """
    id_to_ticker = {str(CMC_IDS[t]): t for t in STOCKS if t in CMC_IDS}
    resp = requests.get(
        CMC_URL,
        headers={"X-CMC_PRO_API_KEY": CMC_API_KEY, "Accept": "application/json"},
        params={"id": ",".join(id_to_ticker), "convert": "USD"},
        timeout=20,
    )
    resp.raise_for_status()
    data = resp.json()

    if data.get("status", {}).get("error_code", 0) != 0:
        raise RuntimeError(f"CMC API error: {data['status']}")

    quotes = {}
    for cmc_id, entry in data["data"].items():
        ticker  = id_to_ticker.get(str(cmc_id))
        if ticker is None:
            continue
        cmc_sym = STOCKS[ticker][0]
        if entry.get("symbol", "").upper() != cmc_sym.upper():
            print(f"  WARNING: CMC id {cmc_id} is {entry.get('symbol')} ({entry.get('name')}), "
                  f"expected {cmc_sym} for {ticker} — falling back to symbol lookup, fix CMC_IDS")
            continue
        q = entry["quote"]["USD"]
        quotes[cmc_sym] = {
            "price_usd":  q["price"],
            "change_1d":  q.get("percent_change_24h"),   # none = unknown, not +0.00% (#128)
            "change_1w":  q.get("percent_change_7d"),   # none = unknown, not +0.00% (#128)
            "change_1m":  q.get("percent_change_30d"),   # none = unknown, not +0.00% (#128)
            # note: percent_change_90d NOT stored — it's not YTD, CoinGecko provides true YTD
            "market_cap": q.get("market_cap"),
            "volume_24h": q.get("volume_24h"),
            "cmc_rank":   entry.get("cmc_rank"),
        }

    unresolved = {STOCKS[t][0] for t in STOCKS if STOCKS[t][0] not in quotes}
    if unresolved:
        quotes.update(_cmc_quotes_by_symbol(unresolved))
    return quotes


def _cmc_quotes_by_symbol(symbols):
    """Fallback for coins without a working CMC id: query by symbol and, when the
    symbol is shared, take the active match with the best (lowest) cmc_rank —
    deterministic, unlike taking whichever entry CMC lists first."""
    resp = requests.get(
        CMC_URL_V2,
        headers={"X-CMC_PRO_API_KEY": CMC_API_KEY, "Accept": "application/json"},
        params={"symbol": ",".join(sorted(symbols)), "convert": "USD"},
        timeout=20,
    )
    resp.raise_for_status()
    quotes = {}
    for sym, entries in resp.json().get("data", {}).items():
        entries = [e for e in (entries if isinstance(entries, list) else [entries])
                   if e.get("is_active", 1) and e.get("cmc_rank")]
        if not entries:
            continue
        entry = min(entries, key=lambda e: e["cmc_rank"])
        print(f"  NOTE: {sym} resolved by symbol -> CMC id {entry['id']} ({entry.get('name')}, "
              f"rank {entry['cmc_rank']}) — pin this id in CMC_IDS")
        q = entry["quote"]["USD"]
        quotes[sym] = {
            "price_usd":  q["price"],
            "change_1d":  q.get("percent_change_24h"),   # none = unknown, not +0.00% (#128)
            "change_1w":  q.get("percent_change_7d"),   # none = unknown, not +0.00% (#128)
            "change_1m":  q.get("percent_change_30d"),   # none = unknown, not +0.00% (#128)
            "market_cap": q.get("market_cap"),
            "volume_24h": q.get("volume_24h"),
            "cmc_rank":   entry.get("cmc_rank"),
        }
    return quotes


def _cg_get(path, params):
    """
    CoinGecko request with automatic Pro → Demo → public fallback.
    Returns parsed JSON or raises on final failure.
    """
    candidates = []
    if COINGECKO_API_KEY:
        candidates += [
            (COINGECKO_PRO_URL,  {"x-cg-pro-api-key":  COINGECKO_API_KEY}),
            (COINGECKO_DEMO_URL, {"x-cg-demo-api-key": COINGECKO_API_KEY}),
        ]
    candidates.append((COINGECKO_DEMO_URL, {}))  # public fallback

    last_err = None
    for base, headers in candidates:
        for attempt in range(3):
            try:
                resp = requests.get(f"{base}{path}", headers=headers,
                                    params=params, timeout=15)
                if resp.status_code == 429:
                    wait = 10 * (attempt + 1)
                    print(f"    [CoinGecko 429 — waiting {wait}s]", end=" ")
                    time.sleep(wait)
                    continue
                if resp.status_code in (401, 403):
                    break  # wrong key type — try next candidate
                resp.raise_for_status()
                return resp.json()
            except requests.HTTPError as e:
                last_err = e
                break
            except Exception as e:
                last_err = e
                if attempt == 2:
                    break
    raise RuntimeError(f"CoinGecko request failed: {last_err}")


def load_ytd_cache():
    """Return cached Jan 1 USD prices for the current year, or None if missing/stale."""
    try:
        with open(YTD_CACHE_PATH) as f:
            cache = json.load(f)
        if cache.get("year") == dt.datetime.utcnow().year:
            return cache["jan1_prices_usd"]
    except Exception:
        pass
    return None

def save_ytd_cache(jan1_prices_usd):
    with open(YTD_CACHE_PATH, "w") as f:
        json.dump({"year": dt.datetime.utcnow().year, "jan1_prices_usd": jan1_prices_usd}, f, indent=2)

def fetch_jan1_prices():
    """Fetch the Jan 1 USD price for each coin via CoinGecko /coins/{id}/history.
    One call per coin — runs once per year, result saved to ytd_cache.json."""
    year  = dt.datetime.utcnow().year
    date  = f"01-01-{year}"   # CoinGecko DD-MM-YYYY format
    jan1  = {}
    for i, (ticker, cg_id) in enumerate(COINGECKO_IDS.items()):
        if i > 0:
            time.sleep(8)
        try:
            data  = _cg_get(f"/coins/{cg_id}/history", {"date": date, "localization": "false"})
            price = data.get("market_data", {}).get("current_price", {}).get("usd")
            jan1[ticker] = price
            print(f"    {ticker}: ${price:,.2f}" if price else f"    {ticker}: N/A")
        except Exception as e:
            print(f"    {ticker}: error — {e}")
            jan1[ticker] = None
    return jan1

def compute_ytd(jan1_prices_usd, current_prices_usd):
    """Calculate YTD % from cached Jan 1 prices and today's CMC prices."""
    ytd_map = {}
    for ticker in COINGECKO_IDS:
        jan1    = jan1_prices_usd.get(ticker)
        current = current_prices_usd.get(ticker)
        if jan1 and jan1 > 0 and current:
            ytd_map[ticker] = round((current - jan1) / jan1 * 100, 2)
        else:
            ytd_map[ticker] = None
    return ytd_map


MAX_1Y_GAP_DAYS = 7  # earliest CoinGecko point must be within 7 days of the 365-day mark


def ref_price_1y(prices, from_ts):
    """Return the USD price ~365 days ago from CoinGecko's `prices` series
    ([[timestamp_ms, price], ...]), or None if the coin has less than a year of
    history (earliest point more than MAX_1Y_GAP_DAYS after from_ts) or data is invalid."""
    if not prices or len(prices) < 2:
        return None
    valid = [
        (p[0], p[1]) for p in prices
        if isinstance(p, (list, tuple)) and len(p) >= 2
        and p[0] is not None and p[1] is not None and p[1] > 0
    ]
    if len(valid) < 2:
        return None
    valid.sort(key=lambda p: p[0])
    first_ts_s, first_price = valid[0][0] / 1000.0, valid[0][1]
    if first_ts_s - from_ts > MAX_1Y_GAP_DAYS * 86400:
        return None
    return first_price


def compute_return_1yr(ref_prices_usd, current_prices_usd):
    """Calculate true 1-year return (%) from ~365-day-ago CoinGecko prices and
    today's CMC prices. Whole-percent int (matching equity return_1yr) or None."""
    ret_map = {}
    for ticker in COINGECKO_IDS:
        ref = ref_prices_usd.get(ticker)
        current = current_prices_usd.get(ticker)
        if ref and ref > 0 and current is not None and current > 0:
            ret_map[ticker] = round((current - ref) / ref * 100)
        else:
            ret_map[ticker] = None
    return ret_map


def fetch_coingecko_data():
    """
    Single CoinGecko market_chart/range call per coin (365-day window).
    Returns: (low_map, high_map, vol_1d_map, vol_1w_map, vol_1m_map, avg_vol_map, price_1y_map)
    All dicts keyed by display ticker.
    - Low/High:  min/max over the full 365-day price range (true 52-week range)
    - vol_1d:    most recent day's trading volume (USD)
    - vol_1w:    7-day cumulative volume (USD)
    - vol_1m:    30-day cumulative volume (USD)
    - avg_vol:   7-day average daily volume (USD) — used as 'Avg Vol' on metrics page
    - price_1y:  USD price ~365 days ago (None if <1yr CoinGecko history) — used for true 1Y return
    YTD is handled separately via ytd_cache.json (see compute_ytd).
    """
    today   = dt.datetime.utcnow()
    from_ts = int((today - dt.timedelta(days=365)).timestamp())
    to_ts   = int(today.timestamp())

    low_map      = {}
    high_map     = {}
    vol_1d_map   = {}
    vol_1w_map   = {}
    vol_1m_map   = {}
    avg_vol_map  = {}
    price_1y_map = {}

    for i, (ticker, cg_id) in enumerate(COINGECKO_IDS.items()):
        if i > 0:
            time.sleep(8)  # CoinGecko Demo rate limit — 8s buffer for 34 coins (≈ 272s); 5s caused 429s
        try:
            data    = _cg_get(f"/coins/{cg_id}/market_chart/range",
                              {"vs_currency": "usd", "from": from_ts, "to": to_ts})
            prices  = data.get("prices", [])       # [[timestamp_ms, price], ...]
            volumes = data.get("total_volumes", []) # [[timestamp_ms, volume_usd], ...]

            if len(prices) >= 2:
                vals                 = [p[1] for p in prices]
                low_map[ticker]      = min(vals)
                high_map[ticker]     = max(vals)
                price_1y_map[ticker] = ref_price_1y(prices, from_ts)
            else:
                low_map[ticker] = high_map[ticker] = price_1y_map[ticker] = None

            if len(volumes) >= 7:
                vol_1d_map[ticker]  = volumes[-1][1]
                last_7              = [v[1] for v in volumes[-7:]]
                vol_1w_map[ticker]  = sum(last_7)
                avg_vol_map[ticker] = sum(last_7) / len(last_7)
                last_30             = [v[1] for v in volumes[-30:]] if len(volumes) >= 30 else [v[1] for v in volumes]
                vol_1m_map[ticker]  = sum(last_30)
            else:
                vol_1d_map[ticker] = vol_1w_map[ticker] = vol_1m_map[ticker] = avg_vol_map[ticker] = None

        except Exception as e:
            print(f"    [CoinGecko {ticker}: {e}]", end=" ")
            low_map[ticker] = high_map[ticker] = price_1y_map[ticker] = None
            vol_1d_map[ticker] = vol_1w_map[ticker] = vol_1m_map[ticker] = avg_vol_map[ticker] = None
            print(f"    [CoinGecko rate-limit cooldown 60s]", end=" ")
            time.sleep(60)

    return low_map, high_map, vol_1d_map, vol_1w_map, vol_1m_map, avg_vol_map, price_1y_map



def get_news_coinstats(ticker, analyzer, max_items=5):
    """
    CoinStats API — crypto-specific news fallback when yfinance returns 0 headlines.
    Uses authenticated endpoint if COINSTATS_API_KEY is set, else public endpoint.
    """
    try:
        headers = {"X-API-KEY": COINSTATS_API_KEY} if COINSTATS_API_KEY else {}
        resp = requests.get(
            "https://api.coinstats.app/public/v1/news",
            params={"coin": ticker, "limit": max_items},
            headers=headers,
            timeout=10,
        )
        if resp.status_code != 200:
            return [], None
        articles = resp.json().get("news", [])
        items = []
        for a in articles[:max_items]:
            title = a.get("title")
            if not title:
                continue
            score = None
            if analyzer:
                try:
                    score = round(analyzer.polarity_scores(title)["compound"], 3)
                except Exception:
                    pass
            items.append({
                "title":     title,
                "publisher": a.get("source"),
                "url":       a.get("link") or a.get("url"),
                "published": a.get("date"),
                "sentiment": score,
            })
        scored = [i["sentiment"] for i in items if i["sentiment"] is not None]
        agg    = round(sum(scored) / len(scored), 3) if scored else None
        return items, agg
    except Exception:
        return [], None


def get_news(yf_symbol, analyzer, max_items=5):
    """Fetch recent headlines via Yahoo Finance and score with VADER."""
    try:
        raw = yahoo_client.ticker_news(yf_symbol)
    except Exception as e:
        print(f"[news error: {e}]", end=" ")
        return [], None

    items = []
    for n in raw[:max_items]:
        if not isinstance(n, dict):
            continue
        content = n.get("content")
        if isinstance(content, dict):
            title  = content.get("title")
            pub    = (content.get("provider") or {}).get("displayName")
            url    = ((content.get("canonicalUrl") or {}).get("url")
                      or (content.get("clickThroughUrl") or {}).get("url"))
            ts     = content.get("pubDate") or content.get("displayTime")
            pub_ts = None
            if ts:
                try:
                    pub_ts = int(datetime.fromisoformat(
                        ts.replace("Z", "+00:00")).timestamp())
                except Exception:
                    pub_ts = None
        else:
            title  = n.get("title")
            pub    = n.get("publisher")
            url    = n.get("link")
            pub_ts = n.get("providerPublishTime")

        if not title:
            continue

        score = None
        if analyzer is not None:
            try:
                score = round(analyzer.polarity_scores(title)["compound"], 3)
            except Exception:
                score = None

        items.append({
            "title":     title,
            "publisher": pub,
            "url":       url,
            "published": pub_ts,
            "sentiment": score,
        })

    scored = [i["sentiment"] for i in items if i["sentiment"] is not None]
    agg = round(sum(scored) / len(scored), 3) if scored else None
    return items, agg


def to_gbp(price_usd, gbp_usd):
    return price_usd / gbp_usd


def fmt_gbp(val):
    if val is None:
        return None
    if val >= 10:
        return str(round(val))
    elif val >= 1:
        return f"{val:.2f}"
    elif val >= 0.01:
        return f"{val:.4f}"
    elif val >= 0.000001:
        return f"{val:.8f}"
    else:
        return f"{val:.10f}"


def num_gbp(val):
    """A pound amount as a number, enough digits for sub-penny coins (#130: no more text)."""
    if val is None:
        return None
    return round(val, 2) if val >= 1 else float(f"{val:.4g}")


def bar_pct(current, low, high):
    if low and high and high > low:
        pct = (current - low) / (high - low) * 100
        return min(99, max(1, round(pct)))
    return None         # no 52-week range: unknown, not the middle


def write_json(results, gbp_usd, today_str):
    stocks = []
    for ticker, (cmc_sym, yf_sym, cat, exchange, company_name) in STOCKS.items():
        if ticker not in results:
            continue
        r = results[ticker]
        mc_usd     = r.get("market_cap")
        mc_gbp_b   = round(mc_usd / gbp_usd / 1e9, 3) if mc_usd else None
        mc_usd_b   = round(mc_usd / 1e9, 3) if mc_usd else None
        # Volume: prefer CoinGecko (daily from 365-day chart), fall back to CMC for 1d only
        vol_1d_cg  = r.get("vol_1d_cg")
        vol_1w_cg  = r.get("vol_1w_cg")
        vol_1m_cg  = r.get("vol_1m_cg")
        avg_vol_cg = r.get("avg_vol_cg")
        vol_1d_raw = vol_1d_cg if vol_1d_cg is not None else r.get("volume_24h_cmc")
        avg_vol_m  = round(avg_vol_cg / 1e6, 2) if avg_vol_cg else (
                     round(vol_1d_raw / 1e6, 2) if vol_1d_raw else None)

        stocks.append({
            "ticker":           ticker,
            "yf_ticker":        yf_sym,
            "company_name":     company_name,
            "category":         cat,
            "exchange":         exchange,
            "price_gbp":        num_gbp(r["price_gbp"]),          # #130: numbers; pages format them
            "price_usd":        round(r["price_usd"], 6),
            "change_1d":        round(r['change_1d'], 2) if r['change_1d'] is not None else None,
            "change_1w":        round(r['change_1w'], 2) if r['change_1w'] is not None else None,
            "change_1m":        round(r['change_1m'], 2) if r['change_1m'] is not None else None,
            "change_ytd":       round(r['change_ytd'], 2) if r['change_ytd'] is not None else None,
            "return_1yr":       round(r['return_1yr']) if r.get('return_1yr') is not None else None,
            "low_gbp":          num_gbp(r["low_gbp"]),
            "low_usd":          round(r["low_usd"], 6) if r["low_usd"] is not None else None,
            "high_gbp":         num_gbp(r["high_gbp"]),
            "high_usd":         round(r["high_usd"], 6) if r["high_usd"] is not None else None,
            "bar_pct":          r["bar_pct"],
            "market_cap_gbp_b": mc_gbp_b,
            "market_cap_usd_b": mc_usd_b,
            "avg_volume_m":     avg_vol_m,
            "cmc_rank":         r.get("cmc_rank"),
            # not applicable for crypto — kept for schema compatibility
            "beta":             None,
            "pe_ratio":         None,
            "div_yield_pct":    None,
            "short_pct":        None,
            "analyst":          None,
            "analyst_score":    None,
            # volume from CoinGecko (USD); 1d falls back to CMC if CG unavailable
            "vol_1d":           round(vol_1d_raw)  if vol_1d_raw  is not None else None,
            "vol_1w":           round(vol_1w_cg)   if vol_1w_cg   is not None else None,
            "vol_1m":           round(vol_1m_cg)   if vol_1m_cg   is not None else None,
            "news":             r.get("news", []),
            "news_sentiment":   r.get("news_sentiment"),
        })

    data = {
        "updated":    today_str,
        "fx_gbp_usd": round(gbp_usd, 4),
        "stocks":     stocks,
    }

    with open(JSON_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

    with open(JS_FILE, "w", encoding="utf-8") as f:
        f.write(f"window.PRICES_DATA = {json.dumps(data, indent=2)};\n")

    # #130: the News page reads headlines from news-data.js, like every other folder's News page
    news = {"updated": today_str,
            "stocks": [{"ticker": s["ticker"], "company_name": s["company_name"], "category": s["category"],
                        "news": s["news"]} for s in stocks if s.get("news")]}
    with open(NEWS_JS_FILE, "w", encoding="utf-8") as f:
        f.write(f"window.NEWS_DATA = {json.dumps(news, separators=(',', ':'))};\n")


def main():
    if not CMC_API_KEY:
        print("ERROR: CMC_API_KEY environment variable not set.")
        print("  Windows: set CMC_API_KEY=your_key")
        print("  Linux:   export CMC_API_KEY=your_key")
        raise SystemExit(1)

    print("Fetching FX rates...")
    gbp_usd = get_fx_rates()
    print(f"  £1 = ${gbp_usd:.4f}")

    print("Fetching all crypto prices from CoinMarketCap (1 bulk call)...")
    cmc_quotes = fetch_cmc_quotes()
    print(f"  Got {len(cmc_quotes)} quotes from CMC")

    # Build current USD price map
    current_prices_usd = {
        ticker: cmc_quotes[v[0]]["price_usd"]
        for ticker, v in STOCKS.items()
        if v[0] in cmc_quotes
    }

    # ── YTD: load from cache, fetch Jan 1 prices once if missing/stale ──────────
    jan1_prices = load_ytd_cache()
    if jan1_prices is None:
        print(f"Fetching Jan 1 {dt.datetime.utcnow().year} prices from CoinGecko (YTD cache)...")
        jan1_prices = fetch_jan1_prices()
        save_ytd_cache(jan1_prices)
        print(f"  Cached {sum(1 for v in jan1_prices.values() if v is not None)}/{len(jan1_prices)} prices")
    else:
        print(f"  YTD cache hit ({dt.datetime.utcnow().year}) — skipping Jan 1 fetch")
    ytd_map = compute_ytd(jan1_prices, current_prices_usd)
    print(f"  YTD computed for {sum(1 for v in ytd_map.values() if v is not None)}/{len(ytd_map)} coins")

    # ── 52-week range + 1Y reference price + volume from CoinGecko (365-day chart) ──
    print("Fetching 52-week range + 1Y history + volume from CoinGecko (365-day window)...")
    try:
        low_map, high_map, vol_1d_cg, vol_1w_cg, vol_1m_cg, avg_vol_cg, price_1y_cg = fetch_coingecko_data()
        print(f"  Fetched range/volume for {sum(1 for v in low_map.values() if v is not None)}/{len(low_map)} coins")
    except Exception as e:
        print(f"  CoinGecko unavailable ({e}) — no 52w range / 1Y return / CG volume")
        low_map, high_map, price_1y_cg = {}, {}, {}
        vol_1d_cg, vol_1w_cg, vol_1m_cg, avg_vol_cg = {}, {}, {}, {}

    return_1yr_map = compute_return_1yr(price_1y_cg, current_prices_usd)
    print(f"  1Y return computed for {sum(1 for v in return_1yr_map.values() if v is not None)}/{len(return_1yr_map)} coins")

    analyzer = SentimentIntensityAnalyzer() if _VADER_OK else None
    if analyzer is None:
        print("  [vaderSentiment not installed — news skipped]")

    results = {}
    errors  = []

    for ticker, (cmc_sym, yf_sym, cat, exchange, company_name) in STOCKS.items():
        try:
            print(f"  {ticker:<6} ({cmc_sym})... ", end="", flush=True)

            q = cmc_quotes.get(cmc_sym)
            if not q:
                raise ValueError(f"No CMC data for symbol '{cmc_sym}'")

            price_usd = q["price_usd"]
            price_gbp = to_gbp(price_usd, gbp_usd)

            # 52-week range from CoinGecko (min/max of 365-day price series)
            low_raw  = low_map.get(ticker)
            high_raw = high_map.get(ticker)
            # no range from CoinGecko: leave it empty (#128), never a made-up one
            low_gbp  = to_gbp(low_raw,  gbp_usd) if low_raw  else None
            high_gbp = to_gbp(high_raw, gbp_usd) if high_raw else None
            low_usd  = low_raw  if low_raw  else None
            high_usd = high_raw if high_raw else None
            bp = bar_pct(price_gbp, low_gbp, high_gbp)

            # YTD: true Jan 1 → today via CoinGecko. No CMC fallback — CMC's
            # percent_change_90d is a 90-day return, not YTD, and would mislead.
            change_ytd = ytd_map.get(ticker)  # None if CoinGecko failed for this coin
            # 1Y: true ~365-day return via CoinGecko 365-day history (None if unknown or <1yr history)
            return_1yr = return_1yr_map.get(ticker)

            news_items, news_agg = get_news(yf_sym, analyzer)
            if not news_items:  # yfinance missed — try CoinStats (no key, VADER sentiment)
                news_items, news_agg = get_news_coinstats(ticker, analyzer)

            # Drop articles older than 7 days — yfinance often returns years-old stale data
            MAX_NEWS_AGE = 7 * 86400
            now_ts = time.time()
            news_items = [n for n in news_items if n.get("published") and (now_ts - n["published"]) <= MAX_NEWS_AGE]
            if news_items:
                scored = [n["sentiment"] for n in news_items if n.get("sentiment") is not None]
                news_agg = round(sum(scored) / len(scored), 3) if scored else None
            else:
                news_agg = None

            results[ticker] = {
                "price_usd":      price_usd,
                "price_gbp":      price_gbp,
                "change_1d":      round(q["change_1d"], 2) if q["change_1d"] is not None else None,
                "change_1w":      round(q["change_1w"], 2) if q["change_1w"] is not None else None,
                "change_1m":      round(q["change_1m"], 2) if q["change_1m"] is not None else None,
                "change_ytd":     change_ytd,
                "return_1yr":     return_1yr,
                "low_gbp":        low_gbp,
                "low_usd":        low_usd,
                "high_gbp":       high_gbp,
                "high_usd":       high_usd,
                "bar_pct":        bp,
                "market_cap":     q.get("market_cap"),
                # Volume: CoinGecko (daily from 365-day chart) preferred; CMC fallback for vol_1d only
                "vol_1d_cg":      vol_1d_cg.get(ticker),    # CoinGecko latest day USD volume
                "vol_1w_cg":      vol_1w_cg.get(ticker),    # CoinGecko 7-day cumulative USD
                "vol_1m_cg":      vol_1m_cg.get(ticker),    # CoinGecko 30-day cumulative USD
                "avg_vol_cg":     avg_vol_cg.get(ticker),   # CoinGecko 7-day average daily USD
                "volume_24h_cmc": q.get("volume_24h"),      # CMC 24h rolling — fallback only
                "cmc_rank":       q.get("cmc_rank"),
                "news":           news_items,
                "news_sentiment": news_agg,
            }

            news_note = f"  (news: {len(news_items)}" + (
                f", sent {news_agg:+.2f})" if news_agg is not None else ")")
            ytd_str = f"(ytd: {change_ytd:+.2f}%)" if change_ytd is not None else "(ytd: N/A)"
            y1_str  = f"  (1y: {return_1yr:+d}%)" if return_1yr is not None else "  (1y: N/A)"
            print(
                f"£{fmt_gbp(price_gbp)}  "
                f"(1d: {q['change_1d']}%)  "
                f"(1w: {q['change_1w']}%)  "
                f"(1m: {q['change_1m']}%)  "
                + ytd_str + y1_str + news_note
            )

        except Exception as e:
            print(f"ERROR: {e}")
            errors.append(ticker)

    today_str = datetime.now(ZoneInfo("Europe/London")).strftime("%Y-%m-%d %H:%M")
    print(f"\nUpdating {JSON_FILE} and {JS_FILE}...")
    write_json(results, gbp_usd, today_str)

    print(f"\nDone. {len(results)} coins updated, {len(errors)} failed.")
    if errors:
        print(f"Failed tickers: {', '.join(errors)}")


if __name__ == "__main__":
    main()
