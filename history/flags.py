"""Recent data flags -> data-flags.json, for /health (#128: alert on bad data, not just late data).

    python -m history.flags --out data-flags.json [--days 7]

history/bars.py writes data_flags into the history DB every night (split-like jumps, x100 unit jumps,
currency mismatches, coarse prices, Yahoo symbol fallbacks). Nothing read them except the track
record. This publishes the recent ones as a small file the site serves; /health lists them.
"""
import argparse
import datetime as dt
import json
import sys

from history.db import HistoryError, connect_for_bot, iso, utc_now


def recent(rows, today, days):
    """Flags dated within `days` of today, newest first."""
    since = (today - dt.timedelta(days=days)).isoformat()
    out = [{"symbol": r["symbol"], "date": r["date"], "kind": r["kind"], "detail": r.get("detail")}
           for r in rows if (r.get("date") or "") >= since]
    return sorted(out, key=lambda r: (r["date"], r["symbol"], r["kind"]), reverse=True), since


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--out", default="data-flags.json")
    ap.add_argument("--days", type=int, default=7)
    args = ap.parse_args(argv)
    h = connect_for_bot()
    if h is None:
        return 0
    h.ensure_schema()
    now = utc_now()
    rows = h.fetch_all("data_flags", ["symbol", "date", "kind"], "symbol, date, kind, detail")
    flags, since = recent(rows, now.date(), args.days)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump({"generated": iso(now), "since": since, "count": len(flags), "flags": flags}, f, indent=1)
        f.write("\n")
    kinds = {}
    for r in flags:
        kinds[r["kind"]] = kinds.get(r["kind"], 0) + 1
    print(f"  {len(flags)} data flags since {since}: {kinds or 'none'} → {args.out}")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except HistoryError as e:
        print(f"ERROR: {e}")
        sys.exit(1)
