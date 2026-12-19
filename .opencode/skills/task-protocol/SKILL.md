---
name: task-protocol
description: Canonical harness-neutral protocol for authoring, authorizing, executing, and evaluating self-contained task packets for any agentic AI harness.
compatibility: universal
metadata:
  protocol_version: "2.0.0"
  authority: canonical
  source_of_truth: docs/project/AUTONOMOUS_BUILDER.md
---

# Task Protocol — Canonical, Harness-Neutral

## 1. Purpose
Convert approved designs into **one self-contained task packet** executable by any agentic AI without chat history, evaluated via mechanical proof.

## 2. Authority & Precedence
1. `docs/project/agent-state.md` determines whether `active_task` exists.
2. If `active_task: null`, agents MUST NOT write code-read-only audit or stop.
3. The task packet is the sole authorization boundary: `allowed_paths`, `acceptance_commands`, and `base_commit`.
4. Conflicting documents -> `NEEDS_DECISION`, never silent interpretation.

### 2.1 Invariants Before Builder (MANDATORY)
INVARIANTS-BEFORE-BUILDER: before a builder writes any code, it MUST load the `invariants` skill, or read `docs/project/invariant-cheatsheet.md` directly when the harness has no skill system, and cite the applicable invariants in the report.
`ste-check` verifies this mandate exists (`INVARIANTS-BEFORE-BUILDER` marker + `invariant-cheatsheet.md` reference).

## 3. Definition of Ready (DoR)
A task packet is `READY` only if:
- `docs/project/agent-state.md` has `steered: true`.
- `task_id`, `tier`, `target_milestone`, `target_branch`, `base_commit` are filled.
- `base_commit` is a real commit SHA and an ancestor of `HEAD` (never `null`/`"HEAD"`).
- `allowed_paths` is an explicit whitelist (`<= 3` files, `< 300` diff lines).
- `Forbidden Scope`, `RTM`, `Hard Invariants`, and `Acceptance Commands` are specified.
- Zero credentials, tokens, or private data appear in the packet.

## 4. Numeric Budgets
- Files per task: `<= 3`
- Diff per task: `< 300` lines
- Function length: `< 50` lines
- Max nesting: `<= 4`
