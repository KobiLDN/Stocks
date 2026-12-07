"""
update_futures.py — Trading Hub Phase 2 (Decision #23)

Fetches free futures data with zero API keys:
  1. Live prices, 1D change, daily ATR(14), Previous Day High/Low (PDH/PDL),
     and Asia / London / New York session highs & lows from Yahoo Finance's
     public v8 chart JSON endpoint (no yfinance import; respects yahoo_client
     AST guardrail).
  2. Weekly CFTC Commitment of Traders (COT) positioning from CFTC's public
     Socrata JSON API:
       - TFF (Financial Futures: ES, NQ, 6E, 6B) -> Leveraged Funds & Asset Managers
       - Disaggregated (Commodities: GC, CL)     -> Managed Money & Producers

Writes (in current working directory, i.e. trading/data/):
  - futures-data.js   -> window.FUTURES_DATA = { ... }
  - futures.json      -> raw JSON copy

Run from trading/data/:
    python ../bots/update_futures.py
"""

from datetime import datetime, timezone
import json
import os
import urllib.error
import urllib.parse
import urllib.request

OUTPUT_JS = "futures-data.js"
OUTPUT_JSON = "futures.json"

UA = "Mozilla/5.0 (compatible; StocksTradingHub/1.0)"

# Session windows in UTC (standard institutional macro session boundaries)
SESSIONS_UTC = {
    "asia":   {"label": "Asia",     "start_h": 0,  "end_h": 7,  "hours": "00:00–07:00 UTC"},
    "london": {"label": "London",   "start_h": 7,  "end_h": 13, "hours": "07:00–13:00 UTC"},
    "ny":     {"label": "New York", "start_h": 13, "end_h": 21, "hours": "13:00–21:00 UTC"},
}

# 10 core micro/mini futures contracts (CME, COMEX, NYMEX)
# Every entry satisfies: round(tick_size * point_value, 6) == tick_value
CONTRACTS = [
    {
        "symbol": "ES", "name": "E-mini S&P 500", "group": "Index", "exchange": "CME",
        "yahoo": "ES=F", "is_micro": False, "pair": "MES",
        "point_value": 50.0, "tick_size": 0.25, "tick_value": 12.50, "decimals": 2,
        "day_margin": 500, "maint_margin": 15200, "roll": "Mar / Jun / Sep / Dec (3rd Fri)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "13874A", "cftc_type": "tff",
    },
    {
        "symbol": "MES", "name": "Micro E-mini S&P 500", "group": "Index", "exchange": "CME",
        "yahoo": "ES=F", "is_micro": True, "pair": "ES",
        "point_value": 5.0, "tick_size": 0.25, "tick_value": 1.25, "decimals": 2,
        "day_margin": 50, "maint_margin": 1520, "roll": "Mar / Jun / Sep / Dec (3rd Fri)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "13874A", "cftc_type": "tff",
    },
    {
        "symbol": "NQ", "name": "E-mini Nasdaq-100", "group": "Index", "exchange": "CME",
        "yahoo": "NQ=F", "is_micro": False, "pair": "MNQ",
        "point_value": 20.0, "tick_size": 0.25, "tick_value": 5.00, "decimals": 2,
        "day_margin": 1000, "maint_margin": 21000, "roll": "Mar / Jun / Sep / Dec (3rd Fri)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "209742", "cftc_type": "tff",
    },
    {
        "symbol": "MNQ", "name": "Micro E-mini Nasdaq-100", "group": "Index", "exchange": "CME",
        "yahoo": "NQ=F", "is_micro": True, "pair": "NQ",
        "point_value": 2.0, "tick_size": 0.25, "tick_value": 0.50, "decimals": 2,
        "day_margin": 100, "maint_margin": 2100, "roll": "Mar / Jun / Sep / Dec (3rd Fri)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "209742", "cftc_type": "tff",
    },
    {
        "symbol": "GC", "name": "Gold Futures", "group": "Metals", "exchange": "COMEX",
        "yahoo": "GC=F", "is_micro": False, "pair": "MGC",
        "point_value": 100.0, "tick_size": 0.10, "tick_value": 10.00, "decimals": 2,
        "day_margin": 1000, "maint_margin": 11500, "roll": "Feb / Apr / Jun / Aug / Dec",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "088691", "cftc_type": "disagg",
    },
    {
        "symbol": "MGC", "name": "Micro Gold Futures", "group": "Metals", "exchange": "COMEX",
        "yahoo": "GC=F", "is_micro": True, "pair": "GC",
        "point_value": 10.0, "tick_size": 0.10, "tick_value": 1.00, "decimals": 2,
        "day_margin": 100, "maint_margin": 1150, "roll": "Feb / Apr / Jun / Aug / Dec",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "088691", "cftc_type": "disagg",
    },
    {
        "symbol": "CL", "name": "WTI Crude Oil", "group": "Energy", "exchange": "NYMEX",
        "yahoo": "CL=F", "is_micro": False, "pair": "MCL",
        "point_value": 1000.0, "tick_size": 0.01, "tick_value": 10.00, "decimals": 2,
        "day_margin": 1000, "maint_margin": 6500, "roll": "Monthly (3 biz days before 25th)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "067651", "cftc_type": "disagg",
    },
    {
        "symbol": "MCL", "name": "Micro WTI Crude Oil", "group": "Energy", "exchange": "NYMEX",
        "yahoo": "CL=F", "is_micro": True, "pair": "CL",
        "point_value": 100.0, "tick_size": 0.01, "tick_value": 1.00, "decimals": 2,
        "day_margin": 100, "maint_margin": 650, "roll": "Monthly (4 biz days before 25th)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "067651", "cftc_type": "disagg",
    },
    {
        "symbol": "6E", "name": "Euro FX Futures", "group": "FX", "exchange": "CME",
        "yahoo": "6E=F", "is_micro": False, "pair": "M6E",
        "point_value": 125000.0, "tick_size": 0.00005, "tick_value": 6.25, "decimals": 5,
        "day_margin": 500, "maint_margin": 2600, "roll": "Mar / Jun / Sep / Dec (Mon before 3rd Wed)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "099741", "cftc_type": "tff",
    },
    {
        "symbol": "6B", "name": "British Pound Futures", "group": "FX", "exchange": "CME",
        "yahoo": "6B=F", "is_micro": False, "pair": "M6B",
        "point_value": 62500.0, "tick_size": 0.0001, "tick_value": 6.25, "decimals": 4,
        "day_margin": 500, "maint_margin": 2100, "roll": "Mar / Jun / Sep / Dec (Mon before 3rd Wed)",
        "hours": "Sun 23:00 – Fri 22:00 UK (1h daily break 22:00–23:00)",
        "cftc_code": "096742", "cftc_type": "tff",
    },
]

