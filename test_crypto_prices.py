"""Tests for Crypto/Crypto_update_prices.py: true 1-year return from CoinGecko
365-day history (I3), distinct from YTD, and None when history is missing or
shorter than a year. No network.

Run: python -m unittest test_crypto_prices.py   (also run in CI)
"""
import importlib.util
import json
import os
import tempfile
import unittest

ROOT = os.path.dirname(os.path.abspath(__file__))


def _load_crypto_module():
    path = os.path.join(ROOT, "Crypto", "Crypto_update_prices.py")
    spec = importlib.util.spec_from_file_location("crypto_update_prices", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


cup = _load_crypto_module()


class CryptoOneYearReturn(unittest.TestCase):
    def test_ref_price_1y_full_year_history(self):
        from_ts = 1_700_000_000
        # Earliest point 12 hours after from_ts (normal daily CoinGecko granularity)
        prices = [
            [(from_ts + 43200) * 1000, 100.0],
            [(from_ts + 86400 * 180) * 1000, 140.0],
            [(from_ts + 86400 * 365) * 1000, 150.0],
        ]
        self.assertEqual(cup.ref_price_1y(prices, from_ts), 100.0)

    def test_ref_price_1y_unsorted_points(self):
        from_ts = 1_700_000_000
        prices = [
            [(from_ts + 86400 * 365) * 1000, 150.0],
            [(from_ts + 86400 * 2) * 1000, 80.0],
        ]
        self.assertEqual(cup.ref_price_1y(prices, from_ts), 80.0)

    def test_ref_price_1y_listing_under_one_year_is_none(self):
        from_ts = 1_700_000_000
        # Coin listed 6 months ago: earliest point is ~180 days after from_ts
        prices = [
            [(from_ts + 86400 * 180) * 1000, 10.0],
            [(from_ts + 86400 * 365) * 1000, 25.0],
        ]
        self.assertIsNone(cup.ref_price_1y(prices, from_ts))

    def test_ref_price_1y_empty_or_invalid_is_none(self):
        from_ts = 1_700_000_000
        self.assertIsNone(cup.ref_price_1y([], from_ts))
        self.assertIsNone(cup.ref_price_1y([[from_ts * 1000, 50.0]], from_ts))
        self.assertIsNone(cup.ref_price_1y([[from_ts * 1000, 0], [(from_ts + 86400) * 1000, 10.0]], from_ts))

    def test_compute_return_1yr_distinct_from_ytd_and_handles_missing(self):
        orig_ids = cup.COINGECKO_IDS
        try:
            cup.COINGECKO_IDS = {"BTC": "bitcoin", "NEW": "new-coin", "ERR": "err-coin"}
            ref_1y = {"BTC": 50_000.0, "NEW": None}
            current = {"BTC": 80_000.0, "NEW": 2.0, "ERR": 5.0}
            got = cup.compute_return_1yr(ref_1y, current)
            self.assertEqual(got["BTC"], 60)
            self.assertIsNone(got["NEW"])
            self.assertIsNone(got["ERR"])
        finally:
            cup.COINGECKO_IDS = orig_ids

    def test_write_json_uses_return_1yr_not_change_ytd(self):
        orig_stocks = cup.STOCKS
        orig_json, orig_js, orig_news = cup.JSON_FILE, cup.JS_FILE, cup.NEWS_JS_FILE
        try:
            with tempfile.TemporaryDirectory() as tmp:
                cup.STOCKS = {
                    "BTC": ("BTC", "BTC-USD", "Layer 1", "CRYPTO", "Bitcoin"),
                    "NEW": ("NEW", "NEW-USD", "DeFi", "CRYPTO", "NewCoin"),
                }
                cup.JSON_FILE = os.path.join(tmp, "prices.json")
                cup.JS_FILE = os.path.join(tmp, "prices-data.js")
                cup.NEWS_JS_FILE = os.path.join(tmp, "news-data.js")
                results = {
                    "BTC": {
                        "price_usd": 80_000.0, "price_gbp": 64_000.0,
                        "change_1d": 1.5, "change_1w": 4.2, "change_1m": -3.1,
                        "change_ytd": -12.34, "return_1yr": 60,
                        "low_gbp": 40_000.0, "low_usd": 50_000.0,
                        "high_gbp": 72_000.0, "high_usd": 90_000.0,
                        "bar_pct": 60, "market_cap": 1.5e12,
                    },
                    "NEW": {
                        "price_usd": 2.0, "price_gbp": 1.6,
                        "change_1d": 0.5, "change_1w": 1.0, "change_1m": 2.0,
                        "change_ytd": 45.67, "return_1yr": None,
                        "low_gbp": 0.8, "low_usd": 1.0,
                        "high_gbp": 2.4, "high_usd": 3.0,
                        "bar_pct": 50, "market_cap": 1e8,
                    },
                }
                cup.write_json(results, 1.25, "2026-12-04 20:00")
                with open(cup.JSON_FILE, encoding="utf-8") as f:
                    data = json.load(f)
                by_t = {s["ticker"]: s for s in data["stocks"]}
                self.assertEqual(by_t["BTC"]["change_ytd"], -12.34)
                self.assertEqual(by_t["BTC"]["return_1yr"], 60)
                self.assertEqual(by_t["NEW"]["change_ytd"], 45.67)
                self.assertIsNone(by_t["NEW"]["return_1yr"])
        finally:
            cup.STOCKS = orig_stocks
            cup.JSON_FILE, cup.JS_FILE, cup.NEWS_JS_FILE = orig_json, orig_js, orig_news


if __name__ == "__main__":
    unittest.main()
