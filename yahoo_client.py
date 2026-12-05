"""One shared Yahoo Finance connection for the whole Stocks repo (Decision #10).

Every script that needs Yahoo data calls this module instead of importing `yfinance`
directly:
  - update_group_prices.py  (FX, batched 1Y daily bars, single-ticker fallback, fundamentals, news)
  - update_market.py        (SPY / QQQ / ^VIX daily bars)
  - Crypto/Crypto_update_prices.py  (GBPUSD=X rate, crypto headlines)
  - history/bars.py         (daily OHLCV + splits/dividends for D1 history)
  - universe_classify.py    (sector/industry/currency metadata)

`yfinance` is imported lazily inside `_yf()` so unit tests and CI lint runs work
without installing `yfinance`. A guardrail test in `test_yahoo_client.py` ensures
no other module in the repo imports `yfinance` directly.
"""
import contextlib
import io
import random
import time


def _yf():
    import yfinance as yf
    return yf


def df_to_bars(df, prefer_adj=True):
    """DataFrame -> [(date, high, low, close, volume)] oldest first.
    When prefer_adj=True (equities), close = Adj Close when present and not NaN,
    else Close (SanDisk 20 Nov 2026 bar). When prefer_adj=False (macro indices),
    close = Close and volume defaults to 0."""
    out = []
    for ts, r in df.iterrows():
        if prefer_adj:
            adj = r.get("Adj Close")
            close = adj if adj is not None and adj == adj else r["Close"]
            out.append((ts.date(), r["High"], r["Low"], close, r["Volume"]))
        else:
            out.append((ts.date(), float(r["High"]), float(r["Low"]),
                        float(r["Close"]), float(r["Volume"] or 0)))
    return out


def fx_rates(currencies, period="10d"):
    """{currency: units per GBP} via GBP<CCY>=X daily closes."""
    yf = _yf()
    fx = {}
    pairs = [f"GBP{c}=X" for c in currencies]
    df = yf.download(pairs, period=period, progress=False, auto_adjust=False)["Close"]
    for c in currencies:
        col = df.get(f"GBP{c}=X")
        if col is not None and col.dropna().size:
            fx[c] = float(col.dropna().iloc[-1])
    return fx


def last_price(symbol):
    """Live quote last price via Ticker.fast_info, or None if unavailable."""
    yf = _yf()
    fi = yf.Ticker(symbol).fast_info
    val = fi["last_price"] if hasattr(fi, "__getitem__") else getattr(fi, "last_price", None)
    return float(val) if val is not None else None


def download_daily_batch(symbols, start, retries=4, prefer_adj=True):
    """Download 1d bars for a batch of Yahoo symbols from `start` (ISO date string).
    Retries failed batch downloads with jittered exponential backoff.
    Returns {symbol: [(date, high, low, close, volume)]} for symbols present in the batch."""
    yf = _yf()
    df = None
    for attempt in range(retries):
        try:
            df = yf.download(symbols, start=start, interval="1d", group_by="ticker",
                             auto_adjust=False, progress=False, threads=True)
            break
        except Exception as e:
            print(f"  yahoo batch ({len(symbols)} symbols): {str(e)[:80]} — retrying")
            time.sleep(2 ** attempt + random.random())
    if df is None:
        return {}
    out = {}
    for y in symbols:
        try:
            sub = df[y] if len(symbols) > 1 else df
            out[y] = df_to_bars(sub, prefer_adj=prefer_adj)
        except KeyError:
            continue
    return out


def daily_bars(symbol, start, end=None, prefer_adj=False, quiet=False):
    """Single-symbol daily bars [(date, high, low, close, volume)] from `start`."""
    yf = _yf()
    tk = yf.Ticker(symbol)
    kw = {"start": start, "auto_adjust": False}
    if end is not None:
        kw["end"] = end
    if quiet:
        with contextlib.redirect_stderr(io.StringIO()):
            hist = tk.history(**kw)
    else:
        hist = tk.history(**kw)
    return df_to_bars(hist, prefer_adj=prefer_adj)


def daily_bars_with_last(symbol, start, prefer_adj=True):
    """Single-symbol daily bars plus live fast_info.last_price (for filling an empty newest close)."""
    yf = _yf()
    tk = yf.Ticker(symbol)
    bars = df_to_bars(tk.history(start=start, auto_adjust=False), prefer_adj=prefer_adj)
    lp = getattr(tk.fast_info, "last_price", None)
    return bars, lp


def daily_bars_with_actions(symbol, start, end):
    """Returns (rows, currency) for history/bars.py:
    rows = [(YYYY-MM-DD, Open, High, Low, Close, Volume, Stock Splits, Dividends)]."""
    yf = _yf()
    t = yf.Ticker(symbol)
    start_s = start.isoformat() if hasattr(start, "isoformat") else str(start)
    end_s = end.isoformat() if hasattr(end, "isoformat") else str(end)
    df = t.history(start=start_s, end=end_s, interval="1d", auto_adjust=False, actions=True)
    meta = getattr(t, "history_metadata", None) or {}
    rows = []
    for idx, r in df.iterrows():
        rows.append((idx.strftime("%Y-%m-%d"), r.get("Open"), r.get("High"), r.get("Low"), r.get("Close"),
                     r.get("Volume"), r.get("Stock Splits"), r.get("Dividends")))
    return rows, meta.get("currency")


def ticker_info(symbol, retries=1, base_delay=1.5, log_failure=False):
    """Ticker.info dict with optional jittered exponential backoff on errors/429s."""
    yf = _yf()
    for attempt in range(retries):
        try:
            return yf.Ticker(symbol).info or {}
        except Exception as e:
            if attempt == retries - 1:
                if log_failure:
                    print(f"  yahoo {symbol}: {str(e)[:80]}")
                return {}
            time.sleep(base_delay * (2 ** attempt) + random.random())
    return {}


def ticker_news(symbol):
    """Raw list of headline dicts from Ticker.news (empty list if none)."""
    yf = _yf()
    return yf.Ticker(symbol).news or []
