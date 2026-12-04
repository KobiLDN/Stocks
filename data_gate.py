"""Data gate (#128): check every price file before it is pushed; bad numbers never reach the site.

    python data_gate.py                  # after the price updaters, before the commit (update-prices.yml)
    python data_gate.py --base HEAD~3    # compare against another commit (testing)

It compares each price file the updaters just wrote with the version in git (`--base`, default HEAD).

HARD checks: the file is put back to its previous version (nothing in it is published) and the run is
marked failed (GITHUB_OUTPUT hard=true; update-prices.yml fails its last step, /health goes 503):
  - rows: fewer rows than MIN_COMPLETE of what the file should hold (theme files: their universe list;
    group files: their members; All: the previous file);
  - unit_jump: price x100 or /100 against the previous file (pence vs pounds);
  - split_jump: price moved by a split ratio (3:1 and up) against the previous file and Yahoo's own
    daily series is NOT smooth there, i.e. Yahoo has not recorded a split (a recorded split re-scales
    the whole series, so a smooth series + a split-sized step = a real, recorded split: allowed);
  - newest_bar_jump: the newest daily bar is a split- or x100-sized step from the one before;
  - currency: the currency Yahoo reports (Ticker.info, cached daily in groups/fundamentals.json)
    disagrees with universe.yaml.

SOFT checks: published, but listed in groups/status.json ("gate") and on /health:
  - wild_move: a 1-day move of WILD_MOVE_PCT or more (crypto WILD_MOVE_PCT_CRYPTO);
  - split_like_2: a 2:1-sized step against the previous file (a real -50% day happens, so not hard);
  - unchanged: the same close FLAT_DAYS trading days in a row;
  - behind: a stock's newest price is older than its exchange's newest (a kept or late row);
  - kept_row: Yahoo returned nothing for the stock this run, its last good row was kept.
  - gap: fewer daily bars in the last 7 days than the stock's exchange has, or a move whose reference
    close is older than its exchange's usual one (#137); the updater leaves such moves blank.

A move the owner has checked and accepted can be let through for a while in
monitoring/gate-overrides.json: {"TICKER": {"until": "YYYY-MM-DD", "reason": "..."}}.

The pure functions are tested in test_data_gate.py.
"""
import argparse
import glob
import json
import os
import re
import subprocess
import sys
from datetime import date, datetime, timezone

from price_stats import as_number as pct      # #130: numbers in the data files, no text to parse

ROOT = os.path.dirname(os.path.abspath(__file__))
STATUS_PATH = "groups/status.json"
OVERRIDES_PATH = "monitoring/gate-overrides.json"

THEMES = ["AI", "Defence", "Crypto"]
UNIT_RATIO = 100
SPLIT_RATIOS = (3, 4, 5, 8, 10, 15, 20, 25, 30, 40, 50)      # 2:1 is soft: a real -50% day happens
TOLERANCE = 0.06                    # a split day can also move a few % on the day (history/bars.py)
WILD_MOVE_PCT = 25.0
WILD_MOVE_PCT_CRYPTO = 40.0
FLAT_DAYS = 5
RECENT_BARS = 10                    # how far back a step in Yahoo's series still counts as "not smooth"
MIN_COMPLETE = {"theme": 0.90, "group": 0.95, "all": 0.95}


# ── pure checks ────────────────────────────────────────────────────────────────
def _near(r, k):
    return abs(r / k - 1) <= TOLERANCE


def step_kind(ratio, crypto=False):
    """'unit' for a x100 step, 'split' for a split-sized step (3:1 and up), 'split2' for 2:1, else None.
    Either direction. Coins never split, so for them only x100 counts (and 2:1 is just a big move)."""
    if not ratio or ratio <= 0 or ratio != ratio:
        return None
    r = ratio if ratio >= 1 else 1 / ratio
    if _near(r, UNIT_RATIO):
        return "unit"
    if crypto:
        return None
    if any(_near(r, k) for k in SPLIT_RATIOS):
        return "split"
    if _near(r, 2):
        return "split2"
    return None


def series_checks(closes):
    """Checks on one stock's daily closes (oldest first, as the group updater downloads them).
    Returns {"newest_jump": str|None, "recent_jump": str|None, "flat_days": int}."""
    closes = [c for c in closes if c is not None and c == c and c > 0]
    out = {"newest_jump": None, "recent_jump": None, "flat_days": 0}
    if len(closes) < 2:
        return out
    tail = closes[-(RECENT_BARS + 1):]
    for i in range(1, len(tail)):
        k = step_kind(tail[i] / tail[i - 1])
        if k in ("unit", "split"):
            detail = f"close {tail[i - 1]:g} -> {tail[i]:g} (x{tail[i] / tail[i - 1]:.4g})"
            out["recent_jump"] = detail
            if i == len(tail) - 1:
                out["newest_jump"] = detail
    n = 1
    while n < len(closes) and closes[-1 - n] == closes[-1]:
        n += 1
    out["flat_days"] = n if n >= 2 else 0
    return out




