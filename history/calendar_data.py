"""Build per-stock daily green/red calendar data from the history database (#44, Decision #11).

    python -m history.calendar_data --out calendar-data.json
    python -m history.calendar_data --local --out calendar-data.json

Reads `daily_bars` and `corporate_actions` (splits) from D1 (or local SQLite with --local),
computes each trading day's split-adjusted percentage return for every active stock in
`universe.yaml` over the last 365 calendar days, and writes a compact JSON file for
`calendar.html`.

No extra Yahoo/API calls: everything comes from the nightly `daily_bars` table.
"""
import argparse
import datetime as dt
import json
import os
import sys

from history.db import connect, connect_for_bot, iso, load_universe, utc_now

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_DAYS = 365


def daily_moves(bars, splits=None):
    """bars: [(date_str, close)] oldest first; splits: {date_str: ratio}.
    Returns [(date_str, pct_change)] where pct_change is rounded to 2 decimals.
    Splits on day d adjust the previous close by 1/ratio so a split day never looks like a crash."""
    splits = splits or {}
    out = []
    prev_c = None
    for d, c in bars:
        if c is None or c != c or c <= 0:
            prev_c = None
            continue
        if prev_c is not None and prev_c > 0:
            ratio = splits.get(d)
            ref = (prev_c / ratio) if (ratio and ratio > 0) else prev_c
            if ref > 0:
                pct = round((c - ref) / ref * 100.0, 2)
                if -100.0 < pct < 10000.0:
                    out.append((d, pct))
        prev_c = c
    return out


def build_calendar(h, universe, days=DEFAULT_DAYS, today=None):
    """Query daily_bars + splits from `h` and build the compact calendar-data payload."""
    today = today or utc_now().date()
    # Fetch 14 extra days before the cutoff so the first day in the window has a previous close
    cutoff = (today - dt.timedelta(days=days)).isoformat()
    fetch_from = (today - dt.timedelta(days=days + 14)).isoformat()

    raw_bars = h.fetch_all("daily_bars", ("symbol", "date"), columns="symbol, date, close")
    bars_by_sym = {}
    for r in raw_bars:
        d = r.get("date")
        if d and d >= fetch_from:
            bars_by_sym.setdefault(r["symbol"], []).append((d, r.get("close")))

    splits_by_sym = {}
    for r in h.fetch_all("corporate_actions", ("symbol", "date", "kind"), columns="symbol, date, kind, value"):
        if r.get("kind") == "split" and r.get("date") and r["date"] >= fetch_from and r.get("value"):
            splits_by_sym.setdefault(r["symbol"], {})[r["date"]] = float(r["value"])

    assets = universe.get("assets") or {}
    # Deduplicate by Yahoo symbol (keep primary ticker; prefer .L over dot-trailing London alias)
    by_yahoo = {}
    for ticker, meta in assets.items():
        if not isinstance(meta, dict):
            continue
        y = meta.get("yahoo") or ticker
        if y not in by_yahoo or (by_yahoo[y][0].endswith(".") and not ticker.endswith(".")):
            by_yahoo[y] = (ticker, meta)

    all_dates = set()
    moves_by_ticker = {}
    meta_by_ticker = {}
    for y, (ticker, meta) in sorted(by_yahoo.items(), key=lambda kv: kv[1][0]):
        series = sorted(bars_by_sym.get(y) or [], key=lambda x: x[0])
        if len(series) < 2:
            continue
        mv = [(d, p) for d, p in daily_moves(series, splits_by_sym.get(y)) if d >= cutoff]
        if not mv:
            continue
        moves_by_ticker[ticker] = mv
        meta_by_ticker[ticker] = {
            "name": meta.get("name") or ticker,
            "sector": meta.get("sector") or ("Crypto" if meta.get("exchange") == "Crypto" else ""),
            "exchange": meta.get("exchange") or "",
        }
        for d, _ in mv:
            all_dates.add(d)

    dates = sorted(all_dates)
    date_idx = {d: i for i, d in enumerate(dates)}

    stocks = {}
    for ticker in sorted(moves_by_ticker):
        m = meta_by_ticker[ticker]
        stocks[ticker] = {
            "name": m["name"],
            "sector": m["sector"],
            "exchange": m["exchange"],
            "m": [[date_idx[d], p] for d, p in moves_by_ticker[ticker]],
        }

    return {
        "generated_utc": iso(utc_now()),
        "days": days,
        "dates": dates,
        "stocks": stocks,
    }


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--out", default=os.path.join(ROOT, "calendar-data.json"), help="output JSON path")
    ap.add_argument("--days", type=int, default=DEFAULT_DAYS, help="calendar days to include (default 365)")
    ap.add_argument("--local", action="store_true", help="read local history/history.sqlite instead of D1")
    args = ap.parse_args(argv)

    h = connect(sqlite_path=os.path.join(ROOT, "history", "history.sqlite")) if args.local else connect_for_bot()
    if h is None:
        return 0
    universe = load_universe()
    payload = build_calendar(h, universe, days=args.days)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(payload, f, separators=(",", ":"))
    print(f"Calendar data -> {args.out}: {len(payload['stocks'])} stocks, {len(payload['dates'])} dates")
    return 0


if __name__ == "__main__":
    sys.exit(main())
