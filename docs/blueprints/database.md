# Blueprint: Database

**When:** the project persists state. **Default opinion:** Postgres is a sensible default for server apps; SQLite is valid for local-first/small tools; document DBs only when access patterns justify them.

## Checklist
- [ ] Choice justified in the stack ADR (matrix: scale, compliance, ops cost).
- [ ] Schema/migrations tracked in the repo (tool chosen explicitly).
- [ ] Connection config via environment variables; no credentials in code.
- [ ] Boundary validation for all persisted input; typed models.
- [ ] Repository/DAO layer isolates SQL/ORM from domain logic.
- [ ] Indexes for known query paths; no unbounded queries.
- [ ] Migrations are reversible or have a documented rollback.
- [ ] Test strategy: isolated DB or transaction rollback for tests; deterministic fixtures.
- [ ] Backup/restore covered by `backup-rollback.md` when deployed.

## Verify hints (use only what exists)
- Migration command exits 0 on a fresh DB.
- Test suite passes with DB tests isolated (no live shared DB).
- `node scripts/ste.mjs audit .` reports no secrets in config/logs.

## Risks
- Dev/prod drift (schema not migrated), N+1 queries, missing indexes, secrets in connection strings.

## Do NOT
- Pre-install a database in the template, commit credentials, run destructive migrations without a rollback plan.
