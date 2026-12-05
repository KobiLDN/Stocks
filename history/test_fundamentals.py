"""Tests for history/fundamentals.py (#87): quarters from EDGAR facts, versions, and no look-ahead.

    python -m unittest history.test_fundamentals
"""
import datetime as dt
import os
import tempfile
import unittest
from unittest import mock

from history import db
from history import fundamentals as f


def fact(val, start, end, filed, form="10-Q", fy=2024, fp="Q1", accn=None):
    out = {"val": val, "end": end, "filed": filed, "form": form, "fy": fy, "fp": fp,
           "accn": accn or f"0000-{filed}"}
    if start:
        out["start"] = start
    return out


def company():
    """A made-up calendar-year company, 2024, as EDGAR's companyfacts would show it."""
    eps = [
        fact(1.0, "2024-01-01", "2024-03-31", "2024-04-30"),
        fact(1.1, "2024-04-01", "2024-06-30", "2024-07-30", fp="Q2"),
        fact(2.1, "2024-01-01", "2024-06-30", "2024-07-30", fp="Q2"),            # 6 months to date: ignored
        fact(1.2, "2024-07-01", "2024-09-30", "2024-10-30", fp="Q3"),
        fact(4.8, "2024-01-01", "2024-12-31", "2025-02-15", form="10-K", fp="FY"),   # full year -> Q4 = 1.5
        fact(1.3, "2025-01-01", "2025-03-31", "2025-04-30", fy=2025),
        fact(0.9, "2024-01-01", "2024-03-31", "2025-04-30", fy=2025),              # Q1 2024 restated
    ]
    revenue_old = [fact(100.0, "2024-01-01", "2024-03-31", "2024-04-30"),
                   fact(110.0, "2024-04-01", "2024-06-30", "2024-07-30", fp="Q2")]
    revenue_new = [fact(999.0, "2024-04-01", "2024-06-30", "2024-07-30", fp="Q2"),   # older tag wins for Q2
                   fact(120.0, "2024-07-01", "2024-09-30", "2024-10-30", fp="Q3")]
    assets = [fact(1000.0, None, "2024-03-31", "2024-04-30")]
    equity = [fact(400.0, None, "2024-03-31", "2024-04-30")]
    return {"cik": 1, "facts": {"us-gaap": {
        "EarningsPerShareDiluted": {"units": {"USD/shares": eps}},
        "Revenues": {"units": {"USD": revenue_old}},
        "RevenueFromContractWithCustomerExcludingAssessedTax": {"units": {"USD": revenue_new}},
        "Assets": {"units": {"USD": assets}},
        "StockholdersEquity": {"units": {"USD": equity}},
        "NetIncomeLoss": {"units": {"USD": [fact(5.0, "2024-01-01", "2024-03-31", "2024-04-30", form="8-K")]}},
    }}}


def as_dicts(rows):
    return [dict(zip(f.COLUMNS, r)) for r in rows]


def by_key(rows):
    return {(r["fiscal_period_end"], r["version"]): r for r in as_dicts(rows)}


class Versions(unittest.TestCase):
    def setUp(self):
        self.rows = f.versions("ACME", company(), "2026-12-03T00:00:00Z", "run-1")
        self.k = by_key(self.rows)

    def test_first_report_and_restatement(self):
        v1, v2 = self.k[("2024-03-31", 1)], self.k[("2024-03-31", 2)]
        self.assertEqual((v1["report_date"], v1["eps_diluted"]), ("2024-04-30", 1.0))
        self.assertEqual((v2["report_date"], v2["eps_diluted"]), ("2025-04-30", 0.9))
        self.assertEqual(v2["revenue"], 100.0)                  # unchanged fields carry over to the new version
        self.assertNotIn(("2024-03-31", 3), self.k)

    def test_q4_from_full_year(self):
        q4 = self.k[("2024-12-31", 1)]
        self.assertAlmostEqual(q4["eps_diluted"], 1.5)
        self.assertEqual((q4["report_date"], q4["fiscal_period"]), ("2025-02-15", "Q4"))
        self.assertIn("eps_diluted", q4["derived"])

    def test_q4_needs_all_three_quarters_public_first(self):
        data = company()
        eps = data["facts"]["us-gaap"]["EarningsPerShareDiluted"]["units"]["USD/shares"]
        eps[3]["filed"] = "2025-03-01"                              # Q3 filed after the 10-K
        rows = by_key(f.versions("ACME", data, "x"))
        self.assertNotIn(("2024-12-31", 1), rows)

    def test_year_to_date_figures_ignored(self):
        self.assertAlmostEqual(self.k[("2024-06-30", 1)]["eps_diluted"], 1.1)
        self.assertEqual(len([k for k in self.k if k[0] == "2024-06-30"]), 1)

    def test_revenue_tag_switch(self):
        self.assertEqual(self.k[("2024-06-30", 1)]["revenue"], 110.0)
        self.assertEqual(self.k[("2024-09-30", 1)]["revenue"], 120.0)

    def test_liabilities_worked_out(self):
        q1 = self.k[("2024-03-31", 1)]
        self.assertEqual(q1["total_liabilities"], 600.0)
        self.assertIn("total_liabilities", q1["derived"])

    def test_only_10q_10k_filings(self):
        self.assertIsNone(self.k[("2024-03-31", 1)]["net_income"])     # only in an 8-K here

    def test_same_input_same_rows(self):
        again = f.versions("ACME", company(), "2026-12-03T00:00:00Z", "run-1")
        self.assertEqual(self.rows, again)

    def test_no_facts(self):
        self.assertEqual(f.versions("ACME", {"facts": {"ifrs-full": {}}}, "x"), [])


