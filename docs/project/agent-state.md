---
state_version: 2
updated_utc: "2026-12-19"
config_ref: "ste.config.json"
project: "Starter Kit Everything (STE)"
phase: "P0 Template Foundation"
mode: "PLANNING_ONLY"
steered: false
preset: "unset"
active_role: "lead"
audit_protocol: "AUDIT_BY_EXCEPTION"
verification_protocol: "BUILDER_SELF_VERIFY_FIRST"
active_task: null
task_packet: null
branch: "main"
base_ref: "main"
base_commit: null
allowed_paths: []
gate_status:
  GATE-ARCH: "IN_PROGRESS"
  GATE-MVP: "QUEUED"
  GATE-SECURITY: "QUEUED"
  GATE-RELEASE: "QUEUED"
next_action: "Run /steer (or read .opencode/skills/steer/SKILL.md on harnesses without slash commands) to turn this template into a concrete project."
---

# Agent State

## 1. What This Is
Living state file for agentic orchestration. `active_task: null` means the repository is in **read-only / planning / research / steering mode** — no production code edits are permitted.

## 2. Steer Fields
- Declared settings live in `ste.config.json` (SSOT, ADR-003): `profile`, `steered`, `preset`, language, budgets, gates. This file is runtime state and keeps a read-only mirror of `steered`/`preset`; on conflict the config wins and `ste-check` fails.
- `preset`: one id from `docs/presets/README.md` (`generic`, `fullstack-web`, `frontend-web`, `backend-api`, `mobile`, `desktop`, `data-ml-ai`, `cli-library`, `automation-devops`, `game-interactive`, `systems-embedded`, `custom`).
- `canonical_language: en` and `operator_language` (`auto` = mirror) live in `ste.config.json` `language`.
- `base_commit`: `null` in template/unsteered state. When authorizing a task, set it to a **real commit SHA** (`git rev-parse HEAD`); never the literal `"HEAD"`.

## 3. Read Map
- `docs/project/invariant-cheatsheet.md` -> non-negotiable numeric, security, and architectural limits
- `docs/project/agent-contract.md` -> hard constraints, traceability, and output envelope
- `docs/project/architecture.md` -> system boundaries and module map (filled by `/steer` + `/plan`)
- `docs/project/AUTONOMOUS_BUILDER.md` -> builder execution protocol
- `docs/presets/README.md` -> preset router (read only while steering)
- `docs/harnesses.md` -> per-harness entry files and capability matrix
- `.handoff/tasks/TASK-INDEX.md` -> index of all task packets
- `.handoff/plans/PLAN-REGISTER.md` -> architectural plans and decisions
- `.handoff/steering/` -> steering history (what the operator asked for and what changed)

## 4. Boot Sequence
1. Read `AGENTS.md` and `.handoff/STATE.md` (the only mandatory start read).
2. If `steered: false` and the operator wants project work, follow the `steer` skill first.
3. If `active_task` is not `null`, read `task_packet`, then load `docs/project/invariant-cheatsheet.md` (invariants-before-builder).
4. Do NOT read the entire repo; use the Read Map above.
5. If `active_task` is not `null`, verify `git merge-base --is-ancestor <base_commit> HEAD`; if it fails, report `BLOCKED`.
6. Touch ONLY `allowed_paths`; run acceptance commands; output standard envelope; stop after PR/report-back.

## 5. Guardrails
- Never commit secrets, tokens, or `.env` files.
- Never run `gh pr merge` or `git merge` autonomously.
- Never fabricate test results, benchmarks, or citations.

## 6. Stop Conditions
- `active_task` is `null`: do NOT write production code (steering/research/planning only).
- `steered: false`: no build task may be authorized before steering completes.
- `allowed_paths` is empty: read-only audit/research only.
- `base_commit` is null or not an ancestor of `HEAD` (while a task is active): report `BLOCKED`.
- Required file is outside `allowed_paths`: stop and report `NEEDS_DECISION`.
- Required gate is not `PASSED`: report `BLOCKED`.
- Conflicting docs or unverifiable claims: report `NEEDS_DECISION`.
