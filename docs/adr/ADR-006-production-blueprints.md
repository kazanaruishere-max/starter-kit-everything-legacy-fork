# ADR-006: Production = Contract + Selection + Opt-in Blueprints (No Pre-installed Stack)

- **Status:** Proposed
- **Date:** 2026-12-19
- **Deciders:** Operator (`kazanaruishere-max`), lead agent
- **Supersedes:** -
- **Superseded by:** -

## Context
The operator asked whether production mode should ship Kubernetes, Postgres and similar stacks pre-installed. STE's own principle is "steering, not scaffolding" (ADR-001, `docs/presets/README.md`): pre-installing a stack contradicts it, creates maintenance and staleness, expands the attack surface (K8s RBAC/netpol/secrets/image supply chain), and removes the agent's selection role. Most projects do not need Kubernetes, and a fixed stack makes "any language/framework" false.

## Decision
1. Production mode = **contract + selection + opt-in blueprints**. No stack is pre-installed.
2. `docs/project/stack-selection.md` defines a scored matrix (team skill, scale, compliance, ecosystem, ops cost, security posture, reversibility). Every production promotion records it in a stack ADR; each winner needs a "why this could be wrong" falsification line.
3. `docs/blueprints/` holds checklists/patterns (database, auth, secrets, CI/CD, IaC, observability, backup/rollback, container, orchestration). Blueprint items become task packets; dependencies are added only inside authorized tasks with a lockfile.
4. Kubernetes appears only as the `orchestration.md` blueprint and only when the matrix justifies it over a managed container/PaaS.
5. Scaffolding uses official generators (e.g. `create-next-app`) with versions from the registry/lockfile, never model memory.

## Alternatives Considered
1. **Pre-install K8s + Postgres** - rejected: maintenance, staleness, attack surface, wrong default for most projects, and it turns selection into copy-paste.
2. **Preset-only stack (fixed per category)** - rejected: presets already provide default *opinions*; production needs documented trade-offs.
3. **No production guidance** - rejected: `/promote` would produce generic gaps without an eligibility standard.

## Consequences
- **Positive:** honest flexibility with a specific decision record; security surface stays minimal until justified; blueprints are modular and reviewable.
- **Negative / Trade-offs:** more steering work (matrix + ADR) before production; blueprints are checklists, not one-click installs; agents must be disciplined about only selecting what is justified.
- **Follow-up:** `promote` skill reads the matrix + blueprints; `PROFILES.md` links them; requirements `REQ-PROD-*` track gaps.

## Evidence
- Operator decision: production should support any stack but not pre-install (conversation 2026-12-19; PR #10 era).
- Existing principles: `docs/project/agent-contract.md` (§ merge ban, scope lock), `docs/adr/ADR-001-ste-meta-architecture.md` (steering, not scaffolding).
- K8s attack surface: `docs/project/threat-model.md` (supply chain, least privilege boundaries).
