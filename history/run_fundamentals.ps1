# Weekly SEC earnings download on the owner's PC (#87). Windows Task Scheduler runs this file.
# Setup and the scheduled task: docs/fundamentals-local.md.
#
# 1. git pull (main only, fast-forward only: a local change stops the run instead of being merged)
# 2. python -m history.fundamentals update, from this clone's .venv. No pip install here: packages are
#    installed once at setup, so the weekly job never pulls unpinned packages unattended
#    (docs/fundamentals-local.md step 2; re-run it when history/requirements.txt changes).
# 3. everything goes to a log outside the repo: %LOCALAPPDATA%\Stocks\fundamentals.log
# Exit code: 0 = done, anything else = failed (Task Scheduler shows it as "Last Run Result").
# The D1 variables come from the user's environment variables; nothing secret is in this file.

param([string]$ExtraArgs = "")

# Continue, not Stop: git writes normal progress to stderr, which Windows PowerShell 5.1 would
# otherwise turn into a terminating error. Failures are caught by exit codes below.
$ErrorActionPreference = "Continue"
$repo = Split-Path -Parent $PSScriptRoot
$logDir = Join-Path $env:LOCALAPPDATA "Stocks"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$log = Join-Path $logDir "fundamentals.log"
$python = Join-Path $repo ".venv\Scripts\python.exe"
$env:PYTHONIOENCODING = "utf-8"

function Log($text) { Add-Content -Path $log -Value $text -Encoding utf8 }

Log ""
Log "=== $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') fundamentals run ==="
Set-Location $repo
try {
    $branch = (git rev-parse --abbrev-ref HEAD).Trim()
    if ($branch -ne "main") { throw "the clone is on branch '$branch', not main" }
    git pull --ff-only origin main 2>&1 | ForEach-Object { Log "$_" }
    if ($LASTEXITCODE -ne 0) { throw "git pull failed" }
    if (-not (Test-Path $python)) { throw "no .venv: see docs/fundamentals-local.md step 2" }
    $cmd = @("-m", "history.fundamentals", "update") + ($ExtraArgs -split " " | Where-Object { $_ })
    & $python @cmd 2>&1 | ForEach-Object { Log "$_" }
    $code = $LASTEXITCODE
} catch {
    Log "ERROR: $_"
    $code = 1
}
Log "=== exit $code ==="
exit $code