# Primary (unique Yahoo/CFTC) symbols so we only fetch 6 tickers + 6 COT series
PRIMARY_SPECS = [c for c in CONTRACTS if not c["is_micro"]]

CFTC_URLS = {
    "tff":    "https://publicreporting.cftc.gov/resource/gpe5-46if.json",
    "disagg": "https://publicreporting.cftc.gov/resource/72hh-3qpy.json",
}


def http_get_json(url, timeout=15):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def compute_atr(bars, period=14):
    """Wilder-like simple average True Range over the most recent `period` daily bars."""
    if len(bars) < 2:
        return None
    trs = []
    for i in range(1, len(bars)):
        h, l, pc = bars[i]["high"], bars[i]["low"], bars[i - 1]["close"]
        if None in (h, l, pc):
            continue
        trs.append(max(h - l, abs(h - pc), abs(l - pc)))
    if not trs:
        return None
    window = trs[-period:]
    return sum(window) / len(window)


def bucket_sessions(hourly_bars):
    """Compute Asia / London / NY session high/low for the most recent UTC trading day
    present in `hourly_bars` (list of dicts with ts, high, low, close)."""
    by_day = {}
    for b in hourly_bars:
        if b.get("high") is None or b.get("low") is None:
            continue
        dt = datetime.fromtimestamp(b["ts"], tz=timezone.utc)
        day = dt.strftime("%Y-%m-%d")
        h = dt.hour
        bucket = None
        for key, cfg in SESSIONS_UTC.items():
            if cfg["start_h"] <= h < cfg["end_h"]:
                bucket = key
                break
        if bucket is None:
            continue
        slot = by_day.setdefault(day, {}).setdefault(bucket, {"high": b["high"], "low": b["low"], "bars": 0})
        if b["high"] > slot["high"]:
            slot["high"] = b["high"]
        if b["low"] < slot["low"]:
            slot["low"] = b["low"]
        slot["bars"] += 1

    if not by_day:
        return {"date": None, "asia": None, "london": None, "ny": None}

    # Prefer the most recent day that has at least 2 sessions (avoids a sparse Sunday evening open)
    days = sorted(by_day.keys(), reverse=True)
    chosen = days[0]
    for d in days:
        if len(by_day[d]) >= 2:
            chosen = d
            break

    out = {"date": chosen}
    for key in ("asia", "london", "ny"):
        s = by_day[chosen].get(key)
        if s:
            out[key] = {
                "high": s["high"],
                "low": s["low"],
                "range": round(s["high"] - s["low"], 6),
                "bars": s["bars"],
            }
        else:
            out[key] = None
    return out


