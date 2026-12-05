"""Quarterly fundamentals from SEC EDGAR -> history database, point-in-time (#87).

    python -m history.fundamentals update                    # every US-listed stock in universe.yaml (weekly)
    python -m history.fundamentals update --only AAPL,MSFT   # a few, to check
    python -m history.fundamentals update --budget 60000     # first backfill: stops at 60k new rows; re-run
                                                             # until it prints "complete"
    python -m history.fundamentals update --local            # into history/history.sqlite instead of D1

WHERE IT RUNS: on the owner's PC (Windows Task Scheduler, weekly), not GitHub Actions. SEC refuses
GitHub's servers (403 on the first request, 3 Dec 2026), so there is no workflow for it; the owner
decided to run it from home (Desk #16). Setup: docs/fundamentals-local.md. It writes to D1 when the
three D1 variables are set, and refuses to run without them unless --local is given, so a scheduled
run can't quietly fill a local file instead.

One row per company, quarter (`fiscal_period_end`) and **version**:
  report_date   the filing date that made these figures public. A backtest may use a quarter only from
                its report_date on: read through `as_of()` / `load_as_of()`, never the table directly.
  version       1 = the first filing that reported the quarter (usually its 10-Q); a later filing that
                changes any figure (a restatement, or the 10-K adding Q4) adds version 2, 3, ...
                Nothing is overwritten, so past tests can be reproduced.
  eps_diluted, revenue, net_income            the quarter's income statement (3-month figures)
  total_assets, total_liabilities, equity, shares_out    the balance sheet at the quarter's end
  derived       fields worked out rather than reported: Q4 income figures = the 10-K's full year minus
                the three quarters (companies rarely report Q4 on its own); liabilities = liabilities and
                equity minus equity, when the total isn't tagged.

Source: EDGAR's `companyfacts` API (us-gaap XBRL, USD), one request per company. Only 10-Q / 10-K
filers are covered: US companies. Foreign filers (20-F, IFRS) and UK stocks have no point-in-time
quarters here; they are counted as "no data" and left out of fundamentals rules (#87).

SEC fair access: at most 10 requests a second, with a User-Agent naming the app and a contact. This job
stays at about 4 a second and backs off on 403/429. The default User-Agent is the owner's choice
(Decision Desk #13) in USER_AGENT below; set SEC_USER_AGENT in the environment to override it locally
(e.g. with a personal contact email) without putting a personal email in this public repo.
"""
import argparse
import datetime as dt
import os
import sys
import time

from history.db import HistoryError, connect, iso, load_universe, utc_now

D1_VARS = ("CLOUDFLARE_ACCOUNT_ID", "D1_DATABASE_ID", "D1_API_TOKEN")

USER_AGENT = "KobiLDN-Stocks/1.0 (https://github.com/KobiLDN/Stocks; KobiLDN@users.noreply.github.com)"


def sec_user_agent():
    """User-Agent for SEC EDGAR requests: SEC_USER_AGENT env var if set (keeps a personal
    contact email out of this public repo, decision #13 fallback), else USER_AGENT."""
    return (os.environ.get("SEC_USER_AGENT") or "").strip() or USER_AGENT
TICKERS_URL = "https://www.sec.gov/files/company_tickers.json"
FACTS_URL = "https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json"
REQUEST_GAP_S = 0.25            # ~4 requests a second; SEC allows 10
US_EXCHANGES = {"NYSE", "NASDAQ"}
FORMS = {"10-Q", "10-K", "10-Q/A", "10-K/A"}
SOURCE = "sec-edgar-companyfacts"

COLUMNS = ["symbol", "fiscal_period_end", "version", "report_date", "fiscal_year", "fiscal_period",
           "eps_diluted", "revenue", "net_income", "total_assets", "total_liabilities", "equity",
           "shares_out", "derived", "accession", "source", "fetched_at", "run_id"]
FIELDS = ["eps_diluted", "revenue", "net_income", "total_assets", "total_liabilities", "equity", "shares_out"]

