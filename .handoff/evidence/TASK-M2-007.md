# TASK-M2-007 evidence

- **Task:** TASK-M2-007 (anti-hallucination enforcement)
- **Date:** 2026-12-19
- **Base:** `aa13deb` (feat/m2-token-state)
- exit: 0
- timestamp: 2026-12-19T10:40:00Z
- commit: adadfc2

## Acceptance output (raw tail)

```text
$ node scripts/ste.mjs check
state: steered=false preset=unset tbd-preset-markers=16
budget: AGENTS.md 30 lines, ~530 tokens
budget: CLAUDE.md 16 lines, ~160 tokens
budget: .handoff/STATE.md 28 lines, ~243 tokens
budget: total ~933 / 2000 tokens
verify: profile=mvp tbd-verify-markers=1
STE check OK: 442 checks passed

$ node scripts/ste.mjs detect examples/cli-todo
DETECTED: uv run pytest -q  <- pyproject.toml (pytest)
DETECTED: uv run ruff check .  <- pyproject.toml (ruff)

$ node scripts/ste.mjs detect .
DETECTED: npm run check  <- package.json#scripts.check
TBD-VERIFY markers in VERIFY.md: 1

$ uv run ruff check .   (examples/cli-todo)
All checks passed!

$ uv run pytest -q     (examples/cli-todo)
9 passed in 0.06s

$ git diff --check
(exit 0)
```

## Negative: done task without evidence (temp copy)

```text
added to TASK-INDEX: | `TASK-M2-999` | Fake | A | DONE | - | - |
$ node scripts/ste.mjs check <temp>
ERROR: Task TASK-M2-999 is done but .handoff/evidence/TASK-M2-999.md is missing
STE check FAILED: 1 error(s)
exit 1
```

## Notes
- Enforced now: evidence file (with exit/timestamp/commit fields) for every `DONE` task row, Claims→Evidence table in `.handoff/latest.md`, `TBD-VERIFY` blocked in production profile, `detect` subcommand for manifest commands.
- Published as advisory (not script-enforced) in `docs/project/agent-contract.md §11`: scope lock, merge ban, envelope, tiering, permission semantics, harness-doc re-verification.
- Bookkeeping files outside the task packet's Section 2 (this evidence file, `TASK-INDEX.md`, `latest.md`, `code-ownership.md`) are DoD/contract-mandated registers; no production file was touched beyond the packet scope.
- Full logs: this file (tails only; outputs are short).
