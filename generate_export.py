"""
generate_export.py — every stock on the site in one dated snapshot + updates manifest
Run: python generate_export.py  (from repo root)
Also called by .github/workflows/generate-export.yml after each evening price update.
Account data never goes in here: the portfolio repo owns its holdings (the Trading 212 fetch was removed, #128).

Since #88 (Nov 2026): one row per stock, read from the 11 sector groups' price files plus Crypto.
`sector` is the stock's official sector ("Crypto" for coins); `themes`, `markets` and `t212` say
where else it belongs. Signals come from every live run (the themes that kept a run, the 11 sector
runs and the FTSE 100 run); a stock picked by several runs appears once, with all of them in
`picked_by` and its strongest pick in the `signal*` fields. News comes from the group price files
(update_group_prices.py), then the theme price files.
"""
import json, re, csv, os, glob
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo

import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))   # the repo's shared helpers, even under python -I
from momentum_screener import B_1Y, SB_1Y, get_thresholds, momentum_signal
from price_stats import as_number, pct_text

BASE    = os.path.dirname(os.path.abspath(__file__))
# Export format version (#129). 2: adds schema_version and each stock's price_as_of; every stock's moves
# follow price_stats.py (YTD from last year's final close; AI/Defence priced like everything else).
# Raise it whenever a field's meaning changes, with a note in notes/from-stocks-builder.md first.
SCHEMA_VERSION = 2
# Themes that still have their own signal run (#88 retired Biotech, Energy, Mega-Cap and Tech)
THEME_RUNS = ["AI", "Defence", "Crypto"]
# Theme price files: extra news headlines, and Crypto's rows (coins are in no sector group)
THEMES = ["AI", "Crypto", "Defence"]

def parse_prices(path):
    raw = open(path, encoding="utf-8").read()
    json_str = re.sub(r'^\s*window\.\w+\s*=\s*', '', raw).rstrip().rstrip(';')   # PRICES_DATA or NEWS_DATA
    return json.loads(json_str)

def read_json(path):
    try:
        return json.load(open(path, encoding="utf-8"))
    except Exception:
        return None

def signal_runs():
    """[(run name, signals file dict)] for every live run. The S&P 500 / Nasdaq-100 files are
    derived from the sector runs ("derived": true) and skipped, so no pick is counted twice."""
    runs = []
    for theme in THEME_RUNS:
        data = read_json(os.path.join(BASE, theme, "signals-local.json"))
        if data:
            runs.append((theme, data))
    for path in sorted(glob.glob(os.path.join(BASE, "sectors", "*", "signals-local.json")) +
                       glob.glob(os.path.join(BASE, "markets", "*", "signals-local.json"))):
        data = read_json(path)
        if data and not data.get("derived"):
            runs.append((data.get("group_name") or os.path.basename(os.path.dirname(path)), data))
    return runs

def yahoo_aliases():
    """{site ticker: Yahoo symbol} from asset-links.js (generated from universe.yaml), e.g. RR. -> RR.L:
    a theme run may name a stock by a ticker the sector files list under its Yahoo symbol."""
    try:
        raw = open(os.path.join(BASE, "asset-links.js"), encoding="utf-8").read()
        return json.loads(re.search(r"const ASSET_YAHOO = (\{.*?\});", raw).group(1))
    except Exception:
        return {}

def best_pick(picks):
    """The strongest of one stock's picks: highest confidence, then best rank."""
    return min(picks, key=lambda p: (-(p.get("confidence") or 0), p.get("rank") or 99))

def whatsit(pct, amount):
    if pct is None:
        return None, None
    current = round(amount * (1 + pct / 100), 2)
    return current, round(current - amount, 2)

PERIODS = [
    ("1d",  "change_1d"),
    ("1w",  "change_1w"),
    ("1m",  "change_1m"),
    ("ytd", "change_ytd"),
    ("1y",  "return_1yr"),
]
AMOUNTS = [100, 1000, 10000]