# field -> (unit, kind, us-gaap concepts in order of preference). kind: "flow" = over a period
# (income statement), "stock" = at a date (balance sheet).
CONCEPTS = {
    "eps_diluted": ("USD/shares", "flow", ["EarningsPerShareDiluted"]),
    "revenue": ("USD", "flow", ["Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax",
                                "RevenueFromContractWithCustomerIncludingAssessedTax", "SalesRevenueNet"]),
    "net_income": ("USD", "flow", ["NetIncomeLoss"]),
    "total_assets": ("USD", "stock", ["Assets"]),
    "total_liabilities": ("USD", "stock", ["Liabilities"]),
    "equity": ("USD", "stock", ["StockholdersEquity",
                                "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest"]),
    "shares_out": ("shares", "stock", ["CommonStockSharesOutstanding"]),
}
QUARTER_DAYS = (80, 100)          # a 3-month period
YEAR_DAYS = (350, 380)            # a fiscal year


def _date(s):
    return dt.date.fromisoformat(s)


def _days(f):
    return (_date(f["end"]) - _date(f["start"])).days if f.get("start") else None


def _facts(data, concept, unit):
    """Facts for one us-gaap concept and unit, from the filings we use, oldest filing first."""
    node = ((data.get("facts") or {}).get("us-gaap") or {}).get(concept) or {}
    out = [f for f in (node.get("units") or {}).get(unit, [])
           if f.get("form") in FORMS and f.get("filed") and f.get("end") and f.get("val") is not None]
    return sorted(out, key=lambda f: (f["filed"], f.get("accn", "")))


def events(data):
    """Every (filed, period_end, field, value, accession, fiscal_year, fiscal_period, derived) the
    filings reported, in filing order. Quarters only: 3-month flows and quarter-end balances, plus Q4
    flows derived from a 10-K's full year once its three quarters are public."""
    out = []
    for field, (unit, kind, concepts) in CONCEPTS.items():
        # Companies switch tags (revenue moved to RevenueFromContract... in 2018): a period takes the first
        # concept in the list that reports it, so older periods come from the older tag.
        seen_ends = set()
        for concept in concepts:
            facts = _facts(data, concept, unit)
            if kind == "stock":
                used = [f for f in facts if f["end"] not in seen_ends]
                out += [_event(f, field) for f in used]
                seen_ends |= {f["end"] for f in facts}
                continue
            quarters = [f for f in facts if QUARTER_DAYS[0] <= (_days(f) or 0) <= QUARTER_DAYS[1]]
            years = [f for f in facts if YEAR_DAYS[0] <= (_days(f) or 0) <= YEAR_DAYS[1]]
            out += [_event(f, field) for f in quarters if f["end"] not in seen_ends]
            out += _derive_q4(field, quarters, years, seen_ends)
            seen_ends |= {f["end"] for f in quarters} | {f["end"] for f in years}
    out.sort(key=lambda e: (e[0], e[1], e[2]))
    return out


def _event(f, field, derived=None, fp=None):
    return (f["filed"], f["end"], field, float(f["val"]), f.get("accn"), f.get("fy"), fp or f.get("fp"), derived)


def _derive_q4(field, quarters, years, skip_ends):
    """Q4 = the fiscal year minus its three quarters, as of the 10-K's filing date (only when the three
    quarters were all public by then and the 10-K didn't report Q4 itself)."""
    out = []
    reported = {f["end"] for f in quarters}
    for y in years:
        if y["end"] in reported or y["end"] in skip_ends:
            continue
        start, end = _date(y["start"]), _date(y["end"])
        inside = {}
        for q in quarters:
            if start < _date(q["end"]) < end and _date(q["start"]) >= start - dt.timedelta(days=7) \
                    and q["filed"] <= y["filed"]:
                inside[q["end"]] = q                    # latest filing of each quarter before the 10-K
        if len(inside) != 3:
            continue
        val = float(y["val"]) - sum(float(q["val"]) for q in inside.values())
        out.append((y["filed"], y["end"], field, round(val, 6), y.get("accn"), y.get("fy"), "Q4", field))
    return out


def versions(symbol, data, fetched_at, run_id=None):
    """Rows for the fundamentals table: one per quarter and version (see the module docstring)."""
    evs = events(data)
    by_period = {}
    for e in evs:
        by_period.setdefault(e[1], []).append(e)
    rows = []
    for end in sorted(by_period):
        state = dict.fromkeys(FIELDS)
        derived, fy, fp = set(), None, None
        version, last_snapshot = 0, None
        pending_filed, pending_accn = None, None
        for filed, _end, field, val, accn, efy, efp, dfield in sorted(by_period[end], key=lambda e: (e[0], e[2])):
            if pending_filed is not None and filed != pending_filed:
                version, last_snapshot = _emit(rows, symbol, end, version, last_snapshot, state, derived,
                                               fy, fp, pending_filed, pending_accn, fetched_at, run_id)
            pending_filed, pending_accn = filed, accn or pending_accn
            if state[field] != val:
                state[field] = val
                (derived.add if dfield else derived.discard)(field)
            fy = fy or efy
            fp = fp or ("Q4" if efp == "FY" else efp)
        if pending_filed is not None:
            _emit(rows, symbol, end, version, last_snapshot, state, derived, fy, fp, pending_filed,
                  pending_accn, fetched_at, run_id)
    _fill_liabilities(rows)
    return rows


