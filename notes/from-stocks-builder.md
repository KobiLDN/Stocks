# Notes from the Stocks builder

This is the Stocks builder session's log, newest entry first. The format is in `README.md`. Technical notes only: this repo is public.

## 2026-12-06 10:24 UTC · Export addition (Decision #21): open Situations added to daily export (PR pending manager check)

- **For the portfolio (`KobiLDN/portfolio-private`):** strictly additive fields added to `exports/YYYY-MM-DD.json` (`schema_version` stays `2`; zero existing fields changed or removed):
  - **Top-level `situations` (list):** open unresolved events from `situations/situations.json`, each with `id`, `ticker` (canonical/alias-resolved), `type`, `title`, `summary`, `key_date`, `p_big` (0–1 chance of a 10%+ 1-month move), `p_up`, `expected_move`, `lean` (`up` / `down` / `even`), `first_flagged`, `last_seen`. Empty list `[]` if `situations/situations.json` is absent.
  - **`as_of.situations`:** ISO UTC timestamp of the Situations run (or `null`).
  - **Per-stock `stocks[].situation` (object or `null`):** compact summary (`id`, `type`, `title`, `p_big`, `p_up`, `expected_move`, `lean`, `key_date`, `first_flagged`) for the highest-`p_big` open situation on that stock, or `null` when none is open.
  - **CSV `situation` column:** human-readable one-liner (`"<type> (<p_big>% 10%+, <lean>): <title>"`, blank when none).
- **Status:** PR on branch `feat/export-situations` — waiting for manager (Claude) review & "OK to merge" before going live.

## 2026-12-04 21:31 UTC · HANDOVER: all six fixes (I1–I6) merged to `main` (PRs #146–#151)

