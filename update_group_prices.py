"""Prices for the market and sector groups (#88 phase 1, PR 4).

    python update_group_prices.py                 # prices + due fundamentals, write groups/
    python update_group_prices.py --no-fundamentals

Groups (one data file each, next to the group's pages, holding only its own stocks), from
groups_config.py:
  markets  sp500, nasdaq100, ftse100  -> markets/<id>/prices-data.js
  sectors  the 11 standard sectors    -> sectors/<slug>/prices-data.js (Unclassified stocks left out)
Coins keep their own Crypto/ price script; the theme groups (AI, Defence, ...) keep theirs for now.

How it stays light on Yahoo (#88 "Revised plan", point 5):
  - prices: one batched daily-history download per BATCH symbols (1 year; adjusted close, raw
    close where Yahoo leaves the adjusted one empty), 3x a day with
    the other price bots;
  - fundamentals (market cap, P/E, beta, analyst view, ...): Ticker.info at most once a day per
    stock, cached in groups/fundamentals.json; a run spends at most --fundamentals-minutes on them
    and the rest wait for the next run;
  - jittered backoff on errors (429s); a stock that fails keeps its last good row (price_as_of
    says how old it is) instead of dropping off the page.

  - news headlines (#88 follow-up): Ticker.news for the stocks people look at, in this order: every
    live signal run's picks, each group's biggest movers of the day, then the theme stocks; at most
    every NEWS_MAX_AGE per stock, cached in groups/news.json; a run spends at most --news-minutes on
    them. Headlines older than NEWS_KEEP are dropped from the pages.

Writes <group path>/prices-data.js (window.PRICES_DATA = {...}, the format the sector pages read,
plus fx, and per stock: markets, sector, industry, themes, t212, currency, price_as_of) and
groups/status.json (updated time and counts; read by /health).
"""
import argparse
import json
import os
import random
import re
import sys
import time
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import data_gate
import price_stats
import groups_config
import universe

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "groups")
FUND_PATH = os.path.join(OUT, "fundamentals.json")
BATCH = 100
FUND_MAX_AGE = timedelta(hours=20)
NEWS_PATH = os.path.join(OUT, "news.json")
NEWS_MAX_AGE = timedelta(hours=6)
NEWS_KEEP = timedelta(days=7)            # a cached headline list older than this is not shown
NEWS_ITEMS = 5
MOVERS_PER_GROUP = 5                     # biggest risers and fallers per group get headlines
STALE_AFTER = timedelta(days=7)          # newest bar older than this = no usable price this run
LONDON = ZoneInfo("Europe/London")


def groups(assets):
    """{group id: group} from groups_config (shared with the page builder)."""
    return {g["id"]: g for g in groups_config.all_groups(assets)}


# ── FX ─────────────────────────────────────────────────────────────────────────
SAR_PER_USD = 3.75     # the riyal is pegged


def to_gbp_factor(currency, fx):
    """Multiply a price in `currency` by this to get GBP. fx: GBP -> USD/EUR/JPY/... rates."""
    if currency == "GBp":
        return 0.01
    if currency == "GBP":
        return 1.0
    if currency == "SAR":
        return 1.0 / (fx["USD"] * SAR_PER_USD)
    rate = fx.get(currency)
    return 1.0 / rate if rate else None


def get_fx():
    """{currency: units per GBP} for USD, EUR, JPY, CHF, CAD, AUD, HKD (Yahoo, then frankfurter)."""
    import yfinance as yf
    want = ["USD", "EUR", "JPY", "CHF", "CAD", "AUD", "HKD"]
    fx = {}
    try:
        df = yf.download([f"GBP{c}=X" for c in want], period="10d", progress=False, auto_adjust=False)["Close"]
        for c in want:
            col = df.get(f"GBP{c}=X")
            if col is not None and col.dropna().size:
                fx[c] = float(col.dropna().iloc[-1])
    except Exception as e:
        print(f"  FX from Yahoo failed: {e}")
    missing = [c for c in want if c not in fx]
    if missing:
        import requests
        r = requests.get("https://api.frankfurter.app/latest", params={"from": "GBP", "to": ",".join(missing)}, timeout=20)
        fx.update({k: float(v) for k, v in r.json()["rates"].items()})
    return fx


