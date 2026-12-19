# TASK-M2-003: Token Budget + STATE.md (T3, Node core)

metadata:
  task_id: TASK-M2-003
  protocol: task-protocol
  protocol_version: "2.0.0"
  tier: A
  target_milestone: M2
  target_branch: feat/m2-token-state
  worktree_dir: .worktrees/token-state
  covers_req: [REQ-STE-008, REQ-STE-009]
  depends_on: [TASK-M2-002]
  base_commit: <pin-at-approval>
  builder_harness: opencode
  status: READY

---

## 1. Required Reading
1. `.handoff/STATE.md`
2. `docs/project/invariant-cheatsheet.md` (mandatory before builder starts)
3. `docs/project/agent-contract.md` §1.1/§1.2/§9/§10
4. `docs/adr/ADR-003-ste-config-profiles.md` (budget keys; schema lands T6 — interim constants in core)
5. `.handoff/research/AUDIT-2026-12-19.md` P2

---

## 2. Scope (`allowed_paths`)
- `.handoff/STATE.md` (new, ≤60 lines: done/in-progress/next/blockers/questions)
- `AGENTS.md` (≤100 lines; STATE.md = only mandatory start read; invariants on-demand)
- `CLAUDE.md` (≤20 lines, pointer only)
- `opencode.json` (`instructions` shrunk to always-loaded set)
- `docs/project/task-packet-template.md` (≤40 lines inside fence)
- `.opencode/skills/task-protocol/SKILL.md` (invariants-before-builder mandate)
- `.opencode/agents/verifier.md` (last-40-lines rule)
- `scripts/ste.mjs` (budget check; FAIL over budget; print per-file sizes)

## 3. Forbidden Scope
- Contract/envelope/tier changes; `agent-state.md` schema moves (T6).
- PowerShell budget logic (must use Node core per operator order).

## 4. Requirements
1. Always-loaded total (AGENTS + adapter + STATE.md + opencode instructions payload, chars/4) ≤ 2,000 tokens; ste-check FAILs over budget and prints measured per-file sizes.
2. `task-protocol` mandates loading `invariants` before builder starts; ste-check verifies the mandate text exists in the skill (grep gate).
3. Handoff compaction: `latest.md` keeps last N entries; older → `.handoff/archive/` + rolling 10-line summary (procedure documented; archive dir created by handoff skill text).

## 5. Requirement Traceability Matrix (RTM)
| REQ ID | Implementation | Test Case | Target Output |
| :--- | :--- | :--- | :--- |
| `REQ-STE-008` | `scripts/ste.mjs:budget` | over-budget fixture copy | exit 1 + sizes |
| `REQ-STE-009` | `.opencode/skills/task-protocol/SKILL.md` | ste-check grep | pass |

## 6. Hard Invariants
- Invariants concept retained; only loading policy changes (1A).
- Concepts never deleted/renamed (extend only).

## 7. Test Matrix
| Test Type | Test File | Scenario |
| :--- | :--- | :--- |
| **Budget** | evidence | clean tree exit 0 with sizes; inflated AGENTS copy exit 1 |
| **Mandate** | evidence | missing mandate text → ste-check exit 1 (temp copy) |

## 8. Acceptance Commands
```powershell
node scripts/ste.mjs check
git diff --check
```

## 9. Definition of Done
- Acceptance exit 0, raw output + evidence file; stop after PR.