def fetch_yahoo_bars(yahoo_sym, interval, range_str):
    q = urllib.parse.quote(yahoo_sym, safe="")
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{q}?interval={interval}&range={range_str}"
    data = http_get_json(url)
    res = (data.get("chart") or {}).get("result") or []
    if not res:
        return [], {}
    r0 = res[0]
    meta = r0.get("meta") or {}
    ts_list = r0.get("timestamp") or []
    quote = ((r0.get("indicators") or {}).get("quote") or [{}])[0]
    highs = quote.get("high") or []
    lows = quote.get("low") or []
    closes = quote.get("close") or []
    opens = quote.get("open") or []
    bars = []
    for i, ts in enumerate(ts_list):
        c = closes[i] if i < len(closes) else None
        h = highs[i] if i < len(highs) else None
        l = lows[i] if i < len(lows) else None
        o = opens[i] if i < len(opens) else None
        if c is None or h is None or l is None:
            continue
        bars.append({"ts": int(ts), "open": float(o if o is not None else c), "high": float(h), "low": float(l), "close": float(c)})
    return bars, meta


def fetch_market_snapshot(spec):
    """Fetch daily + 1h bars for one primary futures contract."""
    dec = spec["decimals"]
    daily, meta = fetch_yahoo_bars(spec["yahoo"], "1d", "1mo")
    hourly, _ = fetch_yahoo_bars(spec["yahoo"], "1h", "5d")

    price = None
    prev_close = None
    pdh = None
    pdl = None
    if daily:
        last = daily[-1]
        price = meta.get("regularMarketPrice") or last["close"]
        if len(daily) >= 2:
            prev = daily[-2]
            prev_close = prev["close"]
            pdh = prev["high"]
            pdl = prev["low"]
        else:
            prev_close = meta.get("chartPreviousClose")

    change_pts = round(price - prev_close, dec) if (price is not None and prev_close) else None
    change_pct = round((price - prev_close) / prev_close * 100.0, 2) if (price is not None and prev_close) else None
    atr = compute_atr(daily, 14)
    sessions = bucket_sessions(hourly)

    # Round session numbers cleanly
    for key in ("asia", "london", "ny"):
        if sessions.get(key):
            sessions[key]["high"] = round(sessions[key]["high"], dec)
            sessions[key]["low"] = round(sessions[key]["low"], dec)
            sessions[key]["range"] = round(sessions[key]["high"] - sessions[key]["low"], dec)

    return {
        "price": round(float(price), dec) if price is not None else None,
        "prev_close": round(float(prev_close), dec) if prev_close is not None else None,
        "change_pts": change_pts,
        "change_pct": change_pct,
        "atr_14": round(float(atr), dec) if atr is not None else None,
        "pdh": round(float(pdh), dec) if pdh is not None else None,
        "pdl": round(float(pdl), dec) if pdl is not None else None,
        "sessions": sessions,
    }


def parse_cot_rows(rows, cftc_type):
    """Parse CFTC Socrata rows (newest first, up to 52 weeks) into a clean COT summary.

    - TFF (financials): Leveraged Funds net (`lev_money_positions_long` - `short`)
      plus Asset Managers net (`asset_mgr_positions_long` - `short`).
    - Disaggregated (commodities): Managed Money net (`m_money_positions_long_all` - `short_all`)
      plus Producers/Merchants net (`prod_merc_positions_long` - `short`).
    """
    if not rows:
        return None

    def to_int(v):
        try:
            return int(float(v))
        except (TypeError, ValueError):
            return 0

    series = []
    for r in rows:
        date = str(r.get("report_date_as_yyyy_mm_dd", ""))[:10]
        oi = to_int(r.get("open_interest_all"))
        if cftc_type == "tff":
            spec_long = to_int(r.get("lev_money_positions_long"))
            spec_short = to_int(r.get("lev_money_positions_short"))
            inst_long = to_int(r.get("asset_mgr_positions_long"))
            inst_short = to_int(r.get("asset_mgr_positions_short"))
            spec_label = "Leveraged Funds"
            inst_label = "Asset Managers"
        else:
            spec_long = to_int(r.get("m_money_positions_long_all"))
            spec_short = to_int(r.get("m_money_positions_short_all"))
            inst_long = to_int(r.get("prod_merc_positions_long"))
            inst_short = to_int(r.get("prod_merc_positions_short"))
            spec_label = "Managed Money"
            inst_label = "Producers/Merchants"
        series.append({
            "date": date,
            "oi": oi,
            "spec_long": spec_long,
            "spec_short": spec_short,
            "spec_net": spec_long - spec_short,
            "inst_net": inst_long - inst_short,
            "spec_label": spec_label,
            "inst_label": inst_label,
        })

    # Ensure newest first by report date
    series.sort(key=lambda x: x["date"], reverse=True)
    cur = series[0]
    prev = series[1] if len(series) > 1 else None
    wow = cur["spec_net"] - prev["spec_net"] if prev else None

    nets = [x["spec_net"] for x in series]
    lo, hi = min(nets), max(nets)
    if hi > lo:
        cot_index = round((cur["spec_net"] - lo) / (hi - lo) * 100.0, 1)
    else:
        cot_index = 50.0

    if cot_index >= 80:
        bias = "Crowded Long"
    elif cot_index >= 60:
        bias = "Bullish"
    elif cot_index <= 20:
        bias = "Crowded Short"
    elif cot_index <= 40:
        bias = "Bearish"
    else:
        bias = "Neutral"

    return {
        "report_date": cur["date"],
        "group_label": cur["spec_label"],
        "other_label": cur["inst_label"],
        "long": cur["spec_long"],
        "short": cur["spec_short"],
        "net": cur["spec_net"],
        "wow_change": wow,
        "other_net": cur["inst_net"],
        "open_interest": cur["oi"],
        "cot_index_52w": cot_index,
        "weeks_sampled": len(series),
        "bias": bias,
    }


