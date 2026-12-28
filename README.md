# TrustTrail

Skills for Claude Code built on one rule: **no agent's or person's output becomes another agent's unchecked premise.**

| Skill | What it does |
|---|---|
| `/trusttrail:grilling` | Questions a plan until the decisions are settled |
| `/trusttrail:tdd` | Failing test first, then the code |
| `/trusttrail:diagnosing-bugs` | Reproduces a bug before explaining it |
| `/trusttrail:review` | Two separate readers; a serious bug needs proof |
| `/trusttrail:handoff` | Records claims with evidence and flags what is stale or unchecked |

It also asks you before shell commands that destroy work.

## Install

You need Claude Code, plus Node.js 18 or newer for the guard and the handoff script.

```
/plugin marketplace add raibex27/TrustTrail
/plugin install trusttrail@trusttrail
```

## Limits

- The guard matches text. It will miss some destructive commands and sometimes question a harmless one. Keep backups.
- If `node` is not on your PATH, the guard does not run.
- Handoff records can be edited by hand. They catch mistakes and stale evidence, not a determined liar.
- VERIFIED means one command passed against the listed files. It says nothing about what that command does not test.
- Whether these skills improve an agent's results has not been measured.

## Develop

`node --test`

MIT. Credits in [NOTICE.md](NOTICE.md).
