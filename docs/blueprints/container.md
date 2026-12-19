# Blueprint: Container

**When:** reproducible deployment is needed. Docker is **not** required for MVP.

## Checklist
- [ ] Runtime/base image chosen deliberately (pinned by tag+digest); minimal image where practical.
- [ ] Multi-stage build: build deps not shipped in the runtime image.
- [ ] Non-root user; read-only filesystem where possible.
- [ ] No secrets baked into layers or build args; use runtime env/secret mounts.
- [ ] `.dockerignore` excludes `.git`, `.env`, node_modules, caches, evidence/logs.
- [ ] Healthcheck defined; resource limits set for production.
- [ ] Image scanned for vulnerabilities (scanner chosen in ADR) before release.
- [ ] Reproducible build: lockfiles copied and installed deterministically.

## Verify hints
- `docker build .` succeeds locally (if Docker exists); image runs and passes the smoke test.
- `docker compose config` validates compose files if used.

## Risks
- Bloated/root images, leaked secrets in layers, unpinned base images, supply-chain drift.

## Do NOT
- Copy `.env` or credentials into the image, or run as root in production.
