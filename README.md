<div align="center">

# TrustTrail

**Claude Code skills that show which claims were checked, and which were only said.**

[![tests](https://github.com/raibex27/TrustTrail/actions/workflows/test.yml/badge.svg)](https://github.com/raibex27/TrustTrail/actions/workflows/test.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![node: 18+](https://img.shields.io/badge/node-18%2B-green.svg)](https://nodejs.org)

</div>

> No agent's or person's output becomes another agent's unchecked premise.

An agent says "tests pass". The next one believes it and builds on top. TrustTrail makes that claim show its work.

```mermaid
flowchart LR
    A[grilling<br/>settle the plan] --> P[pause<br/>get your yes] --> B[tdd<br/>fail, then pass] --> C[review<br/>prove the bug] --> D[handoff<br/>leave evidence]
    E[diagnosing-bugs<br/>reproduce first] --> B
```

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

## Skills

| Skill | Use it when | What it does |
|---|---|---|
| `/trusttrail:grilling` | Before you build | Questions the plan until the decisions are settled |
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

## Good to know

- The safety net matches text, so it can miss a command. Keep backups. It needs `node` on your PATH to run.
- The pause is an instruction Claude follows, not a lock. Claude may skip it for tiny fixes, and should tell you when it does.
- VERIFIED means one command passed against the listed files, no more. Records can be edited by hand.

## Contributing

Run `node --test` before you open a pull request. Design choices are in [DECISIONS.md](DECISIONS.md).

## Credits

Built on ideas and skills from [mattpocock/skills](https://github.com/mattpocock/skills) and [garrytan/gstack](https://github.com/garrytan/gstack), both MIT. Details in [NOTICE.md](NOTICE.md).