class PointInTime(unittest.TestCase):
    """The rule from #87: nothing reaches a backtest before its report_date."""
    def setUp(self):
        self.rows = as_dicts(f.versions("ACME", company(), "x"))

    def test_as_of(self):
        self.assertEqual(f.as_of(self.rows, "2024-04-29"), [])
        seen = f.as_of(self.rows, "2024-04-30")
        self.assertEqual([(r["fiscal_period_end"], r["eps_diluted"]) for r in seen], [("2024-03-31", 1.0)])
        ends = [r["fiscal_period_end"] for r in f.as_of(self.rows, "2025-02-14")]
        self.assertNotIn("2024-12-31", ends)                        # Q4 not public until the 10-K
        q1 = f.as_of(self.rows, "2025-05-01")[0]
        self.assertEqual((q1["version"], q1["eps_diluted"]), (2, 0.9))   # the restatement, once filed

    def test_never_returns_a_future_row(self):
        day = dt.date(2024, 1, 1)
        while day <= dt.date(2025, 6, 30):
            for r in f.as_of(self.rows, day):
                self.assertLessEqual(r["report_date"], day.isoformat())
                newer = [x for x in self.rows if x["fiscal_period_end"] == r["fiscal_period_end"]
                         and x["version"] > r["version"] and x["report_date"] <= day.isoformat()]
                self.assertEqual(newer, [])                          # and it is the latest one public
            day += dt.timedelta(days=1)

    def test_load_as_of_from_database(self):
        tmp = tempfile.mkdtemp()
        h = db.connect(sqlite_path=os.path.join(tmp, "h.sqlite"))
        h.ensure_schema()
        h.write("fundamentals", f.COLUMNS, f.versions("ACME", company(), "x"), "IGNORE")
        h.write("fundamentals", f.COLUMNS, f.versions("ACME", company(), "y"), "IGNORE")   # re-run: nothing new
        self.assertEqual(h.run("SELECT COUNT(*) AS n FROM fundamentals")[0]["n"], len(self.rows))
        got = f.load_as_of(h, "ACME", "2025-03-01")
        self.assertEqual([r["fiscal_period_end"] for r in got],
                         ["2024-03-31", "2024-06-30", "2024-09-30", "2024-12-31"])
        self.assertEqual(got[0]["eps_diluted"], 1.0)                 # restatement not yet public
        self.assertTrue(all(r["report_date"] <= "2025-03-01" for r in got))


