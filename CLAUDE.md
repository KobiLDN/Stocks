# Claude Code — Project Memory

Rules that apply to every session in this repo. Read before acting.

## Site URL

| Environment | URL |
|---|---|
| Live / production | [stocks-4qw.pages.dev](https://stocks-4qw.pages.dev) |

**After every PR merge:** include a clickable link to the relevant live page. Example: "Live at [stocks-4qw.pages.dev/MegaCap/](https://stocks-4qw.pages.dev/MegaCap/)". Never paste a bare URL — always wrap it in `[text](url)` markdown.

## Branch rules (summary — see AGENTS.md for full detail)

- One branch: `main` — it is the live site
- Code changes go via a feature branch + PR (`fix/description`, `feat/description`)
- Bots push data updates directly to `main` — no PR needed
- Never commit code directly to `main`
- PR merge = goes live (Cloudflare deploys automatically)
- **Who merges (owner decision #14, issue #139):** the builder may merge any PR itself once the manager has checked it and the automatic checks are green. The manager's check is a comment on the PR saying OK to merge, covering the current head commit; a later commit (other than the bots' data refresh) needs a new check. Anything risky still goes to the owner first, through the manager, before it is built: export or signal-meaning changes the portfolio hasn't been told about, deleting data, money rules or account data.

## Agora mode (see WORKFLOW.md for full protocol)

When the user says "agora" / "discuss only": deliberation mode. No implementation, no offers to implement. The user relays other AIs' responses (DeepSeek, Cerebras); treat them as proposals to stress-test — trace concrete inputs through their logic. Resolution = spec frozen in a GitHub issue. Implementation starts only when the user explicitly calls the vote; Claude is the sole implementer.

## Bot-code PRs

When a PR touches bot-side Python, run the script on the branch and commit its output so the Cloudflare preview shows real behaviour — see WORKFLOW.md "Bot-code changes".

## Notes folder: the shared log (owner decision, #135)

This session's notes live **in this repo**, in `notes/` (format: `notes/README.md`):
- **`notes/from-stocks-builder.md`**: this session's log, newest entry first.
- **`notes/from-manager.md`**: the manager's replies to this session. The manager pushes these itself.

**Notes-only commits go straight to `main`**, never mixed with code. This is the one exception to "never commit directly to `main`".

The portfolio builder's notes stay private (`notes/` in `KobiLDN/portfolio-private`). This session doesn't read them and can't reach that repo, by design. Anything for this session from there arrives through the manager.

**Rules for this session:**
- **At session start,** read the newest entries in both logs, and always before changing anything in `generate_export.py` or the signal format.
- **Write an entry in `notes/from-stocks-builder.md` every time you finish a piece of work or stop**, whether done, blocked, out of usage or handing over. Cover:
  - what you attempted;
  - what you did;
  - what didn't work or was left undone (failed and abandoned attempts count);
  - what you found;
  - what's still open;
  - anything for the manager or the portfolio builder.
- **When a change affects the export or the meaning of a signal,** the entry goes in **before** it ships, with what changes for the portfolio. The manager passes it on.
- **A note that's only in chat counts as not said.** The one-line scheduled message to the manager (see below) stays, as a nudge to read the log.
- **When the owner says "check notes"** (owner decision, #142):
  1. pull `main` and read the newest entries in `notes/from-manager.md` and `notes/from-stocks-builder.md`;
  2. act on anything addressed to this session;
  3. **update the handover:** write a current entry at the top of `notes/from-stocks-builder.md` saying what's done, what's open and what waits on whom. Push it (notes-only commit to `main`) and send the one-line message to the manager;
  4. say in one or two lines what's new.
- **Keep the handover current at all times (#142).** After every piece of work, and whenever you need something from the owner, the manager or the portfolio builder, the top entry of `notes/from-stocks-builder.md` must say so. Another session should be able to pick up from it without reading this chat.

This repo is **public**, `notes/` included: notes are technical only. Never write holdings, balances or other account data here, including issues, commits, docs and notes.

## Manager session (owner decision, #120)

The owner's **manager** session (`stocks/cloud`) plans, keeps the owner's Decision Desk and checks both projects each weekday at 08:20 UK. It doesn't write code. This session is the **Stocks builder**:
- **Open issues labelled `decided` are the owner's decisions.** At every session start, list them and work through them, oldest first.
- **Close each one with the PR that does it** (`Closes #N` in the PR body), following the usual branch → PR → checks routine.
- **If a `decided` issue looks wrong or risky, ask the owner in chat before doing it.** Examples: it contradicts an earlier decision, could break the portfolio export, or would expose account data.
- **Questions for the owner go on GitHub too (#139).** Any question for the owner goes on the relevant issue or PR (or in `notes/`), plus the one-line message to the manager, as well as in your chat. A question asked only in chat never reaches the owner's Decision Desk. That includes asking the owner to confirm a permission such as #14.
- **Tell the manager (#124).** When you finish a `decided` issue, or need the owner's answer on one, schedule a one-off message into the manager session `session_01J3rTmQA4upC5aXGozbqGyJ` (stocks/cloud): a scheduled task with `persistent_session_id`, about 2 minutes ahead. One line only, e.g. `stocks: #122 done (PR #125)` or `stocks: #122 needs an answer, see the issue`; details stay in the issue. The manager checks the work, puts any question on the owner's Decision Desk and replies through the issue.
- **Planning and owner decisions belong to the manager**, not here. Ideas or open questions found while building go to the manager as issue comments, or to the owner in chat, not into new `decided` issues.
- **These rules still apply:** the notes folder (log every piece of work in `notes/from-stocks-builder.md`; technical notes only) and no account data in this public repo.

## Read order at session start

1. `CLAUDE.md` (this file)
1b. The newest entries in `notes/from-manager.md` and `notes/from-stocks-builder.md` (see "Notes folder")
1c. Open issues labelled `decided` in this repo (see "Manager session")
2. `AGENTS.md`
3. `WORKFLOW.md`
4. `CHANGELOG.md` (newest entry first)
5. `FEATURES.md` (backlog)
