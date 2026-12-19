# Blueprint: Auth

**When:** users or external callers authenticate. **Never pre-wired.**

## Checklist
- [ ] Auth model chosen in the stack ADR (session vs JWT, provider vs self-hosted, MFA needs).
- [ ] Passwords (if any) hashed with a modern algorithm (argon2id/bcrypt) and never logged.
- [ ] Session/token secrets from env or a secret manager; rotation path documented.
- [ ] Authorization (roles/tenants) checked server-side on every protected resource, not just authentication.
- [ ] Input validation at the auth boundary; rate limiting on login/reset endpoints.
- [ ] Secure cookie flags / token storage rules documented (httpOnly, secure, sameSite or equivalent).
- [ ] Tests: happy path, wrong password, expired token, privilege escalation attempt.

## Verify hints
- Auth tests pass (unit + integration).
- No secrets in logs or fixtures; `node scripts/ste.mjs audit .` clean.
- Protected endpoint returns 401/403 when unauthenticated/unauthorized.

## Risks
- Auth bypass via missing server-side checks, token leakage in logs/URLs, weak session invalidation, tenant crossover.

## Do NOT
- Roll your own crypto, store plaintext passwords, put authorization only in the UI.
