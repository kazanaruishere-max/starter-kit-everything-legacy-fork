# Blueprint: Secrets Management

**When:** any secret exists beyond local dev (API keys, DB passwords, signing keys).

## Checklist
- [ ] `.gitignore` blocks `.env*` (except examples), keys, certs, credentials (see repo baseline).
- [ ] `.env.example` documents names with fake values only.
- [ ] Local dev uses env vars; CI uses repository/organization secrets; production uses a secret manager (choose in ADR).
- [ ] Secret access is least-privilege and auditable; rotation procedure documented.
- [ ] App validates required secrets at startup (fail fast, clear error, never print values).
- [ ] Logs/handoff/evidence never contain secret values (redaction checked).
- [ ] Pre-commit hook + CI secret scan enabled (gitleaks in CI).

## Verify hints
- `node scripts/ste.mjs secret-scan .` -> clean.
- `node scripts/ste.mjs audit .` -> `secrets in logs/handoff: 0`.
- Startup with a missing secret fails with a non-sensitive message.

## Risks
- Committed `.env`, secrets in logs/traces, over-broad tokens, no rotation, fork secrets abuse in CI.

## Do NOT
- Commit real secrets, echo them in "debug" output, or hardcode provider keys in client bundles.