# ── prices (pure part tested in test_group_prices.py) ──────────────────────────
def stats(bars, today):
    """bars: [(date, high, low, close, volume)] oldest first, one stock, no gaps filled.
    Returns the price fields in the stock's own currency, or None if there is no recent bar.
    The moves follow price_stats.py, the one definition the whole site uses (#129)."""
    bars = [b for b in bars if b[3] is not None and b[3] == b[3]]     # drop empty (NaN) days
    if len(bars) < 2 or today - bars[-1][0] > STALE_AFTER:
        return None
    m = price_stats.moves(bars)
    last_date = bars[-1][0]
    vols = [b[4] or 0 for b in bars]
    in_month = [i for i, b in enumerate(bars) if b[0] > last_date - timedelta(days=30)]
    return {
        "price": m["price"],
        "price_as_of": m["price_as_of"],
        "change_1d": m["change_1d"],
        "change_1w": m["change_1w"],
        "change_1m": m["change_1m"],
        "change_ytd": m["change_ytd"],
        "return_1yr": round(m["change_1y"]) if m["change_1y"] is not None else None,
        "high": m["high_52w"],
        "low": m["low_52w"],
        "vol_1d": int(vols[-1]),
        "vol_1w": int(sum(vols[-5:])),
        "vol_1m": int(sum(vols[i] for i in in_month)),
        "checks": data_gate.series_checks([b[3] for b in bars]),   # for the data gate (#128); not shown on pages
        # for the gap check (#137): the date of the close each move compares with, and how many daily
        # bars Yahoo gave in the last 7 calendar days (blank days are dropped above)
        "prev_date": bars[-2][0].isoformat(),
        "refs": price_stats.reference_dates(bars),
        "bars_7d": sum(1 for b in bars if b[0] > today - timedelta(days=7)),
    }


def _mode(values):
    """The most common value (the latest on a tie), or None."""
    counts = {}
    for v in values:
        counts[v] = counts.get(v, 0) + 1
    return max(counts, key=lambda v: (counts[v], v)) if counts else None


# move -> (stats field, label); the reference dates come from price_stats.reference_dates()
GAP_MOVES = [("1d", "change_1d", "1D"), ("1w", "change_1w", "1W"), ("1m", "change_1m", "1M"),
             ("ytd", "change_ytd", "YTD"), ("1y", "return_1yr", "1Y")]


def apply_gaps(stats_by_symbol, exchange_of):
    """The gap check (#137): stocks with fewer daily bars in the last 7 days than their exchange has.
    Each exchange's normal is its most common count in this run, so a market holiday every stock
    shares flags nobody. Stocks a day or more behind are left to `laggards`.

    A move is set to None (pages show it as unknown) when the close it compares with is older than
    the one most of its exchange's stocks use: Yahoo is missing days around that reference, so the
    move spans more than its window. SanDisk, Dec 2026: no bars from 20 Nov to 2 Dec, so its 1D and
    its 1W both compared with 19 Nov (a 14-day move each); its 1M (3 Nov) was fine and stays.
    Returns {yahoo symbol: detail}."""
    by_ex = {}
    for y, s in stats_by_symbol.items():
        by_ex.setdefault(exchange_of.get(y), []).append(y)
    out = {}
    for ex, ys in by_ex.items():
        newest = max(stats_by_symbol[y]["price_as_of"] for y in ys)
        current = [y for y in ys if stats_by_symbol[y]["price_as_of"] == newest]
        usual_bars = _mode(stats_by_symbol[y].get("bars_7d") for y in current)
        usual_ref = {k: _mode((stats_by_symbol[y].get("refs") or {}).get(k) for y in current
                              if (stats_by_symbol[y].get("refs") or {}).get(k))
                     for k, _f, _l in GAP_MOVES}
        for y in current:
            s = stats_by_symbol[y]
            refs = s.get("refs") or {}
            notes = []
            if usual_bars is not None and (s.get("bars_7d") or 0) < usual_bars:
                notes.append(f"{s.get('bars_7d') or 0} of {usual_bars} trading days in the last week")
            blank = [(k, field, label) for k, field, label in GAP_MOVES
                     if refs.get(k) and usual_ref[k] and refs[k] < usual_ref[k]]
            for k, field, label in blank:
                s[field] = None
            if blank:
                k = blank[0][0]
                what = "previous close" if k == "1d" else f"{blank[0][2]} reference close"
                labels = [b[2] for b in blank]
                labels = labels[0] if len(labels) == 1 else ", ".join(labels[:-1]) + " and " + labels[-1]
                notes.append(f"{what} {refs[k]} ({ex} {usual_ref[k]}): {labels} left blank")
            if notes:
                out[y] = "; ".join(notes)
    return out


def laggards(stats_by_symbol, exchange_of):
    """Symbols whose newest bar is behind the newest bar of their own exchange (a batched download
    sometimes leaves out a stock's latest day: SanDisk, 22 Nov 2026)."""
    newest = {}
    for y, s in stats_by_symbol.items():
        e = exchange_of[y]
        newest[e] = max(newest.get(e, ""), s["price_as_of"])
    return sorted(y for y, s in stats_by_symbol.items() if s["price_as_of"] < newest[exchange_of[y]])


