# Blueprints - Production Readiness, Opt-in Only

A blueprint is a **checklist + pattern**, never a pre-installed stack. Production mode = contract + selection + opt-in blueprints. Nothing here installs dependencies, and no stack is assumed.

## How to use
1. A production promotion runs `docs/project/stack-selection.md` first (matrix -> stack ADR).
2. Choose only the blueprints that match the chosen stack and the operator's needs.
3. Each blueprint item becomes a task packet (`TASK-PROD-*`) with `allowed_paths`, acceptance commands, and an evidence file. Dependencies are added only inside authorized tasks, pinned via lockfile.

## Available Blueprints
| Blueprint | Use when | Never assumed |
| :--- | :--- | :--- |
| [database.md](database.md) | The project persists data | No DB is "already installed" |
| [auth.md](auth.md) | Users or external callers authenticate | No auth library is pre-wired |
| [secrets-management.md](secrets-management.md) | Any secret beyond local dev | No secret store is pre-configured |
| [ci-cd.md](ci-cd.md) | Any shared or deployed project | No deploy workflow is created by default |
| [infrastructure-as-code.md](infrastructure-as-code.md) | Real infrastructure exists | No cloud account or IaC tool assumed |
| [observability.md](observability.md) | Anything running beyond a laptop | No vendor assumed |
| [backup-rollback.md](backup-rollback.md) | Stateful or deployed systems | No backup policy assumed |
| [container.md](container.md) | Reproducible deployment is needed | Docker is not required for MVP |
| [orchestration.md](orchestration.md) | Scale/ops criteria justify it | Kubernetes is **not** a default |

## Rules
- Each blueprint lists: goal, when it applies, checklist, verify hints, risks, and a "do not" list.
- Blueprint checklists are advisory structure; acceptance commands come from the real project (`node scripts/ste.mjs detect <root>`).
- `TBD` items are allowed while `profile: mvp`; production promotion must resolve them or mark `N/A (reason)`.
- Kubernetes/orchestration is selected only when the matrix justifies it (team, scale, compliance, ops cost).
