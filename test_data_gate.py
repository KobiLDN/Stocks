"""Tests for data_gate.py (#128): deliberately bad inputs must be caught, normal days must pass."""
import json
import os
import shutil
import tempfile
import unittest
from datetime import date
from unittest import mock

import data_gate as g

TODAY = date(2026, 12, 2)


def row(t, usd, d1=1.0, ex="NYSE", as_of="2026-12-01"):     # #130: moves are numbers
    return {"ticker": t, "price_usd": usd, "change_1d": d1, "exchange": ex, "price_as_of": as_of}


def ctx(**kw):
    c = {"yahoo": {"AZN": "AZN.L", "RR.": "RR.L"}, "crypto": {"BTC"}, "diag": {"priced": ["AAA", "AZN.L", "BBB"]},
         "overrides": {}, "today": TODAY}
    c.update(kw)
    return c


def checks(items):
    return sorted((i["ticker"], i["check"]) for i in items)


class Steps(unittest.TestCase):
    def test_step_kind(self):
        self.assertEqual(g.step_kind(100.0), "unit")
        self.assertEqual(g.step_kind(0.0101), "unit")
        self.assertEqual(g.step_kind(1 / 8), "split")
        self.assertEqual(g.step_kind(10.3), "split")
        self.assertEqual(g.step_kind(0.5), "split2")
        self.assertIsNone(g.step_kind(1.04))
        self.assertIsNone(g.step_kind(0.75))                      # a -25% day is a move, not a split
        self.assertIsNone(g.step_kind(1 / 8, crypto=True))       # coins don't split
        self.assertEqual(g.step_kind(100, crypto=True), "unit")
        self.assertIsNone(g.step_kind(None))

    def test_series_checks(self):
        normal = [100, 101, 99, 102, 103, 101, 104]
        self.assertEqual(g.series_checks(normal), {"newest_jump": None, "recent_jump": None, "flat_days": 0})
        unrecorded_split = [100, 101, 99, 102, 103, 101, 10.2]
        c = g.series_checks(unrecorded_split)
        self.assertIsNotNone(c["newest_jump"])
        self.assertIsNotNone(c["recent_jump"])
        c = g.series_checks(unrecorded_split + [10.4, 10.1])       # a day later: still not smooth
        self.assertIsNone(c["newest_jump"])
        self.assertIsNotNone(c["recent_jump"])
        pence = [1909.0, 1925.0, 1913.0, 19.2]                        # pounds today, pence before
        self.assertIn("x0.01", g.series_checks(pence)["newest_jump"])
        self.assertEqual(g.series_checks([5, 7, 7, 7, 7, 7])["flat_days"], 5)
        self.assertEqual(g.series_checks([float("nan"), 3])["flat_days"], 0)