class Client(unittest.TestCase):
    class Resp:
        def __init__(self, code, body=None):
            self.status_code, self.body = code, body

        def json(self):
            return self.body

        def raise_for_status(self):
            if self.status_code >= 400:
                raise RuntimeError(self.status_code)

    def session(self, codes):
        s = mock.Mock()
        s.headers = {}
        s.get.side_effect = [self.Resp(c, {"ok": True}) for c in codes]
        return s

    def test_user_agent_and_backoff(self):
        s = self.session([429, 403, 200])
        env = {k: v for k, v in os.environ.items() if k != "SEC_USER_AGENT"}
        with mock.patch.dict(os.environ, env, clear=True), mock.patch.object(f.time, "sleep") as sleep:
            sec = f.SEC(session=s)
            self.assertEqual(sec.get("https://data.sec.gov/x"), {"ok": True})
        self.assertEqual(s.headers["User-Agent"], f.USER_AGENT)
        self.assertEqual(s.get.call_count, 3)
        self.assertTrue(any(c.args[0] >= 5 for c in sleep.call_args_list))     # backed off

    def test_sec_user_agent_env_override(self):
        env = {k: v for k, v in os.environ.items() if k != "SEC_USER_AGENT"}
        with mock.patch.dict(os.environ, env, clear=True):
            self.assertEqual(f.sec_user_agent(), f.USER_AGENT)
        with mock.patch.dict(os.environ, {**env, "SEC_USER_AGENT": "   "}, clear=True):
            self.assertEqual(f.sec_user_agent(), f.USER_AGENT)
        custom = "KobiLDN-Stocks contact@example.com"
        s = self.session([200])
        with mock.patch.dict(os.environ, {**env, "SEC_USER_AGENT": f" {custom} "}, clear=True):
            self.assertEqual(f.sec_user_agent(), custom)
            f.SEC(session=s)
        self.assertEqual(s.headers["User-Agent"], custom)

    def test_404_is_no_data(self):
        with mock.patch.object(f.time, "sleep"):
            self.assertIsNone(f.SEC(session=self.session([404])).get("https://data.sec.gov/x"))

    def test_gives_up(self):
        with mock.patch.object(f.time, "sleep"):
            with self.assertRaises(db.HistoryError):
                f.SEC(session=self.session([429] * 5)).get("https://data.sec.gov/x")

    def test_user_agent_has_no_personal_email(self):
        self.assertIn("users.noreply.github.com", f.USER_AGENT)
        self.assertEqual(f.USER_AGENT.count("@"), 1)

    def test_us_symbols(self):
        u = {"assets": {"AAPL": {"exchange": "NASDAQ", "yahoo": "AAPL"}, "BRK.B": {"exchange": "NYSE", "yahoo": "BRK-B"},
                        "AZN": {"exchange": "LSE", "yahoo": "AZN.L"}, "BTC": {"exchange": "Crypto", "yahoo": "BTC-USD"}}}
        self.assertEqual(f.us_symbols(u), {"AAPL": "AAPL", "BRK-B": "BRK-B"})


class Command(unittest.TestCase):
    """python -m history.fundamentals, as the owner's PC runs it (#87): D1 or nothing, unless --local."""
    D1_OFF = {"CLOUDFLARE_ACCOUNT_ID": "", "D1_DATABASE_ID": "", "D1_API_TOKEN": ""}

    class FakeSEC:
        calls = 0

        def cik_map(self):
            return {"AAPL": 320193, "MSFT": 789019}

        def get(self, url):
            return company() if "320193" in url else None              # MSFT: no us-gaap quarters

    def test_refuses_without_d1(self):
        with mock.patch.dict(os.environ, self.D1_OFF):
            self.assertEqual(f.main(["update", "--only", "AAPL"]), 2)

    def test_local_run_and_rerun(self):
        path = os.path.join(tempfile.mkdtemp(), "h.sqlite")
        universe = {"assets": {"AAPL": {"exchange": "NASDAQ", "yahoo": "AAPL"},
                               "MSFT": {"exchange": "NASDAQ", "yahoo": "MSFT"}}}
        env = {**self.D1_OFF, "HISTORY_SQLITE": path}
        with mock.patch.dict(os.environ, env), mock.patch.object(f, "SEC", self.FakeSEC), \
                mock.patch.object(f, "load_universe", lambda: universe):
            self.assertEqual(f.main(["update", "--local"]), 0)
            h = db.connect(sqlite_path=path)
            n = h.run("SELECT COUNT(*) AS n FROM fundamentals")[0]["n"]
            self.assertEqual(n, len(f.versions("AAPL", company(), "x")))
            self.assertEqual(f.main(["--local"]), 0)                   # weekly re-run: nothing new written
            self.assertEqual(h.run("SELECT COUNT(*) AS n FROM fundamentals")[0]["n"], n)
            notes = sorted(r["note"].split("; ")[1] for r in h.run("SELECT note FROM runs WHERE bot = 'fundamentals'"))
            self.assertEqual(notes, [f"0 new of {n} versions", f"{n} new of {n} versions"])


if __name__ == "__main__":
    unittest.main()
