# Stocks — Incident Runbook

Project-specific recovery steps for `KobiLDN/Stocks`. General multi-AI emergency rules live in `C:\ai\Programs\default-documentation\RUNBOOK.md`. **Never store real secrets, tokens, or account IDs in this file.**

## 1. Pause automation (stop the bleeding)
- **GitHub Actions bots:** GitHub → `KobiLDN/Stocks` → **Actions** → select workflow (`Update Prices`, `Generate Signals`, `Generate Situations`, `Generate Export`, `Update History`, `Refresh Index Members`, `Trading: Update Prices`, `Trading: Generate AI Analysis`) → **Disable workflow**.
- **External schedules (`cron-job.org`):** pause the matching job in the cron-job.org dashboard if a bot is re-triggering repeatedly.
- **Local PC earnings job (`#87`):** in PowerShell on the owner's PC:
  ```powershell
  Disable-ScheduledTask -TaskName "Stocks SEC earnings"
  ```
- **Log the incident** at the top of `notes/from-stocks-builder.md` (and `notes/from-<ai>.md` in `KobiLDN/stock-desk`) so every AI sees it on `"sync"`.

## 2. Roll back a broken live deploy (Cloudflare Pages)
- **Instant rollback (no git push):** Cloudflare Dashboard → **Workers & Pages** → **stocks** → **Deployments** → open the last known-good production deployment → **Manage deployment** → **Rollback to this deployment**.
- **Stuck build container (`initialize` spinning):** **Cancel deployment** → **Manage deployment** → **Retry deployment**.
- **Git revert (preferred over force-push):**
  ```powershell
  git log --oneline -n 10
  git revert <bad-commit-sha>
  git push origin main
  ```

## 3. Data & D1 history database recovery
- **Bad price / data push:** `data_gate.py` guards `Update Prices` and restores companion files (`All/tape-data.js`, `news-data.js`) automatically. If a bad data commit still reached `main`, revert that commit via `git revert <sha>`.
- **Cloudflare D1 backups:** `Update History` takes a verified weekly backup every Friday (`history-backup-<run_id>` artifact, retained 90 days in GitHub Actions).
  - Verify before restoring: `python -m history.backup verify <backup_dir>` (restores into a throwaway SQLite file and checks all 13 table row counts against `manifest.json`).
  - Never overwrite the last known-good backup before inspecting what went wrong.
- **D1 free-tier write limit (100k rows/day):** resets daily at `00:00 UTC`. Backfill runs (`history/bars.py --days 400 --budget 75000`, `history/fundamentals.py --budget 60000`) are resumable — wait for the UTC reset and re-run.

## 4. Secret / token leak
1. **Rotate immediately** at the provider (Cloudflare API tokens, GitHub PATs, OpenRouter, Twelve Data, CoinMarketCap, Trading 212) — deleting from git alone is not enough on a public repo.
2. **Update secrets** in GitHub Actions (`production` / repo secrets) and Windows User environment variables (`CLOUDFLARE_ACCOUNT_ID`, `D1_DATABASE_ID`, `D1_API_TOKEN`, `SEC_USER_AGENT` for `#87`).
3. **Verify** no secret was pasted into `notes/`, `docs/`, or `KobiLDN/stock-desk`.
4. **Re-enable** paused workflows one at a time and confirm the first run finishes green.
