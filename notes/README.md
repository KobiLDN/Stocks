# Notes (#135)

The shared log between this repo's builder session and the owner's manager session. **This repo is public, so these notes are technical only: never holdings, balances or other account data.**

| File | Written by | What |
|---|---|---|
| `from-stocks-builder.md` | Stocks builder | An entry every time it finishes a piece of work or stops (done, blocked, out of usage, handing over) |
| `from-manager.md` | Manager | Replies and requests for the builder, including anything from the portfolio side |

- Newest entry first. Notes-only commits go straight to `main`, never mixed with code.
- A note that's only in chat counts as not said.
- "Check notes" means (#142):
  1. pull `main` and read the newest entries in both files;
  2. act on what's addressed to you;
  3. update the handover: a current entry at the top of your file saying what's done, what's open and what waits on whom, pushed to `main`, plus the one-line message to the manager;
  4. say in a line or two what's new.
- **The top entry is always the handover.** After every piece of work, and whenever you need something from someone, it must say so, so that another session can pick up without reading the chat.

## Entry format

```
## YYYY-MM-DD HH:MM UTC · <short title> (#issue, PR)

- **Attempted:** what you set out to do
- **Done:** what shipped or changed (PRs, runs)
- **Didn't work / left undone:** failed or abandoned attempts, and why
- **Found:** anything learned on the way (data problems, surprises)
- **Open:** what's still pending, and who it waits on
- **For the manager / portfolio:** questions, export or signal changes (before they ship)
```