def _bars(df):
    """Rows -> bars. Close = the dividend/split-adjusted close, or the raw close where Yahoo left
    the adjusted one empty (SanDisk's 20 Nov 2026 bar). For recent days the two are the same:
    adjustment only rewrites older prices."""
    out = []
    for ts, r in df.iterrows():
        adj = r.get("Adj Close")
        close = adj if adj is not None and adj == adj else r["Close"]
        out.append((ts.date(), r["High"], r["Low"], close, r["Volume"]))
    return out


def fill_last_close(bars, last_price):
    """Yahoo sometimes publishes a day's bar with open/high/low/volume but no close (SanDisk,
    20 Nov 2026). If the newest bar is like that, its close is the live quote's last price."""
    if bars and last_price and bars[-1][3] != bars[-1][3] and bars[-1][1] == bars[-1][1]:
        d, hi, lo, _, v = bars[-1]
        if lo <= last_price <= hi:                  # only if it fits that day's range
            bars = bars[:-1] + [(d, hi, lo, float(last_price), v)]
    return bars


def fetch_prices(symbols, today, exchange_of):
    """{yahoo symbol: stats} via batched downloads; failed batches retried with backoff; stocks
    missing from a batch or a day behind their exchange are fetched again on their own."""
    import yfinance as yf
    out = {}
    start = (today - timedelta(days=price_stats.HISTORY_DAYS)).isoformat()   # 1Y and YTD need older closes
    for first in range(0, len(symbols), BATCH):
        chunk = symbols[first:first + BATCH]
        for attempt in range(4):
            try:
                df = yf.download(chunk, start=start, interval="1d", group_by="ticker",
                                 auto_adjust=False, progress=False, threads=True)
                break
            except Exception as e:
                print(f"  batch {first // BATCH + 1}: {str(e)[:80]} — retrying")
                time.sleep(2 ** attempt + random.random())
        else:
            continue
        for y in chunk:
            try:
                d = df[y] if len(chunk) > 1 else df
                bars = _bars(d)
            except KeyError:
                continue
            s = stats(bars, today)
            if s:
                out[y] = s
        print(f"  prices {min(first + BATCH, len(symbols))}/{len(symbols)}: {len(out)} ok so far")
        time.sleep(1 + random.random())
    again = sorted(set(symbols) - set(out)) + laggards(out, exchange_of)
    for y in again:
        try:
            tk = yf.Ticker(y)
            bars = fill_last_close(_bars(tk.history(start=start, auto_adjust=False)), tk.fast_info.last_price)
            s = stats(bars, today)
        except Exception:
            s = None
        if s and (y not in out or s["price_as_of"] > out[y]["price_as_of"]):
            out[y] = s
        time.sleep(0.3 + random.random() * 0.3)
    behind = laggards(out, exchange_of)
    print(f"  re-fetched {len(again)} on their own; still a day or more behind: {behind or 'none'}")
    return out


# ── fundamentals (cached, once a day) ──────────────────────────────────────────
def fundamentals_from_info(info, currency):
    """The fields the pages show, from Ticker.info. Market cap stays in the listing's money
    (Yahoo gives LSE caps in GBP even though the price is in pence)."""
    def num(k, scale=1.0, digits=3, positive=True):
        v = info.get(k)
        try:
            v = float(v)
        except (TypeError, ValueError):
            return None
        if v != v or (positive and v <= 0):
            return None
        return round(v * scale, digits)
    analyst = info.get("recommendationKey")
    return {
        "market_cap": num("marketCap", digits=0),
        "market_cap_currency": "GBP" if currency == "GBp" else currency,
        "beta": num("beta", positive=False),
        "pe_ratio": num("trailingPE", digits=2),
        "avg_volume_m": num("averageVolume", 1e-6, 2),
        "div_yield_pct": num("dividendYield"),          # already a percentage (0.31 = 0.31%)
        "short_pct": num("shortPercentOfFloat", 100, 2),
        "analyst": analyst.lower() if isinstance(analyst, str) and analyst != "none" else None,
        "analyst_score": num("recommendationMean", digits=2),
        "quote_currency": info.get("currency") if isinstance(info.get("currency"), str) else None,
    }


def due(cache, symbols, now):
    """Symbols whose fundamentals are missing or older than FUND_MAX_AGE, oldest first. An entry
    without Yahoo's quote currency (cached before #128) counts as missing: the data gate needs it."""
    def age(y):
        c = cache.get(y) or {}
        f = c.get("fetched") if "quote_currency" in c else None
        return datetime.fromisoformat(f) if f else datetime.min.replace(tzinfo=timezone.utc)
    return sorted((y for y in symbols if now - age(y) > FUND_MAX_AGE), key=age)


