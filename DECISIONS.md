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
- Agreed additions, not built yet: a pause-before-build gate, and a step that updates project docs after design talks.
- Ideas, not yet decided: a lean mode for people on free plans, a plain-language quick start, fuller Windows support.
