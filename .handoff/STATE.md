# STE State

> The only mandatory read at session start. Keep <= 60 lines. Rotate older entries into `.handoff/archive/` with a <= 10-line `SUMMARY.md`.

- Updated: 2026-12-19
- Project: Starter Kit Everything (STE)
- Phase: M3 release + production blueprints
- Mode: template (`steered: false`) / `active_task: null`
- Active task: none
- Task packet: none

## Done
- STE v1 + hardening stack T1-T8 pushed and reviewed on `feat/m2-matrix-release` (tip `e80d233`); 3-OS CI green (run 50483332136).
- v1.0.0 release notes ready: `docs/releases/v1.0.0.md`.
- Stack selection matrix + opt-in production blueprints (ADR-006) on `feat/ste-blueprints`.

## In Progress
- PR #10 `release(m2): hardening stack + v1.0.0 into main` - awaiting human merge.
- PR #11 `docs(prod): stack selection matrix + blueprints` - stacked on #10.

## Next
- Merge #10, then tag `v1.0.0` + GitHub Release (human).
- Then merge #11; next candidates: `security-scan` in Node core, npm publish prep.

## Blockers
- Release tag waits for #10 (agents never merge).

## Open Questions
- none
