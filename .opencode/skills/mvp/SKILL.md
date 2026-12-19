---
name: mvp
description: Turns one sentence into a minimal MVP scope - at most 5 features, explicit deferred list, REQ IDs, ordered task packets, executable definition of done. Use when the operator wants the smallest working version fast. Don't use for production promotion (use promote).
compatibility: universal
---

# MVP Skill — One Sentence to a Working MVP

## 1. Purpose
Convert a one-sentence idea into an executable MVP plan that respects the strict contract: small scope, explicit deferrals, traceable requirements, ordered task packets, and a definition of done made of runnable commands.

## 2. Preconditions
1. `ste.config.json` `profile` is `mvp` (if `production`, warn and ask; do not silently downgrade).
2. Read `.handoff/STATE.md`, `docs/project/invariant-cheatsheet.md`, `docs/PROFILES.md`, and the active preset file.
3. If `steered: false`, run the `steer` skill first (or `steer --quick`) so the preset is set.

## 3. Procedure
1. **Idea intake (one question):** restate the operator's sentence as a success condition.
2. **Feature cap:** pick at most 5 features that make the MVP usable. Anything else goes to `Deferred`.
3. **Deferred list:** every rejected/other idea, one line each, with the reason (`later`, `needs-decision`, `out-of-scope`).
4. **Requirements:** assign `REQ-MVP-001..` IDs (plus keep `REQ-ARCH-001`, `REQ-SEC-001`) and add them to `docs/project/requirements.md`.
5. **Task packets:** write ordered packets `TASK-M<M>-001..` (template: `docs/project/task-packet-template.md`) in `.handoff/tasks/`, each with `allowed_paths`, acceptance commands, and dependency order. Register in `TASK-INDEX.md`.
6. **Definition of done (executable):** list exact commands (from `node scripts/ste.mjs detect .`, plus the preset's) that must exit 0, and the smoke path.
7. **Plan register:** add `PLAN-MVP-<slug>` to `.handoff/plans/PLAN-REGISTER.md`; ADR only if the stack choice is not already recorded.
8. **Report:** standard envelope. Do NOT implement code in this step; next action = build `TASK-M*-001`.

## 4. Output Format
```markdown
MVP: <name>
Success condition: <one sentence>
Features (<=5):
1. ...
Deferred:
- ...
DoD commands:
- ...
Task order: TASK-... -> TASK-...
```

## 5. Hard Stops
- More than 5 must-have features -> ask the operator to cut or move to `Deferred`.
- No detectable verification command and no way to smoke-test -> `NEEDS_DECISION` (never invent commands).
- Conflicts with invariants -> reject with the concrete consequence.
