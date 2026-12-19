# STE State

> The only mandatory read at session start. Keep <= 60 lines. Rotate older entries into `.handoff/archive/` with a <= 10-line `SUMMARY.md`; `ste-check` enforces `latest.md <= 80` lines.

- Updated: 2026-12-19
- Project: Starter Kit Everything (STE)
- Phase: M2 hardening
- Mode: template (`steered: false`) / `active_task: null`
- Active task: none
- Task packet: none

## Done
- STE v1 merged (`dd16054`): steering layer, presets, harness matrix, i18n, validator, example, CI.
- T1: audit + ADR-002..005 + PLAN-002 + task packets T2-T8 (PR #2).
- T2: Node zero-dep tooling core + thin wrappers (PR #3).

## In Progress
- T3: token budget + STATE.md (PR stacked on T2; awaiting human merge).

## Next
- T7 anti-hallucination -> T4 security -> T5 harness permissions -> T6 profiles -> T8 CI matrix + v1.0.0.
- After T8: `/steer` a real project.

## Blockers
- PRs #2, #3 and T3 are stacked and await human merge (agents never merge).

## Open Questions
- none
