"""Tests for history/calendar_data.py (Decision #11 / Stocks #44). No network.

Run: python -m unittest history/test_calendar.py   (also discovered in CI)
"""
import datetime as dt
import json
import os
import tempfile
import unittest

from history import calendar_data as cd
from history.db import connect


class CalendarDataTests(unittest.TestCase):
    def test_safe_file_key_avoids_windows_reserved_names(self):
        self.assertEqual(cd.safe_file_key("CON.DE"), "_CON.DE")
        self.assertEqual(cd.safe_file_key("AAPL"), "AAPL")
        self.assertEqual(cd.safe_file_key("BRK-B"), "BRK-B")

    def test_daily_moves_normal_and_split_adjusted(self):
        bars = [
            ("2026-11-02", 100.0),
            ("2026-11-03", 105.0),     # +5.00%
            ("2026-11-04", 10.5),      # 10:1 split, flat -> 0.00%
            ("2026-11-05", 10.71),     # +2.00%
            ("2026-11-06", None),      # gap resets prev_c
            ("2026-11-09", 11.0),      # no prev_c -> skipped
            ("2026-11-10", 10.45),     # -5.00%
        ]
        got = cd.daily_moves(bars, splits={"2026-11-04": 10.0})
        self.assertEqual(got, [
            ("2026-11-03", 5.0),
            ("2026-11-04", 0.0),
            ("2026-11-05", 2.0),
            ("2026-11-10", -5.0),
        ])

    def test_build_and_write_per_stock_files_and_prune(self):
        with tempfile.TemporaryDirectory() as tmp:
            db_path = os.path.join(tmp, "test.sqlite")
            h = connect(sqlite_path=db_path)
            h.ensure_schema()
            h.write(
                "daily_bars",
                ["symbol", "date", "open", "high", "low", "close", "volume", "currency", "run_id"],
                [
                    ("AAPL", "2026-12-01", 200, 202, 199, 200.0, 1000, "USD", "r1"),
                    ("AAPL", "2026-12-02", 200, 205, 199, 204.0, 1000, "USD", "r1"),
                    ("AAPL", "2026-12-03", 204, 205, 200, 201.96, 1000, "USD", "r1"),
                    ("RR.L", "2026-12-01", 500, 505, 495, 500.0, 500, "GBp", "r1"),
                    ("RR.L", "2026-12-02", 500, 515, 500, 510.0, 500, "GBp", "r1"),
                ],
                on_conflict="IGNORE",
            )
            universe = {
                "assets": {
                    "AAPL": {"name": "Apple Inc.", "sector": "Technology", "exchange": "NASDAQ", "yahoo": "AAPL"},
                    "RR.": {"name": "Rolls-Royce", "sector": "Industrials", "exchange": "LSE", "yahoo": "RR.L"},
                    "RR.L": {"name": "Rolls-Royce", "sector": "Industrials", "exchange": "LSE", "yahoo": "RR.L"},
                }
            }
            index_payload, per_stock = cd.build_calendar(h, universe, days=30, today=dt.date(2026, 12, 4))
            tickers = [r[0] for r in index_payload["stocks"]]
            self.assertEqual(tickers, ["AAPL", "RR.L"])
            self.assertEqual(per_stock["AAPL"]["m"], [["2026-12-02", 2.0], ["2026-12-03", -1.0]])
            self.assertEqual(per_stock["RR.L"]["m"], [["2026-12-02", 2.0]])

            out_dir = os.path.join(tmp, "calendar")
            os.makedirs(os.path.join(out_dir, "stocks"), exist_ok=True)
            stale = os.path.join(out_dir, "stocks", "OLD.json")
            with open(stale, "w", encoding="utf-8") as f:
                f.write("{}")

            cd.write_calendar(out_dir, index_payload, per_stock)
            self.assertFalse(os.path.exists(stale))
            with open(os.path.join(out_dir, "index.json"), encoding="utf-8") as f:
                idx = json.load(f)
            self.assertEqual(len(idx["stocks"]), 2)
            with open(os.path.join(out_dir, "stocks", "AAPL.json"), encoding="utf-8") as f:
                aapl = json.load(f)
            self.assertEqual(aapl["m"], [["2026-12-02", 2.0], ["2026-12-03", -1.0]])
            h.db.con.close()


if __name__ == "__main__":
    unittest.main()
