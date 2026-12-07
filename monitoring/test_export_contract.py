"""Export contract test: the portfolio's fields must survive every export change (#88).

Rebuilds the export from the committed data in a throwaway folder (generate_export.py is
copied there, so the real exports/ folder is never touched) and checks it against
monitoring/export-contract.json. Fails if a field the portfolio reads disappears or changes type.

Run: python -m unittest monitoring/test_export_contract.py   (also run in CI)
"""
import copy
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read_json(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


CONTRACT = read_json(os.path.join(ROOT, "monitoring", "export-contract.json"))
THEMES = ["AI", "Crypto", "Defence"]   # folders with files (#88 retired Biotech, Energy, Mega-Cap, Tech)

TYPES = {
    "str": lambda v: isinstance(v, str),
    "number": lambda v: isinstance(v, (int, float)) and not isinstance(v, bool),
    "bool": lambda v: isinstance(v, bool),
    "null": lambda v: v is None,
    "object": lambda v: isinstance(v, dict),
    "list": lambda v: isinstance(v, list),
}


def check_rows(rows, fields, where):
    """Every row must carry every field, with one of the allowed types."""
    errors = []
    if not isinstance(rows, list) or not rows:
        return [f"{where}: missing or empty"]
    for i, row in enumerate(rows):
        for field, allowed in fields.items():
            label = row.get("ticker", i) if isinstance(row, dict) else i
            if not isinstance(row, dict) or field not in row:
                errors.append(f"{where}[{label}]: missing {field}")
            elif not any(TYPES[t](row[field]) for t in allowed):
                errors.append(f"{where}[{label}].{field}: {type(row[field]).__name__}, want {'|'.join(allowed)}")
    return errors


def check_macro(macro, spec):
    if not isinstance(macro, dict):
        return ["macro: missing"]
    lower = {k.lower(): v for k, v in macro.items()}
    errors = []
    for key, fields in spec.items():
        block = lower.get(key)
        if not isinstance(block, dict):
            errors.append(f"macro.{key}: missing")
            continue
        errors += check_rows([block], fields, f"macro.{key}")
    return errors


def check_export(payload, manifest):
    """All contract problems in one export payload + manifest (empty list = OK)."""
    errors = check_rows(manifest.get("snapshots"), CONTRACT["manifest"]["snapshots[]"], "manifest.snapshots")
    errors += check_rows(payload.get("stocks"), CONTRACT["stocks[]"], "stocks")
    # momentum_picks may be legitimately empty on a quiet day; only its shape is checked
    picks = payload.get("momentum_picks")
    if not isinstance(picks, list):
        errors.append("momentum_picks: missing")
    elif picks:
        errors += check_rows(picks, CONTRACT["momentum_picks[]"], "momentum_picks")
    errors += check_macro(payload.get("macro"), CONTRACT["macro (keys in any case)"])
    if not isinstance(payload.get("schema_version"), int) or isinstance(payload.get("schema_version"), bool):
        errors.append("schema_version: missing or not a whole number")
    runs = payload.get("signal_runs")
    if not isinstance(runs, dict) or not runs:
        errors.append("signal_runs: missing")
    else:
        errors += check_rows(list(runs.values()), CONTRACT["signal_runs (object, one entry per live run)"], "signal_runs")
    return errors


def build_export(workdir):
    """Run generate_export.py on a copy of the committed inputs; return (payload, manifest)."""
    for script in ("generate_export.py", "price_stats.py", "momentum_screener.py"):   # #130: shared helpers
        shutil.copy(os.path.join(ROOT, script), workdir)
    for theme in THEMES:
        os.makedirs(os.path.join(workdir, theme))
        for name in ("prices-data.js", "news-data.js", "signals-local.json"):
            if os.path.exists(os.path.join(ROOT, theme, name)):          # Crypto keeps headlines in its price file
                shutil.copy(os.path.join(ROOT, theme, name), os.path.join(workdir, theme))
    # #88: the market and sector groups' price and signal files
    for path in glob.glob(os.path.join(ROOT, "markets", "*", "*")) + glob.glob(os.path.join(ROOT, "sectors", "*", "*")):
        if os.path.basename(path) in ("prices-data.js", "news-data.js", "signals-local.json"):
            rel = os.path.relpath(path, ROOT)
            os.makedirs(os.path.join(workdir, os.path.dirname(rel)), exist_ok=True)
            shutil.copy(path, os.path.join(workdir, rel))
    shutil.copy(os.path.join(ROOT, "asset-links.js"), workdir)
    shutil.copy(os.path.join(ROOT, "market.json"), workdir)
    sit_src = os.path.join(ROOT, "situations", "situations.json")
    if os.path.exists(sit_src):
        os.makedirs(os.path.join(workdir, "situations"), exist_ok=True)
        shutil.copy(sit_src, os.path.join(workdir, "situations"))
    os.makedirs(os.path.join(workdir, "exports"))
    shutil.copy(os.path.join(ROOT, "exports", "manifest.json"), os.path.join(workdir, "exports"))
    env = {k: v for k, v in os.environ.items() if k != "T212_API_KEY"}   # never the portfolio branch
    subprocess.run([sys.executable, "-I", "generate_export.py"], cwd=workdir, env=env,
                   check=True, capture_output=True, text=True)
    manifest = read_json(os.path.join(workdir, "exports", "manifest.json"))
    newest = manifest["snapshots"][0]["json"]
    payload = read_json(os.path.join(workdir, "exports", newest))
    return payload, manifest


class ExportContract(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.mkdtemp()
        cls.payload, cls.manifest = build_export(cls.tmp)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.tmp, ignore_errors=True)

    def test_export_meets_contract(self):
        errors = check_export(self.payload, self.manifest)
        self.assertEqual(errors[:20], [], f"{len(errors)} contract problem(s)")

    def test_manifest_newest_first(self):
        dates = [s["date"] for s in self.manifest["snapshots"]]
        self.assertEqual(dates, sorted(dates, reverse=True))
        self.assertTrue(os.path.exists(os.path.join(self.tmp, "exports", self.manifest["snapshots"][0]["json"])))

    def test_no_portfolio_data(self):
        self.assertFalse(self.payload["has_portfolio"])
        self.assertNotIn("portfolio", self.payload)

    # The checker itself must catch the breakages it exists for.
    def test_catches_removed_field(self):
        broken = copy.deepcopy(self.payload)
        del broken["stocks"][0]["signal"]
        self.assertTrue(any("missing signal" in e for e in check_export(broken, self.manifest)))

    def test_catches_changed_type(self):
        broken = copy.deepcopy(self.payload)
        broken["stocks"][0]["pct_1d"] = "1.2%"
        self.assertTrue(any(".pct_1d: str" in e for e in check_export(broken, self.manifest)))

    def test_catches_missing_macro(self):
        broken = copy.deepcopy(self.payload)
        del broken["macro"]["vix"]
        self.assertIn("macro.vix: missing", check_export(broken, self.manifest))

    # #88: one row per stock; every live run's picks land on a row; derived market pages not counted
    def test_one_row_per_stock(self):
        tickers = [s["ticker"] for s in self.payload["stocks"]]
        self.assertEqual(len(tickers), len(set(tickers)))
        self.assertGreater(len(tickers), 600)

    def test_every_pick_lands_once(self):
        offered = sum(r["picks"] for r in self.payload["signal_runs"].values())
        attached = sum(len(s["picked_by"]) for s in self.payload["stocks"])
        self.assertEqual(attached, offered)
        self.assertNotIn("S&P 500", self.payload["signal_runs"])
        for s in self.payload["stocks"]:
            if s["picked_by"]:
                self.assertEqual(s["signal_run"], s["picked_by"][0]["run"])
                self.assertEqual(s["signal_confidence"], s["picked_by"][0]["confidence"])
            else:
                self.assertIsNone(s["signal"])

    def test_isin_valid_where_present(self):
        sys.path.insert(0, ROOT)
        from universe import isin_ok
        isins = [s["isin"] for s in self.payload["stocks"] if s["isin"] is not None]
        self.assertTrue(all(isin_ok(i) for i in isins))
        self.assertTrue(all(s["isin"] is None for s in self.payload["stocks"] if s["sector"] == "Crypto"))
        equities = [s for s in self.payload["stocks"] if s["sector"] != "Crypto"]
        self.assertGreater(len(isins) / len(equities), 0.95)       # portfolio matches holdings on it

    def test_numbers_mean_what_they_say(self):          # #129
        self.assertEqual(check_meaning(self.payload["stocks"]), [])
        self.assertEqual(self.payload["schema_version"], 2)
        bad = copy.deepcopy(self.payload["stocks"][:3])
        bad[0]["pct_1d"] = (bad[0]["pct_1d"] or 0) + 5                   # disagrees with change_1d
        bad[1]["pct_1w"] = -150.0                                          # can't fall more than 100%
        bad[2]["price_as_of"] = "yesterday"
        errors = check_meaning(bad)
        self.assertEqual(len(errors), 4 if bad[1]["change_1w"] is not None else 3, errors)

    def test_sector_is_official(self):
        self.assertLessEqual({s["sector"] for s in self.payload["stocks"]}, OFFICIAL_SECTORS)

    def test_written_file_check(self):            # #128: what generate-export.yml runs on the new file
        self.assertEqual(check_written(self.payload, self.manifest), [])
        broken = copy.deepcopy(self.payload)
        broken["stocks"] = broken["stocks"][:10]
        broken["has_portfolio"] = True
        errors = check_written(broken, self.manifest)
        self.assertTrue(any("only 10 rows" in e for e in errors))
        self.assertTrue(any("portfolio" in e for e in errors))

    def test_macro_keys_any_case(self):
        upper = copy.deepcopy(self.payload)
        upper["macro"] = {k.upper(): v for k, v in upper["macro"].items()}
        self.assertEqual(check_export(upper, self.manifest), [])

    def test_situations_attached(self):                  # Decision #21
        sits = self.payload.get("situations")
        self.assertIsInstance(sits, list)
        self.assertIn("situations", self.payload["as_of"])
        if sits:
            s0 = sits[0]
            for k in ("id", "ticker", "type", "title", "summary", "p_big", "p_up", "expected_move", "lean", "first_flagged", "last_seen"):
                self.assertIn(k, s0)
            by_tk = {s["ticker"]: s for s in self.payload["stocks"]}
            attached = sum(1 for s in self.payload["stocks"] if s.get("situation") is not None)
            self.assertGreater(attached, 0)
            for sit in sits:
                if sit["ticker"] in by_tk:
                    row_sit = by_tk[sit["ticker"]]["situation"]
                    self.assertIsNotNone(row_sit)
                    self.assertIn("p_big", row_sit)
                    self.assertIn("lean", row_sit)


OFFICIAL_SECTORS = {"Communication Services", "Consumer Discretionary", "Consumer Staples", "Energy", "Financials",
                    "Health Care", "Industrials", "Materials", "Real Estate", "Technology", "Utilities", "Crypto",
                    "Unclassified"}


# #129: what each number means, not just that it is there
PCT_PAIRS = [("pct_1d", "change_1d"), ("pct_1w", "change_1w"), ("pct_1m", "change_1m"),
             ("pct_ytd", "change_ytd"), ("pct_1y", "change_1y")]
PCT_MAX = {"pct_1d": 500, "pct_1w": 1000, "pct_1m": 2000, "pct_ytd": 10000, "pct_1y": 10000}   # % up, at most


def pct_text(v):
    """'+1.23%' / '-4%*' -> 1.23 / -4.0; None stays None."""
    if v is None:
        return None
    try:
        return float(re.sub(r"[%*+,\s]", "", str(v)))
    except ValueError:
        return float("nan")


def check_meaning(stocks):
    """Each stock's numbers agree with each other and are possible (#129)."""
    errors = []
    for s in stocks:
        t = s.get("ticker")
        for num, text in PCT_PAIRS:
            a, b = s.get(num), pct_text(s.get(text))
            if (a is None) != (b is None) or (a is not None and not abs(a - b) <= 0.011):
                errors.append(f"stocks[{t}]: {num}={a} disagrees with {text}={s.get(text)!r}")
            if a is not None and not (-100 < a <= PCT_MAX[num]):
                errors.append(f"stocks[{t}]: {num}={a} is not a possible move")
        p = s.get("price_usd")
        if p is not None and not p > 0:
            errors.append(f"stocks[{t}]: price_usd={p}")
        d = s.get("price_as_of")
        if d is not None and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(d)):
            errors.append(f"stocks[{t}]: price_as_of={d!r} is not a date")
    return errors


