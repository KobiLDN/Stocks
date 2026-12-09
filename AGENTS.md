# AGENTS.md

Rules for **every AI assistant** (Claude, Antigravity, Codex, etc.) working in `KobiLDN/Stocks`.

**First, follow the shared rules:** `C:\ai\Programs\default-documentation\RULES.md`
(in a cloud session: `RULES.md` in the GitHub repo `KobiLDN/default-documentation`).
Where this file says something different, this file wins for this project.

Read `README.md` for the overview, `docs/ARCHITECTURE.md` for deep technical details (site structure, data/price pipelines, templates, styling, history DB, export, monitoring), `docs/WORKFLOW.md` for shipping/bot rules, and `docs/RUNBOOK.md` for incident/rollback procedures.

## Where things live (differs from the shared layout, because this repo is public)
- Private repo `KobiLDN/stock-desk`: Decision Desk (`desk/stock-decision-desk.html`), System Atlas (`desk/stock-system-atlas.html`), `DECISIONS.md`, `ISSUES.md`, `MANAGER.md`. Don't create copies of these here.
- Public notes stay in `notes/` at the root, not `docs/notes/`.
- `docs/CHANGELOG.md` is a dated table with no "Unreleased" section, because merging to `main` is the release.

## Live site & links
- Production: [stocks-4qw.pages.dev](https://stocks-4qw.pages.dev) (Cloudflare Pages, deployed automatically from `main`).
- After every PR merge, include a clickable markdown link `[text](url)` to the relevant live page — never paste a bare URL.

## Branch, PR & merge rules
- **One branch: `main` (live site).** Never commit code directly to `main` and never force-push `main`.
- Code changes go via a feature branch + PR (`git checkout -b fix/description origin/main`). Delete the branch after merge.
- **Two exceptions that push directly to `main`:** automated bots (prices, news, signals, exports, history) and notes-only commits to `notes/`.
- **Who merges (#14, #139, `stock-desk/MANAGER.md`):** never check your own code. Merge only once the other manager's `"OK to merge"` comment covers the current head commit and CI checks are green. If the other manager is offline/out of allowance, small low-risk fixes may merge after the owner reads the summary and gives OK; anything touching the export, data, money rules, or workflows always waits.
- **Bot-code PRs:** run the changed Python script on its branch (`preview`, never live D1) and verify output before merge (see `docs/WORKFLOW.md`).
- **After every code change:** prepend one row (newest first, BST) to `docs/CHANGELOG.md` in the same commit. When adding a column, metric, or signal type, add its `glossary.html` entry in the same PR.

## Notes, manager & `"sync"` / `"check notes"`
- Shared builder log in this repo: `notes/from-stocks-builder.md` (newest first) and `notes/from-manager.md` (format: `notes/README.md`). Notes here are **public** and technical only.
- Before changing `generate_export.py` or signal meaning, log the change in `notes/from-stocks-builder.md` so the manager can notify `KobiLDN/portfolio-private` first.
- `"check notes"` (#142): pull `main`, read `notes/from-manager.md` and `notes/from-stocks-builder.md`, act on items for this session, update the handover at the top of `notes/from-stocks-builder.md`, and push.
- `"sync"`: pull `KobiLDN/stock-desk`, read `AGENTS.md`, `MANAGER.md`, `DECISIONS.md`, `ISSUES.md`, and `notes/from-*.md`, refresh any rendered Desk/Atlas mirror if `desk/*.html` changed, and summarize in 2–3 lines (read-only).
- `"update docs"` and structural changes cover the `KobiLDN/stock-desk` records, Desk, Atlas and notes as well as this repo's docs.
- **Agora mode (`"agora"` / `"discuss only"`):** deliberation only — no implementation or offers to implement until the owner calls the vote (see `docs/WORKFLOW.md`).

## Commands & checks
- Validate universe & links: `python universe.py` (regenerate links: `python universe.py --write-links`).
- Rebuild generated pages: `python site/build.py` (CI checks `python site/build.py --check`).
- Unit tests: `python -m unittest test_universe.py test_index_refresh.py test_group_prices.py test_group_signals.py test_situations.py test_data_gate.py test_price_stats.py test_crypto_prices.py test_yahoo_client.py` · `python -m unittest discover -s history -t .` · `python -m unittest discover -s trading/bots -p "test_*.py"` · `python -m unittest monitoring/test_export_contract.py` · `node --test monitoring/freshness.test.js post-tags.test.js`.
- Page check (desktop + phone): `node monitoring/page-check.mjs`.

## Privacy & safety
- **This repo is public** (and published to Cloudflare Pages). Never commit holdings, balances, Trading 212 catalogue files, personal emails, API keys, tokens, or passwords — not even in `notes/`, issues, or docs.
- Never touch `KobiLDN/portfolio-private` from this session, and never recommend buying or selling Anthropic shares.
- Worktrees are disabled (`"worktree": false` in `.claude/settings.json`).
