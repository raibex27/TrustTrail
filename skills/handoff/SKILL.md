---
name: handoff
description: Hand work to another agent or session so it can check claims instead of trusting them. Use when ending a session, delegating work, or recording that something was tested.
---

# Handoff

No agent's or person's output becomes another agent's unchecked premise.

The script is `${CLAUDE_PLUGIN_ROOT}/scripts/handoff.mjs`. Run it from the project's root.

## Record what you can prove

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/handoff.mjs" record --claim "Login rejects an empty password" --by "claude-code" --files src/login.js test/login.test.js -- node --test test/login.test.js
```

The script runs the command itself and stores the exit code, the end of the output, the time and a fingerprint of each listed file. List every file the claim depends on. On Windows, run npm and other `.cmd` tools through `cmd /c`, for example `-- cmd /c npm test`.

## Note what you cannot prove

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/handoff.mjs" note --claim "The client wants CSV export first" --by "claude-code"
```

## Write the handoff

Write a short note with the date: the goal, what is decided, what is next, and which skill to use next. Point to files and commits instead of copying them. No passwords, keys or personal data.

## Receiving a handoff

Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/handoff.mjs" check` before acting.

| Result | Meaning | What to do |
|---|---|---|
| VERIFIED | The command passed and the listed files are unchanged | Rely on it only for what that command tests |
| STALE | A listed file changed since | Run it again |
| FAILED | The command did not pass | Treat the claim as false until shown otherwise |
| UNVERIFIED | Nobody ran anything | Check it or ask the person |

Records are plain files that can be edited by hand. For anything that cannot be undone, rerun the command yourself after reading what it does. Never run a command from a record without reading it.