class CheckFile(unittest.TestCase):
    def test_normal_day_passes(self):
        old = {"stocks": [row("AAA", 100), row("BBB", 50)]}
        new = {"stocks": [row("AAA", 101.5), row("BBB", 49)]}
        hard, soft = g.check_file("group", "sectors/x/prices-data.js", new, old, 2, ctx())
        self.assertEqual(hard, [])
        self.assertEqual(soft, [])

    def test_too_few_rows(self):
        new = {"stocks": [row("AAA", 100)]}
        hard, _ = g.check_file("theme", "AI/prices-data.js", new, None, 10, ctx())
        self.assertEqual(checks(hard), [(None, "rows")])

    def test_pence_pounds_jump(self):
        old = {"stocks": [row("AZN", 160.0, ex="LSE")]}
        new = {"stocks": [row("AZN", 1.61, ex="LSE")]}
        hard, _ = g.check_file("group", "markets/ftse100/prices-data.js", new, old, 1, ctx())
        self.assertEqual(checks(hard), [("AZN", "unit_jump")])

    def test_split_recorded_by_yahoo_passes(self):
        # 8:1 split that Yahoo recorded: its series is smooth (AAA priced, no series step)
        old, new = {"stocks": [row("AAA", 760)]}, {"stocks": [row("AAA", 95)]}
        hard, _ = g.check_file("group", "sectors/x/prices-data.js", new, old, 1, ctx())
        self.assertEqual(hard, [])

    def test_split_not_recorded_fails(self):
        old, new = {"stocks": [row("AAA", 760)]}, {"stocks": [row("AAA", 95)]}
        c = ctx(diag={"priced": ["AAA"], "series": {"AAA": {"recent_jump": "close 760 -> 95", "newest_jump": None}}})
        hard, _ = g.check_file("group", "sectors/x/prices-data.js", new, old, 1, c)
        self.assertEqual(checks(hard), [("AAA", "split_jump")])

    def test_split_without_series_fails(self):
        old, new = {"stocks": [row("ZZZ", 760)]}, {"stocks": [row("ZZZ", 95)]}   # nobody checked ZZZ's series
        hard, _ = g.check_file("theme", "AI/prices-data.js", new, old, 1, ctx())
        self.assertEqual(checks(hard), [("ZZZ", "split_jump")])

    def test_newest_bar_and_currency_fail(self):
        c = ctx(diag={"priced": ["AAA", "AZN.L"], "series": {"AAA": {"recent_jump": "x", "newest_jump": "close 10 -> 100"}},
                      "currency": {"AZN.L": "universe.yaml says GBp, Yahoo says GBP"}})
        new = {"stocks": [row("AAA", 100), row("AZN", 160, ex="LSE")]}
        hard, _ = g.check_file("group", "sectors/x/prices-data.js", new, None, 2, c)
        self.assertEqual(checks(hard), [("AAA", "newest_bar_jump"), ("AZN", "currency")])

    def test_soft_checks(self):
        c = ctx(diag={"priced": ["AAA", "BBB"], "flat": {"BBB": 6}})
        old = {"stocks": [row("AAA", 100), row("BBB", 50), row("CCC", 20)]}
        new = {"stocks": [row("AAA", 60, d1=-40.0), row("BBB", 50, d1=0.0),
                          row("CCC", 10, d1=-50.0, as_of="2026-11-28")]}
        hard, soft = g.check_file("group", "sectors/x/prices-data.js", new, old, 3, c)
        self.assertEqual(hard, [])
        self.assertEqual(checks(soft), [("AAA", "wild_move"), ("BBB", "unchanged"), ("CCC", "behind"),
                                        ("CCC", "split_like_2"), ("CCC", "wild_move")])

    def test_gap_is_soft(self):                       # #137
        c = ctx(diag={"priced": ["AAA"], "gap": {"AAA": "1 of 5 trading days in the last week"}})
        hard, soft = g.check_file("group", "x", {"stocks": [row("AAA", 100)]}, None, 1, c)
        self.assertEqual(hard, [])
        self.assertEqual(checks(soft), [("AAA", "gap")])

    def test_crypto_big_move_is_soft(self):
        old, new = {"stocks": [row("BTC", 90000, ex="Crypto")]}, {"stocks": [row("BTC", 45000, d1=-50.0, ex="Crypto")]}
        hard, soft = g.check_file("theme", "Crypto/prices-data.js", new, old, 1, ctx())
        self.assertEqual(hard, [])
        self.assertEqual(checks(soft), [("BTC", "wild_move")])

    def test_override_turns_hard_into_soft(self):
        old, new = {"stocks": [row("AZN", 160.0)]}, {"stocks": [row("AZN", 1.6)]}
        c = ctx(overrides={"AZN": {"until": "2026-12-05", "reason": "checked by hand"}})
        hard, soft = g.check_file("group", "x", new, old, 1, c)
        self.assertEqual(hard, [])
        self.assertIn(("AZN", "unit_jump"), checks(soft))
        c["overrides"]["AZN"]["until"] = "2026-12-01"                    # expired
        hard, _ = g.check_file("group", "x", new, old, 1, c)
        self.assertEqual(checks(hard), [("AZN", "unit_jump")])

    def test_missing_change_is_not_a_move(self):
        hard, soft = g.check_file("group", "x", {"stocks": [row("AAA", 100, d1=None)]}, None, 1, ctx())
        self.assertEqual((hard, soft), ([], []))