def refresh_fundamentals(cache, symbols, currencies, now, minutes):
    import yfinance as yf
    todo = due(cache, symbols, now)
    stop = time.monotonic() + minutes * 60
    done = failed = 0
    for y in todo:
        if time.monotonic() > stop:
            break
        for attempt in range(3):
            try:
                info = yf.Ticker(y).info or {}
                if info:
                    cache[y] = {"fetched": now.isoformat(timespec="seconds"),
                                **fundamentals_from_info(info, currencies[y])}
                    done += 1
                break
            except Exception:
                time.sleep(2 ** attempt * 2 + random.random())      # 429s: back off, then move on
        else:
            failed += 1                                            # keep the last good values
        time.sleep(0.2 + random.random() * 0.3)
    print(f"  fundamentals: {len(todo)} due, {done} fetched, {failed} failed, "
          f"{max(0, len(todo) - done - failed)} left for the next run")


# ── news headlines (cached; picks and movers first) ─────────────────────────────
def parse_news(raw, analyzer, max_items=NEWS_ITEMS):
    """yfinance Ticker.news (old or new shape) -> ([{title, publisher, url, published, sentiment}], average)."""
    items = []
    for n in (raw or [])[:max_items]:
        if not isinstance(n, dict):
            continue
        c = n.get("content")
        if isinstance(c, dict):
            title, pub = c.get("title"), (c.get("provider") or {}).get("displayName")
            url = (c.get("canonicalUrl") or {}).get("url") or (c.get("clickThroughUrl") or {}).get("url")
            ts = c.get("pubDate") or c.get("displayTime")
            try:
                pub_ts = int(datetime.fromisoformat(ts.replace("Z", "+00:00")).timestamp()) if ts else None
            except ValueError:
                pub_ts = None
        else:
            title, pub, url, pub_ts = n.get("title"), n.get("publisher"), n.get("link"), n.get("providerPublishTime")
        if not title:
            continue
        score = None
        if analyzer is not None:
            try:
                score = round(analyzer.polarity_scores(title)["compound"], 3)
            except Exception:
                score = None
        items.append({"title": title, "publisher": pub, "url": url, "published": pub_ts, "sentiment": score})
    scored = [i["sentiment"] for i in items if i["sentiment"] is not None]
    return items, (round(sum(scored) / len(scored), 3) if scored else None)


def live_picks(root=ROOT):
    """Tickers picked by any live signal run: the theme runs that remain + every group run's file."""
    import glob
    out = set()
    paths = [os.path.join(root, t, "signals-local.json") for t in ("AI", "Defence")]
    paths += glob.glob(os.path.join(root, "sectors", "*", "signals-local.json"))
    paths += glob.glob(os.path.join(root, "markets", "*", "signals-local.json"))
    for path in paths:
        try:
            data = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        out.update(p["ticker"] for p in data.get("picks") or [] if p.get("ticker"))
    return out


def news_wanted(gs, assets, prices, picks, themed):
    """Yahoo symbols in priority order: picks, then each group's biggest movers, then theme stocks."""
    order = []
    def add(t):
        a = assets.get(t)
        if a and a["yahoo"] in prices and a["yahoo"] not in order:
            order.append(a["yahoo"])
    for t in sorted(picks):
        add(t)
    for g in gs.values():
        # a stock whose 1D is unknown (#137: Yahoo missing days) isn't a mover; None can't be sorted
        moves = sorted((prices[assets[t]["yahoo"]]["change_1d"], t) for t in g["tickers"]
                       if assets[t]["yahoo"] in prices and prices[assets[t]["yahoo"]]["change_1d"] is not None)
        for _m, t in moves[:MOVERS_PER_GROUP] + moves[-MOVERS_PER_GROUP:]:
            add(t)
    for t in sorted(themed):
        add(t)
    return order


def refresh_news(cache, wanted, now, minutes, fetch=None, analyzer=None):
    """Fetch headlines for `wanted` symbols whose cache is missing or older than NEWS_MAX_AGE, in order,
    until the time budget runs out. A failed fetch keeps the old headlines."""
    if fetch is None:
        import yfinance as yf
        fetch = lambda y: yf.Ticker(y).news
    if analyzer is None:
        try:
            from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
            analyzer = SentimentIntensityAnalyzer()
        except ImportError:
            print("  [vaderSentiment not installed: headlines kept, sentiment skipped]")
    def age(y):
        f = (cache.get(y) or {}).get("fetched")
        return now - datetime.fromisoformat(f) if f else timedelta.max
    todo = [y for y in wanted if age(y) > NEWS_MAX_AGE]
    stop = time.monotonic() + minutes * 60
    done = failed = 0
    for y in todo:
        if time.monotonic() > stop:
            break
        try:
            items, agg = parse_news(fetch(y), analyzer)
            cache[y] = {"fetched": now.isoformat(timespec="seconds"), "news": items, "sentiment": agg}
            done += 1
        except Exception:
            failed += 1
            time.sleep(2 + random.random())
        time.sleep(0.2 + random.random() * 0.3)
    print(f"  news: {len(wanted)} wanted, {len(todo)} due, {done} fetched, {failed} failed, "
          f"{max(0, len(todo) - done - failed)} left for the next run")