def num(v):
    try:
        f = float(v)
        return f if f == f else None
    except (TypeError, ValueError):
        return None


def check_file(kind, path, new, old, expected, ctx):
    """One price file. new/old: its parsed data (old may be None). expected: rows it should hold.
    ctx: {"yahoo": {ticker: symbol}, "crypto": set(tickers), "diag": status diag, "overrides": {...},
          "today": date}.  Returns (hard, soft): lists of {"file","ticker","check","detail"}."""
    hard, soft = [], []
    rows = new.get("stocks") or []
    prev = {r.get("ticker"): r for r in (old or {}).get("stocks") or []}
    diag = ctx.get("diag") or {}
    series = diag.get("series") or {}            # only symbols whose recent series has a step
    currency = diag.get("currency") or {}
    flat = diag.get("flat") or {}
    priced = set(diag.get("priced") or [])       # symbols whose daily series the group updater checked

    def add(lst, ticker, check, detail):
        lst.append({"file": path, "ticker": ticker, "check": check, "detail": detail})

    if expected:
        need = MIN_COMPLETE[kind] * expected
        if len(rows) < need:
            add(hard, None, "rows", f"{len(rows)} rows, expected at least {need:.0f} ({MIN_COMPLETE[kind]:.0%} of {expected})")

    newest = {}
    for r in rows:
        if r.get("price_as_of"):
            e = r.get("exchange")
            newest[e] = max(newest.get(e, ""), r["price_as_of"])

    for r in rows:
        t = r.get("ticker")
        crypto = t in ctx.get("crypto", ()) or r.get("exchange") == "Crypto" or kind == "theme" and path.startswith("Crypto/")
        y = ctx.get("yahoo", {}).get(t, t)
        ov = ctx.get("overrides", {}).get(t)
        overridden = bool(ov and str(ov.get("until", "")) >= ctx["today"].isoformat())
        hard_here = soft if overridden else hard
        if overridden:
            add(soft, t, "overridden", f"hard checks skipped until {ov.get('until')}: {ov.get('reason', '')}")

        p, q = num(r.get("price_usd")), num((prev.get(t) or {}).get("price_usd"))
        if p is not None and q:
            k = step_kind(p / q, crypto)
            detail = f"price ${q:g} -> ${p:g} (x{p / q:.4g}) since the last published file"
            if k == "unit":
                add(hard_here, t, "unit_jump", detail + ": pence/pounds?")
            elif k == "split" and (y in series or y not in priced):
                # Yahoo's series has a step of its own (or we have no series to tell): no recorded split
                add(hard_here, t, "split_jump", detail + ", and Yahoo has recorded no split")
            elif k == "split2":
                add(soft, t, "split_like_2", detail)
        if y in series and series[y].get("newest_jump"):
            add(hard_here, t, "newest_bar_jump", series[y]["newest_jump"])
        if y in currency:
            add(hard_here, t, "currency", currency[y])

        d1 = pct(r.get("change_1d"))
        limit = WILD_MOVE_PCT_CRYPTO if crypto else WILD_MOVE_PCT
        if d1 is not None and abs(d1) >= limit:
            add(soft, t, "wild_move", f"1-day move {d1:+.2f}%")
        if y in (diag.get("gap") or {}):              # #137: Yahoo is missing days in the last week
            add(soft, t, "gap", diag["gap"][y])
        if flat.get(y, 0) >= FLAT_DAYS:
            add(soft, t, "unchanged", f"same close {flat[y]} trading days in a row")
        e = r.get("exchange")
        if r.get("price_as_of") and newest.get(e) and r["price_as_of"] < newest[e]:
            add(soft, t, "behind", f"price from {r['price_as_of']}, {e} has {newest[e]}")
    return hard, soft


def dedupe(items):
    seen, out = set(), []
    for i in items:
        key = (i["ticker"], i["check"], i["detail"])
        if key not in seen:
            seen.add(key)
            out.append(i)
    return out


# ── files ──────────────────────────────────────────────────────────────────────
def parse_js(text):
    """'window.X = {...};' or plain JSON -> dict."""
    return json.loads(re.sub(r"^\s*window\.\w+\s*=\s*", "", text).rstrip().rstrip(";"))