PRICE_FIELDS = [
    "ticker", "company_name", "sector", "category", "exchange",
    "price_usd", "change_1d", "change_1w", "change_1m",
    "change_ytd", "return_1yr",
    "market_cap_usd_b", "beta", "pe_ratio",
    "avg_volume_m", "vol_1d", "vol_1w", "vol_1m",
    "div_yield_pct", "short_pct",
    "analyst", "analyst_score",
]

def compute_export_momentum(stocks):
    """Cross-sector momentum picks using both YTD and 1Y thresholds: momentum_screener.py's, the one
    copy of the rules (#130), also used by every signal run."""
    sb_ytd, b_ytd = get_thresholds()

    picks = []
    for s in stocks:
        ytd = s.get("pct_ytd") or 0.0
        y1  = s.get("pct_1y")  or 0.0
        signal, conf = momentum_signal(ytd, sb_ytd, b_ytd, y1)
        if not signal:
            continue

        drivers = []
        if ytd >= sb_ytd:
            drivers.append(f"YTD {s.get('change_ytd', '') or f'+{ytd:.1f}%'} ≥ {round(sb_ytd, 1)}%")
        elif ytd >= b_ytd:
            drivers.append(f"YTD {s.get('change_ytd', '') or f'+{ytd:.1f}%'} ≥ {round(b_ytd, 1)}%")
        if y1 >= SB_1Y:
            drivers.append(f"1Y {s.get('return_1yr', '') or f'+{y1:.1f}%'} ≥ {SB_1Y:.0f}%")
        elif y1 >= B_1Y:
            drivers.append(f"1Y {s.get('return_1yr', '') or f'+{y1:.1f}%'} ≥ {B_1Y:.0f}%")

        picks.append({
            "ticker":     s["ticker"],
            "sector":     s["sector"],
            "signal":     signal,
            "confidence": round(conf, 3),
            "change_ytd": s.get("change_ytd", ""),
            "change_1y":  s.get("return_1yr", ""),
            "rationale":  "Momentum screener: " + "; ".join(drivers) + ".",
            "drivers":    drivers,
        })

    picks.sort(key=lambda x: x["confidence"], reverse=True)
    return picks


all_stocks, meta = [], {}

# ── Rows: one per stock ───────────────────────────────────────────────────────
sources = [(os.path.basename(os.path.dirname(p)), p) for p in sorted(glob.glob(os.path.join(BASE, "sectors", "*", "prices-data.js")))]
sources.append(("Crypto", os.path.join(BASE, "Crypto", "prices-data.js")))
# Headlines (#130): each folder's news-data.js (the price files no longer carry them), sector files
# first, then the themes; a price row that still has its own (Crypto) wins below.
news = {}
for path in sorted(glob.glob(os.path.join(BASE, "sectors", "*", "news-data.js"))) + \
        [os.path.join(BASE, t, "news-data.js") for t in THEMES]:
    if os.path.exists(path):
        for s in parse_prices(path).get("stocks", []):
            if s.get("news") and s["ticker"] not in news:
                news[s["ticker"]] = s["news"]