def _emit(rows, symbol, end, version, last_snapshot, state, derived, fy, fp, filed, accn, fetched_at, run_id):
    snapshot = tuple(state[f] for f in FIELDS)
    if snapshot == last_snapshot or all(v is None for v in snapshot):
        return version, last_snapshot                    # nothing new became public with this filing
    version += 1
    rows.append([symbol, end, version, filed, fy, fp, *snapshot,
                 ",".join(sorted(derived)) or None, accn, SOURCE, fetched_at, run_id])
    return version, snapshot


def _fill_liabilities(rows):
    """Liabilities = total assets - equity when a company never tags the total (common)."""
    i_a, i_l, i_e, i_d = (COLUMNS.index(c) for c in ("total_assets", "total_liabilities", "equity", "derived"))
    for r in rows:
        if r[i_l] is None and r[i_a] is not None and r[i_e] is not None:
            r[i_l] = round(r[i_a] - r[i_e], 2)
            r[i_d] = ",".join(sorted(set(filter(None, (r[i_d] or "").split(","))) | {"total_liabilities"}))


# ── point-in-time reading: the only way a backtest should see fundamentals ──────
def as_of(rows, date):
    """The figures public on `date`: for each quarter, its latest version with report_date <= date.
    rows: dicts with fiscal_period_end, version, report_date (any order). Oldest quarter first.
    A quarter, or a restatement of it, filed after `date` is invisible: no look-ahead."""
    date = str(date)[:10]
    best = {}
    for r in rows:
        if str(r["report_date"])[:10] > date:
            continue
        cur = best.get(r["fiscal_period_end"])
        if cur is None or r["version"] > cur["version"]:
            best[r["fiscal_period_end"]] = r
    return [best[k] for k in sorted(best)]


def load_as_of(h, symbol, date):
    """as_of() straight from the history database (only rows public by `date` are even read)."""
    from history.db import lit
    rows = h.run(f"SELECT * FROM fundamentals WHERE symbol = {lit(symbol)} "
                 f"AND report_date <= {lit(str(date)[:10])} ORDER BY fiscal_period_end, version")
    return as_of(rows, date)


# ── SEC client ───────────────────────────────────────────────────────────────
class SEC:
    def __init__(self, session=None, gap=REQUEST_GAP_S):
        import requests
        self.s = session or requests.Session()
        self.s.headers.update({"User-Agent": sec_user_agent(), "Accept-Encoding": "gzip, deflate"})
        self.gap, self.last, self.calls = gap, 0.0, 0

    def get(self, url):
        """JSON, or None for a 404 (no XBRL facts for this company). Backs off on 403/429/5xx."""
        for attempt in range(5):
            wait = self.last + self.gap - time.monotonic()
            if wait > 0:
                time.sleep(wait)
            self.last = time.monotonic()
            self.calls += 1
            r = self.s.get(url, timeout=60)
            if r.status_code == 404:
                return None
            if r.status_code in (403, 429) or r.status_code >= 500:
                time.sleep(min(60, 2 ** attempt * 5))
                continue
            r.raise_for_status()
            return r.json()
        raise HistoryError(f"SEC kept refusing {url} (last status {r.status_code})")

    def cik_map(self):
        """{ticker: CIK} from SEC's ticker list (BRK-B style tickers, as universe.yaml uses)."""
        data = self.get(TICKERS_URL) or {}
        return {str(v["ticker"]).upper(): int(v["cik_str"]) for v in data.values()}


