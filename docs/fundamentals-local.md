# SEC earnings download on the owner's PC (#87)

The history database's `fundamentals` table (quarterly EPS, revenue, net income, balance sheet, point-in-time) is filled from SEC EDGAR. **SEC refuses GitHub's servers** (403 on the first request, 3 Dec 2026), so the owner decided (Desk #16) to run it **weekly on their Windows PC** with Task Scheduler.

This page is for the owner's local Claude session (`stocks/local`). Nothing secret goes in this repo, in issues or in chat: the Cloudflare token is typed by the owner into Windows, never pasted anywhere.

**Never attach a GitHub self-hosted runner to this public repo:** a stranger's pull request could run code on the PC.

## What runs

`history\run_fundamentals.ps1` does this:

1. `git pull --ff-only` on `main`;
2. `python -m history.fundamentals update`, from the clone's `.venv`. It doesn't install packages: they're installed once in setup step 2, so nothing unpinned is installed unattended;
3. writes a log to `%LOCALAPPDATA%\Stocks\fundamentals.log`, outside the repo.

The script exits 0 when it's done and non-zero when it fails. Task Scheduler shows that as "Last Run Result".

The download:
- reads every US stock in `universe.yaml` (about 585 companies);
- makes one SEC request per company, at about 4 a second (SEC allows 10), with the User-Agent the owner chose (Desk #13);
- writes only quarters or restatements that aren't stored yet. A normal week writes a few hundred rows.

It **refuses to run without the three D1 variables** (exit 2), so a scheduled run can't quietly fill a local file instead. `--local` writes `history\history.sqlite` on purpose, for testing.

## One-off setup

1. **Clone:** `git clone https://github.com/KobiLDN/Stocks.git` into a folder that will stay put: on the owner's PC it's `C:\ai\Programs\Stocks\jobs`. Keep it on `main`, and don't edit files in it; it's only for this job.
2. **Python venv:** in that folder, run (the owner's PC has Python 3.11, which the job runs on):
   ```powershell
   py -3.11 -m venv .venv
   .venv\Scripts\python -m pip install -r history\requirements.txt
   ```
   **If `history/requirements.txt` changes, re-run this step.** The weekly job doesn't install anything, and a missing package shows up as a `ModuleNotFoundError` in the log.
3. **Cloudflare token (the owner, by hand):**
   - In the Cloudflare dashboard, go to *My Profile → API Tokens → Create Token → Custom token*.
   - Permission: *Account · D1 · Edit*, for this account only.
   - D1 permissions apply to the whole account, so this token can edit any D1 database in it. It's still much narrower than a full account token.
   - Give it a name that says where it lives, e.g. "stocks-history-pc", so it can be revoked on its own.
4. **Windows variables (the owner types them):**
   - Run `rundll32 sysdm.cpl,EditEnvironmentVariables`, and under *User variables* add `CLOUDFLARE_ACCOUNT_ID`, `D1_DATABASE_ID` and `D1_API_TOKEN`.
   - Use the same account and database IDs as the GitHub `production` environment.
   - If SEC rejects the default noreply User-Agent with 403 (decision #13 fallback), also add `SEC_USER_AGENT` under *User variables* with your contact line (e.g. `KobiLDN-Stocks you@example.com`) so no personal email is stored in this public repo.
   - Open a new PowerShell window afterwards, so it sees them.
5. **Check with two companies:**
   ```powershell
   .venv\Scripts\python -m history.fundamentals update --only AAPL,MSFT
   ```
   - It should print `2/2 with quarters` and `complete`.
   - If it prints `SEC kept refusing`, SEC is blocking this connection too. Stop and report it on #87.
6. **Backfill:** run this until it prints `complete: every company checked`:
   ```powershell
   .venv\Scripts\python -m history.fundamentals update --budget 60000
   ```
   - The `--budget` limit keeps one day inside D1's free 100k writes, together with the nightly bars.
   - If it prints `NOT complete`, run it again the next day. Rows already stored are skipped.
7. **Spot-check:**
   - A few AAPL and MSFT quarters should have `report_date` equal to their 10-Q / 10-K filing date (EDGAR's filing index shows the date).
   - EPS should match the filing.
   - A Q4 row should have `derived` set.

## The weekly task

Register it once, in PowerShell, as the owner (it runs as them, only when they're logged on, so no stored password):

```powershell
$repo = "C:\ai\Programs\Stocks\jobs"      # the clone from step 1
$action = New-ScheduledTaskAction -Execute "powershell.exe" `
  -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$repo\history\run_fundamentals.ps1`""
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At 12:23
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 2)
Register-ScheduledTask -TaskName "Stocks SEC earnings" -Action $action -Trigger $trigger -Settings $settings
```

- `-StartWhenAvailable` runs a missed Sunday the next time the PC is on.
- Test it once with "Run" in Task Scheduler (or `Start-ScheduledTask "Stocks SEC earnings"`). Then read the end of `%LOCALAPPDATA%\Stocks\fundamentals.log`: it should end with `complete` and `=== exit 0 ===`.

## Report back

Write what was done, and anything that failed, on #87 or in `notes/`. Technical details only: no tokens, IDs or account data. The manager checks it and updates the owner's Desk.

## When something goes wrong

| Log says | Meaning / what to do |
|---|---|
| `ERROR: D1 is not configured` | The task doesn't see the user variables. Check step 4, and that the task runs as the owner. |
| `SEC kept refusing … 403` | SEC is blocking this connection. Wait a day and run it again. If it keeps happening, report it on #87. |
| `only N of M companies returned quarters` | Fewer than half of the companies had data. SEC's data or our parsing changed; report it on #87. |
| `the clone is on branch …` / `git pull failed` | Someone changed the clone. Put it back: `git checkout main`, `git reset --hard origin/main`. |
| `ModuleNotFoundError` | `history/requirements.txt` changed: re-run setup step 2. |
| `NOT complete` | It hit `--budget` (backfill only). Run it again; stored rows are skipped. |
