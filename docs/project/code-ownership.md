# Code Ownership Registry

Every new file MUST be registered here with a single responsible owner and Safety Tier (`A` = High/Critical, `B` = Medium, `C` = Low/Utility). Orphan files are forbidden.

| Path / Module | Responsibility | Owner | Tier |
| :--- | :--- | :--- | :---: |
| `AGENTS.md` | Harness-neutral agent entrypoint + steer-before-build rules | `lead` | A |
| `CLAUDE.md` | Claude Code pointer to `AGENTS.md` | `lead` | A |
| `README.md` | Operator guide for STE | `lead` | B |
| `VERIFY.md` | Verification commands, toolchain, gate map | `verifier` | A |
| `opencode.json` | OpenCode adapter: instructions, permissions, commands | `lead` | A |
| `.agents/skills.json` | Antigravity skills discovery manifest (points to `.opencode/skills`) | `lead` | B |
| `.gitignore` | Secret/artifact exclusions | `lead` | B |
| `docs/project/agent-state.md` | Live orchestration state (steered/preset/base_commit/task/gates) | `lead` | A |
| `docs/project/agent-contract.md` | Hard contract: envelope, tiers, steering gate, language/harness rules | `lead` | A |
| `docs/project/AUTONOMOUS_BUILDER.md` | Builder execution contract + harness table | `verifier` | A |
| `docs/project/invariant-cheatsheet.md` | Non-negotiable limits, boundaries, placeholder policy | `architect` | A |
| `docs/project/clean-code-rules.md` | Quantitative code quality + refactor rules | `verifier` | A |
| `docs/project/architecture.md` | STE architecture SSOT (rewritten per project at steer) | `architect` | A |
| `docs/project/requirements.md` | Requirements + traceability registry | `lead` | A |
| `docs/project/code-ownership.md` | This ownership registry | `lead` | A |
| `docs/project/REPO_BOUNDARY.md` | Internal dev vs public release boundary | `lead` | A |
| `docs/project/RESEARCH_SOURCES.md` | Source hierarchy + evidence taxonomy | `research` | A |
| `docs/project/task-packet-template.md` | Canonical task packet template | `lead` | A |
| `docs/project/decision-log.md` | Decision register (ADRs + steering entries) | `lead` | B |
| `docs/project/risk-register.md` | Project risk register with detection signals | `lead` | B |
| `docs/adr/ADR-000-template.md` | ADR template | `architect` | B |
| `docs/adr/ADR-001-ste-meta-architecture.md` | Accepted STE meta-architecture decision | `architect` | A |
| `docs/harnesses.md` | Verified harness capability matrix + command map | `lead` | B |
| `docs/AGENTS.local.md` | Project-local operational decisions for the STE template repo | `lead` | B |
| `docs/i18n/README.md` | Language policy and derived-translation header rules | `lead` | B |
| `docs/i18n/id/README.md` | Derived Indonesian README (example translation) | `lead` | C |
| `docs/presets/README.md` | Preset router and selection rules | `lead` | B |
| `docs/presets/*.md` | Stack overlay presets (12 files: generic, fullstack-web, frontend-web, backend-api, mobile, desktop, data-ml-ai, cli-library, automation-devops, game-interactive, systems-embedded, custom) | `lead` | B |
| `.opencode/agents/*.md` | Role definitions: lead, architect, research, security, verifier, builder | `lead` | A |
| `.opencode/commands/*.md` | Command procedures: steer, status, plan, task, research, verify, handoff, refactor | `lead` | B |
| `.opencode/skills/*/SKILL.md` | Protocols: steer, task-protocol, invariants, milestone-gate, verify, handoff | `lead` | B |
| `.handoff/latest.md` | Session handoff state | `lead` | B |
| `.handoff/2026-12-19.md` | Dated session handoff (STE v1 build + maximize) | `lead` | C |
| `LICENSE` | MIT license text | `lead` | A |
| `CONTRIBUTING.md` | Contributor guide | `lead` | B |
| `SECURITY.md` | Security reporting policy | `lead` | B |
| `CHANGELOG.md` | Release notes (Unreleased + 0.1.0) | `lead` | B |
| `examples/steer-transcript.md` | Illustrative steering transcript | `lead` | C |
| `examples/cli-todo/**` | Runnable steered example (src, tests, pyproject, steered snapshot) | `builder` | C |
| `scripts/ste-init.ps1` | PowerShell project initializer | `verifier` | A |
| `scripts/ste-init.sh` | Bash project initializer | `verifier` | A |
| `.github/workflows/ci.yml` | CI: 3-OS matrix (validator + secret scan + example tests) | `verifier` | B |
| `.github/PULL_REQUEST_TEMPLATE.md` | PR template with verification checklist | `lead` | C |
| `.github/ISSUE_TEMPLATE/*` | Bug/feature issue forms + config | `lead` | C |
| `.handoff/plans/PLAN-REGISTER.md` | Plan register | `lead` | B |
| `.handoff/plans/PLAN-001-ste-v1.md` | Approved STE v1 plan | `lead` | B |
| `.handoff/research/BRIEF-TEMPLATE.md` | Research brief template | `research` | C |
| `.handoff/steering/STEER-TEMPLATE.md` | Steering log template | `lead` | B |
| `.handoff/steering/STEER-20261219-ste-template-build.md` | Steering log for STE v1 build | `lead` | C |
| `.handoff/tasks/TASK-000-EXAMPLE.md` | Example scope-locked task packet | `lead` | C |
| `.handoff/tasks/TASK-INDEX.md` | Task index | `lead` | B |
| `scripts/ste-check.ps1` | Read-only template integrity validator | `verifier` | A |
| `scripts/ste.mjs` | Node tooling core (check/init), zero deps (T2) | `verifier` | A |
| `package.json` | STE tooling manifest (private, zero deps) | `verifier` | B |
| `.gitattributes` | Line-ending policy (auto; sh/mjs lf) | `lead` | B |
| `.handoff/STATE.md` | Session-start state (<= 60 lines; sole mandatory read) | `lead` | A |
| `.handoff/archive/SUMMARY.md` | Rolling <= 10-line summary of archived handoffs | `lead` | C |
| `.handoff/evidence/TASK-M2-002.md` | T2 verification evidence record | `verifier` | C |
| `.handoff/evidence/TASK-M2-003.md` | T3 verification evidence record | `verifier` | C |
| `.handoff/evidence/TASK-M2-007.md` | T7 verification evidence record | `verifier` | C |
| `.handoff/evidence/TASK-M2-004.md` | T4 verification evidence record | `verifier` | C |
| `docs/project/threat-model.md` | STRIDE-lite threat model (assets, boundaries, risks) | `security` | A |
| `hooks/pre-commit` | Secret-scan hook (gitleaks or Node regex fallback) | `security` | A |
| `.github/dependabot.yml` | Dependency/action update config | `verifier` | B |
| `.claude/settings.json` | Claude Code permission adapter (verified keys only) | `security` | A |
| `.handoff/evidence/TASK-M2-005.md` | T5 verification evidence record | `verifier` | C |
| `ste.config.json` | Declared SSOT: profile, steer state, language, budgets, gates, upgrade policy | `lead` | A |
| `docs/schemas/ste.config.schema.json` | JSON Schema for `ste.config.json` | `lead` | A |
| `docs/PROFILES.md` | MVP vs production gate table | `lead` | B |
| `.opencode/skills/mvp/SKILL.md`, `.opencode/commands/mvp.md` | One sentence -> MVP scope + packets | `lead` | B |
| `.opencode/skills/promote/SKILL.md`, `.opencode/commands/promote.md` | MVP -> production gap packets | `lead` | B |
| `.handoff/evidence/TASK-M2-006.md` | T6 verification evidence record | `verifier` | C |
| `.handoff/evidence/TASK-M2-008.md` | T8 verification evidence record | `verifier` | C |
| `docs/releases/v1.0.0.md` | Ready-to-paste GitHub Release notes for v1.0.0 | `lead` | B |
| `docs/project/stack-selection.md` | Scored matrix + falsification rule for stack choices | `architect` | A |
| `docs/blueprints/README.md` | Blueprint router (opt-in, no pre-installed stack) | `lead` | B |
| `docs/blueprints/*.md` | Production checklists: database, auth, secrets, CI/CD, IaC, observability, backup/rollback, container, orchestration | `lead` | B |
| `docs/adr/ADR-006-production-blueprints.md` | Accepted decision: contract + selection + opt-in blueprints | `architect` | A |
| `.handoff/evidence/TASK-PROD-001.md` | Matrix/blueprints verification evidence record | `verifier` | C |
| `.handoff/research/AUDIT-2026-12-19.md` | Phase-0 gap audit (5 pillars, cited) | `lead` | B |
| `.handoff/plans/PLAN-002-ste-hardening.md` | Hardening plan (T1–T8 order) | `lead` | B |
| `.handoff/tasks/TASK-M2-002..008-*.md` | Hardening task packets T2–T8 (DRAFT) | `lead` | B |
| `.handoff/steering/STEER-20261219-ste-harden.md` | Steering log: 1A/2A/3A/4A + order | `lead` | C |
| `docs/adr/ADR-002-node-tooling-core.md` | Node core decision (proposed) | `architect` | A |
| `docs/adr/ADR-003-ste-config-profiles.md` | ste.config.json SSOT decision (proposed) | `architect` | A |
| `docs/adr/ADR-004-secret-scanning.md` | gitleaks CI + regex fallback decision (proposed) | `architect` | A |
| `docs/adr/ADR-005-harness-permissions.md` | Verified-only harness permissions (proposed) | `architect` | A |
