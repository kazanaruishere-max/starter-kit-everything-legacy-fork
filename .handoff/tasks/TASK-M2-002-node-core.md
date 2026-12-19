# TASK-M2-002: Node Core Parity (T2)

metadata:
  task_id: TASK-M2-002
  protocol: task-protocol
  protocol_version: "2.0.0"
  tier: A
  target_milestone: M2
  target_branch: feat/m2-node-core
  worktree_dir: .worktrees/node-core
  covers_req: [REQ-STE-007]
  depends_on: []
  base_commit: <pin-at-approval: git rev-parse HEAD on main>
  builder_harness: opencode
  status: READY

---

## 1. Required Reading
1. `AGENTS.md`
2. `.handoff/STATE.md` (after T3; until then `docs/project/agent-state.md`)
3. `docs/project/invariant-cheatsheet.md` (load before builder starts — verified by ste-check from T3)
4. `docs/adr/ADR-002-node-tooling-core.md`
5. `.handoff/research/AUDIT-2026-12-19.md` P4

---

## 2. Scope (`allowed_paths`)
- `scripts/ste.mjs`
- `scripts/ste-check.ps1` (wrapper)
- `scripts/ste-init.ps1`, `scripts/ste-init.sh` (wrappers)
- `.gitattributes`
- `VERIFY.md` (command update only)

Max 3 files/task rule is suspended for this infra task by operator order (ADR-002); keep diff reviewable.

## 3. Forbidden Scope
- Any file outside Section 2 (incl. `AGENTS.md`, contracts, `opencode.json`).
- New runtime dependencies. Any `npm install` of packages (zero-dep core).
- `git merge`, `gh pr merge`, commits to `main`.

## 4. Requirements
1. `node scripts/ste.mjs check` replicates every current `ste-check.ps1` check with identical exit codes/messages (dual-run parity on Windows recorded in evidence).
2. Missing Node (<18 or absent) → friendly message + install pointers, exit 2, never stack-trace-only.
3. Wrappers (`ste-check.ps1`, `ste-init.ps1`, `ste-init.sh`) contain no logic beyond locate-Node + forward args/exit code.
4. Paths use `path.join`/forward slashes; `.gitattributes` sets `* text=auto`, `*.sh eol=lf`; `ste-init.sh` executable bit committed (`git ls-files -s` shows 100755).

## 5. Requirement Traceability Matrix (RTM)
| REQ ID | Implementation | Test Case | Target Output |
| :--- | :--- | :--- | :--- |
| `REQ-STE-007` | `scripts/ste.mjs:check` | dual-run ps1 vs mjs | identical exit codes |

## 6. Hard Invariants
- Node = STE tooling only, never a user-project dependency (ADR-002).
- Zero runtime dependencies; no network in tooling.

## 7. Test Matrix
| Test Type | Test File | Scenario |
| :--- | :--- | :--- |
| **Parity** | `.handoff/evidence/TASK-M2-002.md` | ps1 vs mjs exit codes + messages on clean tree |
| **Missing Node** | same evidence | PATH without node → friendly exit 2 |
| **Golden** | same evidence | `ste.mjs check` exit 0 on template repo |

## 8. Acceptance Commands
```powershell
node scripts/ste.mjs check
# dual-run: pwsh -NoProfile -File scripts/ste-check.ps1 (compare exit codes)
git diff --check
git status --porcelain=v1
node --version
```

## 9. Definition of Done
- Scope respected; acceptance exit 0 with raw output in PR + `.handoff/evidence/TASK-M2-002.md`.
- Stop after PR; human merges.
