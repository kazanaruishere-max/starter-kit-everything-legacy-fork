# Claude Code Entry

Pointer only. The authoritative contract is `AGENTS.md`.

Read in order:

1. `AGENTS.md`
2. `.handoff/STATE.md` (only mandatory start read)
3. The active task packet named in `STATE.md`, if any
4. If `steered: false` and doing project work: `.opencode/skills/steer/SKILL.md`

Load `docs/project/invariant-cheatsheet.md` (invariants) before builder work.

Canonical docs are English; reply in the operator's language (`docs/i18n/README.md`).

Rules: respect `allowed_paths`, run acceptance commands, attach raw output, never merge, never write secrets, stop after the PR. Full policy: `docs/project/agent-contract.md`.
