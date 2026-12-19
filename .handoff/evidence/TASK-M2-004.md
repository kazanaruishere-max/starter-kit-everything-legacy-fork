# TASK-M2-004 evidence

- **Task:** TASK-M2-004 (security hardening)
- **Date:** 2026-12-19
- **Base:** `23a11ea` (feat/m2-antihallucination)
- exit: 0
- timestamp: 2026-12-19T18:02:46Z
- commit: 2c9795d

## Acceptance output (raw tail)

```text
$ node scripts/ste.mjs check
state: steered=false preset=unset tbd-preset-markers=16
budget: total ~933 / 2000 tokens
verify: profile=mvp tbd-verify-markers=2
STE check OK: 447 checks passed          (exit 0)

$ node scripts/ste.mjs secret-scan .
WARNING: gitleaks not installed; using Node regex fallback (fewer rules). Install gitleaks for full coverage.
secret-scan OK: no matches (regex fallback)     (exit 0)

$ node scripts/ste.mjs audit .
audit: 0 runtime dependencies, 0 dev dependencies
audit: LICENSE present
audit: secrets in logs/handoff: 0
audit: SBOM (optional, zero-dep): npm sbom --sbom-format=cyclonedx > sbom.json
audit OK                                  (exit 0)

$ node scripts/ste.mjs hooks
hooks: core.hooksPath=(unset)              (exit 0)
```

## Negative / positive tests (temp dirs, deleted after)

```text
seeded fake AWS key in leak.txt:
SECRET? leak.txt:1 (aws-access-key)
secret-scan FAILED: 1 finding(s)          (exit 1)

node scripts/ste.mjs init C:\
Refusing to initialize into 'C:\': target must not be the template root or a filesystem root.  (exit 1)
node scripts/ste.mjs init .   (template root)
Refusing to initialize into 'C:\Users\Lenovo\PROJECT\STARTER-KIT EVERYTHING': ...   (exit 1)

temp git repo: node scripts/ste.mjs hooks --install
hooks: installed core.hooksPath=hooks
hooks: core.hooksPath=hooks                (exit 0)
```

## Changes
- `docs/project/threat-model.md` (STRIDE-lite, assets/boundaries/top risks).
- `AGENTS.md` already had the DATA-never-instructions rule (kept; verified by grep).
- `.gitignore` hardened (`*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.kdbx`, `.aws/`, `.ssh/`, `*credential*`, `.envrc`).
- `hooks/pre-commit` (100755): gitleaks if installed, else Node regex fallback with warning.
- CI: `permissions: contents: read`, SHA-pinned `actions/checkout` (v6) + `gitleaks-action` (v3), `fetch-depth: 0`, no `pull_request_target`.
- `.github/dependabot.yml` (github-actions, npm, uv/example).
- Node core: `secret-scan`, `audit`, `hooks` subcommands; init refuses template root/filesystem root.
- `SECURITY.md`: supported versions, scope, response targets.
- `VERIFY.md`: production profile additions (audit, secret-scan, SBOM optional, no-secrets-in-logs, CI required).
- `ADR-004` accepted with pinned SHAs.

## Notes
- Full log: this file (outputs short). gitleaks binary not installed locally -> regex fallback exercised; CI runs the real gitleaks action.
