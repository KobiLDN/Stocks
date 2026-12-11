# Stocks — Architecture & Technical Reference

Detailed technical reference for `KobiLDN/Stocks` (short standing rules for every AI live in root [`AGENTS.md`](../AGENTS.md); incident recovery in [`docs/RUNBOOK.md`](RUNBOOK.md); shipping workflow in [`docs/WORKFLOW.md`](WORKFLOW.md)).

## Session role

This session manages **Stocks only**. The portfolio dashboard is a separate project in the private repo `KobiLDN/portfolio-private` — see [Portfolio dashboard](#portfolio-dashboard-separate-private-repo) for what it reads from this site.

**Almost everything runs in the cloud** (since Nov 2026). The bots run on GitHub Actions (started by cron-job.org — see `WORKFLOW.md`), and the site is served by Cloudflare Pages; there is no `dev` branch. The one local job is the weekly SEC EDGAR fundamentals download (#87, `docs/fundamentals-local.md`), which runs on the owner's PC because SEC blocks GitHub Actions IPs.

Worktrees are disabled (`"worktree": false` in `.claude/settings.json`).

## BRANCH RULES — READ BEFORE TOUCHING ANYTHING

> **There is one branch: `main`. It is the live site.**

| Branch type | Purpose | Who pushes |
|---|---|---|
| `main` | Live production — bots push data updates here directly | Bots + PR merges |
| `fix/*`, `feat/*`, `docs/*` | Short-lived feature branches for code changes | Agent, deleted after PR merges |

- Code changes go via a feature branch + PR. Never commit code directly to `main`.
- Bots (prices, news, signals, exports) push directly to `main` — no PR needed.
- Create feature branches from the latest `main`: `git checkout -b fix/description origin/main`
- Open a PR, let Cloudflare build the preview; once the manager's check (an OK-to-merge comment covering the head commit) is on it and the checks are green, the builder merges → goes live (owner decision #14, #139).
- Delete the branch after the PR merges.
- Never force-push `main`.

---

## Read order before editing

1. `AGENTS.md` (root — short standing rules for every AI)
2. `docs/ARCHITECTURE.md` (this file — deep technical reference)
3. `docs/WORKFLOW.md` (repo structure + single-folder shipping process)
4. `docs/CHANGELOG.md` (newest entry is first row under the header)
5. `ISSUES.md` in `KobiLDN/stock-desk` (backlog of planned work)
6. **GitHub Project board** — [github.com/KobiLDN/Stocks/projects](https://github.com/KobiLDN/Stocks/projects) (issues + task tracking)

## Workflow

Changes are developed via feature branches + PRs from the managers `stocks-ag-cloud` (Antigravity cloud), `stocks-ag-local` (Antigravity on the owner's PC) or `stocks-claude-local` (Claude on the owner's PC); a session never checks its own PR. Local clones live in `C:\ai\Programs\Stocks\` (owner rule: all AI work under `C:\ai\`): `antigravity` (Antigravity), `claude` (Claude, session `stocks-claude-local`), `jobs` (runs the weekly SEC earnings task; nobody edits it, so either PC session can look after it) and `stock-desk` (the private records repo).

### The 3-step workflow for code changes

1. **Branch** — `git checkout -b fix/description origin/main`
2. **Make changes** — commit, `git push -u origin fix/description`
3. **PR** — open a pull request → Cloudflare builds a preview URL → the manager checks it → the builder merges once the checks are green (owner decision #14) → live

Merging the PR is going live. Feature branches are deleted after merge.

## After every edit

When you make a change, update these in the same commit:

1. **`docs/CHANGELOG.md`**
   - Prepend one new table row (immediately under the header) with **date** (`YYYY-MM-DD BST`), AI Name, **Where** (`Desktop`, `Mobile`, or `Web`), and what changed — **newest first**

Note: `last-updated` and `fx-rate` in `index.html` are now set dynamically from `prices-data.js` — do not manually edit them.

## Version scheme

- Project starts at `v1`.
- Each meaningful commit increments minor by `0.1` (v1 → v1.1 → v1.2).
- Reserve `v2` for a major redesign or significant structural overhaul.
- After `v1.9` comes `v1.10`, `v1.11`, etc.

## Site structure

```
Stocks/
├── index.html            ← Stock Hub (market overview, SPY/QQQ/VIX cards, group heatmap, top picks)
├── situations.html       ← Situations: unresolved events with the AI's odds (situations/situations-data.js)
├── track-record.html     ← every pick scored; run review (track-record.json, rebuilt nightly)
├── calendar.html         ← per-stock 12-month green/red trading-day grid (calendar/index.json + calendar/stocks/*.json)
├── news.html, glossary.html, market.html (redirect)
├── post-tags.js          ← client-side market-moving post & quote badge/filter across all 20 News pages (#155)
├── yahoo_client.py       ← single shared Yahoo Finance adapter used by all 5 price/history/classify callers (#153)
├── universe.yaml         ← master list: assets (markets, isin, currency, sector, industry, t212), themes, overrides
├── universe.py / universe_classify.py / index_refresh.py   ← load + validate / classify / quarterly index refresh
├── groups_config.py      ← the 15 market + sector groups (shared by the price bot and site/build.py)
├── update_group_prices.py← prices, fundamentals, headlines for every group → markets/*, sectors/*, All/*.js, groups/*
├── generate_group_signals.py ← AI runs for the 11 sectors + FTSE 100; derived S&P 500 / Nasdaq-100 / Europe
├── generate_situations.py, generate_export.py, update_market.py, momentum_screener.py, signal_meta.py
├── markets/<id>/         ← sp500, nasdaq100, ftse100, europe: 7 generated pages + prices-data.js + signals-local.*
├── sectors/<slug>/       ← the 11 sectors: same
├── All/                  ← every stock: all-data.js, news-data.js, 7 pages with shared filters (all-filters.js)
├── AI/, Defence/, Crypto/← themes with their own price script, signal run and pages
├── trading/              ← Trading Hub (Decisions #22–#25): Swing/FX overview, Futures, Options, Trade Log, Encyclopedia, Traders, bots/ & data/
├── Biotech/, Energy/, MegaCap/, Tech/ ← retired (#88): redirect pages only → All pages with ?theme=…
├── site/                 ← templates + build.py (generated pages; CI checks they are current)
├── history/              ← D1 history: snapshot, bars, fundamentals (#87 PC), calendar_data, import_signals, track_record, backup
├── calendar/, situations/, exports/, groups/, index_members/   ← bot outputs
├── docs/                 ← ARCHITECTURE.md, CHANGELOG.md, RUNBOOK.md, WORKFLOW.md, DESIGN.md, MIGRATION.md, fundamentals-local.md
├── functions/health.js   ← /health (rules in monitoring/freshness.js)
└── monitoring/           ← page check, export contract test, freshness rules
```

## Leaf pages (News, Glossary, Situations, Track Record, Calendar)

`news.html`, `glossary.html`, `situations.html`, `track-record.html`, and `calendar.html` are leaf pages: they have a **left-rail only**, no nav-panel or bottom-tabs. (`market.html` is now only a redirect, and the old `rss.html` is gone: the RSS headlines are on `news.html`, from `rss-data.js`.) Key rules when editing:

- `body[data-layout="rail"]`: same as sector pages, but no `<div class="nav-panel">` block
- All hrefs are **root-relative** (`news.html`, `AI/index.html`, not `../AI/...`)
- Cross-sector JS fetches use root-relative paths: `'AI/prices-data.js'` not `'../AI/prices-data.js'`

**`glossary.html`** (left-rail leaf page, 📖 below Technology): every definition is one entry in the `GROUPS` array in the page; entries have an `id` for deep links (`glossary.html#conf`). **When you add a column, metric or signal type to the site, add its glossary entry in the same PR**, and write it from how the code really computes it.

**`situations.html`** (rail item 🧭 *Situations*) lists stocks with an unresolved event that could move the price a lot (leadership, takeover, regulator, court, trial, results, ...). `generate_situations.py` runs after every price update on `main` (`generate-situations.yml`, workflow_run of Update Prices): it picks up to 60 candidates from `All/news-data.js` headlines with event words, big moves while in the news, and every still-open situation, then asks the AI (same model as the signal runs) for 2-4 outcomes each with a probability and a 1-month price move. It writes `situations/situations-data.js` (page), `situations/situations.json` (state between runs) and appends each first flag, with that day's price, to `situations/flags.json`. `history/track_record.py` scores each flag 30 days later (`situations` in `track-record.json`): did a 10%+ move happen as often as stated (Brier score vs the base rate of any stock moving that much), and did the lean get the direction right. The page shows that scoreboard. Never present it as a forecast of direction.

**`track-record.html`** (left-rail leaf page, rail item 🏁 *Track Record* in `nav.js`) reads `track-record.json`, which `update-history.yml` rebuilds nightly from the history database (`history/track_record.py`). The page only reads that file. Its plain-English findings are computed from the data in the browser, so they stay true as results change. Don't hard-code conclusions. Since #88 PR 10 it also shows returns **in pounds** (stock and SPY converted at the entry and exit days' closing rates: `history.db.BENCHMARKS` adds GBPUSD=X, GBPEUR=X, GBPJPY=X; SAR is pegged to the dollar), **London picks vs the FTSE 100** (ISF.L, same window), and the **run review**: each signal run's AI picks vs every stock in its own list, per run date, 1-month excess; a run with at least 10 finished run dates whose median date is behind random is flagged for the owner's quarterly review (`run_review` in the JSON). Nothing pauses a run automatically.

## Trading Hub (`trading/`, Decisions #22–#25)

Consolidated from `KobiLDN/swingtrading` into `trading/` so Swing, Futures, and Options live on the same Cloudflare Pages site (`stocks-4qw.pages.dev/trading/`) with unified `shared.css` theming and a **📈 Trading Hub** left-rail link (`nav.js`), while staying completely isolated from `universe.yaml`, `exports/`, `history/`, and `portfolio-private`.

- **Pages:** `trading/index.html` (Swing/FX & macro overview), `trading/futures.html` (ES/MES, NQ/MNQ, GC/MGC, CL/MCL, 6E, 6B contract specs, tick/contract-size risk calculator, Asia/London/NY sessions & weekly CFTC COT), `trading/options.html` (SPY, QQQ, IWM, GLD, USO, SLV — CBOE IV30, ATM-straddle expected moves, Call/Put OI & Net Dealer GEX strike walls, Max Pain, interactive strategy payoff & risk calculator with SVG diagram, unusual activity scanner), `trading/trade-log.html` (renders `trading/trade_log.md`, including the `Options Trades` table with Strike/Expiry/DTE/Premium), `trading/encyclopedia.html`, and `trading/traders.html`.
- **Bots & data (`trading/bots/`, `trading/data/`):** `update_prices.py` (Twelve Data via `TWELVE_DATA_API_KEY`), `update_futures.py` (Yahoo continuous futures + CFTC Socrata API, free), `update_options.py` (CBOE delayed quotes, free), `update_calendar.py`, `generate_analysis.py` (OpenRouter via `OPENROUTER_API_KEY`), `update_news.py`, `update_forecasts.py`. Unit tests run in CI via `python -m unittest discover -s trading/bots -p "test_*.py"`.
- **Workflows:** `.github/workflows/trading-prices.yml` runs **3×/day Mon–Fri** at session opens (`07:30 UTC` London, `13:30 UTC` NY, `21:30 UTC` US close) with `concurrency: trading-prices`. `.github/workflows/trading-analysis.yml` triggers on `workflow_run` with a lightweight `gate` job so daily AI analysis runs **once per weekday** (London-open slot or manual `workflow_dispatch`).

## Data architecture — how pages get their data

Every folder's `prices-data.js` is the source of its pages' live data. `update_group_prices.py` writes all of them (the market and sector groups, `All/all-data.js`, `All/news-data.js`, and since #129 the AI and Defence folders' `prices.json` + `prices-data.js`). Crypto is the one exception: `Crypto/Crypto_update_prices.py` (CoinMarketCap and CoinGecko).

| Page | Data source | Notes |
|---|---|---|
| `index.html` | `prices-data.js` | Table built dynamically via `buildTable()` |
| `metrics.html` | `prices-data.js` | Fully dynamic |
| `news.html` | `news-data.js` (+ `prices-data.js` for the tape) | Headlines live only here (#130) |
| `calculator.html` | `prices-data.js` | Fully dynamic |
| `heatmap.html` | `prices-data.js` | Fully dynamic |
| `charts.html` | `prices-data.js` | Sidebar built via `buildSidebar()` |
| `signals.html` | `signals-local.json` | Separate AI-generated file |

**Numbers are numbers (#130):** the data files hold numbers: `change_1d` is `1.23` for +1.23% (`null` when unknown), `return_1yr` is `266`, `price_gbp`/`low_gbp`/`high_gbp` are pounds as numbers, and a speculative stock has `"speculative": true` (the page adds the `*`). Pages format them with `format.js` (`pctText`, `pctNum`, loaded before each page's code); Python reads them as they are (`price_stats.as_number`), and the AI prompts and the export turn them back into the same text as before (`price_stats.pct_text`), so neither changed. Only `history/` still parses text, because it reads old files from git. The momentum-screen rules live once, in `momentum_screener.py`.

**Headlines (#130):** each folder's headlines are in its own `news-data.js` (`window.NEWS_DATA = {updated, stocks: [{ticker, company_name, category, news}]}`), loaded only by that folder's News page. `prices-data.js`, which every page loads, has no `news` (it was half the S&P 500 file). The AI/Defence `prices.json` keep headlines for their signal runs; Crypto's price files keep them too (the export and All read them there). `All/tape-data.js` holds the 80 biggest stocks for pages whose only need from `all-data.js` was the ticker tape (All → News).

### Price moves: one definition (#129)

Every stock, ETF and index on the site, and in the export, uses `price_stats.py` (Crypto excepted: its moves are CoinMarketCap's 24h/7d/30d). From daily closes, the newest bar possibly today's, still trading:

| Move | Compared with |
|---|---|
| 1D | the close before the newest one |
| 1W | the last close on or before 7 calendar days before the newest bar |
| 1M | the last close on or before 30 calendar days before |
| YTD | **the last close of the previous calendar year** |
| 1Y | the last close on or before 365 calendar days before |
| 52-week range | the highest daily high and lowest daily low within those 365 days |

A move whose reference close doesn't exist (a listing under a year old has no 1Y) is empty (`null`, shown as —), never 0. Change a definition only in `price_stats.py` (tests in `test_price_stats.py`) and this table.

### Market and sector groups (#88)

**`groups_config.py`** is the one definition of the 15 groups, shared by the price bot and the page builder so they can't disagree:
- **Groups and paths:** markets `sp500`, `nasdaq100`, `ftse100` live in `markets/<id>/`; the 11 sectors in `sectors/<slug>/` (e.g. `sectors/health-care/`).
- **Europe (#110, phase 2):** one group `europe` at `markets/europe/` holds the members of four indexes: `universe.EUROPE_MARKETS` = `eurostoxx50`, `dax`, `cac40`, `smi` (each stock keeps its own index tags in `markets`). Its Dashboard and Metrics have an **Index** filter (template option `index_filter`, Europe only). Its Signals page is *derived* (the sector runs' European picks, like S&P 500 / Nasdaq-100); there is **no Europe AI run** until the run review shows the runs are worth it. The four index ids are in `universe.MARKETS` but not in `MARKETS_ORDER`, so they get no page sets of their own. Exchanges `XETRA`, `EURONEXT`, `MIL`, `BME`, `HEL`, `SIX` (suffix → exchange and T212 letter in `universe_classify.EU_EXCHANGES`; trading hours in `history/track_record.SESSIONS`); currencies EUR and CHF. Both listings are kept when a company also trades in the US (ASML and ASML.AS).
- **One entry per listing:** RR. and RR.L are one share, so a group keeps RR.L.
- **Categories:** the sector on market pages. On sector pages, the industry: Health Care uses its 4 groups; the others show the 7 commonest industries (9 above 80 stocks) and put the rest under "Other". ICB/Yahoo industry names are mapped to the GICS ones first (`INDUSTRY_ALIASES`).
- **Colours, and the TradingView symbol** for the charts page.

**Prices:** `update_group_prices.py` (run by `update-prices.yml` after the theme price scripts, 3× a day) prices every stock in the groups and writes one compact `prices-data.js` into each group's folder, next to its pages. The format is the sector pages' `window.PRICES_DATA` plus `fx` and, per stock, `markets`, `sector`, `industry`, `themes`, `t212`, `currency` and `price_as_of`. Each page loads only its own group's file.

**Pages:** `site/build.py` renders all 7 page types per group (including Signals, #88 PR 8) from the same templates as the themes. The pages are two folders deep, so templates take `root` (`../` for themes, `../../` for groups); the group settings are generated in `group_configs()`, with shared wording from the Tech pages. Group dashboards add a "not on T212" mark and a "Hide stocks not on T212" box (`{% if s.t212 is defined %}` blocks, so the theme pages are unchanged).

**All pages (#88 PR 7):** `update_group_prices.py` also writes `All/all-data.js` (`window.ALL_DATA`): every stock once, ~720 rows including the coins from `Crypto/prices-data.js`, with `markets`, `sector`, `themes` (keys `ai`, `megacap`, ...) and `t212`. The All Dashboard, Metrics, What-If and Heatmap pages load only that file and use `all-filters.js`: market / sector / theme selects, "Hide stocks not on T212", debounced search, all kept in the URL (`All/?theme=ai`, `?market=ftse100&t212=1`). The tables draw 50 rows at a time ("Show 50 more"; What-If totals still cover every filtered stock). The All Heatmap groups tiles by the 11 sectors + Crypto, biggest sector first, sized by market cap by default ("Size by: Market cap / Move"). All Charts shows the 3 biggest per theme, or the 6 biggest of one sector. **All News still reads the theme price files:** only those carry headlines until news is collected per #88 PR 8.

**Home page:** "Markets & Sectors" tiles (median 1D / 1W per market and sector, from `All/all-data.js`, each linking to its page) sit above the theme tiles. `index.html` doesn't load `shared.css`, so a rail style added there must be copied into its own `<style>` (as `.rail-section` is).

**Signal runs for the groups (#88 PR 8):** `generate_group_signals.py` runs one AI call per sector (11) and for the FTSE 100, 4 at a time, in `generate-signals.yml` after the theme runs (Mon/Wed/Fri). Same model, pick format, variant tags and momentum notes as the theme runs; the prompt is built from the group's name, categories and a one-line "what matters" (`GROUP_FACTORS`). Output: `<group path>/signals-local.json` + `.js`. The **S&P 500 and Nasdaq-100 have no run of their own** (revised plan, point 1): their Signals pages show the sector runs' picks that are members, ordered by confidence, each tagged with its sector and rank (`"derived": true`). `history.snapshot signals` records the group runs with their stock lists and skips derived files. A branch run of the workflow commits to its own branch, never to `main`.

**Menu:** `nav.js` lists Markets (S&P 500, Nasdaq-100, FTSE 100, Europe, Crypto), Sectors (11) and Themes (AI, Biotech, Defence, Energy, Mega-Cap, Tech; Biotech, Energy, Mega-Cap and Tech open the All pages with that theme filter, keeping the page type), with section headings (`.rail-section` in `shared.css`). Add a group to `_RAIL_SECTIONS` there.

- **Prices:** batched 1-year daily downloads (100 symbols a call). A stock missing from a batch, or a day behind its own exchange, is fetched again on its own; a bar with no close takes the live quote's price.
- **Currency:** converted to GBP/USD with the day's FX; GBp, EUR, JPY and SAR (pegged to USD) are handled.
- **Fundamentals:** at most once a day per stock, in `groups/fundamentals.json`, time-boxed to 15 min a run, with backoff.
- **News:** Yahoo headlines + VADER sentiment for every live run's picks, each group's 5 biggest risers and fallers, then the theme stocks (in that order); at most every 6 h per stock, in `groups/news.json`, time-boxed to 6 min a run; lists older than 7 days are hidden.
- **Failures:** a stock that fails keeps its last good row (`price_as_of` shows its age). If more than half fail, nothing is written and the step fails, but it can't block the theme prices.
- **Freshness:** `groups/status.json` is part of `/health`'s Prices stream.

## Adding a stock to an existing sector

1. **`universe.yaml`** (repo root, the master list): if the asset is new, add it under `assets` (`name`, `exchange`, `yahoo`, plus `special` / `speculative` / crypto IDs if needed); then add `["TICKER", "category"]` to each sector it belongs to under `sectors`. Run `python universe.py --write-links` to regenerate `asset-links.js` (where each ticker links to: CoinGecko for coins, Yahoo with the right suffix otherwise), then `python universe.py` to check both. CI fails if `asset-links.js` is stale. The price scripts no longer hold their own lists.
1b. **ISIN, currency, sector, "on T212"** (#88): run `python universe_classify.py --catalogue ../portfolio-private/t212-instruments.json` (needs the private portfolio repo attached, plus Wikipedia and Yahoo access). It fills `isin`, `currency`, `sector` (+ `sector_src`, `industry`) and `t212` for every asset. Sector comes from Wikipedia's S&P 500 GICS column, else the FTSE 100's ICB sector (mapped), else Yahoo, and `sector_overrides` (by ISIN) beats all of them. `t212` is `yes` when the ISIN is in T212's catalogue, `no` when the ISIN is known but absent (coins are always `no`), and `unknown` with no ISIN. If a stock can't be matched (renamed, or listed under another ticker), check it by hand and add it to `ISIN_PINS` with a reason. **Never copy the catalogue into this repo**: only the yes/no flag is stored. CI (`python universe.py`, `test_universe.py`) checks the ISIN check digits, sector names and flag values.
1c. **Index members (#88)** — the S&P 500, Nasdaq-100 and FTSE 100 lists are not edited by hand. `index_refresh.py` (run quarterly by `refresh-index-members.yml`, or by hand) fetches them from Wikipedia and rejects a list unless it has enough rows (S&P ≥ 480, Nasdaq ≥ 95, FTSE ≥ 95), includes a few known members, and changes by at most 10% (rejects are kept in `index_members/rejected/` and fail the run). Each accepted list is kept as a dated snapshot in `index_members/<index>/<date>.json`. A stock's `markets` lists its indexes; a stock counts as a member while it is in either of the last two snapshots, so a leaver goes only after two refreshes agree. Joiners are added and classified at once (the bot has no T212 catalogue, so their `t212` is `unknown` until a session re-runs `universe_classify.py`). A stock in no index and no theme moves to `retired:`. Coins (the Crypto market) stay hand-kept under `sectors: Crypto`.
2. **Dashboard note** — the sector dashboards (`*/index.html`) are generated. In `site/sectors.yaml` → `dashboard:` → the sector → `notes:`, add `- {id: TICKER, text: "Key angle / editorial note."}`.
3. **Company names and counts** — come from `universe.yaml` automatically (every page type), including the stock counts in page descriptions. Nothing to edit.
3b. **Charts** — in `site/sectors.yaml` → `charts:` → the sector → `tv_map_js:`, add `'TICKER': 'EXCHANGE:SYMBOL'` **only if** the TradingView symbol differs from `EXCHANGE:TICKER` (e.g. `'BA.L': 'LSE:BA.'`). The header count updates itself from `universe.yaml`.
3c. Run `python site/build.py` and commit the regenerated pages; CI fails if you forget.
4. The next price run (`update_group_prices.py`; Crypto: `Crypto_update_prices.py`) regenerates `prices-data.js` and every page picks it up

Everything else (metrics, news, heatmap, calculator, signals) picks up the new stock automatically from `prices-data.js`.

When adding a new sector, complete every item in this checklist — in order:

**Sector files**
1. Create `SectorName/` subfolder with 7 pages (`index.html`, `metrics.html`, `news.html`, `signals.html`, `heatmap.html`, `charts.html`, `calculator.html`), `[Sector]_update_prices.py`, `[Sector]_generate_signals_local.py`, `requirements.txt`, placeholder `prices.json`, `prices-data.js`, `signals-local.json`, `signals-local.js`
2. Each HTML page must include Google Fonts `<link>`, `<link rel="stylesheet" href="../shared.css">`, and a page-specific `<style>` block

**Hub (`index.html` at repo root) — always update both of these:**
3. **Sector card** — change the `<div class="card soon">` placeholder to `<a class="card live" href="SectorName/index.html">` and update `card-desc` to describe the new sector (stock count, categories)
4. **SECTORS array** — add `{ id: 'SectorName', signals: 'SectorName/signals-local.json', prices: 'SectorName/prices-data.js' }` so the hub loads picks and prices for the new sector

**Workflows**
5. **`update-prices.yml`** — add sector to `workflow_dispatch` dropdown options; add `Install deps` and `Run price updater` steps with `if:` condition; add files to `git add` and `git diff` in the commit step
6. **`generate-signals.yml`** — same: dropdown option, steps with `if:` condition, git add/diff paths

**Sector switcher on existing pages**
7. Run `add_sector_switcher.py` (or equivalent batch edit) to add the new sector's card to all existing sector pages

**Docs**
8. Add row to `CHANGELOG.md`; mark the item done in `KobiLDN/stock-desk` `ISSUES.md` (the manager updates the Desk)

## Page templates (generated pages)

Rebuild step 5 (#73) moves repeated pages onto templates, one page type at a time. **Generated so far: all 7 sector pages of every type** — dashboard (`index.html`), Signals, Metrics, News, Calculator, Charts and Heatmap (`AI|Crypto|Defence/*.html`; the retired Biotech, Energy, MegaCap and Tech folders get redirect pages from `site/build.py` `retired_pages()`, and their `site/sectors.yaml` entries stay for the notes in `sector-data.js` and the group pages' defaults; templates `site/templates/{dashboard,signals,metrics,news,calculator,charts,heatmap}.html.j2`). The build also writes `sector-data.js` (every sector's notes, category colours and labels), which the All Sectors dashboard and metrics pages load, so a note edited in `site/sectors.yaml` shows on both. The dashboards keep each sector's own stylesheet verbatim in `site/css/dashboard/<Sector>.css` (they differ a lot; unifying them is a separate, visible step). The Charts header count ("48 stocks") now comes from `universe.yaml`, so it can't go stale. Per-sector News values (default period button, "no data" wording, category labels/tooltips, names) live under `news:`. Per-sector Metrics values (column tooltips as base + overrides, category labels/tooltips, search wording, the page's own `names` list) live under `metrics:` in `site/sectors.yaml`.

- **Don't edit a generated page by hand** — it starts with a `GENERATED` comment. Edit `site/templates/signals.html.j2` (shared layout, styles, script) or `site/sectors.yaml` (per-sector title, description, category colours and labels, "how it works" text, disclaimer), then run `pip install jinja2 pyyaml && python site/build.py` and commit the result. CI runs `python site/build.py --check` and fails if a generated page is stale.
- Signals pages' fallback ticker names come from `universe.yaml`. **Metrics pages keep their own hand-kept `names` list** (it wins over the data's company names on screen, so changing it changes visible names); moving them to `universe.yaml` is a separate, visible change.
- Ticker links use the shared `assetUrl()` from `asset-links.js`.
- Generated files are committed, so Cloudflare still serves plain static files and PR previews work as before (no Cloudflare build setting involved).
- **Adding a sector:** add its block under `signals:` in `site/sectors.yaml`, run the build.
- Check a conversion by loading the old and new page in a browser and comparing every element's text, styles and size (the 11 Nov Signals conversion matched exactly apart from deliberate fixes).

## Data export pipeline

`generate_export.py` (repo root) builds a full cross-sector snapshot and must be kept in sync with `prices-data.js` field names.

| File | Purpose |
|---|---|
| `generate_export.py` | One row per stock (~840): the 11 `sectors/*/prices-data.js` files + `Crypto/prices-data.js`; news from the group files, then the theme price files; signals from every live run (AI, Defence, Crypto, the 11 sectors, the FTSE 100; derived S&P 500 / Nasdaq-100 files skipped). Writes dated snapshot + updates manifest; optionally merges T212 portfolio |
| `exports/YYYY-MM-DD.json` | Daily market snapshot (compact JSON) — `stocks[]`: `sector` is the official sector (`Crypto` for coins), plus `industry`, `currency`, `themes`, `markets`, `t212`, `isin` (null for coins; portfolio request 24 Nov 2026), `change_1y`; a stock picked by several runs appears once, with every pick in `picked_by[]` and its strongest (highest confidence, then rank) in `signal*` / `signal_run`. Top level: `signal_runs{}` (one entry per live run), `momentum_picks[]` |
| `exports/YYYY-MM-DD.csv` | Same data in CSV format |
| `exports/manifest.json` | List of all available snapshots (newest first); loaded by the export page to build the date dropdown |
| `exports/index.html` | Export page — loads manifest, date selector, Copy JSON/CSV buttons |
| `exports/YYYY-MM-DD-portfolio.json` | **LOCAL ONLY** — market data + T212 positions merged; gitignored, never committed |
| `.github/workflows/generate-export.yml` | Runs `generate_export.py` Mon–Fri 21:30 London, started by cron-job.org (`stocks-export`) — one hour after the evening price run |

**Export contract test (#88):** `monitoring/export-contract.json` lists every export field the portfolio reads (as the portfolio builder reported them; requests now reach this repo through the manager, in `notes/from-manager.md`), with allowed types. `monitoring/test_export_contract.py` rebuilds the export from the committed data in a temporary folder and fails CI if one of those fields disappears or changes type. If the portfolio asks for a new field, add it to the contract. Change or remove a field only with a `notes/from-stocks-builder.md` note first, and update the contract in the same PR.

**Adding new fields to the export:** edit the `PRICE_FIELDS` list and/or `csv_fields` list in `generate_export.py`. The manifest entry only needs `date`, `generated`, `total`, `json`, `csv`.

**Top-level export keys:** in addition to `stocks[]`, the export JSON has a `momentum_picks[]` array built by `compute_export_momentum()` in `generate_export.py`. This mirrors the per-sector `momentum_screener.py` logic but runs over every stock at export time.

## History database (D1)

Prices, market, signals and end-of-day bars are also written to a Cloudflare D1 database (`history/`) — **history only, the site never reads it**. See `WORKFLOW.md` → *History database* for what writes what, the secrets, backfill, backup/restore and data flags. Adding a stock needs nothing extra: history reads `universe.yaml`.

## AI signal runs

**15 live runs, Mon / Wed / Fri 08:00 London** (`generate-signals.yml`): the AI, Defence and Crypto themes (`<Theme>_generate_signals_local.py`) and `generate_group_signals.py` for the 11 sectors and the FTSE 100 (4 at a time). Same model for all (`deepseek/deepseek-v4-flash` via OpenRouter, web search on), 10 picks each. The S&P 500, Nasdaq-100 and Europe Signals pages are **derived**: the sector runs' picks that are members (`DERIVED`; skipped by history and the export). Since 23 Nov the sector lists include European stocks.

**Replies cut off at the length limit (25 Nov 2026):** about half the group runs now spend all `MAX_TOKENS` (12,288) on long thinking plus a long answer on the first try. `call_api` treats `finish_reason == "length"` as a retryable error and each run gets up to 3 tries (`RETRY_ON_BAD_JSON = 2`); the log shows `thinking` tokens and `stop=`. A thinking cap (OpenRouter `reasoning.max_tokens`) is ignored by this model, so it isn't sent. If runs start failing all 3 tries (a sector then keeps its previous picks), the options are a higher `MAX_TOKENS` or turning thinking off — the latter is a recipe change (bump `signal_meta.VARIANT`), the owner's call.

## Momentum screener

`momentum_screener.py` lives at the repo root and is imported by each sector's `[Sector]_generate_signals_local.py` via `from momentum_screener import momentum_signal`.

**Thresholds (as of 2026-06-19):**

| Signal | YTD | 1Y |
|---|---|---|
| STRONG BUY | ≥ 100% | ≥ 500% |
| BUY | ≥ 50% | ≥ 200% |

`momentum_signal(ytd_pct, y1_pct)` returns `"STRONG BUY"`, `"BUY"`, or `None`. Both YTD and 1Y are checked; the stronger signal wins.

Results appear in `signals-local.json` per sector under the `momentum` key and are displayed inline on each sector's `signals.html` below the AI picks, labelled `// Momentum Screener`.

**Since #70 (variant `live-2`) the screen never changes an AI pick.** It used to upgrade `buy` → `strong_buy` and raise confidence; now `signal_meta.annotate_momentum()` only records `pre_momentum_label` (the AI's label), `post_momentum_label` (the same), `momentum_label` and `momentum_score` on each pick. Every run also carries `variant`, `prompt_version`, `code_commit` and `input_version` from `signal_meta.run_meta()`. **Bump `signal_meta.VARIANT` whenever the signal recipe changes on purpose**, so the track record can compare versions. Tell the portfolio via `notes/from-stocks-builder.md` (in this repo; the manager passes it on) before changing what `signal` means.

**Shadow trial (#92): ended by the owner on 22 Nov 2026.** Its past picks stay in D1 under `<sector>:<time>:shadow-runup-1`; `track_record.is_shadow()` keeps them out of every figure. No run makes a shadow call any more.

## Portfolio dashboard (separate private repo)

The portfolio dashboard and daily email live in the **private** repo `KobiLDN/portfolio-private` (its own `AGENTS.md` describes the dashboard). It runs on GitHub Actions (`daily-portfolio.yml`), started by cron-job.org — 07:30 daily, 09:00 + 15:30 weekdays (London). T212 keys are secrets there, never here.

**What it reads from this site — keep these stable** (the rebuild in #54 must serve them at the same URLs):

| URL | Fields used |
|---|---|
| `https://stocks-4qw.pages.dev/exports/manifest.json` | `snapshots[].json` — newest first; the latest plus the last 7 days of snapshots |
| `https://stocks-4qw.pages.dev/exports/<date>.json` | `stocks[]` (`ticker`, `sector` (official sector caps), `signal`, price/return fields, `isin` for holdings matching; also available: `themes`, `markets`, `t212`, `picked_by`), `momentum_picks[]`, `macro` (SPY / QQQ / VIX incl. `vix.signal`) |

A BUY only counts on the dashboard if it has held across the last 7 days of exports (`SIGNAL_WINDOW_DAYS = 7`, needs ≥ 3 exports). Renaming an export field, or a missed export, shows up there — check `portfolio.py` before changing `generate_export.py` output.

## GitHub Actions

**Branch runs commit to their own branch** (prices, signals, export, news feed, situations; history and index refresh publish from `main` only), so running a bot on a feature branch never touches the live site. A brand-new workflow can't be started by hand until it exists on `main`: test it on its branch with a temporary `push:` trigger and remove that before merging (as #111 did).

Workflow files must live at the **repo root** (`.github/workflows/`) — GitHub Actions will not find them inside a sector subfolder. All workflow steps that run sector scripts must use `working-directory: AI` (or the relevant sector folder). Git add paths in workflows must include the sector prefix (e.g. `git add AI/prices.json AI/prices-data.js`).

## Sensitive data

- Never commit API keys or secrets.
- `AI/key.txt` and `AI/test_openrouter.py` are gitignored — never commit them.
- The price-updater workflow uses no external secrets for equity sectors — Yahoo Finance via `yfinance` requires no API key.
- The signals workflow uses **one** secret: `OPENROUTER_API_KEY` — see exception below.
- The Crypto workflow uses `CMC_API_KEY` + `COINGECKO_API_KEY` — see exception below.

## Architectural rule: keyless by default (EXCEPTIONS: OPENROUTER_API_KEY, CMC_API_KEY, COINGECKO_API_KEY, COINSTATS_API_KEY)

**This project is keyless by default.** Any new feature must work with no-auth/free data sources. Adding a new secret requires an explicit user decision — do **not** silently add one.

Current approved exceptions:
- **`OPENROUTER_API_KEY`** (GitHub Actions secret) — used only by `.github/workflows/generate-signals.yml` to call `deepseek/deepseek-v4-flash` via OpenRouter. Cost: ~$0.004/run.
- **`CMC_API_KEY`** (GitHub Actions secret) — Crypto sector only; CoinMarketCap free tier for real-time prices (bulk call, all 34 coins in one request).
- **`COINGECKO_API_KEY`** (GitHub Actions secret) — Crypto sector only; CoinGecko Demo/Pro for true YTD (Jan 1 → today) + 52-week high/low + volume. Falls back to public endpoint if key absent.
- **`COINSTATS_API_KEY`** (GitHub Actions secret) — Crypto sector only; CoinStats API for news fallback when yfinance returns 0 headlines (e.g. POL, MINA, HBAR). Free tier, credit-based. Falls back to unauthenticated public endpoint if key absent.
- **T212 credentials** — **never in this repo, not even as a secret** (this repo is public). They live only as Actions secrets in the private `portfolio-private` repo. `generate_export.py` still has an optional T212 merge (`T212_API_KEY`), but no Stocks workflow sets it, so committed exports never contain positions.

**Removed exception (2026-06-06):** `STOCKDATA_API_KEY` — StockData.org was added as Crypto primary news source but hit its 500 req/day free cap immediately with 34 coins. CryptoPanic moved to paid-only. Reverted to **yfinance → CoinStats** cascade (both free, no key).

Everything else remains keyless:
- **Crypto news** → yfinance `.news` (primary) → CoinStats public API (fallback) + VADER sentiment scoring.
- **Equity news sentiment** → yfinance `.news` + local VADER scoring (no LLM, no Finnhub).
- **Equity price data** → yfinance (no key).

## Style and scope

- Design tokens (`:root` variables) live in `shared.css` — use these for all sector pages and the hub. Do not redefine them per page.
- Shared structural CSS (body, header, nav, ticker tape, footer, sector switcher) lives in `shared.css`. Page-specific CSS lives in each page's own `<style>` block.
- Keep commits focused to one logical change.
- Keep comments minimal — only add when intent is non-obvious.
- Never force-push `main`.

## Header structure — sector switcher

The back-link (`← All Sectors`) has been replaced permanently by a **sector switcher panel** in the header right side. All 42 sector pages use this pattern:

```html
<div class="header-inner">
  <div class="header-left">
    <!-- header-label, h1, header-sub -->
  </div>
  <div class="sector-switcher">
    <a class="sector-card hub-card" href="../index.html">...</a>
    <a class="sector-card active" href="{page}.html">...</a>   <!-- current sector -->
    <a class="sector-card" href="../{Sector2}/{page}.html">...</a>
    <a class="sector-card" href="../{Sector3}/{page}.html">...</a>
  </div>
</div>
```

- Active card: full opacity, cyan top border (`border-top-color: var(--accent)`)
- Inactive cards: 45% opacity, grey top border — styled in `shared.css`
- Links are context-aware: switching sectors keeps you on the same page type (e.g. metrics → metrics)
- When adding a new sector, run `add_sector_switcher.py` to update all existing pages

## UI Design Standards — Typography scale

**`AI/index.html` is the canonical reference for all sector dashboards.** Every sector must match these font sizes exactly:

| Element | Size | Notes |
|---|---|---|
| `h1` | 36px | Page title (26px at ≤900px breakpoint) |
| `.header-sub` | 13px | Subtitle / last-updated line |
| `.nav-link` | 12px | Navigation tab labels |
| `.filter-btn` | 10px | Category filter buttons (all pages) |
| `th` (table header) | 11px | Column headers |
| `td` (table rows) | 14px | General cell text |
| `.ticker` | 15px | Stock ticker symbol in table |
| `.price` | 17px | Price value in table |
| `.ytd-return` | 13px | YTD % column |
| `.exchange-badge` | 9px | Exchange label under ticker |
| `.cat-badge` | 10px | Category pill badge |
| Footer | 10px | Footer text |

When creating or updating a sector dashboard, check all of these against `AI/index.html` before committing. If the sizes drift, bring them back to spec — do not invent new values.
