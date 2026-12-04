"""One set of price-move definitions for every stock, ETF and index on the site (#129).

Used by update_group_prices.py (every market/sector group and the AI and Defence pages) and
update_market.py (SPY, QQQ, VIX). Crypto is the one exception: its moves come from CoinMarketCap.

From daily bars (oldest first; the newest bar can be today's, still trading):
  price      the newest close
  1D         vs the close before it
  1W         vs the last close on or before 7 calendar days before the newest bar
  1M         vs the last close on or before 30 calendar days before the newest bar
  YTD        vs the last close of the previous calendar year
  1Y         vs the last close on or before 365 calendar days before the newest bar
  52W range  the highest daily high and lowest daily low of the bars in those 365 days
A move whose reference close is missing (a listing too new, a gap in the data) is None:
unknown, never 0. Prices are in the instrument's own currency.

The written-down version, for people, is in AGENTS.md ("Price moves: one definition").
"""
from datetime import timedelta

HISTORY_DAYS = 400          # download this much: 1Y needs a close from 365 days back, YTD last December's


def _num(x):
    return x is not None and x == x


def close_on_or_before(bars, day):
    """The last close dated on or before `day`, or None. bars: [(date, high, low, close, volume)]."""
    b = bar_on_or_before(bars, day)
    return b[3] if b else None


def bar_on_or_before(bars, day):
    ref = None
    for b in bars:
        if b[0] > day:
            break
        ref = b
    return ref


def reference_dates(bars):
    """The date of the reference close each move in moves() compares with (ISO text, or None when
    there is none). A gap in the data shows up as a reference older than other stocks' (#137)."""
    bars = [b for b in bars if _num(b[3])]
    if len(bars) < 2:
        return {}
    last_date = bars[-1][0]
    refs = {"1d": bars[-2],
            "1w": bar_on_or_before(bars, last_date - timedelta(days=7)),
            "1m": bar_on_or_before(bars, last_date - timedelta(days=30)),
            "ytd": bar_on_or_before(bars, last_date.replace(month=1, day=1) - timedelta(days=1)),
            "1y": bar_on_or_before(bars, last_date - timedelta(days=365))}
    return {k: (b[0].isoformat() if b else None) for k, b in refs.items()}


def pct(last, ref, digits=2):
    if not ref or not _num(ref) or not _num(last):
        return None
    return round((last - ref) / ref * 100, digits)


def moves(bars):
    """bars: [(date, high, low, close, volume)] oldest first, any empty days already dropped.
    Returns the moves defined above (floats or None), or None with fewer than 2 bars."""
    bars = [b for b in bars if _num(b[3])]
    if len(bars) < 2:
        return None
    last_date, last = bars[-1][0], bars[-1][3]
    year_start = last_date.replace(month=1, day=1)
    year_ago = last_date - timedelta(days=365)
    in_year = [b for b in bars if b[0] > year_ago]
    highs = [b[1] for b in in_year if _num(b[1])]
    lows = [b[2] for b in in_year if _num(b[2])]
    return {
        "price": last,
        "price_as_of": last_date.isoformat(),
        "change_1d": pct(last, bars[-2][3]),
        "change_1w": pct(last, close_on_or_before(bars, last_date - timedelta(days=7))),
        "change_1m": pct(last, close_on_or_before(bars, last_date - timedelta(days=30))),
        "change_ytd": pct(last, close_on_or_before(bars, year_start - timedelta(days=1))),
        "change_1y": pct(last, close_on_or_before(bars, year_ago)),
        "high_52w": max(highs) if highs else None,
        "low_52w": min(lows) if lows else None,
    }


def as_number(v):
    """A data-file value as a float, or None. Since #130 the files hold numbers (1.23 for +1.23%), so
    nothing parses text any more; anything that isn't a number (None, a stray string) counts as unknown."""
    if isinstance(v, bool) or not isinstance(v, (int, float)) or v != v:
        return None
    return float(v)


def pct_text(v, digits=2, suffix=""):
    """A move as the text people (and the AI prompts) read: 1.234 -> '+1.23%' (+ suffix, e.g. '*' for a
    speculative stock's 1-year return); unknown -> None."""
    v = as_number(v)
    return None if v is None else f"{v:+.{digits}f}%{suffix}"