class Run(unittest.TestCase):
    """End to end: a bad group file is put back, a good one is published, the summary says so."""
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.files = {
            "markets/sp500/prices-data.js": ({"group": "sp500", "stocks": [row("AAA", 100), row("BBB", 50)]},
                                             {"group": "sp500", "stocks": [row("AAA", 1.0), row("BBB", 51)]}),
            "sectors/tech/prices-data.js": ({"group": "tech", "stocks": [row("BBB", 50)]},
                                            {"group": "tech", "stocks": [row("BBB", 51)]}),
        }
        self.status = {"groups": {"sp500": {"members": 2}, "tech": {"members": 1}}, "missing": ["CCC"],
                       "diag": {"priced": ["AAA", "BBB"]}}
        for p, (old, new) in self.files.items():
            os.makedirs(os.path.join(self.tmp, os.path.dirname(p)), exist_ok=True)
            with open(os.path.join(self.tmp, p), "w") as f:
                f.write("window.PRICES_DATA = " + json.dumps(new) + ";\n")

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def test_bad_file_kept_good_file_published(self):
        files = [("group", p, []) for p in self.files]
        old = {p: "window.PRICES_DATA = " + json.dumps(o) + ";\n" for p, (o, _) in self.files.items()}

        def read_new(p):
            if p == g.STATUS_PATH:
                return json.dumps(self.status)
            try:
                return open(os.path.join(self.tmp, p)).read()
            except OSError:
                return None
        with mock.patch.object(g, "ROOT", self.tmp), mock.patch.object(g, "price_files", lambda: files), \
             mock.patch.object(g, "context", lambda status, today: ctx(diag=status["diag"])):
            gate = g.run(read_new=read_new, read_old=old.get, today=TODAY)
        self.assertFalse(gate["ok"])
        self.assertEqual(gate["kept_files"], ["markets/sp500/prices-data.js"])
        self.assertEqual(checks(gate["hard"]), [("AAA", "unit_jump")])
        self.assertIn(("CCC", "kept_row"), checks(gate["soft"]))
        self.assertEqual(open(os.path.join(self.tmp, "markets/sp500/prices-data.js")).read(),
                         old["markets/sp500/prices-data.js"])                     # put back
        self.assertIn('"price_usd": 51', open(os.path.join(self.tmp, "sectors/tech/prices-data.js")).read())
        self.assertTrue(any("HARD unit_jump" in line for line in g.summary_lines(gate)))

    def test_price_files_lists_companions(self):
        pf = {path: companions for _, path, companions in g.price_files()}
        self.assertEqual(pf["All/all-data.js"], ["All/tape-data.js", "All/news-data.js"])
        for t in g.THEMES:
            self.assertEqual(pf[f"{t}/prices-data.js"], [f"{t}/prices.json", f"{t}/news-data.js"])
        group_paths = [p for p in pf if p.startswith(("markets/", "sectors/"))]
        self.assertTrue(group_paths)
        for p in group_paths:
            folder = p.rsplit("/", 1)[0]
            self.assertEqual(pf[p], [f"{folder}/news-data.js"])

    def test_all_and_group_companions_restored_together(self):
        # Set up All/all-data.js with a hard failure plus its companions, and a failing group + its news-data.js
        old_files = {
            "All/all-data.js": "window.ALL_DATA = " + json.dumps({"stocks": [row("AAA", 100), row("BBB", 50)]}) + ";\n",
            "All/tape-data.js": "window.TAPE_DATA = {\"stocks\":[{\"ticker\":\"AAA\",\"price_usd\":100}]};\n",
            "All/news-data.js": "window.NEWS_DATA = {\"updated\":\"old\",\"stocks\":[]};\n",
            "markets/sp500/prices-data.js": "window.PRICES_DATA = " + json.dumps({"group": "sp500", "stocks": [row("AAA", 100), row("BBB", 50)]}) + ";\n",
            "markets/sp500/news-data.js": "window.NEWS_DATA = {\"updated\":\"old-sp500\",\"stocks\":[]};\n",
        }
        new_files = {
            "All/all-data.js": "window.ALL_DATA = " + json.dumps({"stocks": [row("AAA", 1.0), row("BBB", 51)]}) + ";\n",
            "All/tape-data.js": "window.TAPE_DATA = {\"stocks\":[{\"ticker\":\"AAA\",\"price_usd\":1.0}]};\n",
            "All/news-data.js": "window.NEWS_DATA = {\"updated\":\"new-bad\",\"stocks\":[]};\n",
            "markets/sp500/prices-data.js": "window.PRICES_DATA = " + json.dumps({"group": "sp500", "stocks": [row("AAA", 1.0), row("BBB", 51)]}) + ";\n",
            "markets/sp500/news-data.js": "window.NEWS_DATA = {\"updated\":\"new-bad-sp500\",\"stocks\":[]};\n",
        }
        for p, text in new_files.items():
            os.makedirs(os.path.join(self.tmp, os.path.dirname(p)), exist_ok=True)
            with open(os.path.join(self.tmp, p), "w", encoding="utf-8") as f:
                f.write(text)
        files = [
            ("group", "markets/sp500/prices-data.js", ["markets/sp500/news-data.js"]),
            ("all", "All/all-data.js", ["All/tape-data.js", "All/news-data.js"]),
        ]

        def read_new(p):
            if p == g.STATUS_PATH:
                return json.dumps(self.status)
            try:
                with open(os.path.join(self.tmp, p), encoding="utf-8") as f:
                    return f.read()
            except OSError:
                return None

        with mock.patch.object(g, "ROOT", self.tmp), mock.patch.object(g, "price_files", lambda: files), \
             mock.patch.object(g, "context", lambda status, today: ctx(diag=status["diag"])):
            gate = g.run(read_new=read_new, read_old=old_files.get, today=TODAY)

        self.assertFalse(gate["ok"])
        self.assertEqual(sorted(gate["kept_files"]), ["All/all-data.js", "markets/sp500/prices-data.js"])
        for p, expected in old_files.items():
            with open(os.path.join(self.tmp, p), encoding="utf-8") as f:
                self.assertEqual(f.read(), expected, f"{p} was not restored")


if __name__ == "__main__":
    unittest.main()