def news_for(cache, yahoo, now):
    """(headlines, average sentiment) to show, or ([], None) if none or too old."""
    c = cache.get(yahoo) or {}
    if not c.get("fetched") or now - datetime.fromisoformat(c["fetched"]) > NEWS_KEEP:
        return [], None
    return c.get("news") or [], c.get("sentiment")


# ── rows ───────────────────────────────────────────────────────────────────────
def gbp(v):
    """A pound amount as a number (#130: data files hold numbers; pages format them)."""
    if v is None:
        return None
    return round(v, 2) if v >= 1 else round(v, 4)


# Fields that were text before #130 ("+1.23%", "+45%*", "12.34"). Rows kept from an older file
# (Yahoo missed the stock this run) are turned into numbers once, here, so nothing downstream parses.
TEXT_NUMBERS = ("change_1d", "change_1w", "change_1m", "change_ytd", "return_1yr", "price_gbp", "low_gbp", "high_gbp")


def numberize(row):
    out = dict(row)
    for k in TEXT_NUMBERS:
        v = out.get(k)
        if isinstance(v, str):
            if k == "return_1yr" and v.endswith("*"):
                out["speculative"] = True
            try:
                out[k] = float(re.sub(r"[%*+,\s]", "", v))
            except ValueError:
                out[k] = None
    return out


def bar_pct(price, low, high):
    if low is not None and high is not None and high > low:
        return min(99, max(1, round((price - low) / (high - low) * 100)))
    return None         # no 52-week range: unknown, not the middle (#128)


def make_row(t, a, s, f, fx, themes, category):
    """One stock in the sector pages' format. s: stats (own currency), f: fundamentals or {}."""
    k = to_gbp_factor(a["currency"], fx)
    usd = fx["USD"]
    p = s["price"] * k
    lo = s["low"] * k if s["low"] is not None else None       # no 52-week range: leave it empty
    hi = s["high"] * k if s["high"] is not None else None
    mc = f.get("market_cap")
    mk = to_gbp_factor(f.get("market_cap_currency"), fx) if mc else None
    mc_gbp_b = round(mc * mk / 1e9, 3) if mc and mk else None
    return {
        "ticker": t, "company_name": a["name"], "category": category, "exchange": a["exchange"],
        "price_gbp": gbp(p), "price_usd": round(p * usd, 2),
        "change_1d": s["change_1d"], "change_1w": s["change_1w"],          # percent, e.g. 1.23; None = unknown
        "change_1m": s["change_1m"], "change_ytd": s["change_ytd"],
        "return_1yr": s["return_1yr"],
        "low_gbp": gbp(lo), "low_usd": round(lo * usd, 2) if lo is not None else None,
        "high_gbp": gbp(hi), "high_usd": round(hi * usd, 2) if hi is not None else None,
        "bar_pct": bar_pct(p, lo, hi),
        "market_cap_gbp_b": mc_gbp_b, "market_cap_usd_b": round(mc_gbp_b * usd, 3) if mc_gbp_b else None,
        "beta": f.get("beta"), "pe_ratio": f.get("pe_ratio"), "avg_volume_m": f.get("avg_volume_m"),
        "div_yield_pct": f.get("div_yield_pct"), "short_pct": f.get("short_pct"),
        "analyst": f.get("analyst"), "analyst_score": f.get("analyst_score"),
        "vol_1d": s["vol_1d"], "vol_1w": s["vol_1w"], "vol_1m": s["vol_1m"],
        "news": [], "news_sentiment": None,
        "markets": a.get("markets") or [], "sector": a.get("sector"), "industry": a.get("industry"),
        "themes": themes.get(t, []), "t212": a.get("t212"), "isin": a.get("isin"), "currency": a["currency"],
        "price_as_of": s["price_as_of"],
    }


