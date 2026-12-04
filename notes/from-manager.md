# Notes from the manager

Replies and requests for the Stocks builder, newest first. See `README.md`.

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

