# Verification Guide

## Purpose

This document defines reproducible engineering verification commands, expected outputs, and milestone gates. No task or milestone may be claimed complete without raw terminal output from these checks.

## Template-Level Checks (always apply)

```powershell
node scripts/ste.mjs check
# git diff --check (run after any edit; must exit 0)
```

`ste-check` validates template integrity (required files, JSON manifests, skill frontmatter, internal path references, `TBD-PRESET` markers against `steered`, i18n headers).

## Pinned Toolchain

TBD-PRESET — filled by `/steer` from the chosen `docs/presets/<preset>.md`.

- Runtime / Package Manager: `TBD-PRESET`
- Test Runner: `TBD-PRESET`
- Linter & Typecheck: `TBD-PRESET`

## Exact Commands

```powershell
# TBD-PRESET - after /steer, replace with real commands that exist in this repo.
node scripts/ste.mjs detect .
git diff --check
```

Never list a command that does not exist in the target repo; never claim a command passed without pasting its raw output.
`TBD-VERIFY` marks a command not yet detected/executed. It is legal in `mvp` (default) and **fails** in `production` profile (`ste.config.json`).

## Expected Outputs

| Check | Expected |
| :--- | :--- |
| Template integrity | `scripts/ste.mjs check` exits 0 |
| Git hygiene | `git diff --check` exits 0 |
| Command detection | `node scripts/ste.mjs detect .` lists only real commands |
| Evidence | every done task has `.handoff/evidence/<task-id>.md` (enforced) |
| Unit & integration tests | TBD-PRESET: 100% passing, 0 skipped assertions |
| Linter & formatter | TBD-PRESET: 0 errors, 0 warnings |
| Typecheck | TBD-PRESET: 0 errors |

## Gate Map

| Gate | Status | Evidence Required |
| :--- | :--- | :--- |
| `GATE-ARCH` | `IN_PROGRESS` | Approved ADR + module boundaries |
| `GATE-MVP` | `QUEUED` | Core tests + clean code checks passing |
| `GATE-SECURITY` | `QUEUED` | Secrets scan + boundary validation audit |
| `GATE-RELEASE` | `QUEUED` | Full verification ladder + human sign-off |

## Determinism & Evidence Rules

- Golden/regression tests must be deterministic (fixed seeds, no flaky external network calls).
- Raw command outputs must be attached verbatim to PRs or report-backs.
- `TBD-PRESET` markers are legal only while `steered: false`; `scripts/ste.mjs check` fails if any remain once `steered: true`.

## Production Profile Additions (`ste.config.json` -> `profile: "production"`)

```powershell
node scripts/ste.mjs audit .          # dependency/license/log-secret audit
node scripts/ste.mjs secret-scan .    # gitleaks when installed, else Node regex fallback
# SBOM (optional, zero-dep): npm sbom --sbom-format=cyclonedx > sbom.json
```

- No `TBD-VERIFY` placeholders may remain in this file (enforced by `ste-check`).
- Dependency audit requires a lockfile for every declared dependency set.
- License review per dependency is an operator step; record findings in `docs/project/decision-log.md`.
- No secrets in logs or handoff files (checked by `audit`).
- CI is required before release (`GATE-RELEASE`); release checklist is human-gated.