def gate_diag(prices, cache, currency_of):
    """What only this script can see, for data_gate.py (#128), keyed by Yahoo symbol:
    priced: every symbol whose daily series was checked; series: symbols whose last bars have a
    split- or x100-sized step; flat: same close for days; currency: Yahoo's quote currency differs
    from universe.yaml's."""
    series, flat, currency = {}, {}, {}
    for y, s in prices.items():
        c = s.get("checks") or {}
        if c.get("recent_jump"):
            series[y] = {"recent_jump": c["recent_jump"], "newest_jump": c.get("newest_jump")}
        if c.get("flat_days", 0) >= data_gate.FLAT_DAYS:
            flat[y] = c["flat_days"]
        q = (cache.get(y) or {}).get("quote_currency")
        if q and currency_of.get(y) and q != currency_of[y]:
            currency[y] = f"universe.yaml says {currency_of[y]}, Yahoo says {q}"
    return {"priced": sorted(prices), "series": series, "flat": flat, "currency": currency}


# ── theme pages (#129): AI and Defence from this script, in their pages' format ─────
THEME_FOLDERS = ["AI", "Defence"]


def theme_row(t, a, s, f, fx, themes, category, speculative):
    """A theme page row: the group row, with the theme's own category and the speculative flag
    (pages show it as a * after the 1-year return; before #130 the * was part of the text)."""
    row = make_row(t, a, s, f, fx, themes, category)
    if speculative:
        row["speculative"] = True
    return row