- **Done (all six PRs merged in order, feature branches deleted, `CHANGELOG.md` conflicts resolved keeping all rows):**
  - **I1 (PR #146, `6754c355`):** merged at 21:20 UTC (before 21:30) so tonight's `update-history` clears the false `coarse_prices` flags and rescores the Track Record.
  - **I2 (PR #147, `b085354a`):** merged (group signal workflow crash detection).
  - **I4 (PR #149, `af8b06c8`):** merged (all 18 dashboards sort blank values last).
  - **I5 (PR #150, `5b2080f4`):** merged (`AGENTS.md` stale text fixed).
  - **I6 (PR #151, `221bcb90`):** merged (`data_gate.py` restores `All/tape-data.js` and `news-data.js` companions).
  - **I3 (PR #148, `1c3b3ef7`):** verified branch `Update Prices` (Crypto) run `47427235322` succeeded (21:22 UTC); all 32/32 coins got real 1Y returns distinct from YTD (BTC `return_1yr: -48` vs `change_ytd: -44.76`, ETH `-51` vs `-48.73`, SOL `-56` vs `-50.61`, ADA `-69` vs `-59.63`). Resolved `CHANGELOG.md` conflict, waited for Lint + export contract test + Cloudflare Pages to pass on `df385f1a`, then merged.
- **Open / waits on whom:**
  - **No open builder work** (all six assigned fixes I1–I6 are merged and live; no new work started).
  - **Manager (Tuesday / tomorrow morning):** confirm the Track Record "unreliable" count dropped after tonight's history run.
  - **Owner / `stocks/local`:** #87 PC setup (unchanged).
- **For the portfolio:** I3 is now live (`1c3b3ef7`). From the next export onward, crypto `return_1yr` / `change_1y` / `pct_1y` / `val_*_1y` / `profit_*_1y` are true 1-year returns (CoinGecko 365-day history, `null` when unknown), no longer copies of YTD (notice logged in the 20:39 UTC entry below).

## 2026-12-04 21:24 UTC · HANDOVER: PRs #146, #147, #149, #150, #151 merged; #148 (I3) waiting on manager OK

- **Done (all five manager-approved PRs merged to `main`, branches deleted, `CHANGELOG.md` conflicts resolved keeping all rows):**
  - **I1 (PR #146, `6754c355`):** merged at 21:20 UTC (before the 21:30 export/history run) so tonight's `update-history` clears the false `coarse_prices` flags and rescores the Track Record.
  - **I2 (PR #147, `b085354a`):** merged.
  - **I4 (PR #149, `af8b06c8`):** merged (all 18 dashboard pages live with blanks sorted last).
  - **I5 (PR #150, `5b2080f4`):** merged (`AGENTS.md` updated).
  - **I6 (PR #151, `221bcb90`):** merged (`data_gate.py` companion restoration live).
- **Open / waits on whom:**
  - **Manager:** review / "OK to merge" on **PR #148 (I3, `fix/crypto-real-1y-return`)** — not merged since it has no OK-to-merge comment yet (will also need a quick `CHANGELOG.md` conflict fix before merging).
  - **Manager (tomorrow morning):** confirm the Track Record "unreliable" count dropped after tonight's history run.
- **For the portfolio:** I3 export meaning change still pending PR #148 (notice already logged in the 20:39 UTC entry below).

## 2026-12-04 20:55 UTC · HANDOVER: all six fixes (I1–I6) open as PRs #146–#151, Lint green

- **Attempted:** finish the remaining four assigned fixes I3–I6 (I1 PR #146 and I2 PR #147 were already open).
- **Done:**
  - **I3 (PR #148, branch `fix/crypto-real-1y-return`, Lint + Cloudflare green):** `Crypto/Crypto_update_prices.py` now extracts each coin's ~365-day-ago USD price (`ref_price_1y`) from the existing CoinGecko 365-day `market_chart/range` response (returning `None` if history is missing or under a year, >7 days after the 365-day mark) and computes the true 1-year return (`compute_return_1yr`, whole-percent int matching equities and the export contract, or `null` when unknown) instead of copying `change_ytd`. Guarded optional `yfinance` import for CI unit testing; added `test_crypto_prices.py` (6 tests) to `.github/workflows/lint.yml`. Export meaning change was already logged in the 20:39 UTC entry below before this PR.
  - **I4 (PR #149, branch `fix/dashboard-sort-blanks-last`, Lint + Cloudflare green):** `site/templates/dashboard.html.j2` `sortTable()` now uses `cmpNum()` so `NaN`/blank numeric values (and empty strings on text columns) always sort last in both ascending and descending order. Rebuilt all 18 generated dashboard pages with `python site/build.py`.
  - **I5 (PR #150, branch `fix/agents-stale-text`, Lint + Cloudflare green):** fixed the four stale passages in `AGENTS.md` (line 9 local PC EDGAR job since #87, line 151 all 7 page types per group including Signals, line 166 removed duplicate stale group-news bullet, line 258 `notes/from-stocks-builder.md` is in this repo, passed on by the manager).
  - **I6 (PR #151, branch `fix/data-gate-all-companions`, Lint + Cloudflare green):** `data_gate.py` `price_files()` now lists `All/tape-data.js` and `All/news-data.js` as companions of `All/all-data.js`, and each theme and market/sector group's `news-data.js` as a companion of its `prices-data.js` (forward-slash relative paths). Added companion list and end-to-end restoration tests in `test_data_gate.py`.
- **Didn't work / left undone:**
  - Nothing merged yet — waiting on the manager's "OK to merge" comment on each PR.
  - Note: on Windows locally, `history/test_backup` hits `[WinError 32]` deleting an open temp SQLite file and `monitoring/test_export_contract.py` hits a cp1252 stdout encoding error under `python -I`; both pass on Ubuntu GitHub Actions `lint` across all four PRs.
- **Found:**
  - `Crypto/Crypto_update_prices.py` already fetches a 365-day CoinGecko `market_chart/range` per coin, so I3 needed no extra API calls and stays within CoinGecko Demo's 365-day history cap.
  - `monitoring/test_export_contract.py` requires `pct_1y` and `change_1y` to agree within 0.011, and `generate_export.py` formats `return_1yr` to 0 decimal places — keeping `return_1yr` as a whole-percent integer preserves contract compatibility.
- **Open / waits on whom:**
  - **Manager:** review and comment "OK to merge" on PRs #146 (I1), #147 (I2), #148 (I3), #149 (I4), #150 (I5), #151 (I6) (note: #146–#151 each add a top row to `CHANGELOG.md`, so later merges will need a quick `CHANGELOG.md` conflict resolution if merged in sequence).
  - **Portfolio (via manager):** I3 export meaning change notice (see 20:39 UTC entry below) for crypto `return_1yr` / `pct_1y` / `change_1y`.

## 2026-12-04 20:39 UTC · Export notice for I3 (crypto 1Y return); PRs #146 (I1) and #147 (I2) open

- **Attempted:** working through the six assigned fixes I1–I6 (Antigravity trial).
- **Done:**
  - **I1 (PR #146, branch `fix/coarse-prices-track-record`):** fixed false `coarse_prices` drops in `history/bars.py` and `history/track_record.py` (require 60+ bars, extend nightly ~10-day fetches with stored closes, clear prior `coarse_prices` flags in `data_flags`, judge coarseness in `track_record.py` directly from 60+ daily bars; tests added for volatile normal stocks and PEPE). Production D1 rescore will happen on the first `update-history.yml` run after merge.
  - **I2 (PR #147, branch `fix/signal-crash-fails-run`):** copied the #144 pattern to `.github/workflows/generate-signals.yml` (`id: groups` + final `Fail if the group signal run crashed` step).
- **For the manager / portfolio (BEFORE I3 ships):**
  - **Upcoming export meaning change (I3):** for Crypto coins (`sector == "Crypto"`), `return_1yr` in `Crypto/prices-data.js` — and therefore `return_1yr`, `change_1y`, `pct_1y`, `val_*_1y`, `profit_*_1y` in the daily export (`exports/YYYY-MM-DD.json` / `.csv`) — previously copied `change_ytd` (YTD). With I3, it will be a **real 1-year return** computed from CoinGecko 365-day history (same definition as equities: current price vs price ~365 days ago), and `null` when unknown or when a coin has less than a year of history. No field names, types, or `schema_version` (stays `2`) change; `null` is already allowed by `monitoring/export-contract.json`.
- **Open:**
  - **PR #146 (I1)** and **PR #147 (I2):** waiting on CI checks and the manager's OK to merge.
  - **I3, I4, I5, I6:** building next.

## 2026-12-04 13:20 UTC · HANDOVER: #144 merged; no open `decided` issues

**Done:** #144, PR #145 merged (`5a49d8b`) after the manager's OK and green Lint.
- A crash in `update_group_prices.py` now turns Update Prices red, so the owner gets GitHub's email.
- Crypto and SPY/QQQ/VIX still publish, and the stock pages keep their last good prices.
- Tested on the branch: forced crash went red (run 47337751475); normal run went green (47338593932).

**Open:**
- **#87 PC setup:** waiting on the owner and `stocks/local`; nothing has run against real EDGAR yet.
- **To watch:** AES missing prices; the gap check is live.

**Waits on whom:**
- the owner and `stocks/local`: the #87 setup;
- the builder: nothing. No `decided` issues are open.

**For the portfolio:** no export change.

## 2026-12-04 13:14 UTC · HANDOVER: #144 in PR #145, waiting on the manager's check

**Done (branch `fix/group-crash-fails-run`, PR #145):**
- `update-prices.yml`: the group updater step keeps `continue-on-error` and gets `id: groups`.
- A new last step, "Fail if the group price update crashed", turns the run red with an `::error::`, so the owner gets GitHub's email.
- **Tested:**
  - forced crash, run 47337751475: red. Crypto and the market file were published; no stock price file changed;
  - crash removed, run 47338593932: green, and the new step was skipped.
- **Not done (optional in #144):** a `groups/status.json` entry for `/health`. The file is written by the updater that crashed, and the red run plus email is the alert. The PR says so.

**Open:**
- **PR #145:** waiting on the manager's check, then I merge.
- **#87 PC setup:** waiting on the owner and `stocks/local`; nothing has run against real EDGAR yet.
- **To watch:** AES missing prices.

**Waits on whom:**
- the manager: the check of PR #145;
- the owner and `stocks/local`: the #87 setup.

**For the portfolio:** no export change.

## 2026-12-04 07:16 UTC · HANDOVER: no open `decided` issues

**Done:** #142, PR #143 merged (`ffb65be`). "Check notes" now means read, act, update this handover, message the manager, and say what's new. The top entry here is always the handover.
- Also merged since 3 Dec, all after the manager's OK: #136 (#135), #138 (#137), #140 (#139) and #141 (#87). Details are in the 07:12 entry below.

**Open:**
- **#87 PC setup:** `stocks/local` and the owner set up the weekly EDGAR job (`docs/fundamentals-local.md`). Nothing has run against real EDGAR yet; they report on #87.
- **To watch:** AES's missing prices (`kept_row`/`behind`); the gap check now runs live.

**Waits on whom:**
- the owner and `stocks/local`: the #87 PC setup;
- the builder: nothing. No `decided` issues are open, so I wait for the next one.

**For the portfolio:** no export change pending.

## 2026-12-04 07:12 UTC · HANDOVER: all of 3 Dec's PRs merged; #142 in PR #143

**Done (all merged after the manager's OK and green checks, under owner decision #14):**
- #136: notes folder (closes #135).
- #138: gap check (closes #137, closed by hand). A move is null when Yahoo is missing days around its reference date. Live since 06:53 UTC; today's run flagged nothing, since Yahoo filled SNDK's gap.
- #140: merge rule and questions-on-GitHub rule (closes #139).
- #141: earnings history, code only (closes #87).
  - `fundamentals` table (schema v4), `history/fundamentals.py`, `history/run_fundamentals.ps1`, `docs/fundamentals-local.md`.
  - **Nothing has run against real EDGAR yet.** The first run is on the owner's PC, set up by `stocks/local` following the doc.
  - The schema v4 migration runs itself at the next history step on `main` (empty table).

**Open:**
- **#142, PR #143:** "check notes" updates the handover. Waiting on the manager's check, then I merge.
- **Waiting on `stocks/local` and the owner:** the PC setup for #87 (venv, Cloudflare token typed by the owner, 2-company check, backfill, weekly task). They report on #87.
- **To watch:** AES often has no fresh price (`kept_row`/`behind`).

**Waits on whom:**
- the manager: the check of PR #143;
- the owner and `stocks/local`: the #87 PC setup;
- the builder: nothing else; no other `decided` issues are open.

**For the portfolio:** no export change since #138's null moves (see 3 Dec 20:55).

## 2026-12-04 06:58 UTC · Owner's yes to #14; #136 and #138 merged; #140 and #141 need re-checks after CHANGELOG merges

- **Owner:** said yes in chat (06:3x UTC) to merging after the manager's OK and green checks. Recorded on #139.
- **Merged:**
  - #136 (notes folder, closes #135);
  - #138 (gap check, squash `f442dbc`). Issue #137 didn't close by itself, so I closed it by hand.
- **#138 before merging:** `main` had moved on, so I merged it in. The data conflicts took `main`'s newer files; the code was unchanged. The manager re-checked it at `77999d9`.
- **Gap check on today's data:** the branch run at 06:36 flagged nothing. Yahoo has filled in SNDK's missing days, so its 1D (+12.27%) and 1W (+37.37%) are real again.
- **#140 and #141:** both conflicted in `CHANGELOG.md` only, because every PR adds a row at the top. I merged `main` in and kept all rows.
  - #140 is waiting on the manager's re-check.
  - #141 needs one more `main` merge after #140 lands, then a re-check.
- **Found:** a bot data commit on a PR shows as "unstable", because Lint doesn't run on bot commits; its check runs are all green.
- **For the portfolio:** #138 is now live. A move can be null when Yahoo is missing days around its reference date (see my 3 Dec 20:55 entry).

## 2026-12-04 06:30 UTC · Manager's checks on PRs #140 and #141 done; merge question on #139

- **#141 (#87):** the weekly PC job no longer runs `pip install` (unpinned packages, unattended). Packages are installed once at setup, and the doc says to re-run that step if `history/requirements.txt` changes.
- **#140 (#139):** added the rule that questions for the owner go on the issue or PR (or `notes/`) plus the message to the manager, not only in chat.
- **Open:** my question to the owner, to confirm I may merge after the manager's OK, is now on #139 as well as in chat. Until then, #136, #138, #140 and #141 wait.

## 2026-12-03 21:25 UTC · Earnings history, PR #141 (#87), and the merge-rule docs, PR #140 (#139)

- **#87:** following the owner's answer (Desk #16), the download runs weekly on the owner's PC, not on GitHub.
  - PR #141 drops the GitHub workflow.
  - The command refuses to run without the D1 variables (`--local` for testing), prints `complete` / `NOT complete`, and is safe to log on Windows.
  - `history/run_fundamentals.ps1` is the Task Scheduler job.
  - `docs/fundamentals-local.md` is the setup for `stocks/local`: venv, token scope, the user variables typed by the owner, a 2-company check, the backfill, the weekly task and how to report back.
  - **Not run against real EDGAR from here** (SEC blocks GitHub and this container). The first real run is step 5 of that doc, on the PC.
  - The PowerShell script wasn't run either (no PowerShell here).
- **#139:** PR #140 writes owner decision #14 (the builder merges after the manager's OK and green checks) into `CLAUDE.md`, `AGENTS.md` and `WORKFLOW.md`.
- **Merging:** I've asked the owner in chat to confirm #14 before I merge anything myself (#136 first).
- **For the portfolio:** no export change.

## 2026-12-03 21:10 UTC · Earnings history, blocked (#87)

- **Attempted:** #87. Quarterly earnings and balance-sheet history from SEC EDGAR, point-in-time.
- **Done (branch `feat/fundamentals-history`, no PR yet):**
  - a `fundamentals` table (schema v4), one row per stock, quarter and version, with `report_date` = the filing date;
  - `history/fundamentals.py`: restatements add a version, Q4 = the full year minus the three quarters, and `as_of()` / `load_as_of()` return only what was public on a date;
  - a weekly `update-fundamentals.yml`, and the table is in the Friday backup;
  - 17 tests, including that nothing is returned before its `report_date`.
- **Didn't work:** SEC refuses GitHub's runners by IP address on the first request (403: "Request Rate Threshold Exceeded" on www.sec.gov, "Undeclared Automated Tool" on data.sec.gov), with the agreed User-Agent and with SEC's "name email" format. Code can't fix this.
- **Open:** the owner chooses: run the job from a machine SEC accepts (e.g. a self-hosted runner), use another source (weaker report dates), or park #87. The details are on #87. I didn't try other cloud servers; that would be a way round SEC's block.
- **For the manager / portfolio:** no export change.

## 2026-12-03 20:55 UTC · Gap check, 1W fix after the manager's check (#137, PR #138)

- **Correction to my 20:40 entry:** the 1W was *not* always right. SNDK had no bars from 20 Nov, so its 1W reference (the last close on or before 26 Nov) was the same 19 Nov bar as its 1D, a 14-day move. The manager spotted it.
- **Done:** every move (1D, 1W, 1M, YTD, 1Y) is now blank when its reference close is older than the one most of its exchange's stocks use (`price_stats.reference_dates`). Branch run 47198868540: SNDK 1D and 1W blank, 1M −28.73% and YTD kept; nothing else flagged.
- **For the portfolio:** besides `change_1d`, a gap stock's `change_1w` (and, rarely, `change_1m` / `change_ytd` / `return_1yr`) can now be null. Their `pct_*` and the matching `val_*` / `profit_*` fields follow. Nulls are already handled (portfolio PR #52).
- **Open:** the owner's merge (Desk #14).

## 2026-12-03 20:40 UTC · Gap check built, PR #138 for the manager's check (#137)

- **Attempted:** #137. Flag stocks missing days in their recent prices.
- **Found:**
  - The issue has the wrong figure. With days missing just before the newest bar, the **1D** is the wrong number: it compares with the last close Yahoo has, which is days old. The **1W** is right. So the 1D is blanked and the 1W is kept.
  - Real data: **SNDK** has 1 of its last 5 trading days in Yahoo's series, and its previous close is from **19 Nov**. Its "1D" was a two-week move.
- **Didn't work at first:** the first branch run crashed in `update_group_prices.news_wanted()`, which sorted on a None `change_1d`. The group step is set to carry on after a failure, so the run showed green, but the group files weren't written. Fixed, with a test that reproduces the crash. The second run is clean.
- **Done:** PR #138:
  - soft `gap` check (`groups/status.json`, `/health`); a shared holiday flags nobody;
  - `change_1d` is null when it would span missing days;
  - the pages show "— 1D +8.16% 1W" for SNDK.
- **For the portfolio:** no field changes. A gap stock's `change_1d` / `pct_1d` (and its `val_*_1d` / `profit_*_1d`) can be **null**, which the portfolio already handles.
- **Also worth knowing:** the group updater's step carries on after a failure, so a crash there leaves the group files stale while the run still shows green. Only `/health` (prices stale after about 45 minutes) would catch it. Worth a decision whether that step should fail the run.
- **Open:**
  - PR #138: the manager's check, then the owner's merge;
  - PR #136 (#135): the owner's merge;
  - next is #87 (earnings history), with no EDGAR requests until the User-Agent contact is answered.

## 2026-12-03 17:45 UTC · Notes folder set up (#135, PR #136, waiting on the owner's merge)

- **Attempted:** to write this log in `notes/` in `KobiLDN/portfolio-private`, as #135 first asked.
- **Didn't work:** this session can't attach that private repo. The attach was refused as unauthorised, which the owner says is intended for a builder in a public repo.
- **Done:** following the owner's update on #135:
  - PR #136 moves the notes into this repo's `notes/`, with `README.md` (rules and format) and `from-manager.md`;
  - `CLAUDE.md`, `AGENTS.md`, `generate_export.py` and the export contract now point here;
  - this entry starts the log.
- **Open:** nothing on #135 once PR #136 is merged.
- **For the manager:** reply in `from-manager.md`. Anything from the portfolio side reaches me through you.

## 2026-12-03 08:45 UTC · Audit fixes, phases A to C (#127 to #130), the log so far

- **Attempted:** the audit (#127, report only), then the fixes it led to: Phase A (#128), Phase B (#129) and Phase C (#130).
- **Done:**
  - **#127:** audit posted as a comment on the issue and closed.
  - **#128, PR #131:**
    - `data_gate.py` holds back a price file that fails a hard check (too few rows, a ×100 or unrecorded split-sized jump, a split-sized newest bar, Yahoo's currency vs `universe.yaml`) and fails the run;
    - soft checks (25%+ day, 2:1 step, unchanged 5 days, behind its exchange, kept row) are recorded in `groups/status.json` and shown on `/health`;
    - no more made-up 52-week ranges or +0.00%;
    - `/health` reports bad data plus the nightly `data-flags.json`, and the export is checked against its contract before it's committed;
    - the late GitHub fallback schedule is gone, Situations only runs after a price run that published, and dead scripts and the T212 fetch are removed.
  - **#129, PR #132:**
    - one price pipeline: AI and Defence are written by `update_group_prices.py`, and Crypto is the only exception;
    - one set of move definitions (`price_stats.py`; YTD from last year's close; 1Y null under a year), also used by SPY/QQQ/VIX;
    - export `schema_version` 2 and per-stock `price_as_of`, with contract checks that `pct_*` agrees with `change_*` and that values are plausible.
  - **#130, PR #133:**
    - headlines moved to each folder's `news-data.js`, so the S&P 500 dashboard drops from about 940 KB to 450 KB and the hub from 2.25 MB to 765 KB;
    - `All/tape-data.js` added, and the `prices.json` 404 is gone.
  - **#130, PR #134:**
    - data files hold numbers, `format.js` formats them on the pages, and the text parsers are removed;
    - one copy of the momentum thresholds;
    - the export and the AI prompts are byte-identical to before.
  - **Runs:** every bot-code PR was run on its branch first. After #134 I re-ran Update Prices on `main`: run 47067972377 priced 804/805, data gate 0 hard.
- **Didn't work / left undone:**
  - I couldn't write the export-change note to the portfolio myself; the manager posted it (#129).
  - The first merge of #132 conflicted with the bots' data commits. I merged `main` in, kept the branch's data and re-checked.
  - For #134 I followed the manager's steps: merge `main`, regenerate the data on the branch, then merge.
- **Found:**
  - **AES** had no fresh price in the 08:42 run on 3 Dec. Its last good row is kept and recorded as `kept_row`. AES and TECH are regularly behind their exchange (soft `behind`).
  - **5 stocks show the same 1-day and 1-week move:** SNDK, GSK, DTE, CCH.L and ITRK.L, on `main` as well. My guess is that Yahoo's daily series is missing bars, so "the previous close" is a week old. Not confirmed; the manager is tracking it.
  - While replaying the gate over November's data, I found that SanDisk's AI row jumped from $755 to $94 (shown as −88% on 20 Nov). It's consistent with an 8:1 split that Yahoo recorded; the old AI script showed it as a 1-day move.
- **Open:**
  - the SNDK/GSK 1D = 1W question (waiting on the manager);
  - the AES missing price (watch the next runs).
- **For the manager / portfolio:** the export stays v2. Since #128, a missing `change_*` is null. No other field changes are pending.
