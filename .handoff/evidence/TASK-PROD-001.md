# TASK-PROD-001 evidence

- **Task:** stack selection matrix + opt-in blueprints
- **Date:** 2026-12-19
- **Base:** `e80d233` (origin/feat/m2-matrix-release)
- exit: 0
- timestamp: 2026-12-19T19:17:50Z
- commit: e80d233

## Acceptance output (raw tail)

```text
$ node scripts/ste.mjs check
budget: total ~952 / 2000 tokens
config: profile=mvp preset=unset steered=false
verify: profile=mvp tbd-verify-markers=2
STE check OK: 534 checks passed          (exit 0)

$ git diff --check
(exit 0)
```

## Negative (production profile with unresolved TBD-VERIFY)

```text
copied repo to temp, set ste.config.json profile=production:
ERROR: production profile: 2 TBD-VERIFY placeholder(s) in VERIFY.md
STE check FAILED: 1 error(s)              (exit 1)
```

## Positives
- `docs/blueprints/README.md` links 9 blueprints; all exist (checked individually).
- `docs/project/stack-selection.md` (scored matrix + mandatory "why this could be wrong" column) exists.
- `docs/adr/ADR-006-production-blueprints.md` records the decision (no pre-installed stack; K8s opt-in only).
- `promote` skill now requires the matrix before blueprint selection; `PROFILES.md` and README pillar table link them.
- `REQ-PROD-001..003` added to `docs/project/requirements.md`.

## Notes
Blueprints are checklists/patterns (no installs). Acceptance commands for users still come from their real manifests (`ste.mjs detect`).