def us_symbols(universe):
    """{yahoo symbol: ticker to look up at SEC} for the US-listed stocks in universe.yaml."""
    out = {}
    for t, a in universe["assets"].items():
        if a.get("exchange") in US_EXCHANGES:
            out[a["yahoo"]] = a["yahoo"].upper()
    return out


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("mode", nargs="?", default="update", choices=["update"],
                    help="update (the default): fetch every company, store new quarters and restatements")
    ap.add_argument("--only", help="comma-separated Yahoo symbols (testing)")
    ap.add_argument("--max-companies", type=int, default=0, help="stop after this many companies (0 = all)")
    ap.add_argument("--budget", type=int, default=60000,
                    help="stop after writing this many new rows (D1 free plan: 100k writes/day; re-run to resume)")
    ap.add_argument("--local", action="store_true",
                    help="write to a local SQLite file (history/history.sqlite, or HISTORY_SQLITE) instead of D1")
    args = ap.parse_args(argv)
    # A log file on Windows uses the ANSI code page, which can't encode some characters printed here
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass
    d1 = all(os.getenv(k, "").strip() for k in D1_VARS)
    if not d1 and not args.local:
        print("ERROR: D1 is not configured (set " + ", ".join(D1_VARS) + "), or pass --local for a local file.")
        return 2
    h = connect(sqlite_path=None if d1 and not args.local else os.getenv("HISTORY_SQLITE")
                or os.path.join(os.path.dirname(os.path.abspath(__file__)), "history.sqlite"))
    print(f"History <- {h.db.name}  ({dt.datetime.now(dt.timezone.utc):%Y-%m-%d %H:%M} UTC)")
    h.ensure_schema()
    universe = load_universe()
    symbols = us_symbols(universe)
    if args.only:
        wanted = {s.strip() for s in args.only.split(",")}
        symbols = {y: t for y, t in symbols.items() if y in wanted}
    # Versions already stored are skipped before writing: the weekly run re-reads every company's
    # whole history, and D1's free plan counts written rows (100k/day).
    have = {(r["symbol"], r["fiscal_period_end"], r["version"]) for r in
            h.fetch_all("fundamentals", ["symbol", "fiscal_period_end", "version"], "symbol, fiscal_period_end, version")}
    sec = SEC()
    ciks = sec.cik_map()
    run_id = h.begin_run("fundamentals")
    fetched_at = iso(utc_now())
    stats = {"companies": 0, "with_data": 0, "no_cik": [], "no_data": [], "rows": 0, "new": 0}
    finished = True
    try:
        for i, (y, t) in enumerate(sorted(symbols.items()), 1):
            if args.max_companies and stats["companies"] >= args.max_companies:
                finished = False
                break
            if stats["new"] >= args.budget:
                finished = False
                print(f"::warning::write budget of {args.budget} rows reached after {stats['companies']} companies; "
                      "re-run to continue (stored versions are skipped)")
                break
            cik = ciks.get(t) or ciks.get(t.replace("-", "."))
            if not cik:
                stats["no_cik"].append(y)
                continue
            stats["companies"] += 1
            data = sec.get(FACTS_URL.format(cik=cik))
            rows = versions(y, data, fetched_at, run_id) if data else []
            if not rows:
                stats["no_data"].append(y)
                continue
            stats["with_data"] += 1
            stats["rows"] += len(rows)
            new = [r for r in rows if (r[0], r[1], r[2]) not in have]
            stats["new"] += h.write("fundamentals", COLUMNS, new, "IGNORE")   # write-once: versions never change
            if i % 50 == 0:
                print(f"  … {i}/{len(symbols)} companies, {stats['new']} new rows, {sec.calls} SEC calls")
    except Exception as e:
        h.finish_run(run_id, "failed", note=str(e)[:500])
        raise
    note = (f"{stats['with_data']}/{stats['companies']} with quarters; {stats['new']} new of {stats['rows']} "
            f"versions; no SEC id: {len(stats['no_cik'])}; no us-gaap quarters: {len(stats['no_data'])}")
    h.finish_run(run_id, note=note)
    print(f"  {note}; {sec.calls} SEC calls - run {run_id}")
    print("  complete: every company checked" if finished else "  NOT complete: stopped early, run it again to continue")
    if stats["no_cik"]:
        print(f"  no SEC id: {', '.join(stats['no_cik'][:30])}{' …' if len(stats['no_cik']) > 30 else ''}")
    if stats["no_data"]:
        print(f"  no us-gaap quarters (foreign filers, funds): {', '.join(stats['no_data'][:30])}"
              f"{' …' if len(stats['no_data']) > 30 else ''}")
    if stats["companies"] and stats["with_data"] < stats["companies"] * 0.5:
        print(f"::error::only {stats['with_data']} of {stats['companies']} companies returned quarters")
        return 1
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except HistoryError as e:
        print(f"ERROR: {e}")
        sys.exit(1)