seen = set()
for name, path in sources:
    prices = parse_prices(path)
    meta[name] = {"prices_updated": prices.get("updated"), "fx_gbp_usd": prices.get("fx_gbp_usd")}
    for s in prices.get("stocks", []):
        if s["ticker"] in seen:
            continue
        seen.add(s["ticker"])
        crypto = name == "Crypto"
        row = {k: s.get(k) for k in PRICE_FIELDS}
        row["sector"]   = "Crypto" if crypto else s.get("sector")
        row["industry"] = None if crypto else s.get("industry")
        row["currency"] = "USD" if crypto else s.get("currency")
        row["themes"]   = ["crypto"] if crypto else [t.lower() for t in s.get("themes") or []]
        row["markets"]  = ["crypto"] if crypto else list(s.get("markets") or [])
        row["t212"]     = None if crypto else s.get("t212")
        row["isin"]     = None if crypto else s.get("isin")       # portfolio request, 24 Nov 2026
        # #130: the price files hold numbers; the export keeps its text fields exactly as before
        for k in ("change_1d", "change_1w", "change_1m", "change_ytd"):
            row[k] = pct_text(s.get(k))
        row["return_1yr"] = pct_text(s.get("return_1yr"), 0)
        row["change_1y"] = row["return_1yr"]    # alias expected by portfolio session
        # #129: the date of the stock's price (its newest daily bar); coins: the day of the crypto run
        if crypto:
            row["price_as_of"] = str(prices.get("updated") or "")[:10] or None
        else:
            row["price_as_of"] = s.get("price_as_of")

        for label, field in PERIODS:
            pct = as_number(s.get(field))
            row[f"pct_{label}"] = pct
            for amt in AMOUNTS:
                val, profit = whatsit(pct, amt)
                row[f"val_{amt}_{label}"]    = val
                row[f"profit_{amt}_{label}"] = profit

        items = (s.get("news") or news.get(s["ticker"]) or [])[:3]
        for i, n in enumerate(items, 1):
            ts = n.get("published", 0)
            date = datetime.fromtimestamp(ts, tz=timezone.utc).strftime("%Y-%m-%d") if ts else ""
            row[f"news{i}_title"]     = n.get("title", "")
            row[f"news{i}_publisher"] = n.get("publisher", "")
            row[f"news{i}_date"]      = date
            row[f"news{i}_sentiment"] = n.get("sentiment")
        for i in range(len(items) + 1, 4):
            row[f"news{i}_title"] = row[f"news{i}_publisher"] = row[f"news{i}_date"] = ""
            row[f"news{i}_sentiment"] = None
        all_stocks.append(row)

# ── Signals: every live run; one stock once, with every run that picked it ────
runs_meta, picks_by_ticker = {}, {}
alias = yahoo_aliases()
for run, data in signal_runs():
    variant = data.get("variant") or "live-1"   # runs before #70 carry no tag: they used the momentum upgrade
    runs_meta[run] = {"signals_updated": data.get("updated", ""), "model": data.get("model"),
                      "variant": variant, "picks": len(data.get("picks") or [])}
    for p in data.get("picks") or []:
        picks_by_ticker.setdefault(alias.get(p["ticker"], p["ticker"]), []).append({**p, "run": run, "variant": variant})

for row in all_stocks:
    picks = picks_by_ticker.pop(alias.get(row["ticker"], row["ticker"]), [])
    sig = best_pick(picks) if picks else {}
    row["signal_rank"]       = sig.get("rank")
    row["signal"]            = sig.get("signal")
    row["signal_confidence"] = sig.get("confidence")
    row["signal_rationale"]  = sig.get("rationale", "")
    row["signal_drivers"]    = "; ".join(sig.get("drivers", []))
    # #70: the AI's own label, what the momentum screen thinks, and which recipe made the signal.
    # Since variant live-2, signal == pre_momentum_label (no upgrade).
    row["pre_momentum_label"] = sig.get("pre_momentum_label") if sig else None
    row["momentum_label"]     = sig.get("momentum_label") if sig else None
    row["momentum_score"]     = sig.get("momentum_score") if sig else None
    row["signal_variant"]     = sig.get("variant") if sig else None
    row["signal_run"]         = sig.get("run") if sig else None
    row["picked_by"] = [{"run": p["run"], "rank": p.get("rank"), "signal": p.get("signal"),
                         "confidence": p.get("confidence")}
                        for p in sorted(picks, key=lambda p: (-(p.get("confidence") or 0), p.get("rank") or 99))]
if picks_by_ticker:
    print(f"  WARNING: picks for stocks with no price row: {sorted(picks_by_ticker)}")