def fetch_cot(cftc_code, cftc_type):
    base = CFTC_URLS[cftc_type]
    params = urllib.parse.urlencode({
        "cftc_contract_market_code": cftc_code,
        "$order": "report_date_as_yyyy_mm_dd DESC",
        "$limit": "52",
    })
    rows = http_get_json(f"{base}?{params}", timeout=20)
    return parse_cot_rows(rows, cftc_type)


def load_previous():
    if not os.path.exists(OUTPUT_JSON):
        return {}
    try:
        with open(OUTPUT_JSON, "r", encoding="utf-8") as f:
            data = json.load(f)
        return {c["symbol"]: c for c in data.get("contracts", [])}
    except Exception:
        return {}


def main():
    prev_by_sym = load_previous()
    market_cache = {}
    cot_cache = {}
    cot_dates = []

    for spec in PRIMARY_SPECS:
        sym = spec["symbol"]
        try:
            snap = fetch_market_snapshot(spec)
            market_cache[sym] = snap
            print(f"  {sym} ({spec['yahoo']}): price={snap['price']} 1D={snap['change_pct']}% ATR={snap['atr_14']}")
        except Exception as e:
            print(f"  WARN: {sym} market fetch failed ({e}) — keeping previous snapshot if available")
            prev = prev_by_sym.get(sym) or {}
            market_cache[sym] = {
                "price": prev.get("price"),
                "prev_close": prev.get("prev_close"),
                "change_pts": prev.get("change_pts"),
                "change_pct": prev.get("change_pct"),
                "atr_14": prev.get("atr_14"),
                "pdh": prev.get("pdh"),
                "pdl": prev.get("pdl"),
                "sessions": prev.get("sessions") or {"date": None, "asia": None, "london": None, "ny": None},
            }

        try:
            cot = fetch_cot(spec["cftc_code"], spec["cftc_type"])
            cot_cache[sym] = cot
            if cot and cot.get("report_date"):
                cot_dates.append(cot["report_date"])
            print(f"  {sym} COT ({spec['cftc_code']}): net={cot['net'] if cot else None} idx={cot['cot_index_52w'] if cot else None}")
        except Exception as e:
            print(f"  WARN: {sym} COT fetch failed ({e}) — keeping previous COT if available")
            cot_cache[sym] = (prev_by_sym.get(sym) or {}).get("cot")

    contracts_out = []
    for spec in CONTRACTS:
        primary_sym = spec["pair"] if spec["is_micro"] else spec["symbol"]
        snap = market_cache.get(primary_sym, {})
        cot = cot_cache.get(primary_sym)
        atr = snap.get("atr_14")
        atr_usd = round(atr * spec["point_value"], 2) if atr is not None else None
        contracts_out.append({
            **spec,
            "price": snap.get("price"),
            "prev_close": snap.get("prev_close"),
            "change_pts": snap.get("change_pts"),
            "change_pct": snap.get("change_pct"),
            "atr_14": atr,
            "atr_usd": atr_usd,
            "pdh": snap.get("pdh"),
            "pdl": snap.get("pdl"),
            "sessions": snap.get("sessions") or {"date": None, "asia": None, "london": None, "ny": None},
            "cot": cot,
        })

    payload = {
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "cot_updated": max(cot_dates) if cot_dates else None,
        "sessions_utc": SESSIONS_UTC,
        "contracts": contracts_out,
    }

    with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    with open(OUTPUT_JS, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by trading/bots/update_futures.py — do not edit by hand\n")
        f.write("window.FUTURES_DATA = ")
        json.dump(payload, f, indent=2)
        f.write(";\n")
    print(f"Written {OUTPUT_JS} + {OUTPUT_JSON} ({len(contracts_out)} contracts)")


if __name__ == "__main__":
    main()
