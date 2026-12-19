# TASK-M2-005: Harness Permissions, Verified Only (T5)

metadata:
  task_id: TASK-M2-005
  protocol: task-protocol
  protocol_version: "2.0.0"
  tier: A
  target_milestone: M2
  target_branch: feat/m2-harness-perms
  worktree_dir: .worktrees/harness-perms
  covers_req: [REQ-STE-014]
  depends_on: [TASK-M2-004]
  base_commit: <pin-at-approval>
  builder_harness: opencode
  status: READY

---

## 1. Required Reading
1. `.handoff/STATE.md`
2. `docs/project/invariant-cheatsheet.md`
3. `docs/adr/ADR-005-harness-permissions.md`
4. `docs/harnesses.md`
5. `.handoff/research/AUDIT-2026-12-19.md` P1/Unknowns

---

## 2. Scope (`allowed_paths`)
- `opencode.json` (verified permission keys only)
- `.claude/settings.json` (**only** keys verified from official docs this session)
- `docs/harnesses.md` (per-harness posture: verified URL+date | UNVERIFIED | not supported)
- `.opencode/agents/*.md` (permission blocks aligned to verified syntax only)
- `docs/project/AUTONOMOUS_BUILDER.md` (harness table note only if verified)

## 3. Forbidden Scope
- Any config key not verified from official docs in this task's session.
- Shipping guessed syntax for Codex/Antigravity/omp/generic.

## 4. Requirements
1. Each shipped key cites official-doc URL + retrieval date in `docs/harnesses.md`; unverifiable → UNVERIFIED row, no file change for that harness.
2. Default-deny (where supported): destructive git/fs commands, pipe-to-shell from network, `.env`/key reads, writes outside repo. Tier mapping documented per harness.
3. JSON validity enforced by `node scripts/ste.mjs check`.

## 5. Requirement Traceability Matrix (RTM)
| REQ ID | Implementation | Test Case | Target Output |
| :--- | :--- | :--- | :--- |
| `REQ-STE-014` | `docs/harnesses.md` posture table | ste-check JSON parse | exit 0; UNVERIFIED rows explicit |

## 6. Hard Invariants
- ADR-005: verified-only shipping is absolute.

## 7. Test Matrix
| Test Type | Test File | Scenario |
| :--- | :--- | :--- |
| **JSON** | `opencode.json`, `.claude/settings.json` | parse exit 0 |
| **Doc audit** | `docs/harnesses.md` | every shipped key has URL+date |

## 8. Acceptance Commands
```powershell
node scripts/ste.mjs check
git diff --check
```

## 9. Definition of Done
- Evidence includes fetched doc URLs + dates; stop after PR.
