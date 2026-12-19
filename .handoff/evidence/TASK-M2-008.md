# TASK-M2-008 evidence

- **Task:** TASK-M2-008 (CI matrix, adoption, v1.0.0)
- **Date:** 2026-12-19
- **Base:** `d134714` (feat/m2-profiles)
- exit: 0
- timestamp: 2026-12-19T18:33:41Z
- commit: d134714

## Acceptance output (raw tail, local)

```text
$ node scripts/ste.mjs check
config: profile=mvp preset=unset steered=false
verify: profile=mvp tbd-verify-markers=2
STE check OK: 498 checks passed          (exit 0)

$ cd examples/cli-todo && uv run --frozen pytest -q
.........                                                                [100%]
9 passed in 0.07s                        (exit 0)

$ git diff --check
(exit 0)
```

## CI matrix (verified green)
Run [50482727924](https://github.com/kazanaruishere-max/starter-kit-everything/actions/runs/50482727924) at `15f46f7`:
`ste-check (ubuntu-latest)` success · `ste-check (macos-latest)` success · `ste-check (windows-latest)` success · `example-cli-todo (ubuntu-latest)` success · `example-cli-todo (macos-latest)` success · `example-cli-todo (windows-latest)` success.

Earlier runs failed honestly and were fixed: `50482399155` (gitleaks-action 404 on Windows -> CLI), `50482582192` (wrong Windows asset name -> per-OS zip). Cross-OS is now claimed from this green run.

## Notes
- Old `.github/workflows/ste-check.yml` consolidated into `ci.yml` (one workflow, 3-OS matrix).
- `v1.0.0` section added to `CHANGELOG.md`; README now leads with quickstart + five pillars + "What STE is NOT"; CONTRIBUTING gained a preset guide.
- Tag/release is human-only and not performed here.
