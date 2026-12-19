# Requirements & Traceability Registry

Track all functional, architectural, and security requirements here. Every `REQ-*` ID must be mapped to a `TASK-*`, `TEST-*`, and `GATE-*`.

After `/steer`, this file becomes the project requirement registry: keep `REQ-ARCH-001` and `REQ-SEC-001`, replace `TBD-PRESET` rows with the project's requirements.

| REQ ID | Domain | Description | Status | Linked Task | Linked Gate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `REQ-ARCH-001` | Architecture | Core domain isolated from external adapters | `DRAFT` | `-` | `GATE-ARCH` |
| `REQ-SEC-001` | Security | Zero plaintext secrets in repo or logs | `DRAFT` | `-` | `GATE-SECURITY` |
| `REQ-STE-001` | Steering | Operator intent is converted via `/steer` into SSOT docs + steering log before build | `COVERED` | `STEER-20261219-ste-template-build` | `GATE-ARCH` |
| `REQ-STE-002` | Steering | Re-steer supersedes without erasing accepted ADRs | `COVERED` | `ADR-001` | `GATE-ARCH` |
| `REQ-STE-003` | Harness | Neutral core + thin adapters for OpenCode, Claude Code, Codex, Antigravity, omp, generic | `COVERED` | `ADR-001` | `GATE-ARCH` |
| `REQ-STE-004` | Presets | Stack presets cover all software categories with `custom` fallback | `COVERED` | `ADR-001` | `GATE-ARCH` |
| `REQ-STE-005` | i18n | Canonical English docs; derived on-demand translations never override | `COVERED` | `ADR-001` | `GATE-ARCH` |
| `REQ-STE-006` | Integrity | `scripts/ste-check.ps1` validates template integrity and exits 0 | `COVERED` | `PLAN-001` | `GATE-RELEASE` |
| `REQ-STE-007` | Cross-OS | Node ≥18 ESM zero-dep core replicates checker; wrappers thin | `DRAFT` | `TASK-M2-002` | `GATE-RELEASE` |
| `REQ-STE-008` | Token | Always-loaded ≤2,000 tokens; ste-check FAILs over budget | `DRAFT` | `TASK-M2-003` | `GATE-ARCH` |
| `REQ-STE-009` | Token | task-protocol mandates invariants before builder; ste-check verifies | `DRAFT` | `TASK-M2-003` | `GATE-ARCH` |
| `REQ-STE-010` | Evidence | Done requires `.handoff/evidence/<task-id>.md`; ste-check enforces | `DRAFT` | `TASK-M2-007` | `GATE-RELEASE` |
| `REQ-STE-011` | Grounding | VERIFY commands manifest-detected; TBD-VERIFY flagged in production | `DRAFT` | `TASK-M2-007` | `GATE-ARCH` |
| `REQ-STE-012` | Security | Threat model + prompt-injection rule + hardened ignore/hooks | `DRAFT` | `TASK-M2-004` | `GATE-SECURITY` |
| `REQ-STE-013` | Security | gitleaks CI (SHA-pinned), least-privilege CI, Dependabot | `DRAFT` | `TASK-M2-004` | `GATE-SECURITY` |
| `REQ-STE-014` | Harness | Tier→permission mapping verified-only (URL+date) else UNVERIFIED | `DRAFT` | `TASK-M2-005` | `GATE-SECURITY` |
| `REQ-STE-015` | Profiles | `ste.config.json` schema SSOT; mvp/production gates documented | `DRAFT` | `TASK-M2-006` | `GATE-ARCH` |
| `REQ-STE-016` | Commands | `/steer --quick`, `/mvp`, `/promote`, `ste upgrade` (operator files preserved) | `DRAFT` | `TASK-M2-006` | `GATE-MVP` |
| `REQ-STE-017` | Release | 3-OS CI green (validator + example tests); v1.0.0 notes | `COVERED` | `TASK-M2-008` | `GATE-RELEASE` |
| `REQ-PROD-001` | Production | Stack selection matrix + ADR required before production promotion | `DRAFT` | `ADR-006` | `GATE-ARCH` |
| `REQ-PROD-002` | Production | Opt-in blueprints (DB, auth, secrets, CI/CD, IaC, observability, backup, container, orchestration) | `DRAFT` | `ADR-006` | `GATE-RELEASE` |
| `REQ-PROD-003` | Production | No pre-installed stack; Kubernetes only when the matrix justifies it | `DRAFT` | `ADR-006` | `GATE-ARCH` |
