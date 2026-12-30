---
name: decisions
description: Write down what was decided in a design talk, after the user approves the lines. Use when a planning or design discussion has settled something the project should remember, after a `grilling` session, or when the user says "write that down", "record this decision" or "update the decisions".
---

# Decisions

A maybe never becomes a decision by being written down.

## 1. Find the file

Use the place where the project already records decisions. If there is none, use `DECISIONS.md` in the project's root. Read it first, so you do not repeat a line or miss one that the new decision changes.

## 2. Sort what was said

- **Decided**: the user clearly agreed. Add the reason if one was given; do not make one up.
- **Still open**: it was discussed but not settled. "Maybe", "sounds nice" and silence go here.
- **Not checked**: a fact the decision rests on that nobody has tested. If you can check it now, check it instead.

Your own suggestion is not a decision until the user agrees to it. Leave out small steps that the code or Git history already shows.

## 3. Show the lines

Show exactly what you will add, and name the file. Use plain words, one line each, and leave out empty groups.

```
<date>

- Decided: <what>, because <why>.
- Still open: <question>.
- Not checked: <fact>.
- Replaces: <the old decision, and its date>.

Shall I save this to <file>?
```

Leave out passwords, keys, personal details and private remarks.

## 4. Wait, then save

Save only after a clear yes to these lines. If the reply is unclear, change nothing and ask again. If the user corrects a line, show the corrected lines again, unless they say to save with that change.

- Add the new lines and match the style of the file.
- Never delete or reword an old decision. Mark it "(replaced <date>)" and leave the rest as it is.
- Change only that file. Do not commit or push unless the user asks.

If nothing was decided, say so and save nothing.