def write_theme(theme, members, assets, prices, cache, news, fx, themes, now, updated):
    """<theme>/prices.json + prices-data.js: {updated, fx_gbp_usd, stocks}, members in universe order.
    A stock Yahoo missed keeps its last good row. Returns (rows written, tickers kept)."""
    kept_rows = previous_stats({"path": theme})
    rows, kept = [], []
    for t, category in members:
        a = assets.get(t)
        if not a:
            continue
        s = prices.get(a["yahoo"])
        if s:
            row = theme_row(t, a, s, cache.get(a["yahoo"]) or {}, fx, themes, category, a.get("speculative"))
            row["news"], row["news_sentiment"] = news_for(news, a["yahoo"], now)
            rows.append(row)
        elif t in kept_rows:
            rows.append(kept_rows[t])
            kept.append(t)
    data = {"updated": updated, "fx_gbp_usd": round(fx["USD"], 4), "stocks": rows}
    with open(os.path.join(ROOT, theme, "prices.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)                  # the theme's signal run reads headlines from here
    write_page_files(theme, data)
    return len(rows), kept


# ── page files (#130): headlines in their own file, loaded only by the News page ─────
NEWS_PAGE_FIELDS = ("ticker", "company_name", "category")


def write_page_files(folder, data):
    """<folder>/prices-data.js without headlines (every page loads it) and <folder>/news-data.js with
    them (only the News page loads it): window.NEWS_DATA = {updated, stocks: [{ticker, company_name,
    category, news}]}, stocks with headlines only. Half of a big group's price file was headlines."""
    os.makedirs(os.path.join(ROOT, folder), exist_ok=True)
    prices = {**data, "stocks": [{k: v for k, v in r.items() if k != "news"} for r in data["stocks"]]}
    news = {"updated": data["updated"],
            "stocks": [{**{k: r.get(k) for k in NEWS_PAGE_FIELDS}, "news": r["news"]}
                       for r in data["stocks"] if r.get("news")]}
    with open(os.path.join(ROOT, folder, "prices-data.js"), "w", encoding="utf-8") as f:
        f.write(f"window.PRICES_DATA = {json.dumps(prices, separators=(',', ':'))};\n")
    with open(os.path.join(ROOT, folder, "news-data.js"), "w", encoding="utf-8") as f:
        f.write(f"window.NEWS_DATA = {json.dumps(news, separators=(',', ':'))};\n")


def previous_stats(group):
    """Last good rows per ticker from the group's current file (kept when Yahoo fails)."""
    path = os.path.join(ROOT, group["path"], "prices-data.js")
    try:
        raw = open(path, encoding="utf-8").read()
        data = json.loads(re.sub(r"^\s*window\.PRICES_DATA\s*=\s*", "", raw).rstrip().rstrip(";"))
        return {r["ticker"]: numberize(r) for r in data.get("stocks", [])}
    except (OSError, ValueError):
        return {}


# ── All pages: every stock in one file (#88 PR 7) ────────────────────────────────
ALL_PATH = "All/all-data.js"
NEWS_ALL_PATH = "All/news-data.js"
TAPE_PATH = "All/tape-data.js"          # #130: small file for the All News page's ticker tape
TAPE_STOCKS = 80      # only the stocks with headlines, for All News
# universe.yaml theme names -> the keys the All pages use (and sector-data.js's notes)
THEME_KEYS = {"AI": "ai", "Biotech": "biotech", "Crypto": "crypto", "Defence": "defence",
              "Energy": "energy", "MegaCap": "megacap", "Tech": "tech"}
ALL_DROP = ("news", "news_sentiment", "low_gbp", "high_gbp", "price_gbp", "isin")   # unused there; keeps the file small


def all_row(r, sector_slug=None):
    out = {k: v for k, v in r.items() if k not in ALL_DROP}
    out["themes"] = [THEME_KEYS.get(x, x.lower()) for x in r.get("themes") or []]
    out["category"] = sector_slug or groups_config.slug(r.get("sector") or "")
    return out


def crypto_rows(keep_news=False):
    """The Crypto page's own rows (CoinMarketCap/CoinGecko prices), as All rows."""
    try:
        raw = open(os.path.join(ROOT, "Crypto", "prices-data.js"), encoding="utf-8").read()
        data = json.loads(re.sub(r"^\s*window\.PRICES_DATA\s*=\s*", "", raw).rstrip().rstrip(";"))
    except (OSError, ValueError):
        return []
    out = []
    for r in data.get("stocks", []):
        row = all_row({**r, "themes": ["Crypto"], "markets": ["crypto"], "sector": None, "t212": "no",
                       "currency": "USD"}, "crypto")
        if keep_news:
            row["news"] = r.get("news") or []
        out.append(row)
    return out


def write_all(gs, all_rows, updated, fx):
    rows = [all_row(r) for _, r in sorted(all_rows.items())] + crypto_rows()
    data = {"updated": updated, "fx_gbp_usd": round(fx["USD"], 4), "count": len(rows), "stocks": rows}
    os.makedirs(os.path.join(ROOT, "All"), exist_ok=True)
    with open(os.path.join(ROOT, ALL_PATH), "w", encoding="utf-8") as f:
        f.write(f"window.ALL_DATA = {json.dumps(data, separators=(',', ':'))};\n")
    write_all_news(all_rows, updated)
    # #130: the 80 biggest stocks for the ticker tape of pages that need nothing else from all-data.js
    big = sorted(rows, key=lambda r: -(r.get("market_cap_usd_b") or 0))[:TAPE_STOCKS]
    tape = {"updated": updated, "stocks": [{k: r.get(k) for k in ("ticker", "price_usd", "change_1d")} for r in big]}
    with open(os.path.join(ROOT, TAPE_PATH), "w", encoding="utf-8") as f:
        f.write(f"window.TAPE_DATA = {json.dumps(tape, separators=(',', ':'))};\n")


NEWS_KEEP_FIELDS = ("ticker", "company_name", "sector", "markets", "themes", "t212")


def write_all_news(all_rows, updated):
    """All/news-data.js: every stock (and coin) with headlines, with what the All filters need."""
    rows = []
    for _, r in sorted(all_rows.items()):
        if r.get("news"):
            row = all_row(r)
            rows.append({**{k: row.get(k) for k in NEWS_KEEP_FIELDS}, "news": r["news"]})
    for r in crypto_rows(keep_news=True):
        if r.get("news"):
            rows.append({**{k: r.get(k) for k in NEWS_KEEP_FIELDS}, "news": r["news"]})
    data = {"updated": updated, "count": len(rows), "stocks": rows}
    with open(os.path.join(ROOT, NEWS_ALL_PATH), "w", encoding="utf-8") as f:
        f.write(f"window.NEWS_DATA = {json.dumps(data, separators=(',', ':'))};\n")


def main(argv=None):
    raise RuntimeError("TEMPORARY forced crash to test #144 (reverted before merge)")
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--no-fundamentals", action="store_true")
    ap.add_argument("--fundamentals-minutes", type=float, default=15)
    ap.add_argument("--no-news", action="store_true")
    ap.add_argument("--news-minutes", type=float, default=6)
    args = ap.parse_args(argv)

    u = universe.load()
    assets = {t: a for t, a in u["assets"].items() if a["exchange"] != "Crypto"}
    # themes per listing: RR. (AI) and RR.L (Defence) are one share, so RR.L carries both
    by_yahoo = {}
    for theme, members in u["sectors"].items():
        for t, _ in members:
            y = u["assets"][t]["yahoo"]
            if theme not in by_yahoo.setdefault(y, []):
                by_yahoo[y].append(theme)
    themes = {t: by_yahoo.get(a["yahoo"], []) for t, a in u["assets"].items()}
    gs = groups(assets)
    in_groups = sorted({t for g in gs.values() for t in g["tickers"]})
    theme_members = {th: u["sectors"][th] for th in THEME_FOLDERS}      # #129: AI and Defence priced here too
    in_themes = {t for m in theme_members.values() for t, _ in m}
    symbols = sorted({assets[t]["yahoo"] for t in set(in_groups) | in_themes})
    now = datetime.now(timezone.utc)
    print(f"{len(gs)} groups, {len(in_groups)} stocks, {len(symbols)} Yahoo symbols")

    fx = get_fx()
    print("  FX per £1:", {k: round(v, 4) for k, v in fx.items()})
    prices = fetch_prices(symbols, now.date(), {a["yahoo"]: a["exchange"] for a in assets.values()})
    gaps = apply_gaps(prices, {a["yahoo"]: a["exchange"] for a in assets.values()})   # #137
    if gaps:
        print(f"  gap check: {len(gaps)} stock(s) missing days: " + "; ".join(f"{y}: {d}" for y, d in sorted(gaps.items())[:10]))
    if len(prices) < len(symbols) * 0.5:     # Yahoo down: keep every file as it is, fail the run
        print(f"ERROR: only {len(prices)}/{len(symbols)} prices — nothing written")
        sys.exit(1)

    os.makedirs(OUT, exist_ok=True)
    try:
        cache = json.load(open(FUND_PATH, encoding="utf-8"))
    except (OSError, ValueError):
        cache = {}
    if not args.no_fundamentals:
        currencies = {a["yahoo"]: a["currency"] for a in assets.values()}
        refresh_fundamentals(cache, [s for s in symbols if s in prices], currencies, now, args.fundamentals_minutes)
        with open(FUND_PATH, "w", encoding="utf-8") as f:
            json.dump(dict(sorted(cache.items())), f, separators=(",", ":"))
            f.write("\n")

    try:
        news = json.load(open(NEWS_PATH, encoding="utf-8"))
    except (OSError, ValueError):
        news = {}
    if not args.no_news:
        themed = {t for t, a in assets.items() if themes.get(t)}
        refresh_news(news, news_wanted(gs, assets, prices, live_picks(), themed), now, args.news_minutes)
        news = {y: c for y, c in news.items() if now - datetime.fromisoformat(c["fetched"]) <= NEWS_KEEP}
        with open(NEWS_PATH, "w", encoding="utf-8") as f:
            json.dump(dict(sorted(news.items())), f, separators=(",", ":"))
            f.write("\n")

    updated = now.astimezone(LONDON).strftime("%Y-%m-%d %H:%M")
    status = {"updated": updated, "fx": fx, "groups": {}, "missing": []}
    all_rows = {}
    for gid, g in gs.items():
        kept = previous_stats(g)
        cats = groups_config.categories(g, assets)
        rows = []
        for t in g["tickers"]:
            a = assets[t]
            s = prices.get(a["yahoo"])
            if s:
                row = make_row(t, a, s, cache.get(a["yahoo"]) or {}, fx, themes,
                               groups_config.category_of(g, a, cats))
                row["news"], row["news_sentiment"] = news_for(news, a["yahoo"], now)
                rows.append(row)
            elif t in kept:                       # Yahoo failed this run: keep the last good row
                rows.append(kept[t])
                status["missing"].append(t)
        if g["kind"] == "sector":                  # every stock is in exactly one sector group
            all_rows.update({r["ticker"]: r for r in rows})
        data = {"updated": updated, "group": gid, "name": g["name"], "kind": g["kind"],
                "fx_gbp_usd": round(fx["USD"], 4), "fx": {k: round(v, 4) for k, v in fx.items()},
                "stocks": rows}
        write_page_files(g["path"], data)
        status["groups"][gid] = {"name": g["name"], "kind": g["kind"], "path": g["path"],
                                 "stocks": len(rows), "members": len(g["tickers"])}
    status["themes"] = {}
    for th, members in theme_members.items():
        n, kept = write_theme(th, members, assets, prices, cache, news, fx, themes, now, updated)
        status["themes"][th] = {"path": f"{th}/prices-data.js", "stocks": n, "members": len(members)}
        status["missing"] += kept
    status["missing"] = sorted(set(status["missing"]))
    status["diag"] = gate_diag(prices, cache, {a["yahoo"]: a["currency"] for a in assets.values()})
    status["diag"]["gap"] = gaps
    write_all(gs, all_rows, updated, fx)
    status["all"] = {"path": ALL_PATH, "stocks": len(all_rows)}
    with open(os.path.join(OUT, "status.json"), "w", encoding="utf-8") as f:
        json.dump(status, f, indent=1)
        f.write("\n")

    no_price = [t for t in in_groups if assets[t]["yahoo"] not in prices]
    print(f"priced {len(in_groups) - len(no_price)}/{len(in_groups)}; "
          f"no fresh price: {len(no_price)} ({', '.join(no_price[:15])}{' …' if len(no_price) > 15 else ''})")
    for gid, g in status["groups"].items():
        print(f"  {gid:24} {g['stocks']:4}/{g['members']}")
    if len(no_price) > len(in_groups) * 0.1:
        print("WARNING: over 10% of stocks have no fresh price (their last good rows are kept)")


if __name__ == "__main__":
    main()
