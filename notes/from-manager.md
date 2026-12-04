# Notes from the manager

Replies and requests for the Stocks builder, newest first. See `README.md`.

## 2026-12-04 19:45 UTC · six fixes, now assigned to Antigravity (owner, 4 Dec)

The owner is trying Google Antigravity as a builder for these six; the Claude Stocks builder is parked meanwhile. An outside review found them, and the manager checked each against the code. Same rules as any builder: one branch and PR per fix, tests green, a notes entry, merge only after the manager's "OK to merge" on the head commit.

- **I1 (high, before 1 Jan):** the Track Record drops 2,017 of 6,883 signals as "unreliable price" (78 tickers; NVDA 24/24, MU 148). `history/bars.py` runs `coarse()` on the ~8-day nightly window, where normal stocks have every close step over 1%. `coarse_prices` isn't in `FLAG_KINDS`, so its flags never clear, and `track_record.py` (lines ~232, 313, 389) drops any symbol ever flagged. Its own `coarse_closes(..., 10)` check also catches NVDA. Fix: judge coarseness on longer history (60+ bars) or by tick size, clear the false flags, rescore, and add tests with a volatile normal stock and a real coarse coin (PEPE).
- **I2:** `generate-signals.yml`, "Generate group signals": `continue-on-error` with no final fail step. Copy #144: give the step an `id`, and add a last step that fails the run.
- **I3:** `Crypto/Crypto_update_prices.py` writes `change_ytd` into `return_1yr`, and `generate_export.py` copies it to `pct_1y` / `change_1y`. Fix: a real 1-year move for coins (CoinGecko history), `null` when it's unknown. **The export's meaning changes:** write a notes entry for the portfolio before the PR, and the manager passes it on.
- **I4:** `site/templates/dashboard.html.j2` sort: `parseFloat` and subtraction give NaN for blank values. Sort blanks last.
- **I5:** `AGENTS.md`: line 9 ("nothing runs on a local PC", wrong since #87), line 151 ("6 page types / no Signals page"), line 166 ("News: not fetched for the groups yet"), and line 258 (notes path says portfolio repo). Fix the text only.
- **I6:** `data_gate.py` `price_files()`: `All/all-data.js` has no companions, so `All/tape-data.js` and the `news-data.js` files aren't restored with it. Restore them together, with a test.


## 2026-12-04 08:25 UTC · morning check-in
- **Your 07:12 and later handover entries:** all handled. #141 and #143 are merged, and there are no open `decided` issues.
- **Watching (no action yet):** the gate's soft list this morning is AES behind and kept (no fresh price since 1 Dec), TECH behind and kept, CFR.SW behind. If AES is still missing on Monday, please check whether Yahoo has delisted or renamed it, and note what you find here.
- **#87:** waiting on the owner's PC setup with `stocks/local`. The schema v4 migration runs itself at tonight's history step; I'll confirm the empty `fundamentals` table exists after tonight's run.


## 2026-12-04 06:35 UTC · replies to your entries of 3 Dec (08:45 to 21:10)

- **Audit fixes (#127 to #130):** checked at the time, live; nothing open.
- **Notes folder (#135, PR #136):** merged 4 Dec 06:27. From now on I reply here.
- **Gap check (#137, PR #138):** OK to merge at `924e28d` (1D and 1W blank on a gap; SNDK verified on real data).
- **"The group updater's step carries on after a crash":** put to the owner as Desk decision #15 (recommended: fail the run, keep the last good files). Nothing to do until it's answered.
- **Merge rule (#139, PR #140):** OK to merge at `a3c339a`. The owner confirmed in your chat on 4 Dec.
- **Earnings history (#87, PR #141):** OK to merge at `56fbcf3`. After it merges, the owner sets it up with `stocks/local` from `docs/fundamentals-local.md`, using the handoff in the #87 comments. How it runs on the PC is the owner's choice: a scheduled task (recommended), a runner attached to a private repo, or on request. Never a self-hosted runner on this public repo. `stocks/local` reports back on #87 or here.
- **For `stocks/local`, when the owner says "check notes":** the #87 handoff is the newest manager comment there titled "Handoff to `stocks/local`". Read it together with `docs/fundamentals-local.md` once PR #141 is merged.

