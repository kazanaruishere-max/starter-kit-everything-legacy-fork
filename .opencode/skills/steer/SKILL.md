---
name: steer
description: Converts operator intent into project configuration - intake, preset overlay, SSOT rewrite, steering log. Use when the operator states what the project should be, changes stack or scope, or onboards a fresh STE repository. Quick mode asks 3 questions. Do not use while an active build task exists.
compatibility: universal
---

# Steer Skill - Shape STE to the Operator's Intent

## 0. Quick Mode (`/steer --quick`)
Ask ONLY: (1) what to build, (2) stack, (3) definition of done. Everything else gets documented defaults (preset's stack defaults, `profile: mvp`, `operator_language: auto`, empty non-goals -> confirm later). Record each default used in the steering log with `default:` tag. Full intake below stays available via `/steer`.

## 1. Purpose
STE ships unsteered (`steered: false`, from `ste.config.json`; mirror in `docs/project/agent-state.md`). Steering turns raw intent into a concrete project setup by applying exactly one preset overlay and writing the project's SSOT docs. Re-steer any time intent changes.

## 2. Preconditions
1. `active_task: null` in `docs/project/agent-state.md`. If a task is active -> `NEEDS_DECISION` (finish/handoff it first).
2. Read: `AGENTS.md`, `docs/project/agent-state.md`, `docs/presets/README.md`. Read ONLY the chosen preset plus existing steer logs when re-steering.
3. Never write production code in this phase. Never install dependencies.

## 3. Procedure

### Step 1 — Intake (one batch, no interrogation loops)
Ask only for missing answers. On re-steer, show current values and ask only what changed.
1. Goal: what must exist when this project succeeds?
2. Project type: which `docs/presets/README.md` category fits? (offer `custom` if none)
3. Stack & toolchain: language/runtime/package manager, test runner, linter/typechecker (or "you choose" -> preset defaults)
4. Constraints: deploy target, platforms, compliance/security, performance budgets
5. Success criteria & non-goals: measurable outcomes and explicit exclusions
6. Operator language: conversation language (canonical docs stay English)

Unanswered required items -> `NEEDS_DECISION`; never invent stack facts.

### Step 2 — Select Preset
- Pick one preset from `docs/presets/README.md`; if the project is mixed (e.g. web + API), pick the dominant one and note the secondary in `architecture.md`.
- No fit -> `docs/presets/custom.md`.
- Version-specific or external stack claims -> route to `research` first.

### Step 3 — Apply Overlay (write set)
Update only these files plus the steer log:
1. `VERIFY.md` — fill Pinned Toolchain, Exact Commands (commands that actually exist in the repo; never claim an unverified command), Expected Outputs. Remove every `TBD-PRESET` marker. Human sign-off gates stay.
2. `docs/project/invariant-cheatsheet.md` — replace placeholders with concrete values or `NOT APPLICABLE (reason)`; add preset invariants. Remove every `TBD-PRESET` marker.
3. `docs/project/clean-code-rules.md` — add stack linter/type rules from the preset; keep numeric limits.
4. `docs/project/architecture.md` — fill boundaries, module map, data flow, external adapters, failure modes; keep section headings.
5. `docs/project/requirements.md` — initial `REQ-*` set from success criteria; keep `REQ-ARCH-001` / `REQ-SEC-001`; mark out-of-scope items `REJECTED`.
6. `docs/project/code-ownership.md` — seed rows for planned modules, or state `no source files yet`.
7. `docs/adr/ADR-<NNN>-stack-<slug>.md` — next free number; record stack choice, preset used, rejected alternatives. On re-steer, add a new ADR that supersedes the prior stack ADR; never rewrite accepted ADRs.
8. `ste.config.json` + `docs/project/agent-state.md` - set config `steered: true`, `preset`, `profile`; mirror `project`, `phase`, `next_action` in state. Set `base_commit` to a real SHA only when authorizing a task.
9. `.handoff/steering/STEER-<YYYYMMDD>-<slug>.md` - log per Step 4.
10. `docs/project/decision-log.md` - add one row for this steer.

Never touch `.handoff/research/` evidence, accepted ADR bodies, or `docs/project/agent-contract.md`.

### Step 4 — Steering Log
Create `.handoff/steering/STEER-<YYYYMMDD>-<slug>.md` from `.handoff/steering/STEER-TEMPLATE.md`: operator intent verbatim, decisions (preset, stack, limits), files changed, open questions, diff vs previous steer.

### Step 5 - Verify & Report
1. Run `node scripts/ste.mjs check`; attach verbatim output. Non-zero -> fix placeholders/links first.
2. Report using `docs/project/agent-contract.md §7`; `next_action` = `/plan`, `/mvp`, or `/task`.
3. Commit/push only when the operator asked. Merging is human-only.

## 4. Re-steer Rules
- Read the latest steer log + current state first; preserve prior decisions unless changed.
- Supersede, never erase: new ADR marked `supersedes`; append a `RE-STEER` section to the log.
- Preset switch: redo Step 3 for every affected file, including `code-ownership.md`.

## 5. Hard Stops
- Active task present -> `NEEDS_DECISION`.
- Contradictory answers -> record in `contradictions`, ask once, `NEEDS_DECISION` if unresolved.
- Request conflicts with invariants (merge ban, zero secrets) -> reject with reason.
