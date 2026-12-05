"""Tests for history/calendar_data.py (Decision #11 / Stocks #44). No network.

Run: python -m unittest history/test_calendar.py   (also discovered in CI)
"""
import datetime as dt
import os
import tempfile
import unittest

from history import calendar_data as cd
from history.db import connect


class CalendarDataTests(unittest.TestCase):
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

    def test_build_calendar_compact_dates_and_dedupe(self):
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
            payload = cd.build_calendar(h, universe, days=30, today=dt.date(2026, 12, 4))
            self.assertEqual(payload["dates"], ["2026-12-02", "2026-12-03"])
            self.assertIn("AAPL", payload["stocks"])
            self.assertIn("RR.L", payload["stocks"])
            self.assertNotIn("RR.", payload["stocks"])
            self.assertEqual(payload["stocks"]["AAPL"]["m"], [[0, 2.0], [1, -1.0]])
            self.assertEqual(payload["stocks"]["RR.L"]["m"], [[0, 2.0]])
            h.db.con.close()


if __name__ == "__main__":
    unittest.main()
