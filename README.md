<div align="center">

# TrustTrail

**Claude Code skills that show which claims were checked, and which were only said.**

[![tests](https://github.com/raibex27/TrustTrail/actions/workflows/test.yml/badge.svg)](https://github.com/raibex27/TrustTrail/actions/workflows/test.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![node: 18+](https://img.shields.io/badge/node-18%2B-green.svg)](https://nodejs.org)

</div>

> No agent's or person's output becomes another agent's unchecked premise.

An agent says "tests pass". The next one believes it and builds on top. TrustTrail makes that claim show its work.

<div align="center">

![Example: Claude says all tests pass. TrustTrail runs the test and marks the claim FAILED, then VERIFIED after the fix, then STALE when the file is edited.](docs/demo.svg)

</div>

<div align="center">

![How the skills fit together: grilling settles the plan, pause gets your yes, tdd fails then passes, review proves the bug, handoff leaves evidence. diagnosing-bugs reproduces a bug first and leads into tdd. decisions writes down what was decided after grilling.](docs/flow.svg)

</div>

## What problem this solves

- **Claude says the tests pass, but they don't.** `handoff` runs the test itself, keeps the result, and tells you when the files have changed since.
- **Claude starts coding before you agreed.** `pause` shows a short card of what will change and waits for your yes.
- **A "maybe" gets written down as a decision.** `decisions` shows you what was decided, what is still open and what nobody checked, and saves it only after your yes.
- **Claude guesses at a bug and "fixes" the wrong thing.** `diagnosing-bugs` makes the bug happen first, then explains it.
- **A new session trusts whatever the last one wrote.** `handoff` marks what was checked and what was only said.

## Quick start

In Claude Code, run these one at a time:

```
/plugin marketplace add raibex27/TrustTrail
/plugin install trusttrail@trusttrail
```

You also need [Node.js](https://nodejs.org) 18 or newer. Check with `node --version`.

Then try it on a plan you have in mind:

```
/trusttrail:grilling
```

## Three things to ask

Say these in your own words. You don't need to remember any commands.

1. **"Run the login test and record the result, so the next session can check it."**
   `handoff` runs the test and saves whether it passed. The next check tells you if the files have changed since.
2. **"I want to add a search box. Pause and show me the plan before you build."**
   `pause` shows a short card of what will change, then waits for your yes.
3. **"We're done planning. Write down what we decided."**
   `decisions` shows what was decided and what is still open, and saves it only after your yes.

## Skills

| Skill | Use it when | What it does |
|---|---|---|
| `/trusttrail:grilling` | Before you build | Questions the plan until the decisions are settled |
| `/trusttrail:decisions` | After a design talk | Shows what was decided and what is still open, then saves it after your yes |
| `/trusttrail:pause` | Right before you build | Shows a short card of what will change, then waits for your yes |
| `/trusttrail:tdd` | Adding a feature | Failing test first, then the code |
| `/trusttrail:diagnosing-bugs` | Something is broken | Reproduces the bug before explaining it |
| `/trusttrail:review` | Before you merge | Two separate readers; a serious bug needs proof |
| `/trusttrail:handoff` | Passing work on | Records claims and flags what is stale or unchecked |

## See the trail

A claim that was tested, and one that was only said:

```
VERIFIED    Login rejects an empty password  (by claude-code)
UNVERIFIED  The client wants CSV export first  (by claude-code)
```

Someone edits the login file. The old result no longer counts:

```
STALE       Login rejects an empty password  (by claude-code)
UNVERIFIED  The client wants CSV export first  (by claude-code)
```

## A safety net for your files

TrustTrail asks you before commands that destroy work, such as recursive deletes, force pushes, `git reset --hard` and `DROP TABLE`, on both Bash and PowerShell.

## Common questions

**How do I stop Claude Code from writing code before I approve it?**
Install TrustTrail and ask for your feature as usual, or run `/trusttrail:pause` first. Claude should show you the plan and wait. It is an instruction, not a lock, so Claude can still miss it.

**How do I know if Claude really ran the tests?**
Ask it to record the result with `/trusttrail:handoff`. The script runs the command and saves whether it passed. Check that it was the right command, because Claude usually picks it.

**Can it stop Claude from deleting my files?**
It asks you before many destructive commands, but it cannot catch them all. Keep backups.

**Does it send my code anywhere?**
TrustTrail's two scripts make no network calls. Records stay in a `.handoff` folder in your project. They include the end of the command's output, so check them before you share or commit them.

**Does it work with Codex or Cursor?**
Not yet. It is made for Claude Code first.

## Good to know

- The safety net matches text, so it can miss a command. Keep backups. It needs `node` on your PATH to run.
- The pause is an instruction Claude follows, not a lock. Claude may skip it for tiny fixes, and should tell you when it does.
- VERIFIED means one command passed against the listed files, no more. Records can be edited by hand.

## Contributing

Run `node --test` before you open a pull request. Design choices are in [DECISIONS.md](DECISIONS.md).

## Credits

Built on ideas and skills from [mattpocock/skills](https://github.com/mattpocock/skills) and [garrytan/gstack](https://github.com/garrytan/gstack), both MIT. Details in [NOTICE.md](NOTICE.md).
