# Blueprint: CI/CD

**When:** any shared or deployed project. STE already ships a 3-OS CI for the template itself; this blueprint is for *your* project.

## Checklist
- [ ] CI runs on every PR: build, tests, lint, typecheck (commands detected from real manifests).
- [ ] Top-level `permissions: contents: read`; least privilege per job.
- [ ] Third-party actions pinned by commit SHA; Dependabot enabled for actions and deps.
- [ ] Secret scan (gitleaks) and dependency audit in CI.
- [ ] Caching for package manager where supported; deterministic installs (`--frozen`, lockfile).
- [ ] CD is separate from CI: deploy jobs require an environment approval / human gate, never on PR.
- [ ] Rollback path documented (`backup-rollback.md`); artifacts are versioned.
- [ ] No `pull_request_target` with untrusted checkout; no secrets in PR-triggered jobs.

## Verify hints
- Workflow YAML parses (`actionlint` if available); a dry run or `workflow_dispatch` succeeds.
- CI fails on a deliberately broken test (verify the gate actually catches failures).

## Risks
- Over-privileged token, unpinned actions, secrets exposed to fork PRs, flaky tests hiding failures.

## Do NOT
- Auto-deploy to production from an agent PR, or store deploy credentials as plain CI variables.
