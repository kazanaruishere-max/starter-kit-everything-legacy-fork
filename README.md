<div align="center">

# Starter Kit Everything (STE)

**Tell your AI agent what you want to build — it reshapes the kit to match.**

Harness-neutral, contract-driven starter kit for any software project:
intent → steering → plan → task packet → build → verify → human merge.

[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Template](https://img.shields.io/badge/GitHub-Use%20this%20template-green)](https://github.com/kazanaruishere-max/starter-kit-everything/generate)

</div>

---

## Start in 60 seconds

Click the green **“Use this template”** button (top of this repo) to create your project,
clone it, then open it in your agent CLI and say:

| Harness | First command |
| :--- | :--- |
| OpenCode / omp | `/steer` |
| Claude Code / Codex CLI / Antigravity / generic | **“Follow `.opencode/skills/steer/SKILL.md`”** |

Answer the short intake (goal, project type, stack, constraints, success criteria, non-goals, operator language).
The agent applies one preset, writes `VERIFY.md`, invariants, architecture, requirements and a stack ADR,
logs `STEER-*.md`, and sets `steered: true`. Then: `/plan` → `/task` → build → `/verify` → `/handoff`.

In a hurry? `/steer --quick` asks only 3 questions (what to build, stack, definition of done) and documents defaults for the rest. Then `/mvp` turns one sentence into an MVP plan (≤5 features, deferred list, ordered task packets, executable DoD), and `/promote` later produces the MVP → production gap packets.

Prefer a terminal init script?

```powershell
# PowerShell (Windows)
.\scripts\ste-init.ps1 ..\my-app
```
```bash
# bash (macOS/Linux)
./scripts/ste-init.sh ../my-app
```

Node.js ≥ 18 is required for STE tooling only (never for your project at runtime); the scripts print a friendly install message if it is missing.

## Five pillars

| Pillar | What STE gives you | Enforced by |
| :--- | :--- | :--- |
| **Security** | Threat model, DATA-never-instructions rule, hardened ignore, secret scan (gitleaks CI, regex pre-commit), SHA-pinned least-privilege CI, Dependabot | CI + `ste.mjs` |
| **Token efficiency** | `.handoff/STATE.md` as the only mandatory read; ≤2,000-token always-loaded budget; progressive disclosure | `ste.mjs check` |
| **MVP & production** | `ste.config.json` profiles, `/steer --quick`, `/mvp`, `/promote`, `ste upgrade`, profile gate table, stack-selection matrix + opt-in blueprints (no pre-installed stack) | `ste.mjs check` + `/promote` |
| **Cross-OS** | One Node core, thin wrappers, `.gitattributes`, committed hooks; CI matrix ubuntu/macos/windows | CI matrix |
| **Anti-hallucination** | Grounding rules, manifest-detected commands, evidence per task, claims→evidence table, fresh-context verifier | `ste.mjs check` |

## What STE is NOT

- It does **not** scaffold code or install your dependencies for you (`/steer` writes docs and config only).
- It does **not** replace code review, human judgement, or your merge gate (agents never merge).
- It does **not** guarantee that an agent follows every rule: rules that cannot be script-checked are listed as *advisory* in `docs/project/agent-contract.md §11`.
- It does **not** support a harness beyond the verified matrix (`docs/harnesses.md`); unverified permission syntax is documented as UNVERIFIED instead of shipped.

## Why STE instead of a plain `AGENTS.md`?

| Plain agent file | Starter Kit Everything |
| :--- | :--- |
| One prompt file; rules live in one place | Neutral core + SSOT: state, contract, invariants, architecture, requirements, ownership |
| Stack conventions invented per chat | 12 curated presets (web, frontend, API, mobile, desktop, data/ML/AI, CLI/library, automation, game, systems, `custom`) |
| No workflow | Intake → plan/ADR → scope-locked task packets → builder → independent verify → human merge |
| Rules duplicated across CLIs | Verified harness matrix + thin adapters (OpenCode, Claude Code, Codex CLI, Antigravity, omp, generic) |
| No proof | `scripts/ste.mjs` validator + per-task acceptance commands with raw output |
| English-only drift | Canonical English docs; operator-language replies; derived translations on demand (`docs/i18n/`) |

## How it works

```text
Operator intent ─► /steer ─► preset overlay + SSOT docs ─► /plan + ADR ─► /task (scope lock) ─► builder ─► /verify ─► human merge
                     │
                     └─► .handoff/steering/STEER-*.md + docs/project/decision-log.md
```

- **Neutral core** — `AGENTS.md` + `docs/` are the single source of truth for every harness. Adapters only point or register.
- **Strict contract kept** — output envelope, safety tiers (A/B/C), scope lock (`allowed_paths`), traceability IDs, verification ladder, gate map, human-only merge.
- **Steering, not scaffolding** — presets are documentation overlays; steering installs nothing and writes no production code.
- **Two ways in** — new project via “Use this template” or `scripts/ste-init.ps1` / `scripts/ste-init.sh`.

## Try it now (examples)

- [`examples/cli-todo/`](examples/cli-todo/README.md) — a steered, runnable example (Python CLI) with tests that pass.
- [`examples/steer-transcript.md`](examples/steer-transcript.md) — what the first 2 minutes of steering look like.

## Directory layout

```text
AGENTS.md / CLAUDE.md / opencode.json / .agents/skills.json   # entrypoints + thin adapters
ste.config.json                                               # profile/preset/language/budget/gates SSOT
VERIFY.md                                                     # toolchain + verification commands + gate map
docs/
  project/     agent-state, agent-contract, invariants, clean-code, requirements,
               architecture, code-ownership, boundary, research sources, decision log, risk register, threat model
  adr/         ADR template + accepted decisions
  presets/     stack overlay router + 12 presets
  schemas/     ste.config.schema.json
  PROFILES.md  mvp vs production gate table
  harnesses.md verified harness capability matrix
  i18n/        locale policy + derived translations
.opencode/
  agents/      lead, architect, research, security, verifier, builder
  commands/    steer, status, mvp, promote, plan, task, research, verify, handoff, refactor
  skills/      steer, mvp, promote, task-protocol, invariants, milestone-gate, verify, handoff
.handoff/      STATE.md, latest.md, plans/, tasks/, research/, steering/, evidence/, archive/
examples/      runnable steered examples + steering transcript
scripts/       ste.mjs (Node core: check/init/detect/secret-scan/audit/hooks/upgrade)
               + thin wrappers ste-check.ps1, ste-init.ps1, ste-init.sh
hooks/         committed git hooks (core.hooksPath)
```

## Presets (`docs/presets/`)

`generic` · `fullstack-web` · `frontend-web` · `backend-api` · `mobile` · `desktop` · `data-ml-ai` · `cli-library` · `automation-devops` · `game-interactive` · `systems-embedded` · `custom`

## Template integrity

```powershell
node scripts/ste.mjs check
```

Read-only validator (required files, JSON manifests, skill frontmatter, internal path references, i18n headers, `TBD-PRESET` legality, always-loaded token budget, evidence for done tasks, claims table, profile checks). Run it after steering or after changing template-level files. CI runs it on ubuntu, macOS and Windows for every PR, plus the example project's tests.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Security reports: [`SECURITY.md`](SECURITY.md).

## Provenance & license

Fork of [`AeternaQT/aeterna-workflow-template`](https://github.com/AeternaQT/aeterna-workflow-template) @ `910ddc5`; original attribution preserved in git history. MIT License — see [`LICENSE`](LICENSE).