def price_files():
    """[(kind, path, companions)]: companions are put back together with the file."""
    out = [("theme", f"{t}/prices-data.js", [f"{t}/prices.json", f"{t}/news-data.js"]) for t in THEMES]
    for p in sorted(glob.glob(os.path.join(ROOT, "markets", "*", "prices-data.js")) +
                    glob.glob(os.path.join(ROOT, "sectors", "*", "prices-data.js"))):
        rel = os.path.relpath(p, ROOT).replace(os.sep, "/")
        folder = rel.rsplit("/", 1)[0]
        out.append(("group", rel, [f"{folder}/news-data.js"]))
    out.append(("all", "All/all-data.js", ["All/tape-data.js", "All/news-data.js"]))
    return out


def git_show(base, path):
    try:
        return subprocess.run(["git", "show", f"{base}:{path}"], cwd=ROOT, capture_output=True,
                              text=True, check=True).stdout
    except subprocess.CalledProcessError:
        return None


def read(path):
    try:
        return open(os.path.join(ROOT, path), encoding="utf-8").read()
    except OSError:
        return None


def context(status, today):
    import universe
    u = universe.load()
    assets = universe.all_assets()
    try:
        overrides = json.load(open(os.path.join(ROOT, OVERRIDES_PATH), encoding="utf-8"))
    except (OSError, ValueError):
        overrides = {}
    return {
        "yahoo": {t: a["yahoo"] for t, a in assets.items()},
        "crypto": {t for t, a in assets.items() if a.get("exchange") == "Crypto"},
        "theme_size": {s: len(m) for s, m in u["sectors"].items()},
        "diag": (status or {}).get("diag") or {},
        "overrides": {k: v for k, v in overrides.items() if not k.startswith("_")},
        "today": today,
    }


def run(base="HEAD", restore=True, today=None, read_new=read, read_old=None):
    """Check every price file; put back the ones that fail a hard check. Returns the gate summary."""
    today = today or datetime.now(timezone.utc).date()
    read_old = read_old or (lambda p: git_show(base, p))
    status_text = read_new(STATUS_PATH)
    status = json.loads(status_text) if status_text else {}
    ctx = context(status, today)
    hard, soft, kept, checked = [], [], [], []
    for kind, path, companions in price_files():
        new_text = read_new(path)
        if new_text is None:
            continue
        old_text = read_old(path)
        new = parse_js(new_text)
        old = parse_js(old_text) if old_text else None
        if kind == "theme":
            expected = ctx["theme_size"].get(path.split("/")[0])
        elif kind == "group":
            gid = new.get("group")
            expected = ((status.get("groups") or {}).get(gid) or {}).get("members")
        else:
            expected = len((old or {}).get("stocks") or []) or None
        h, s = check_file(kind, path, new, old, expected, ctx)
        if new_text == old_text:
            h = []                       # nothing new published from this file: only keep its soft notes
        checked.append(path)
        soft += s
        if h:
            hard += h
            if old_text is not None and restore:
                for p in [path] + companions:
                    prev = read_old(p)
                    if prev is not None:
                        with open(os.path.join(ROOT, p), "w", encoding="utf-8") as f:
                            f.write(prev)
            kept.append(path)
    for t in status.get("missing") or []:
        soft.append({"file": STATUS_PATH, "ticker": t, "check": "kept_row",
                     "detail": "no price from Yahoo this run; last good row kept"})
    return {
        "checked_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "ok": not hard,
        "kept_files": kept,
        "hard": dedupe(hard),
        "soft": dedupe(soft),
        "files_checked": len(checked),
    }


def summary_lines(gate):
    lines = [f"data gate: {gate['files_checked']} files, {len(gate['hard'])} hard, {len(gate['soft'])} soft"]
    for i in gate["hard"]:
        lines.append(f"  HARD {i['check']:16} {i['ticker'] or '-':10} {i['file']}: {i['detail']}")
    if gate["kept_files"]:
        lines.append(f"  previous version kept (not published): {', '.join(gate['kept_files'])}")
    by = {}
    for i in gate["soft"]:
        by.setdefault(i["check"], []).append(i["ticker"])
    for k, ts in sorted(by.items()):
        lines.append(f"  soft {k:16} {len(set(ts))}: {', '.join(sorted(set(map(str, ts)))[:15])}")
    return lines


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--base", default="HEAD", help="git commit holding the previous files (default HEAD)")
    ap.add_argument("--no-restore", action="store_true", help="report only, change no file")
    args = ap.parse_args(argv)
    gate = run(args.base, restore=not args.no_restore)
    print("\n".join(summary_lines(gate)))
    path = os.path.join(ROOT, STATUS_PATH)
    if not args.no_restore:
        try:
            status = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            status = {}
        status["gate"] = gate
        with open(path, "w", encoding="utf-8") as f:
            json.dump(status, f, indent=1)
            f.write("\n")
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as f:
            f.write(f"hard={'true' if gate['hard'] else 'false'}\n")
    for i in gate["hard"]:
        print(f"::error title=Data gate::{i['check']} {i['ticker'] or ''} in {i['file']}: {i['detail']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
