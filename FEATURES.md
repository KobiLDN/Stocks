# Features

## Backlog

**Waiting on data (nothing to build until then):**
- **Watch the AI runs' "cut off" retries** (from 25 Nov 2026 about half the group runs need a retry; each gets 3 tries). If a run fails all 3, decide: higher `MAX_TOKENS` (cost) or thinking off (new recipe/variant). See AGENTS.md → AI signal runs.
- **~23 Dec 2026: first Situations scores.** Flags are scored 30 days after they are first made (`situations` block in `track-record.json`). Check whether the AI's chance of a 10%+ move was too confident (it often says 80–100%); if so, consider telling it so in the prompt.
- **1 Jan 2027: first quarterly run review** (Track Record → Run review). Owner decides what to do about flagged runs (as of 23 Nov: AI and Crypto behind random, Defence mixed). The 12 group runs (11 sectors + FTSE 100) get their first 1-month results around 23 Dec; until then only the 1-week early read.
- **Europe AI run (#110):** only if the review shows the runs add value.
- **Phase 3 markets** (Nikkei 225, Hang Seng, TSX 60, ASX 50, KOSPI 50, Nifty 50, Tadawul; #88): pages any time, AI runs only if the review says so. Check first: how many of those stocks Trading 212 offers, and page speed (S&P 500 Metrics is already 1.4–1.5 s of the 2 s phone limit).

**Other ideas:** GitHub issues #40 (influencer tweets), #44 (stock calendar).

## Done

- **Numbers as numbers in the data files (#130 part 2)**: pages format them (`format.js`); five text parsers and the duplicate momentum thresholds removed

- **Headlines in their own files (#130 part 1)**: price files half the size; hub and All News lighter; no prices.json 404

- **One price pipeline and one set of move definitions; export v2 (#129, phase B of the #127 audit)**: AI/Defence priced with everything else; YTD from last year's close; `schema_version` + `price_as_of` in the export

- **Data gate, bad-data alerts, no duplicate runs (#128, phase A of the #127 audit)**: hard checks hold back a bad price file and fail the run; soft ones are listed on `/health`; export checked before commit; GitHub fallback schedule removed

- **Docs refresh (25 Nov 2026)** — README rewritten for the current site; AGENTS.md site map, AI signal runs and branch-run rules; WORKFLOW.md schedule (Situations, History) and benchmarks; glossary: Situations, Run review, Europe, new exchanges

- **AI runs retry replies cut off at the length limit** — 3 tries, log shows thinking tokens and why a reply stopped

- **Export `isin`** — portfolio request; matches T212 holdings by ISIN

- **Europe (#110, phase 2)** — 117 Euro Stoxx 50 / DAX / CAC 40 / SMI stocks in the master list, sector pages, sector runs and export; one Europe page set with an index filter; track record vs Euro Stoxx 50 / SMI and in £

- **Situations page** — unresolved events with the AI's odds of each outcome, after every price run; every first flag scored after 30 days against the base rate; watched by `/health`

- **Run review 1-week early read** — new runs show AI vs random at 1 week from their first week (never sets the status)

- **Track record in pounds, UK picks vs the FTSE 100, run review (#88 phase 1, PR 10)** — every window also in £; London picks vs ISF; each run vs random from its own list, flagged for the quarterly review

- **Biotech, Energy, Mega-Cap and Tech folders retired (#88 follow-up)** — pages redirect to the All pages with the theme filter, price scripts stopped, All News from one file with the shared filters

- **Headlines on the market and sector News pages (#88 follow-up)** — picks, biggest movers and theme stocks, cached in `groups/news.json`, refreshed at most every 6 h

- **15 live signal runs, every stock once in the export (#88 phase 1, PR 8b)** — Biotech, Energy, Mega-Cap and Tech runs retired (pages redirect to their replacements), shadow trial removed, All Signals merges every run, export has one row per stock with official sector, themes, markets, T212 and `picked_by`

- **Signal runs for the sectors and the FTSE 100 (#88 phase 1, PR 8a)** — 12 new AI runs Mon/Wed/Fri, Signals pages for all 14 groups (S&P 500 / Nasdaq-100 from the sector runs' picks), recorded in history with their stock lists

- **All Heatmap / What-If / Charts and home page summaries (#88 phase 1, PR 7b)** — heatmap by sector, biggest first, sized by market cap, with filters; What-If with filters and paging; Charts with sector views; Markets & Sectors tiles on the home page

- **All Stocks for ~720 stocks (#88 phase 1, PR 7a)** — one data file, market/sector/theme/T212 filters and search kept in the URL, 50 rows at a time on the All Dashboard and Metrics; 2-second phone speed limit in the page check

- **Market and sector pages (#88 phase 1, PR 6)** — S&P 500, Nasdaq-100, FTSE 100 and the 11 sectors, each with Dashboard, Metrics, News, Heatmap, Charts and What-If; Markets / Sectors / Themes menu; "not on T212" mark and filter; Health Care industry filter

- **Point-in-time lists for the track record (#88 phase 1, PR 5)** — D1 `run_universe` records the stocks each signal run could choose from (live + rebuilt from git); the random and momentum baselines use it instead of today's lists

- **Prices for the market and sector groups (#88 phase 1, PR 4)** — `update_group_prices.py`: 689 stocks in 14 groups, batched downloads, daily FX, fundamentals once a day, last good value kept; one data file per group in `groups/`

- **Index members in the master list (#88 phase 1, PR 3)** — S&P 500, Nasdaq-100 and FTSE 100 (721 assets in all), refreshed quarterly from Wikipedia by `index_refresh.py` with row-count, known-member and churn checks, dated snapshots in `index_members/`, and two-refresh leavers

- **ISIN, sector and "on T212" for every asset (#88 phase 1, PR 2)** — `universe_classify.py` fills `isin`, `currency`, `sector`/`industry` and `t212` in `universe.yaml` from Wikipedia's index tables, Yahoo and the private T212 catalogue (matched by ISIN; only yes/no is stored); validated in CI

- **Export contract test (#88 phase 1, PR 1)** — CI fails if an export field the portfolio reads disappears or changes type (`monitoring/export-contract.json`, `monitoring/test_export_contract.py`); the guard for the phase 1 export changes

- **Glossary (#71)** — plain-English meanings of every term, column and signal on the site, searchable, linked from "Conf"/"Confidence"; left-menu item under Technology

- **Track Record page (#54 step 8)** — how every AI and momentum buy signal did against the S&P 500 at 1W / 1M / 3M: verdict, plain-English findings, breakdowns (strength, source, sector, confidence, month) and a searchable table of every signal; rebuilt nightly from the history database

- **History database — D1 (#54 step 3a)** — every price run, market snapshot and signal is kept in Cloudflare D1, plus raw end-of-day bars, splits/dividends and data-quality flags; weekly backup; the groundwork for the track record (#54 step 8)

- **Cloud-only repo** — local-PC leftovers removed (`.bat` files, `branches.md`, `STOCKSDev`/`dev` instructions); `AGENTS.md` documents what the cloud portfolio (`portfolio-private`) reads from this site so the rebuild keeps those URLs and fields stable

- **Master asset list — `universe.yaml` (#54 step 2)** — every tracked asset defined once with its sector memberships and per-sector category; all 7 price scripts read it via `universe.py`; adding a stock is one file edit (`universe.yaml`, `universe.py`).

- **Data freshness monitoring (#54 step 1)** — `/health` reports per-stream freshness (200 ok / 503 stale) for an external uptime monitor; amber warning bar on every page when data misses its scheduled update; export carries ISO `as_of` timestamps (`functions/health.js`, `monitoring/freshness.js`, `shared.js`, `generate_export.py`).

- **Crypto signals generator (issue #35)** — `Crypto/Crypto_generate_signals_local.py` runs in the scheduled `generate-signals.yml` loop with the other sectors; DeepSeek via OpenRouter produces Crypto top picks (`Crypto/signals-local.json`).

- **Crypto prices by CoinMarketCap ID; AGIX/OCEAN dropped (PRs #49, #50, #52)** — quotes fetched by verified numeric ID instead of ambiguous symbol (fixes AGIX's fake −96%/+2,388% swings); corrected 6 wrong IDs; TON quoted under its new CMC symbol GRAM; deterministic best-rank symbol fallback for any coin without a working ID; KAITO's ID pinned; AGIX and OCEAN removed (merged into FET/ASI Alliance). 32 coins (`Crypto/Crypto_update_prices.py`).

- **Sector median badges on the Stock Hub** — every sector card and All Sectors shows the 1D and 1W **median** move with breadth ("X/N up"); sector heatmap uses median instead of mean so a single outlier can't drag a sector; Mega-Cap added to the heatmap (`index.html`).

- **Four-layer regime diagnostic (issue #33)** — hub regime banner now driven by a state machine: joint-decline override → VIX bracket → QQQ−SPY spread tiebreaker → asymmetric hysteresis (fast to alarm, slow to relax; 2-confirmation rule, state persisted in `market.json`); six descriptive banners (CORRECTION/CRISIS/UNCERTAIN/ROTATION/NORMAL/BULLISH), banner always reflects the hysteresis-filtered regime with raw + spread in the sub-line (`update_market.py`, `index.html`).

- **All/heatmap crypto tiles → CoinGecko (issue #26)** — `COINGECKO_IDS` map (34 coins) + `tileUrl(d)` helper routes crypto tiles to CoinGecko, equities to Yahoo Finance; uses existing `d.data.sector === 'crypto'` tag (`All/heatmap.html`).

- **UK date format DD/MM/YYYY HH:MM site-wide (issue #25)** — `fmtDate()` in `nav.js` converts all "Last updated" timestamps; handles sync init() pages via post-process loop and async pages via direct call; works for both price-update format (`YYYY-MM-DD HH:MM`) and ISO 8601 news timestamps (`nav.js`, `shared.js`, `All/`, `news.html`, 7 sector signals pages).

- **Push-to-live workflow fix — merge not rebase (issue #24)** — `WORKFLOW.md` updated: when `git push origin dev:main` is rejected because bots have committed to `main`, use `git merge origin/main --no-edit` instead of `git rebase origin/main`; merge adds one commit without rewriting history so `origin/dev` stays compatible and no force-push is needed.

- **FX rate fallback for GitHub Actions SSL failures** — all 7 `*_update_prices.py` scripts now catch `curl_cffi` SSL errors on `fc.yahoo.com` and fall back to `api.frankfurter.app` (GBP/USD, GBP/JPY) or `open.er-api.com` (GBP/USD, SAR/USD for MegaCap) via stdlib `urllib.request`; no new dependencies required.

- **Auto-release on deploy to live** — `.github/workflows/create-release.yml` triggers on every push to `main`; tags with today's date, builds release notes from commit messages since the last tag, publishes automatically to GitHub Releases — zero manual steps per deploy.

- **Mobile metrics table fixes — all 8 pages** — four issues fixed across all sector metrics pages (AI, Tech, Crypto, Biotech, Defence, MegaCap, Energy, All): (1) sticky TICKER column with `position:sticky;left:0` so the stock identifier stays visible while scrolling through 18 columns; (2) `white-space:nowrap` on `.cat-badge` prevents multi-word categories ("Tech & Semis", "Global Growth") wrapping onto two lines; (3) Company column header (`th:nth-child(2)`) now hidden on mobile alongside data cells — previously the ghost header misaligned all columns; (4) CSS hover-tooltips on filter buttons disabled on mobile where they were non-functional and appeared behind the page header.

- **Nav flash eliminated — `nav.js` critical-path split** — `buildNav()`, `_RAIL_ITEMS`, and `_SECTOR_PAGES` moved from deferred `shared.js` into a new `nav.js` loaded synchronously before `</body>`; runs before first browser paint so rail and nav-panel are correct on first render with zero flash; `shared.js` stays deferred; future nav changes edit `nav.js` only — single source of truth (`nav.js`, `shared.js`, all 62 HTML pages).

- **Mobile burger menu — consistent across all pages** — hamburger button `border: none` added to `shared.css` (canonical single source); per-page accordion HTML stripped from all 49 sector drawer `nav-panel`s so `buildNav()` populates them identically to All/ pages; drawer nav-panel forced to compact 72px icon+label column via high-specificity CSS in `shared.css`; bottom tab bar removed (`shared.css`, all sector + All/ HTML pages).

- **Macro block YTD/1Y + VIX signal in CDN export (issue #23)** — `update_market.py` fetches 1-year history for SPY/QQQ so it can compute `change_ytd` (first trading day of current year → today) and `change_1y` (52 weeks ago → today) in addition to 1D/1W/1M; adds `vix.signal` label (calm/normal/high_fear/extreme_fear based on VIX level thresholds <15/<25/<30/>30); new fields pass through to the CDN export `macro` key via `generate_export.py`'s existing `read_macro()` passthrough — portfolio AI now has full market-regime context (`update_market.py`, `generate_export.py`).

- **Global Mega-Cap Leaders sector (`MegaCap/`)** — 50 stocks across 7 categories: Big Tech (AAPL/MSFT/NVDA/GOOGL/META/AMZN/TSLA/NFLX), Financials (JPM/BAC/BRK-B/V/MA/GS/BLK), Healthcare (LLY/UNH/JNJ/ABBV/MRK/TMO/ABT), Consumer (PG/KO/PEP/MCD/NKE/WMT/COST), Energy & Industrial (XOM/CVX/CAT/HON/GE/RTX/BA), Tech & Semis (AMD/QCOM/AVGO/TSM/ASML/ARM/INTC), Global Growth (2222.SR/BABA/SAP/SONY/TM/NVO/HSBC). USD-primary price pipeline with SAR special case for Saudi Aramco. Full 7-page suite + hub card + updated All/ pages + updated workflows + `generate_export.py`. Total universe: 242 stocks & coins.

- **Hub Live Charts — period toggle + explainer notes** — 1D/1W/1M/1Y toggle above the SPY/QQQ/VIX TradingView widgets (default 1W), replacing the previous fixed 3M/daily view; each chart card has a short note explaining what the instrument tracks and why it matters; crypto tickers in the Hub's Market Leaders/Fallers table now link to CoinGecko instead of Yahoo Finance; duplicate tickers (tracked under two sectors) deduped in that same table; Hub header restructured to match All Sectors — stock count/sector count/last-updated moved into `header-sub` under the title, old top-right `header-blocks` boxes removed (`index.html`)

- **Currency switch: GBP → USD site-wide display** — all price/market-cap/52-week-range displays across dashboard, metrics, heatmap tooltips, and calculator pages now show `$` (USD) instead of `£` (GBP), on all 7 sectors (42 pages). Fixed a pre-existing pipeline bug where `price_usd` stored the *raw native-currency* price (pence for LSE tickers BA.L/RR.L/QQ.L/SSE.L/AZN/GSK/RR., JPY for Kioxia 285A) mislabeled as USD — now derived consistently as `price_gbp * fx_gbp_usd` for every ticker. Added `low_usd`/`high_usd`/`market_cap_usd_b` fields (previously GBP-only) across all 6 price-update pipelines and backfilled into existing `prices.json`/`prices-data.js` without a live re-fetch. AI signal-generator prompts updated to describe USD figures so LLM rationale matches displayed data. GBP fields (`price_gbp`, `low_gbp`, `high_gbp`, `market_cap_gbp_b`, `fx_gbp_usd`) are retained in the data for reference/sorting compatibility but are no longer displayed anywhere on the site. The local T212 portfolio tool (genuinely GBP-denominated UK brokerage account) is unaffected — out of scope. Follow-up fix: `buildMetrics()` on all 7 sector metrics pages called `shared.js`'s `fmtUsd()` before that deferred script had loaded, throwing an error that emptied the whole table — fixed by giving each page its own local `fmtUsd()`; also fixed `buildNav()`/`buildDashboardHeader()` not recognising extensionless "clean" URLs (e.g. `/AI/metrics`), which caused the wrong nav item to highlight.

- **Header subtitle standardization — all 52 pages** — `header-blocks` div (top-right timestamp block) removed from all sector/All pages; `data-bar-ts` moved inline into `.header-sub`; subtitle pattern uniform across all 7 page types; `buildDashboardHeader()` in `shared.js` now detects existing hardcoded `.header-left` content and only refreshes dynamic spans; 0 unwired subtitle spans confirmed by static audit; Crypto uses "coins" throughout; All/index.html wires `#sector-count` + `#data-bar-ts` in async callback

- **RSS Feed renamed to News Feed at /news URL** — `rss.html` → `news.html`; rail label + path updated in `shared.js`; all links on hub updated

- **Shared nav — single source of truth** — `buildNav()` in `shared.js` generates left rail (10 pills) + bottom tabs (8 tabs) for every page from URL detection; `_RAIL_ITEMS` + `_SECTOR_PAGES` arrays are the single config; zero changes to individual HTML files to update nav; trailing-slash URLs (e.g. `/AI/`) correctly normalized to `index.html`

- **Mobile nav on Stock Hub** — hamburger + drawer + 8-tab bottom bar at ≤640px; matches sector page pattern; Hub left rail extends to ticker tape (layout restructured to `flex-direction:row`)

- **Market page merged into Stock Hub** — `index.html` is now the combined landing page; regime banner + SPY/QQQ/VIX + TradingView charts + sector heatmap + Leaders/Fallers above hub content; `market.html` redirects to `/`

- **Market overview page (issue #19)** — root-level `market.html` standalone leaf page (rss.html pattern, no nav-panel): rules-based risk regime banner (correction / elevated-fear / normal), SPY/QQQ/VIX metric cards, three TradingView widgets (`AMEX:SPY`, `NASDAQ:QQQ`, `CAPITALCOM:VIX`, 150ms stagger, theme-aware re-render), 6-sector 1-week average heatmap, Leaders/Fallers tables (vs-SPY column) computed client-side from all 6 `prices-data.js` files. `update_market.py` fetches SPY/QQQ/VIX via yfinance → `market-data.js` + `market.json`; wired into `update-prices.yml` (full refresh, 3× daily); `macro` block added to `generate_export.py`. **Market pill** (💹, Live badge) inserted before RSS Feed in every left-rail across all 51 pages via idempotent clone-the-RSS-pill sweep. Graceful "awaiting market data" empty state until first live refresh.

- **3-panel rail layout — full site rollout (issues #17/#18)** — all 56 HTML pages (root + 7 pages × 7 sectors including All/, plus Market + RSS leaf pages) migrated to `body[data-layout="rail"]`: left-rail 92px sector pills | nav-panel 148px page links | right-side content area. Leaf pages (Market, RSS) use left-rail + page-main only. `shared.css` owns all rail CSS; drawer overlay + bottom-tabs for mobile; hamburger ☰ opens drawer on narrow viewports.

- **Stock Hub sector quick-nav strip** — compact pill row (icon + label + Live badge) at top of hub main area; all 9 destinations; active state on Stock Hub; mobile wraps (`index.html`)

- **All Sectors 7-page suite** — `All/` subfolder with `index.html`, `metrics.html`, `news.html`, `signals.html`, `heatmap.html`, `charts.html`, `calculator.html` aggregating all 6 sectors (192 stocks); heatmap uses `drawSplit()` (gainers left / losers right) + 2-column sector grid at 240px; calculator matches AI Infrastructure with `invCell()` stacking + Multiplier column + search bar in sticky header; signals has combined momentum screener at top for All Sectors view; charts shows 6×3 sector grid (top 3 stocks per sector by market cap, sector filter buttons, 1W/1Y/5Y period selector); ticker tape populated via explicit `buildTape(stocks)` call in each page's async fetch callback; sector filter + colour-coded badges on every page; all pages show "Prices Last Updated" / "Last Refreshed" header block populated from max `updated` across fetched sectors; heatmap deduplicates stocks using a first-seen Set filter (`All/`)

- **Portfolio output files renamed** — `snapshot.html` → `portfolio.html`, `analysis.json` → `portfolio_analysis.json`; local-only files, not committed

- **Crypto ticker links → CoinGecko** — all 6 Crypto pages link tickers to `coingecko.com/en/coins/{id}` using a full `COINGECKO_IDS` map (19 coins, correct IDs); `CRYPTO_YF` map removed; metrics.html data attribution updated

- **Auto-refresh data bar on every page** — `buildDataBar()` in `shared.js` injects a status strip at the top of every page's content area showing last updated timestamp + schedule; prices pages show "Mon–Fri · 09:00, 15:30, 21:30 BST"; signals pages show their own refresh-banner with "Mon / Wed / Fri · 08:00 BST"; header-note disclaimers compacted to single line across all 42 pages; charts pages max-width fixed 1600→1920px; "Last updated" removed from dashboard header-sub (now in data bar only) (`shared.js`, `shared.css`, all sector pages)

- **External cron triggers for all bots** — cron-job.org starts prices (07:30/15:30/20:30), signals (Mon/Wed/Fri 08:00), news (08:35/15:35/20:35) and export (21:30), London time, Mon–Fri, via `workflow_dispatch` with a fine-grained Actions-only token; GitHub schedules removed except a self-skipping price fallback (see WORKFLOW.md "Scheduling")

- **Hub index.html works on `file://`** — all 6 sector `prices-data.js` + `signals-local.js` preloaded as `<script>` tags at the top of `index.html`; snapshotted to `window.__pd_*` / `window.__sd_*`; JS checks preloaded globals first so the page fully populates when opened as a local file without a web server (`index.html`)

- **Shared push-to-main concurrency group across all 4 bot workflows** — `update-prices`, `generate-export`, `generate-news-feed`, and `generate-signals` all now share `concurrency: group: push-to-main`; GitHub Actions queues them so two simultaneous bot triggers can't race on a push to `main` (were previously each given their own independent concurrency group, causing non-fast-forward collisions and rebase retry loops) (issue #5)

- **Robust bot push retry** — all 3 GitHub Actions workflows (`update-prices.yml`, `generate-signals.yml`, `generate-export.yml`) use `git fetch origin main → git rebase origin/main → git push origin HEAD:main` in a 3-attempt retry loop (10s sleep); prevents transient non-fast-forward failures from marking runs as failed

- **Heatmap gainers/losers split + flat colours** — all 6 heatmap pages: "All Stocks" and every By Sector/Category block groups green (gainers) tiles on the left and red (losers) tiles on the right, sized proportionally by count; solid `var(--green)` / `var(--red)` colours, no gradient shading; `header-note` banner aligned to match the blue accent bar and nav content (`shared.css`, all 6 `heatmap.html` files)

- **Price updates 3× daily** — `update-prices.yml` runs at 09:00 BST (1h after UK open), 15:30 BST (1h after US open), 21:30 BST (after US close); weekdays only; $0 cost (yfinance + public repo Actions free tier)

- **Hub Top 20 Signals panel + 1920px layout** — full-width panel above sector cards shows top 20 unique picks across all 6 sectors ranked by confidence (deduplicated by ticker); all 9 columns sortable; last-updated date in page header; sector grid 3-col (3+3); header/main/footer 1920px; responsive 2-col ≤ 1100px; BST timestamps on exports page (`index.html`, `exports/index.html`, `generate_export.py`)

- **Local portfolio dashboard** — `G:\My Drive\coding\ai\portfolio\Portfolio-Local\portfolio.py` + `run.bat` — fetches live T212 positions, merges with the latest live export, writes `portfolio.html` (1920px browser dashboard) + `portfolio_analysis.json`; appends to `portfolio_history.json` each run. Dashboard sections: account cards (incl. T212 P&L + Real GBP P&L with FX explanation); sector allocation bar blocks (equal-width, variable-height, 1D weighted avg above each block in green/red); portfolio value line chart; holdings treemap heatmap (sized by 1D% magnitude, coloured by direction); holdings table (Bought+Current+P&L, sortable); picks table (filterable by sector/signal, pinnable). `TICKER_ALIASES` maps T212 non-standard tickers (e.g. HUTMF→HUT). Key: `KEY_ID:SECRET_KEY` in `Portfolio-Local/.key` (never committed) — *now runs in the cloud from the private `portfolio-private` repo*

- **Daily export pipeline** — `generate_export.py` builds `exports/YYYY-MM-DD.json+csv` (176 stocks; metrics, what-if $100/$1k/$10k × 5 timeframes, top-3 news + sentiment, AI signals); `exports/manifest.json` tracks all snapshots; `generate-export.yml` runs at 22:00 UTC weekdays; `exports/index.html` shows date dropdown, loads selected snapshot, one-click Copy JSON/CSV; served at `stocks-4qw.pages.dev/exports/`

- **Site max-width 1920px** — `.header-inner`, `.nav-inner`, `.container` in `shared.css` widened from 1600px to 1920px; no layout changes, just allows the content to spread wider on large monitors (`shared.css`)

- **Heatmap text stroke removed** — SVG `stroke`/`stroke-width`/`stroke-linejoin`/`paint-order` attributes removed from ticker and value text on all 5 sector heatmaps; tile border stroke (0.5px) retained (`AI/heatmap.html`, `Biotech/heatmap.html`, `Defence/heatmap.html`, `Tech/heatmap.html`, `Crypto/heatmap.html`)

- **1D / 1W / 1M return columns on metrics** — three sortable columns added between YTD and Beta on all 4 equity metrics pages; data sourced from `change_1d`/`change_1w`/`change_1m` fields in `prices-data.js`; colour-coded like YTD (`AI/metrics.html`, `Biotech/metrics.html`, `Defence/metrics.html`, `Tech/metrics.html`)

- **Energy sector** — 20 stocks across 5 categories (Oil Majors: XOM/CVX/SHEL/BP/TTE/EQNR; E&P/Refining: COP/OXY/EOG/MPC/VLO; Oilfield Services: SLB/HAL/BKR; Utilities: NEE/SSE.L; Clean Energy: ENPH/FSLR/BEPC/DNNGY); full 7-page suite; Energy card added to all 35 existing sector pages; hub card + SECTORS array entry; both GitHub Actions workflows updated (`Energy/`, `index.html`, `.github/workflows/update-prices.yml`, `.github/workflows/generate-signals.yml`)

- **Crypto sector** — 34 coins across 7 categories (Bitcoin; Layer 1: ETH/SOL/BNB/ADA/AVAX; Payments: XRP/XLM/TRX; Emerging: SUI/HBAR/TON/ALGO/MINA; Infra: POL/DOT/LINK; Meme: DOGE/PEPE; AI Tokens: TAO/FET/RNDR/OCEAN/GRT/AGIX/NMR/ALT/AIOZ/ARKM/WLD/NEAR/ICP/KAITO/VIRTUAL); full 7-page suite; price pipeline: CoinMarketCap API (real-time, 1 bulk call; RNDR symbol "RENDER" post-rebrand) + CoinGecko (true Jan-1 YTD + 52-week range + vol_1d/vol_1w/vol_1m/avg_vol from total_volumes — all from one 365-day market_chart/range call per coin, 8s sleep, 60s post-failure cooldown); news cascade: StockData.org → yfinance → CoinStats; 7-day staleness filter; ticker links → CoinGecko coin pages; CMC 90d fallback removed; prices updated 3× daily via GitHub Actions
- **AI sector** — 48 stocks across 12 categories; metrics, news, signals, heatmap, charts, calculator; prices updated 3× daily via GitHub Actions
- **Biotech sector** — 30 stocks across 9 categories (large-cap, UK listed, gene editing, genomics, oncology, mRNA, rare disease, metabolic, neuroscience); metrics, news, signals, heatmap, charts, calculator; prices updated 3× daily via GitHub Actions
- **Technology sector** — 31 stocks across 6 categories (mega-cap, semiconductors, enterprise software, cybersecurity, consumer platforms, hardware/infra); full 7-page suite; prices and signals via GitHub Actions
- **Defence & Aerospace sector** — 29 stocks across 6 categories (US Primes, UK/European, Cyber/Intel, Drones: Space: SPCX/RKLB/PL/ASTS, Weapons/Systems); full 7-page suite; prices and signals via GitHub Actions
- **Hub signals picks** — each sector card on the hub shows the top 5 AI signal picks fetched live from `signals-local.json` + `prices-data.js`; metrics-style full-bleed table (ticker, signal badge, 1D/1W/YTD, confidence); clicking the table navigates to that sector's signals page
- **Sector selector on both workflows** — `workflow_dispatch` dropdown (all / AI / Biotech / Defence / Tech / Crypto) on both `update-prices.yml` and `generate-signals.yml`; lets you refresh a single sector's prices or signals on demand; scheduled runs always run all sectors
- **Sector-prefixed script names** — `update_prices.py` → `[Sector]_update_prices.py`; `generate_signals_local.py` → `[Sector]_generate_signals_local.py`; workflows, bat files, and all docs updated
- **Bot push-rejection fix** — `git pull --rebase` before `git push` in both workflows prevents push failures when new commits land while the bot job is running
- **Bot commit messages** — both workflows now commit as "Update prices — all sectors" / "Update signals — all sectors (or sector name)" for clarity
- **`generate_all_signals.bat`** — single root-level script runs all 4 sector signal generators; output streams live and saves to `generate_all_signals_log.txt` (overwritten each run) — *removed 2026-11-11, all runs are in the cloud*
- **`update_all_prices.bat`** — single root-level script runs all 4 sector price updates; output streams live and saves to `update_all_prices_log.txt` (overwritten each run) — *removed 2026-11-11, all runs are in the cloud*
- **Consistent page headers** — all 18 sub-pages use `// Stock Universe` label + sector-prefixed h1 (e.g. "AI Metrics", "Biotech News", "Defence Charts") matching the index.html pattern; eliminates generic "Stock Metrics", "Market Heatmap", "Price Charts" etc
- **Charts toolbar layout** — category filter row sits above view/period controls; category buttons styled to match metrics filter-btn spec (10px / 2px letter-spacing / 5px 12px); row only appears in grid view
- **Filter button standard** — all `.filter-btn` and `.cat-btn` across index, news, metrics and charts pages (all 3 sectors) use identical spec: 10px / letter-spacing 2px / padding 5px 12px / hover = accent colour only / active = full fill + bold / tooltip bg `var(--surface2)`; no emoji icons on any filter button
- **Category filter tooltips everywhere** — all filter/category buttons across dashboard, metrics, news, and charts pages (all 3 sectors) have hover tooltip popups; tooltip CSS in each page, data in `CAT_TOOLTIPS` / `CHART_CATS` dicts
- **Financial advice header-note** — `.header-note` bordered strip below the sector switcher on all 28 sector pages; defined once in `shared.css`; all page-specific `.disclaimer` divs consolidated into the header-note with page-tailored caveats (signals: AI-generated warning; metrics: data delay; news: VADER scoring; calculator: YTD methodology)
- **Dynamic dashboard + charts** — `index.html` and `charts.html` across all 3 sectors build content from `prices-data.js` at runtime; adding a stock requires only one entry in `update_prices.py` + one note in `index.html` NOTES dict
- **Heatmap metric persists across sectors** — selected timeframe (1D/1W/1M/YTD/1Y) saved to `localStorage`; switching sectors via the sector switcher keeps the active metric
- **Charts default: Category Grid / 1W / first category** — charts pages open directly on grid view, 1-week timeframe, first category pre-selected per sector
- **Dashboard header hierarchy** — sector name is the large h1; "Stock Universe" is the small monospace label; Biotech h1 split Bio (dark) / tech (blue)
- **shared.js** — `toggleTheme()` and `buildTape()` extracted from 22 inline copies into one shared file; heatmaps use `window._onThemeChange` hook
- **Light/dark mode toggle** — ☾/☀ button in every page's header; light mode default; dark via `html[data-theme="dark"]`; `localStorage` persistence; flash-prevention in `<head>`; all 22 pages (root hub + 3 sectors × 7); heatmap D3 colours CSS-var-driven with re-render on toggle
- **shared.css** — all shared CSS (reset, body, ticker tape, header, nav, footer, container, sector switcher) extracted into a single file loaded by all 21 sector pages; eliminates duplication across sectors
- **Sector switcher** — replaces the fragile back-link; mini sector cards in the header right side; context-aware links (stays on same page type when switching); Stock Hub card; active sector is bright/cyan, others dimmed
