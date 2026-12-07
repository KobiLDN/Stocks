import os
import sys
import unittest
from datetime import datetime, timezone

sys.path.insert(0, os.path.dirname(__file__))
import update_futures as uf


class TestContractSpecs(unittest.TestCase):
    def test_ten_core_contracts_present(self):
        syms = [c["symbol"] for c in uf.CONTRACTS]
        self.assertEqual(syms, ["ES", "MES", "NQ", "MNQ", "GC", "MGC", "CL", "MCL", "6E", "6B"])

    def test_tick_value_matches_tick_size_times_point_value(self):
        for c in uf.CONTRACTS:
            expected = round(c["tick_size"] * c["point_value"], 6)
            self.assertAlmostEqual(
                c["tick_value"], expected, places=5,
                msg=f"{c['symbol']}: tick_size * point_value != tick_value",
            )


class TestSessionBucketing(unittest.TestCase):
    def test_buckets_asia_london_ny(self):
        def ts(h):
            return int(datetime(2026, 12, 4, h, 0, tzinfo=timezone.utc).timestamp())

        bars = [
            {"ts": ts(1),  "high": 6010.0, "low": 5995.0, "close": 6005.0},
            {"ts": ts(4),  "high": 6015.5, "low": 5998.0, "close": 6012.0},
            {"ts": ts(8),  "high": 6030.0, "low": 6008.0, "close": 6025.0},
            {"ts": ts(11), "high": 6028.0, "low": 6002.0, "close": 6020.0},
            {"ts": ts(14), "high": 6050.0, "low": 6018.0, "close": 6045.0},
            {"ts": ts(19), "high": 6055.25, "low": 6030.0, "close": 6048.0},
        ]
        res = uf.bucket_sessions(bars)
        self.assertEqual(res["date"], "2026-12-04")
        self.assertEqual(res["asia"]["high"], 6015.5)
        self.assertEqual(res["asia"]["low"], 5995.0)
        self.assertEqual(res["london"]["high"], 6030.0)
        self.assertEqual(res["london"]["low"], 6002.0)
        self.assertEqual(res["ny"]["high"], 6055.25)
        self.assertEqual(res["ny"]["low"], 6018.0)

    def test_empty_bars_returns_null_sessions(self):
        res = uf.bucket_sessions([])
        self.assertIsNone(res["date"])
        self.assertIsNone(res["asia"])


class TestCOTParsing(unittest.TestCase):
    def test_tff_net_wow_and_index(self):
        rows = [
            {
                "report_date_as_yyyy_mm_dd": "2026-12-01T00:00:00.000",
                "open_interest_all": "2100000",
                "lev_money_positions_long": "150000",
                "lev_money_positions_short": "100000",
                "asset_mgr_positions_long": "900000",
                "asset_mgr_positions_short": "200000",
            },
            {
                "report_date_as_yyyy_mm_dd": "2026-11-24T00:00:00.000",
                "open_interest_all": "2050000",
                "lev_money_positions_long": "120000",
                "lev_money_positions_short": "110000",
                "asset_mgr_positions_long": "880000",
                "asset_mgr_positions_short": "210000",
            },
            {
                "report_date_as_yyyy_mm_dd": "2026-11-17T00:00:00.000",
                "open_interest_all": "2000000",
                "lev_money_positions_long": "80000",
                "lev_money_positions_short": "130000",
                "asset_mgr_positions_long": "850000",
                "asset_mgr_positions_short": "220000",
            },
        ]
        cot = uf.parse_cot_rows(rows, "tff")
        self.assertEqual(cot["report_date"], "2026-12-01")
        self.assertEqual(cot["net"], 50000)
        self.assertEqual(cot["wow_change"], 40000)
        self.assertEqual(cot["cot_index_52w"], 100.0)
        self.assertEqual(cot["bias"], "Crowded Long")

    def test_disagg_commodities(self):
        rows = [
            {
                "report_date_as_yyyy_mm_dd": "2026-12-01",
                "open_interest_all": "500000",
                "m_money_positions_long_all": "100000",
                "m_money_positions_short_all": "120000",
                "prod_merc_positions_long": "40000",
                "prod_merc_positions_short": "90000",
            },
            {
                "report_date_as_yyyy_mm_dd": "2026-11-24",
                "open_interest_all": "490000",
                "m_money_positions_long_all": "140000",
                "m_money_positions_short_all": "100000",
                "prod_merc_positions_long": "45000",
                "prod_merc_positions_short": "85000",
            },
        ]
        cot = uf.parse_cot_rows(rows, "disagg")
        self.assertEqual(cot["net"], -20000)
        self.assertEqual(cot["wow_change"], -60000)
        self.assertEqual(cot["cot_index_52w"], 0.0)
        self.assertEqual(cot["bias"], "Crowded Short")


class TestATR(unittest.TestCase):
    def test_atr_calculation(self):
        bars = [
            {"high": 102, "low": 98, "close": 100},
            {"high": 105, "low": 99, "close": 104},   # TR = 6
            {"high": 110, "low": 102, "close": 108},  # TR = 8
        ]
        self.assertAlmostEqual(uf.compute_atr(bars, 14), 7.0)


if __name__ == "__main__":
    unittest.main()