def check_written(payload, manifest):
    """The contract plus the export's basic shape, for a file the nightly job has just written (#128).
    The same rules as the tests above, as a list of problems (empty = fine)."""
    sys.path.insert(0, ROOT)
    from universe import isin_ok
    errors = check_export(payload, manifest)
    stocks = payload.get("stocks") or []
    errors += check_meaning(stocks)
    tickers = [s.get("ticker") for s in stocks]
    if len(tickers) != len(set(tickers)):
        errors.append("stocks: a ticker appears more than once")
    if len(tickers) <= 600:
        errors.append(f"stocks: only {len(tickers)} rows (expected over 600)")
    if payload.get("has_portfolio") or "portfolio" in payload:
        errors.append("portfolio data in the public export")
    odd = {s.get("sector") for s in stocks} - OFFICIAL_SECTORS
    if odd:
        errors.append(f"stocks: unofficial sector(s) {sorted(map(str, odd))}")
    bad = [s.get("ticker") for s in stocks if s.get("isin") is not None and not isin_ok(s["isin"])]
    if bad:
        errors.append(f"stocks: invalid ISIN for {bad[:10]}")
    return errors


def main(argv):
    """python monitoring/test_export_contract.py --check-latest [exports dir]: check the newest export
    in the manifest (generate-export.yml runs this before it commits); exit 1 on any problem."""
    folder = argv[1] if len(argv) > 1 else os.path.join(ROOT, "exports")
    manifest = read_json(os.path.join(folder, "manifest.json"))
    newest = manifest["snapshots"][0]["json"]
    errors = check_written(read_json(os.path.join(folder, newest)), manifest)
    for e in errors[:50]:
        print(f"::error title=Export contract::{newest}: {e}")
    print(f"{newest}: {len(errors)} contract problem(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--check-latest":
        sys.exit(main(sys.argv[1:]))
    unittest.main()
