# TASK-M2-007: Anti-Hallucination Enforcement (T7, Node core)

metadata:
  task_id: TASK-M2-007
  protocol: task-protocol
  protocol_version: "2.0.0"
  tier: A
  target_milestone: M2
  target_branch: feat/m2-antihallucination
  worktree_dir: .worktrees/antihallucination
  covers_req: [REQ-STE-010, REQ-STE-011]
  depends_on: [TASK-M2-002, TASK-M2-003]
  base_commit: <pin-at-approval>
  builder_harness: opencode
  status: READY

---

## 1. Required Reading
1. `.handoff/STATE.md`
2. `docs/project/invariant-cheatsheet.md`
3. `docs/project/agent-contract.md` §2 (evidence rule), §7 (envelope)
4. `.opencode/agents/verifier.md`
5. `.handoff/research/AUDIT-2026-12-19.md` P5

---

## 2. Scope (`allowed_paths`)
- `AGENTS.md` (short imperative grounding rules: read-before-cite, UNKNOWN, no fabricated paths/APIs/flags/versions)
- `VERIFY.md` (manifest-detected commands; `TBD-VERIFY` marking; production-profile gate reads config from T6 — interim: TBD-VERIFY allowed only when profile unset/mvp)
- `.opencode/agents/verifier.md` (fresh-context: packet+diff only; rerun acceptance; never trust builder summary)
- `.opencode/skills/verify/SKILL.md`, `.opencode/skills/handoff/SKILL.md` (evidence file + claims table)
- `scripts/ste.mjs` (evidence-presence check; TBD-VERIFY check; claims-table lint)
- `docs/project/agent-contract.md` (enforced-vs-advisory list appended, concepts extended only)

## 3. Forbidden Scope
- PowerShell enforcement (Node core only, operator order).
- Deleting/renaming contract concepts.

## 4. Requirements
1. Task marked done without `.handoff/evidence/<task-id>.md` (command, exit code, raw tail, timestamp, SHA) → ste-check FAIL.
2. VERIFY commands detected from real manifests (package.json/pyproject/Makefile/Cargo/go.mod) and executed once; undetected → `TBD-VERIFY` (flagged in production profile).
3. Every handoff entry ends with claims→evidence table; unevidenced claims labeled `unverified`.
4. Enforced-vs-advisory table published; advisory items explicitly not script-checked.

## 5. Requirement Traceability Matrix (RTM)
| REQ ID | Implementation | Test Case | Target Output |
| :--- | :--- | :--- | :--- |
| `REQ-STE-010` | `scripts/ste.mjs:evidence` | done-without-evidence fixture | exit 1 |
| `REQ-STE-011` | `VERIFY.md` + detector | cli-todo manifest | commands detected, exit 0 |

## 6. Hard Invariants
- Evidence beats text: checkable rules are enforced; obedience-only rules listed as advisory.

## 7. Test Matrix
| Test Type | Test File | Scenario |
| :--- | :--- | :--- |
| **Negative** | evidence | fake done → exit 1 |
| **Positive** | `examples/cli-todo` | manifest-detected commands run exit 0 |

## 8. Acceptance Commands
```powershell
node scripts/ste.mjs check
uv run pytest -q   # in examples/cli-todo (manifest-detected path)
git diff --check
```

## 9. Definition of Done
- Raw outputs + evidence file in PR; stop after PR.
