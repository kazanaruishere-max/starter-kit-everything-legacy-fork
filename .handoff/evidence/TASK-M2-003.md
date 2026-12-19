# TASK-M2-003 evidence

- **Task:** TASK-M2-003 (token budget + STATE.md)
- **Date:** 2026-12-19
- **Base:** `56fe342` (feat/m2-node-core)
- **Node:** v24.11.1

## Positive (real repo)
```
node scripts/ste.mjs check
state: steered=false preset=unset tbd-preset-markers=16
budget: AGENTS.md 30 lines, ~530 tokens
budget: CLAUDE.md 16 lines, ~160 tokens
budget: .handoff/STATE.md 28 lines, ~243 tokens
budget: total ~933 / 2000 tokens
STE check OK: 441 checks passed   (exit 0)
```
Before T3 (audit measurement): AGENTS 663 + CLAUDE 303 + state 912 + invariants 636 = 2.514 tokens (over). T3 always-loaded = 933 tokens.

## Negative 1 (AGENTS.md inflated to 110 lines)
```
budget: AGENTS.md 110 lines, ~848 tokens
ERROR: AGENTS.md exceeds 100 lines (110)
STE check FAILED: 1 error(s)   (exit 1)
```

## Negative 2 (invariants mandate removed)
```
ERROR: task-protocol missing INVARIANTS-BEFORE-BUILDER mandate (must reference invariant-cheatsheet.md)
STE check FAILED: 2 error(s)   (exit 1)
```

## Other checks
- `docs/project/task-packet-template.md` fence body = 37 lines (<= 40, enforced by `testTemplateFence`).
- `.handoff/STATE.md` 28 lines (<= 60), `.handoff/latest.md` 21 lines (<= 80), both enforced.
- `opencode.json` instructions = `AGENTS.md`, `.handoff/STATE.md` (invariants moved to on-demand per decision 1A).
- `git diff --check` -> exit 0.
