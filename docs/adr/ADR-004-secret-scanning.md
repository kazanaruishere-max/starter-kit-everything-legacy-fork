# ADR-004: Secret Scanning — gitleaks in CI, Regex Fallback Pre-commit

- **Status:** Accepted
- **Date:** 2026-12-19
- **Deciders:** Operator (`kazanaruishere-max`), lead agent
- **Supersedes:** -
- **Superseded by:** -

## Context
No secret scanning exists (grep 0 hits; `.gitignore` is the only guard). Pillar 1 requires hardened ignore + scanning in pre-commit and CI. Operator decision **4A**: prefer a maintained scanner (gitleaks); any new dependency must be justified here. Operator nuance: pre-commit falls back to Node regex + warning when gitleaks is absent; **CI must run gitleaks**.

## Decision
1. **CI (mandatory):** gitleaks binary on every OS of the CI matrix, version-pinned, run as `gitleaks git --redact --verbose .` after downloading the release asset from the official gitleaks repo. `permissions: contents: read`, `fetch-depth: 0`. Failure blocks merge-readiness claim.
   - Amended 2026-12-19 (T8): the `gitleaks/gitleaks-action` was replaced with the gitleaks CLI. Reason: on `windows-latest` the action tried to download `v8.24.3` from the legacy `zricethezav/gitleaks` release path and got HTTP 404 (run `50482399155`); the CLI release asset from `gitleaks/gitleaks` works on all three OSes.
2. **Pre-commit (best-effort):** committed `hooks/pre-commit` via `core.hooksPath` -> Node core regex scan of staged diff. If `gitleaks` binary is present, prefer it; else regex + **warning** (not silent pass). Zero new runtime deps (Node stdlib only).
3. **`.gitignore` hardening:** add `*.pem`, `*.key`, `*.p12`, `*.pfx`, `.aws/`, `.ssh/`, `*credential*`, `*.kdbx`, `.envrc` (keep `!.env.example`).
4. No gitleaks config secrets, no network in hooks, no large-history scans by default (diff-based pre-commit; full-history in CI only).
5. Upstream note (2026-12-19): gitleaks README declares the project feature-complete with security-patch-only releases; the action remains the maintained integration. Re-verify before changing the pin.

## Alternatives Considered
1. **Regex-only everywhere (zero dep)** — rejected as sole control: misses known token formats; but retained as pre-commit fallback for offline use.
2. **detect-secrets (Python)** — rejected: adds Python/tooling dependency for the template core; gitleaks is a single static binary with mature rulesets.
3. **GitHub native secret scanning only** — rejected: unavailable on private/fork contexts without GHAS and not usable pre-commit.

## Consequences
- **Positive:** maintained detection in CI; offline developers still get a warning-grade pre-commit check; zero install required to clone/use STE.
- **Negative / Trade-offs:** CI gains one pinned third-party action (supply-chain surface — mitigated by SHA pin + `contents: read` permissions in T4); regex fallback has false negatives (documented, CI is the gate).
- **Follow-up:** T4 implements + pins SHA; T8 CI matrix includes macos/windows legs.

## Evidence
- Absence today: `rg gitleaks|detect-secrets` → 0 hits (2026-12-19 audit).
- Current ignore surface: `.gitignore:1-26`.
- Audit: `.handoff/research/AUDIT-2026-12-19.md` P1.
