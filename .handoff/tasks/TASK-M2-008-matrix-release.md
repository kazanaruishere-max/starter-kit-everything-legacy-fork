# TASK-M2-008: CI Matrix, Adoption, v1.0.0 (T8)

metadata:
  task_id: TASK-M2-008
  protocol: task-protocol
  protocol_version: "2.0.0"
  tier: B
  target_milestone: M2
  target_branch: feat/m2-matrix-release
  worktree_dir: .worktrees/matrix-release
  covers_req: [REQ-STE-017]
  depends_on: [TASK-M2-002, TASK-M2-003, TASK-M2-004, TASK-M2-005, TASK-M2-006, TASK-M2-007]
  base_commit: <pin-at-approval>
  builder_harness: opencode
  status: READY

---

## 1. Required Reading
1. `.handoff/STATE.md`
2. `docs/project/invariant-cheatsheet.md`
3. `README.md`, `CHANGELOG.md`
4. `.handoff/research/AUDIT-2026-12-19.md` P4

---

## 2. Scope (`allowed_paths`)
- `.github/workflows/*` (matrix: ubuntu/macos/windows; validator + example tests; SHA-pinned; `contents: read`)
- `README.md` (60s quickstart lead, pillar table, honest “what STE is NOT”)
- `CHANGELOG.md` (v1.0.0 cut)
- `CONTRIBUTING.md` (preset contribution guide)

## 3. Forbidden Scope
- Claiming cross-OS support before 3-OS CI is green.
- Tagging/releasing without operator instruction (prepare notes only).

## 4. Requirements
1. `ste-check` + `examples/cli-todo` tests pass on ubuntu-latest, macos-latest, windows-latest.
2. README leads with quickstart + pillar summary + NOT section; CHANGELOG v1.0.0 drafted.

## 5. Requirement Traceability Matrix (RTM)
| REQ ID | Implementation | Test Case | Target Output |
| :--- | :--- | :--- | :--- |
| `REQ-STE-017` | CI matrix workflow | 3-OS runs | all success |

## 6. Hard Invariants
- Cross-OS claimed only once CI is green (raw run links in evidence).

## 7. Test Matrix
| Test Type | Test File | Scenario |
| :--- | :--- | :--- |
| **CI** | workflow runs | 3 OS legs success |
| **Local** | `uv run pytest -q` (example) | exit 0 |

## 8. Acceptance Commands
```powershell
node scripts/ste.mjs check
git diff --check
# CI run links pasted in PR + evidence file
```

## 9. Definition of Done
- Evidence includes 3 OS run conclusions; stop after PR. Tag/release by human only.
