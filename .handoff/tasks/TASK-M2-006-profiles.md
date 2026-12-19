# TASK-M2-006: Profiles, Quick Steer, MVP, Promote, Upgrade (T6)

metadata:
  task_id: TASK-M2-006
  protocol: task-protocol
  protocol_version: "2.0.0"
  tier: A
  target_milestone: M2
  target_branch: feat/m2-profiles
  worktree_dir: .worktrees/profiles
  covers_req: [REQ-STE-015, REQ-STE-016]
  depends_on: [TASK-M2-003, TASK-M2-007]
  base_commit: <pin-at-approval>
  builder_harness: opencode
  status: READY

---

## 1. Required Reading
1. `.handoff/STATE.md`
2. `docs/project/invariant-cheatsheet.md`
3. `docs/adr/ADR-003-ste-config-profiles.md`
4. `.opencode/skills/steer/SKILL.md`
5. `.handoff/research/AUDIT-2026-12-19.md` P3 (`ste upgrade`: **ABSENT** — grep 0 hits; design here)

---

## 2. Scope (`allowed_paths`)
- `ste.config.json` (+ schema in `scripts/ste.mjs` or `docs/schemas/`)
- `.opencode/skills/steer/SKILL.md` (`--quick` mode: 3 questions, documented defaults)
- `.opencode/skills/mvp/SKILL.md`, `.opencode/commands/mvp.md` (new)
- `.opencode/skills/promote/SKILL.md`, `.opencode/commands/promote.md` (new; never edits code)
- `opencode.json` (register mvp/promote commands)
- `docs/project/agent-state.md` (`config_ref` pointer; remove migrated fields)
- `docs/` profile gate table (one table: mvp vs production)
- `scripts/ste.mjs` (`upgrade` subcommand: pulls template updates, never overwrites operator-owned files)
- `docs/project/AUTONOMOUS_BUILDER.md`, `VERIFY.md` (profile-aware gates)

## 3. Forbidden Scope
- Renaming/deleting contract concepts; auto-promotion editing code; overwriting `agent-state.md`, `requirements.md`, `docs/adr/*`, `.handoff/*` during upgrade.

## 4. Requirements
1. `ste.config.json` schema-validated; invalid config → ste-check FAIL + `BLOCKED` for plan/task.
2. `/mvp` from one sentence: ≤5 features, explicit deferred list, REQ IDs, ordered task packets, executable DoD commands.
3. `/promote`: gap analysis → task packets only (no direct code edits).
4. `ste upgrade`: template diff application preserving operator-owned files; dry-run output lists skipped files.

## 5. Requirement Traceability Matrix (RTM)
| REQ ID | Implementation | Test Case | Target Output |
| :--- | :--- | :--- | :--- |
| `REQ-STE-015` | `ste.config.json` + gates | invalid-config fixture | exit 1 |
| `REQ-STE-016` | mvp/promote/upgrade dry-runs | `examples/cli-todo` | packets + skip-list recorded |

## 6. Hard Invariants
- Human-only merge/promotion; promotion never edits code by itself.
- Operator-owned files survive upgrade.

## 7. Test Matrix
| Test Type | Test File | Scenario |
| :--- | :--- | :--- |
| **E2E dry-run** | evidence | quick-steer + mvp + promote on example |
| **Upgrade** | temp copy | operator file preserved, template file updated |

## 8. Acceptance Commands
```powershell
node scripts/ste.mjs check
node scripts/ste.mjs upgrade --dry-run
git diff --check
```

## 9. Definition of Done
- Evidence with dry-run outputs; stop after PR.
