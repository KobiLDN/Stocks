"""price_stats.py (#129): the one definition of 1D, 1W, 1M, YTD, 1Y and the 52-week range."""
import unittest
from datetime import date, timedelta

import price_stats as ps


def daily(start, closes):
    """Bars on weekdays from `start`: (date, high, low, close, volume)."""
    out, d = [], start
    for c in closes:
        while d.weekday() >= 5:
            d += timedelta(days=1)
        out.append((d, c + 1, c - 1, c, 100))
        d += timedelta(days=1)
    return out


class Moves(unittest.TestCase):
    def setUp(self):
        # 2025-11-03 .. 2026-12-02 on weekdays, close = 100 + index
        self.bars = daily(date(2025, 11, 3), [100 + i for i in range(283)])
        self.by_date = {b[0]: b[3] for b in self.bars}
        self.last_date, self.last = self.bars[-1][0], self.bars[-1][3]

    def ref(self, day):
        return max((d for d in self.by_date if d <= day))

    def test_each_move_uses_its_reference_close(self):
        m = ps.moves(self.bars)
        self.assertEqual(m["price"], self.last)
        self.assertEqual(m["price_as_of"], self.last_date.isoformat())
        for key, day in [("change_1w", self.last_date - timedelta(days=7)),
                         ("change_1m", self.last_date - timedelta(days=30)),
                         ("change_ytd", date(self.last_date.year - 1, 12, 31)),
                         ("change_1y", self.last_date - timedelta(days=365))]:
            r = self.by_date[self.ref(day)]
            self.assertEqual(m[key], round((self.last - r) / r * 100, 2), key)
        self.assertEqual(m["change_1d"], round((self.last - self.bars[-2][3]) / self.bars[-2][3] * 100, 2))

    def test_52w_range_is_the_last_365_days_only(self):
        m = ps.moves(self.bars)
        inside = [b for b in self.bars if b[0] > self.last_date - timedelta(days=365)]
        self.assertEqual(m["high_52w"], max(b[1] for b in inside))
        self.assertEqual(m["low_52w"], min(b[2] for b in inside))
        self.assertGreater(m["low_52w"], self.bars[0][2])        # the oldest bars are outside the window

    def test_missing_reference_is_none_not_zero(self):
        new_listing = daily(date(2026, 11, 20), [10, 11, 12, 13, 14, 15, 16, 17, 18])
        m = ps.moves(new_listing)
        self.assertIsNone(m["change_1m"])
        self.assertIsNone(m["change_ytd"])
        self.assertIsNone(m["change_1y"])
        self.assertIsNotNone(m["change_1w"])
        self.assertIsNone(ps.moves(new_listing[:1]))

    def test_ytd_in_early_january(self):
        b = daily(date(2025, 12, 29), [100, 101, 103]) + daily(date(2026, 1, 2), [110])   # 29, 30, 31 Dec
        self.assertEqual(ps.moves(b)["change_ytd"], round((110 - 103) / 103 * 100, 2))   # vs 31 Dec


if __name__ == "__main__":
    unittest.main()
