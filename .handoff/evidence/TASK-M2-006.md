# TASK-M2-006 evidence

- **Task:** TASK-M2-006 (profiles, quick steer, MVP, promote, upgrade)
- **Date:** 2026-12-19
- **Base:** `e8d07d9` (feat/m2-harness-perms)
- exit: 0
- timestamp: 2026-12-19T18:19:43Z
- commit: e8d07d9

## `ste upgrade` precondition (operator note)
`rg -n -i 'upgrade'` (excluding `.venv`, `uv.lock`) before T6 -> **0 hits**: the procedure was absent. Designed here: `node scripts/ste.mjs upgrade [--apply]`, reading `upgrade.sourceRef` (default `upstream/main`) and `upgrade.operatorOwned` from `ste.config.json`; dry-run by default.

## Acceptance output (raw tail)

```text
$ node scripts/ste.mjs check
budget: total ~933 / 2000 tokens
config: profile=mvp preset=unset steered=false
verify: profile=mvp tbd-verify-markers=2
STE check OK: 490 checks passed          (exit 0)

$ node scripts/ste.mjs upgrade      (after git fetch upstream)
upgrade: upstream/main (910ddc58): 109 changed file(s)
  SKIP (operator-owned): .agents/skills.json
  SKIP (operator-owned): .claude/settings.json
  SKIP (operator-owned): .handoff/STATE.md
  SKIP (operator-owned): .handoff/latest.md
  ...
upgrade: dry run only (add --apply to write).    (exit 0; working tree unchanged)

$ git diff --check -> exit 0
```

## Negative tests
```text
ste.config.json profile "experimental":
ERROR: ste.config.json 'profile' must be one of [mvp, production] (got "experimental")   (exit 1)

config says steered=true preset=generic while agent-state.md mirrors false/unset:
ERROR: agent-state.md mirror 'steered: false' conflicts with ste.config.json steered=true (config is SSOT)
ERROR: agent-state.md mirror 'preset: unset' conflicts with ste.config.json preset=generic (config is SSOT)   (exit 1)
```

## Notes
- `mvp`/`promote` are procedure skills (agent-executed), verified structurally (`ste-check` frontmatter/command registration), not by an agent run in this shell.
- Full logs: this file (outputs short).
