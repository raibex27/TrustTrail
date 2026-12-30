# Decisions

2026-12-28, version 0.1.0

- One rule drives the stack: nothing becomes a premise without being checkable.
- Kept it small: five skills, one guard, one script, no dependencies.
- Left out gstack's browser, design, shipping and telemetry.
- Left out Pocock's git-blocking script (blocks every push) and his `pr` skill (its visuals text comes from a third project whose license was not checked).
- The guard asks and never blocks. Ordinary pushes pass.
- The handoff script never reruns commands found in records.

Open: whether to measure the skills against plain Claude Code.

2026-12-28

- Name: TrustTrail (the plugin id is `trusttrail`).
- Claude Code first, because it can be tested. Codex and Cursor get thin adapters later; the guard is a Claude Code hook.
- Built: the pause-before-build gate, as the `pause` skill. It is instructions only. A lock that asks before file edits was left out for now, because it adds pop-ups and more that can break. Revisit it if Claude skips the pause in real use.
- `tdd` uses the gate before its first test. The proof record goes on the card too, because a trial run had to ask a second time for it.
- Trial of the gate: two helper agents on a small pretend task. Both showed the card and stopped with no files changed. One got a vague reply and did not build. One got a yes and changed only the files on its card. Not tested: whether an installed copy starts the skill by itself, the final `tdd` wording, and the tiny-fix rule.
- Agreed, not built yet: a step that updates project docs after design talks. (built 2026-12-30)
- Ideas, not yet decided: a lean mode for people on free plans, a plain-language quick start, fuller Windows support.

2026-12-29

- Tried the gate as an installed plugin, one session. It started by itself, showed the card and changed nothing. Then it failed: it took an unclear reply from a voice call ("let's keep it") as a yes and built.
- Fix: an unclear reply is not a yes, so `pause` changes nothing and asks again, with extra care for speech.
- Retest with helper agents, one try each: four unclear replies built nothing, and a plain "yes" built only what was on the card. Not tested: the new wording as an installed plugin, and the old wording on the same replies.

2026-12-30, version 0.2.0

- Built: the docs step, as the `decisions` skill. It sorts a talk into decided, still open and not checked, shows the lines, and saves only after a clear yes. Old decisions are marked as replaced, never deleted.
- It covers decisions only. A glossary file was left out to keep it small.
- `pause` offers to record decisions after the build. That needs its own yes.
- Trial of `decisions`: two helper agents, one pretend conversation each. One sorted a mixed talk correctly, left out a password, asked again after an unclear reply, and saved only the lines it had shown after a yes. The other had only maybes and saved nothing. Not tested: whether an installed copy starts the skill by itself, and the new line in `pause`.