# ── Situations (Decision #21): open unresolved events with 10%+ move odds ─────
# Strictly additive to export v2 (schema_version stays 2): top-level `situations` list
# plus a compact `situation` object on each stock row (None when no open situation).
def read_situations():
    data = read_json(os.path.join(BASE, "situations", "situations.json"))
    if not data or not isinstance(data.get("situations"), list):
        return None, []
    items = []
    for s in data["situations"]:
        tk = s.get("ticker")
        if not tk:
            continue
        items.append({
            "id":            s.get("id"),
            "ticker":        alias.get(tk, tk),
            "type":          s.get("type"),
            "title":         s.get("title") or "",
            "summary":       s.get("summary") or "",
            "key_date":      s.get("key_date"),
            "p_big":         s.get("p_big"),
            "p_up":          s.get("p_up"),
            "expected_move": s.get("expected_move"),
            "lean":          s.get("lean"),
            "first_flagged": s.get("first_flagged"),
            "last_seen":     s.get("last_seen"),
        })
    return data, items

sit_data, open_situations = read_situations()
sit_by_ticker = {}
for s in open_situations:
    cur = sit_by_ticker.get(s["ticker"])
    if cur is None or (s.get("p_big") or 0) > (cur.get("p_big") or 0):
        sit_by_ticker[s["ticker"]] = s

for row in all_stocks:
    sit = sit_by_ticker.get(alias.get(row["ticker"], row["ticker"]))
    row["situation"] = None if not sit else {
        "id":            sit["id"],
        "type":          sit["type"],
        "title":         sit["title"],
        "p_big":         sit["p_big"],
        "p_up":          sit["p_up"],
        "expected_move": sit["expected_move"],
        "lean":          sit["lean"],
        "key_date":      sit["key_date"],
        "first_flagged": sit["first_flagged"],
    }

whatsit_fields = []
for label, _ in PERIODS:
    whatsit_fields.append(f"pct_{label}")
    for amt in AMOUNTS:
        whatsit_fields += [f"val_{amt}_{label}", f"profit_{amt}_{label}"]

csv_fields = PRICE_FIELDS + ["industry", "currency", "themes", "markets", "t212", "isin", "price_as_of"] + whatsit_fields + [
    "news1_title", "news1_publisher", "news1_date", "news1_sentiment",
    "news2_title", "news2_publisher", "news2_date", "news2_sentiment",
    "news3_title", "news3_publisher", "news3_date", "news3_sentiment",
    "signal_rank", "signal", "signal_confidence", "signal_rationale", "signal_drivers",
    "pre_momentum_label", "momentum_label", "momentum_score", "signal_variant",
    "signal_run", "picked_by", "situation",
]

os.makedirs(os.path.join(BASE, "exports"), exist_ok=True)

now_utc  = datetime.now(tz=timezone.utc)
LONDON   = ZoneInfo("Europe/London")
now_uk   = now_utc.astimezone(LONDON)
tz_label = now_uk.tzname()                         # "GMT" or "BST" on the real change dates
date_str = now_utc.strftime("%Y-%m-%d")           # file names stay UTC date
gen_str  = now_uk.strftime(f"%Y-%m-%d %H:%M {tz_label}")

# ── Portfolio columns ─────────────────────────────────────────────────────────
# Kept in the export's format (always empty) so its fields don't change; holdings live in the private
# portfolio repo, never here (#128 removed the old Trading 212 fetch).
for row in all_stocks:
    row["portfolio_held"] = row["portfolio_quantity"] = None
    row["portfolio_avg_price"] = row["portfolio_ppl"] = row["portfolio_total_value"] = None

out_json = os.path.join(BASE, "exports", f"{date_str}.json")
out_csv  = os.path.join(BASE, "exports", f"{date_str}.csv")

