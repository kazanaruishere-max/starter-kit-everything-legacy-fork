# Changelog

All notable changes to Starter Kit Everything (STE) are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-19

### Added
- **Node tooling core** (`scripts/ste.mjs`, zero runtime dependencies, Node >= 18): `check`, `init`, `detect`, `secret-scan`, `audit`, `hooks`, `upgrade`; thin wrappers `ste-check.ps1`, `ste-init.ps1`, `ste-init.sh`.
- **Token budget**: `.handoff/STATE.md` as the only mandatory start read; enforced always-loaded budget (<= 2,000 tokens), line caps (AGENTS 100, adapter 20, STATE 60, handoff 80, task packet 40), handoff compaction + archive summary.
- **Security**: `docs/project/threat-model.md`, DATA-never-instructions rule, hardened `.gitignore`, `hooks/pre-commit` (gitleaks or Node regex fallback), gitleaks + SHA-pinned actions in CI, least-privilege `permissions`, Dependabot, verified OpenCode/Claude Code permission denies, production audit commands.
- **Profiles**: `ste.config.json` + JSON schema, `docs/PROFILES.md` (mvp vs production gates), `/steer --quick`, `/mvp`, `/promote`, `ste upgrade`.
- **Anti-hallucination**: manifest command detection, evidence file per done task, claims->evidence table in handoffs, fresh-context verifier, enforced-vs-advisory list, `TBD-VERIFY` policy.
- **Cross-OS CI**: ubuntu/macos/windows matrix for the validator, secret scan, and the `examples/cli-todo` tests.
- ADRs 002-005 (Node core, config SSOT, secret scanning, verified-only harness permissions).

### Changed
- `ste-check.ps1` is now a thin wrapper; validator logic lives in the Node core.
- Agent state is runtime state; declared settings moved to `ste.config.json` (config wins on conflict).
- README leads with a 60-second quickstart, the five pillars, and an honest "What STE is NOT".

## [0.1.0] - 2026-12-19

### Added
- Steering layer: `steer` skill, `/steer`, `/status`, `builder` role, `steered`/`preset` state, steering logs, decision log, risk register.
- 12 stack presets (`docs/presets/`) with `custom` fallback.
- Verified harness matrix (`docs/harnesses.md`) for OpenCode, Claude Code, Codex CLI, Antigravity, omp, generic; `.agents/skills.json` manifest.
- i18n policy with derived-translation headers; Indonesian example (`docs/i18n/id/README.md`).
- ADR template + ADR-001 (STE meta-architecture), architecture SSOT, template integrity validator.
- One-command initializers, runnable `examples/cli-todo`, steering transcript, issue/PR templates, MIT `LICENSE`, adoption README.
- Fork of `AeternaQT/aeterna-workflow-template` @ `910ddc5` (strict base contract retained).

