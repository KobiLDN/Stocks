"""Tests for yahoo_client.py (Decision #10): one shared Yahoo Finance connection
across the entire repo. No network; yfinance is mocked.

Run: python -m unittest test_yahoo_client.py   (also run in CI)
"""
import ast
import datetime as dt
import os
import unittest
from unittest import mock

import yahoo_client as yc

ROOT = os.path.dirname(os.path.abspath(__file__))


class _FakeCol:
    def __init__(self, vals):
        self._vals = [v for v in vals if v is not None and v == v]
        self.size = len(self._vals)

    def dropna(self):
        return self

    @property
    def iloc(self):
        return self._vals


class _FakeDF:
    def __init__(self, rows):
        # rows: list of (datetime, dict)
        self._rows = rows

    def iterrows(self):
        return iter(self._rows)


class _FakeMultiDF:
    def __init__(self, mapping):
        self._m = mapping

    def __getitem__(self, key):
        return self._m[key]


class YahooClientTests(unittest.TestCase):
    def test_df_to_bars_prefers_adj_close_with_nan_fallback(self):
        d1 = dt.datetime(2026, 11, 19)
        d2 = dt.datetime(2026, 11, 20)
        df = _FakeDF([
            (d1, {"High": 105.0, "Low": 95.0, "Close": 100.0, "Adj Close": 99.5, "Volume": 1000}),
            (d2, {"High": 110.0, "Low": 98.0, "Close": 104.0, "Adj Close": float("nan"), "Volume": 2000}),
        ])
        got = yc.df_to_bars(df, prefer_adj=True)
        self.assertEqual(got, [
            (dt.date(2026, 11, 19), 105.0, 95.0, 99.5, 1000),
            (dt.date(2026, 11, 20), 110.0, 98.0, 104.0, 2000),
        ])

    def test_df_to_bars_raw_close_for_indices(self):
        d1 = dt.datetime(2026, 12, 4)
        df = _FakeDF([
            (d1, {"High": 20.5, "Low": 18.0, "Close": 19.2, "Adj Close": 99.0, "Volume": None}),
        ])
        got = yc.df_to_bars(df, prefer_adj=False)
        self.assertEqual(got, [(dt.date(2026, 12, 4), 20.5, 18.0, 19.2, 0.0)])

    def test_fx_rates(self):
        fake_yf = mock.Mock()
        fake_yf.download.return_value = {
            "Close": {
                "GBPUSD=X": _FakeCol([1.24, 1.25]),
                "GBPEUR=X": _FakeCol([]),
            }
        }
        with mock.patch.object(yc, "_yf", return_value=fake_yf):
            got = yc.fx_rates(["USD", "EUR", "JPY"])
        self.assertEqual(got, {"USD": 1.25})

    def test_last_price(self):
        fake_yf = mock.Mock()
        fake_yf.Ticker.return_value.fast_info = {"last_price": 1.265}
        with mock.patch.object(yc, "_yf", return_value=fake_yf):
            self.assertEqual(yc.last_price("GBPUSD=X"), 1.265)

    def test_download_daily_batch_retries_and_unpacks(self):
        d1 = dt.datetime(2026, 12, 4)
        row_a = _FakeDF([(d1, {"High": 10.0, "Low": 9.0, "Close": 9.5, "Adj Close": 9.5, "Volume": 100})])
        fake_yf = mock.Mock()
        fake_yf.download.side_effect = [RuntimeError("429"), _FakeMultiDF({"AAA": row_a})]
        with mock.patch.object(yc, "_yf", return_value=fake_yf), mock.patch.object(yc.time, "sleep"):
            got = yc.download_daily_batch(["AAA", "BBB"], "2025-11-01", retries=3)
        self.assertEqual(list(got.keys()), ["AAA"])
        self.assertEqual(got["AAA"], [(dt.date(2026, 12, 4), 10.0, 9.0, 9.5, 100)])
        self.assertEqual(fake_yf.download.call_count, 2)

    def test_daily_bars_with_last_and_actions(self):
        d1 = dt.datetime(2026, 12, 4)
        fake_tk = mock.Mock()
        fake_tk.history.return_value = _FakeDF([
            (d1, {"Open": 9.1, "High": 10.0, "Low": 9.0, "Close": 9.5, "Adj Close": 9.5,
                  "Volume": 100, "Stock Splits": 0.0, "Dividends": 0.25}),
        ])
        fake_tk.fast_info = mock.Mock(last_price=9.6)
        fake_tk.history_metadata = {"currency": "USD"}
        fake_yf = mock.Mock()
        fake_yf.Ticker.return_value = fake_tk
        with mock.patch.object(yc, "_yf", return_value=fake_yf):
            bars, lp = yc.daily_bars_with_last("AAA", "2025-11-01")
            rows, ccy = yc.daily_bars_with_actions("AAA", dt.date(2026, 12, 1), dt.date(2026, 12, 5))
            idx_bars = yc.daily_bars("^VIX", "2025-11-01", prefer_adj=False, quiet=True)
        self.assertEqual(lp, 9.6)
        self.assertEqual(len(bars), 1)
        self.assertEqual(ccy, "USD")
        self.assertEqual(rows, [("2026-12-04", 9.1, 10.0, 9.0, 9.5, 100, 0.0, 0.25)])
        self.assertEqual(idx_bars, [(dt.date(2026, 12, 4), 10.0, 9.0, 9.5, 100.0)])

    def test_ticker_info_retries_and_news(self):
        fake_tk = mock.Mock()
        type(fake_tk).info = mock.PropertyMock(side_effect=[RuntimeError("429"), {"sector": "Technology"}])
        fake_tk.news = [{"title": "Headline"}]
        fake_yf = mock.Mock()
        fake_yf.Ticker.return_value = fake_tk
        with mock.patch.object(yc, "_yf", return_value=fake_yf), mock.patch.object(yc.time, "sleep"):
            self.assertEqual(yc.ticker_info("AAPL", retries=3, base_delay=0.1), {"sector": "Technology"})
            self.assertEqual(yc.ticker_news("AAPL"), [{"title": "Headline"}])

    def test_only_yahoo_client_imports_yfinance(self):
        """Guardrail (Decision #10): yahoo_client.py is the ONLY module in the repo that imports yfinance."""
        offenders = []
        for dirpath, dirnames, filenames in os.walk(ROOT):
            dirnames[:] = [d for d in dirnames if d not in (".git", ".venv", "__pycache__", "exports", "node_modules")]
            for fn in filenames:
                if not fn.endswith(".py"):
                    continue
                full = os.path.join(dirpath, fn)
                rel = os.path.relpath(full, ROOT).replace(os.sep, "/")
                if rel == "yahoo_client.py":
                    continue
                with open(full, encoding="utf-8") as f:
                    tree = ast.parse(f.read(), filename=rel)
                for node in ast.walk(tree):
                    if isinstance(node, ast.Import) and any(a.name == "yfinance" or a.name.startswith("yfinance.") for a in node.names):
                        offenders.append(rel)
                        break
                    if isinstance(node, ast.ImportFrom) and node.module and (node.module == "yfinance" or node.module.startswith("yfinance.")):
                        offenders.append(rel)
                        break
        self.assertEqual(offenders, [], f"Direct yfinance imports outside yahoo_client.py: {offenders}")


if __name__ == "__main__":
    unittest.main()
