# Task Packet Template

Canonical for `task-protocol`. One behavior per packet; requires `steered: true` and a real `base_commit` SHA. Fence body <= 40 lines (checked).

```markdown
# TASK-<ID>: <Title>

metadata:
  task_id: TASK-<ID>
  tier: A | B | C
  target_branch: feat/<slug>
  covers_req: [REQ-<DOM>-<NUM>]
  base_commit: <real SHA, never "HEAD">
  builder_harness: claude-code | codex-cli | deepseek-harness | antigravity-cli | opencode | omp | generic
  status: READY | DRAFT | BLOCKED

## 1. Required Reading
1. `AGENTS.md`
2. `.handoff/STATE.md`
3. `docs/project/invariant-cheatsheet.md` (load `invariants` before writing code)
4. `docs/project/AUTONOMOUS_BUILDER.md`
5. `VERIFY.md`
6. `<relevant_context_file>`

## 2. Allowed Paths (ONLY these)
- `<path>`

## 3. Forbidden
- Anything outside Section 2; `.env`/secrets; `git merge`; `gh pr merge`.

## 4. Requirements
1. <measurable requirement>

## 5. RTM
| REQ ID | Implementation | Test Case | Target |
| :--- | :--- | :--- | :--- |
| `REQ-<DOM>-<NUM>` | `<file:func>` | `<test:case>` | Passes |

## 6. Hard Invariants
- <cite from cheatsheet>

## 7. Acceptance Commands (all exit 0, raw output attached)
```powershell
git merge-base --is-ancestor <base_commit> HEAD
<test command>
<lint/typecheck command>
git diff --check
```

## 8. Done
- Scope respected; acceptance exit 0; evidence at `.handoff/evidence/<task-id>.md`; stop after PR.
```