# ── Macro block (SPY / QQQ / VIX / regime) ────────────────────────────────────
# Produced by update_market.py during the price workflow. Optional — null if the
# file is missing so the export never fails on its absence.
def read_macro():
    try:
        with open(os.path.join(BASE, "market.json"), encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return None

# ── Data freshness (as_of, ISO UTC) ──────────────────────────────────────────
# The bots write London wall-clock strings ("YYYY-MM-DD HH:MM"). The oldest sector
# is reported so a sector that failed to update shows up as old.
def london_to_iso(value):
    try:
        local = datetime.strptime(str(value)[:16], "%Y-%m-%d %H:%M").replace(tzinfo=LONDON)
        return local.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    except (TypeError, ValueError):
        return None

def oldest_iso(values):
    isos = [london_to_iso(v) for v in values]
    return None if not isos or None in isos else min(isos)

macro_block = read_macro()
as_of = {
    "generated":  now_utc.strftime("%Y-%m-%dT%H:%M:%SZ"),
    "prices":     oldest_iso([m["prices_updated"] for m in meta.values()]),
    "signals":    oldest_iso([m["signals_updated"] for m in runs_meta.values()]),
    "market":     london_to_iso(macro_block.get("updated")) if macro_block else None,
    "situations": london_to_iso(sit_data.get("updated")) if sit_data else None,
}

# ── Write JSON ────────────────────────────────────────────────────────────────
payload = {
    "schema_version":   SCHEMA_VERSION,
    "generated":        gen_str,
    "as_of":            as_of,
    "total":            len(all_stocks),
    "has_portfolio":    False,
    "sectors":          meta,          # price files: the 11 sector groups + Crypto
    "signal_runs":      runs_meta,     # every live signal run (#88)
    "macro":            macro_block,
    "momentum_picks":   compute_export_momentum(all_stocks),
    "situations":       open_situations,
    "stocks":           all_stocks,
}
with open(out_json, "w", encoding="utf-8") as f:
    json.dump(payload, f, separators=(",", ":"))   # compact: ~720 rows (#88)

# ── Write CSV ─────────────────────────────────────────────────────────────────
portfolio_fields = [
    "portfolio_held", "portfolio_quantity",
    "portfolio_avg_price", "portfolio_ppl", "portfolio_total_value",
]
all_csv_fields = csv_fields + portfolio_fields

def _fmt_situation_csv(sit):
    if not sit:
        return ""
    pct = f"{round(sit['p_big'] * 100)}%" if sit.get("p_big") is not None else "?"
    lean = sit.get("lean") or "even"
    return f"{sit.get('type') or 'other'} ({pct} 10%+, {lean}): {sit.get('title') or ''}"

with open(out_csv, "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=all_csv_fields, extrasaction="ignore")
    w.writeheader()
    for row in all_stocks:      # lists as text in the CSV: "ai|defence", "Technology #3|AI #1"
        w.writerow({**row, "themes": "|".join(row["themes"]), "markets": "|".join(row["markets"]),
                    "picked_by": "|".join(f"{p['run']} #{p['rank']}" for p in row["picked_by"]),
                    "situation": _fmt_situation_csv(row.get("situation"))})

# ── Update manifest ───────────────────────────────────────────────────────────
manifest_path = os.path.join(BASE, "exports", "manifest.json")
try:
    manifest = json.load(open(manifest_path, encoding="utf-8"))
except Exception:
    manifest = {"snapshots": []}

entry = {
    "date":      date_str,
    "generated": gen_str,
    "total":     len(all_stocks),
    "json":      f"{date_str}.json",
    "csv":       f"{date_str}.csv",
}
snapshots = [s for s in manifest["snapshots"] if s["date"] != date_str]
snapshots.insert(0, entry)
manifest["snapshots"] = snapshots

with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print(f"Manifest updated — {len(snapshots)} snapshot(s)")

print(f"Exported {len(all_stocks)} stocks → {date_str}.json ({os.path.getsize(out_json)//1024} KB)  {date_str}.csv ({os.path.getsize(out_csv)//1024} KB)")
