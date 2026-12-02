#!/usr/bin/env python3
"""
Fetch macro market indicators (SPY, QQQ, VIX) from Yahoo Finance and write
market-data.js + market.json for the Market overview page.

Run: python update_market.py
Requires: pip install yfinance

Moves follow price_stats.py, the one set of definitions the whole site uses (#129):
1D vs the previous close, 1W/1M vs the close 7/30 days back, YTD vs last year's
final close, 1Y vs the close 365 days back. Stored as numbers (1.23), with a
London-timezone "updated" timestamp.
"""

import yfinance as yf
import json
import contextlib
import io
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import price_stats

JSON_FILE = "market.json"
JS_FILE   = "market-data.js"

# key -> yahoo symbol
INDICES = {
    "spy": "SPY",
    "qqq": "QQQ",
    "vix": "^VIX",
}


def vix_signal(level):
    """Human-readable VIX fear label used by portfolio AI."""
    if level is None:
        return "unknown"
    if level < 15:
        return "calm"
    if level < 25:
        return "normal"
    if level < 30:
        return "high_fear"
    return "extreme_fear"


def get_index(yahoo_symbol, include_long=False):
    """Price/level + 1d/1w/1m changes (+ ytd/1y when include_long=True), by price_stats.py's
    definitions: the same ones every stock on the site uses (#129)."""
    t = yf.Ticker(yahoo_symbol)
    start = (datetime.now(timezone.utc).date() - timedelta(days=price_stats.HISTORY_DAYS)).isoformat()
    bars = []
    try:
        with contextlib.redirect_stderr(io.StringIO()):
            hist = t.history(start=start, auto_adjust=False)
        bars = [(ts.date(), float(r["High"]), float(r["Low"]), float(r["Close"]), float(r["Volume"] or 0))
                for ts, r in hist.iterrows()]
    except Exception as e:
        print(f"  {yahoo_symbol}: history failed ({e})")
    m = price_stats.moves(bars) or {}
    result = {
        "price":     round(m["price"], 2) if m.get("price") is not None else None,
        "change_1d": m.get("change_1d"),
        "change_1w": m.get("change_1w"),
        "change_1m": m.get("change_1m"),
        "_v1w":      m.get("change_1w"),
    }
    if include_long:
        result["change_ytd"] = m.get("change_ytd")
        result["change_1y"]  = m.get("change_1y")
    return result


ALARM_REGIMES = {"correction", "crisis"}


def classify_raw_regime(spy_1w, qqq_1w, vix_level):
    """Layers 1-3 of the regime diagnostic (issue #33). Returns raw regime key."""
    # Layer 1: joint-decline override — wins over CRISIS (price action is
    # realized fact, VIX is forecast)
    if spy_1w is not None and qqq_1w is not None and spy_1w <= -3 and qqq_1w <= -3:
        return "correction"
    # Layer 2: VIX bracket
    if vix_level is not None and vix_level >= 22:
        return "crisis"
    spread = (qqq_1w - spy_1w) if (spy_1w is not None and qqq_1w is not None) else None
    if vix_level is not None and vix_level >= 16:
        # Layer 3, MID bracket: spread tiebreaker
        if spread is not None and spread <= -2:
            return "uncertain"
        if spread is not None and spread >= 2:
            return "rotation"
        return "normal"
    # Layer 3, LOW bracket (vix < 16 or unknown)
    if spy_1w is not None and qqq_1w is not None and spy_1w > 0 and qqq_1w > 0:
        return "bullish"
    return "normal"


def load_prev_state():
    """Prior hysteresis state from the committed market.json (Q3: repo is the
    only persistence between GitHub Actions runs)."""
    try:
        with open(JSON_FILE, encoding="utf-8") as f:
            prev = json.load(f)
        return {
            "regime":            prev.get("market_regime"),
            "pending_regime":    prev.get("pending_regime"),
            "consecutive_count": prev.get("consecutive_count", 0),
        }
    except Exception:
        return {"regime": None, "pending_regime": None, "consecutive_count": 0}


def compute_regime(spy, qqq, vix):
    """Four-layer regime diagnostic with asymmetric hysteresis (issue #33).

    Returns (final_regime, raw_regime, spread, pending_regime, consecutive_count).
    """
    spy_1w = spy.get("_v1w")
    qqq_1w = qqq.get("_v1w")
    vix_level = vix.get("price")
    spread = (qqq_1w - spy_1w) if (spy_1w is not None and qqq_1w is not None) else None
    state = load_prev_state()

    # EC1: fetch failure is not evidence about the market — total state freeze
    if spy_1w is None or qqq_1w is None or vix_level is None:
        held = state["regime"] or "normal"
        return held, held, spread, state["pending_regime"], state["consecutive_count"]

    raw = classify_raw_regime(spy_1w, qqq_1w, vix_level)
    current = state["regime"]

    # Q4: cold start — adopt raw immediately, don't fake a NORMAL history
    if current is None:
        return raw, raw, spread, None, 0

    if raw == current:
        return current, raw, spread, None, 0

    # Layer 4: alarms fire immediately (fast to alarm, slow to relax)
    if raw in ALARM_REGIMES:
        return raw, raw, spread, None, 0

    # All other transitions need 2 consecutive confirmations
    if state["pending_regime"] == raw:
        count = state["consecutive_count"] + 1
        if count >= 2:
            return raw, raw, spread, None, 0
        return current, raw, spread, raw, count
    return current, raw, spread, raw, 1


def main():
    print("Fetching macro indicators (SPY, QQQ, VIX)...")
    data = {}
    errors = []
    for key, sym in INDICES.items():
        long = key in ("spy", "qqq")
        try:
            print(f"  {key.upper():<4} ({sym})... ", end="", flush=True)
            data[key] = get_index(sym, include_long=long)
            d = data[key]
            ytd_str = f"  ytd {d.get('change_ytd')}%" if long else ""
            print(f"{d['price']}  1d {d['change_1d']}%  1w {d['change_1w']}%{ytd_str}")
        except Exception as e:
            print(f"ERROR: {e}")
            errors.append(key)
            base = {"price": None, "change_1d": None, "change_1w": None,
                    "change_1m": None, "_v1w": None}
            if long:
                base.update({"change_ytd": None, "change_1y": None})
            data[key] = base

    regime, raw_regime, spread, pending, count = compute_regime(
        data["spy"], data["qqq"], data["vix"])
    vix = data["vix"]

    out = {
        "updated": datetime.now(ZoneInfo("Europe/London")).strftime("%Y-%m-%d %H:%M"),
        "spy": {k: data["spy"][k] for k in ("price", "change_1d", "change_1w", "change_1m", "change_ytd", "change_1y")},
        "qqq": {k: data["qqq"][k] for k in ("price", "change_1d", "change_1w", "change_1m", "change_ytd", "change_1y")},
        "vix": {
            "level":    vix["price"],
            "change_1d": vix["change_1d"],
            "regime":   regime,
            "signal":   vix_signal(vix["price"]),
        },
        "market_regime": regime,
        "raw_regime": raw_regime,
        "spread_1w": round(spread, 2) if spread is not None else None,
        "pending_regime": pending,
        "consecutive_count": count,
    }

    with open(JSON_FILE, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    with open(JS_FILE, "w", encoding="utf-8") as f:
        f.write(f"window.MARKET_DATA = {json.dumps(out, indent=2)};\n")

    print(f"\nDone. Regime: {regime.upper()}. {len(errors)} failed."
          + (f" Failed: {errors}" if errors else ""))


if __name__ == "__main__":
    main()
