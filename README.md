<div align="center">

# Starter Kit Everything (STE)

> **Moved:** This repository has moved to the standalone (non-fork) home:
> [`kazanaruishere-max/starter-kit-everything-v2`](https://github.com/kazanaruishere-max/starter-kit-everything-v2).
> This fork is kept for history and will be archived; please use the v2 repository for development, issues, and releases.

**From idea to operating project — in any agent harness.**

Harness-neutral, contract-driven starter kit for any software project:
intent → steering → plan → task packet → build → verify → human merge.

[English](README.md) · [Bahasa Indonesia](docs/i18n/id/README.md) · [简体中文](docs/i18n/zh-CN/README.md) · [العربية](docs/i18n/ar/README.md)

[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Template](https://img.shields.io/badge/GitHub-Use%20this%20template-green)](https://github.com/kazanaruishere-max/starter-kit-everything/generate)

</div>

---

## One loop: Operator ⇄ Harness → STE → Operator

```text
Operator (human)
   ↕  natural language: explain the idea, ask, brainstorm, answer
Harness (any agent CLI: OpenCode, Claude Code, Codex, Antigravity, omp, ...)
   ↕  skills / commands / AGENTS.md
STE (this kit)
   → structured SSOT: requirements, architecture, invariants, task packets, gates
   ↔  Operator reviews the understanding and confirms
```

The harness is the bridge, not the product. STE never requires a specific CLI: `AGENTS.md` + `docs/` are the neutral core, `.agents/skills/` is the canonical skill home, and each harness gets a thin adapter only where its official docs verify one (`docs/harnesses.md`).

## Two depths: MVP first, Production when you are ready

The same loop asks different questions depending on where you are going. STE keeps the MVP conversation about the **idea**, and the production path about **the long term**.

| | MVP (idea-level) | Production (long-term) |
| :--- | :--- | :--- |
| Entry | `/steer` (default) or `/steer --quick` | `/promote` after an MVP works |
| Focus | What are we building, for whom roughly, what does success look like | Who exactly is the user, what scale, what must never fail |
| Captured | Problem, core outcome, ≤5 must-have features, constraints, stack/default, definition of done | Production gap table, stack-selection matrix, threat model, justified blueprints, rollback/observability/release gates |
| Output | MVP scope (`REQ-MVP-*`), preset overlay, `VERIFY.md`, first task packets | Production packets (`REQ-PROD-*`), ADRs, release checklist |

`ste.config.json` declares the profile; `docs/PROFILES.md` is the gate table (personas/target users, scale, SLO, security/compliance, deploy/ops, cost, failure/rollback and ownership decisions are recorded as the project's SSOT docs are filled). MVP is the default; promotion is explicit and human-approved. STE restates its understanding, records assumptions, and never invents an answer.

## Start in 60 seconds

Click **“Use this template”**, clone your new repo, open it in your agent CLI, and say:

| Harness | First command |
| :--- | :--- |
| OpenCode / omp | `/steer` |
| Claude Code / Codex CLI / Antigravity / generic | **“Follow `.agents/skills/steer/SKILL.md`”** |

Answer the intake. The agent applies one preset, writes `VERIFY.md`, invariants, architecture, requirements and a stack ADR, logs `STEER-*.md`, and sets `steered: true`. Then: `/plan` → `/task` → build → `/verify` → `/handoff`.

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

## Bring your own harness

| Harness | Verified entry | Skills |
| :--- | :--- | :--- |
| OpenCode | `AGENTS.md` + `opencode.json` | `.agents/skills` (canonical; compat location) |
| Claude Code | `CLAUDE.md` → `AGENTS.md` | generated `.claude/skills` (`ste sync`, hash-checked) |
| Codex CLI | `AGENTS.md` | read as fallback docs |
| Antigravity | `AGENTS.md` / `GEMINI.md` | `.agents/skills` (native) |
| omp | `AGENTS.md` / `CLAUDE.md` | `.agents` discovery (native) |
| Generic | `AGENTS.md` | read `.agents/skills` as plain text |

Other harnesses work through the universal fallback (`AGENTS.md` + plain-file skills/procedures). Native adapters are added only for harnesses that do not read `AGENTS.md`, and only from official docs with URL + access date; unverified syntax is documented as `UNVERIFIED`, never shipped. Full matrix: `docs/harnesses.md`.

## Works alongside ECC

STE is a **complement** to [`affaan-m/ECC`](https://github.com/affaan-m/ECC), not a replacement:

- **ECC** optimizes the harness itself — skills, instincts, memory, security, research-first development.
- **STE** shapes the project around the idea — contract, steering, presets, SSOT, scope-locked tasks, verification gates, and the MVP → production path.

Use ECC to get more out of your agent; use STE to get a disciplined project out of your idea. Pair them when you want both.

## Five pillars

| Pillar | What STE gives you | Enforced by |
| :--- | :--- | :--- |
| **Security** | Threat model, DATA-never-instructions rule, hardened ignore, secret scan (gitleaks CI, regex pre-commit), SHA-pinned least-privilege CI, Dependabot | CI + `ste.mjs` |
| **Token efficiency** | `.handoff/STATE.md` as the only mandatory read; ≤2,000-token always-loaded budget; progressive disclosure | `ste.mjs check` |
| **MVP & production** | `ste.config.json` profiles, `/steer --quick`, `/mvp`, `/promote`, `ste upgrade`, profile gate table, stack-selection matrix + opt-in blueprints (no pre-installed stack) | `ste.mjs check` + `/promote` |
| **Cross-OS** | One Node core, thin wrappers, `.gitattributes`, committed hooks; CI matrix ubuntu/macos/windows | CI matrix |
| **Anti-hallucination** | Grounding rules, manifest-detected commands, evidence per task, claims→evidence table, fresh-context verifier | `ste.mjs check` |

## MCP: opt-in, pinned, off by default

STE ships **no runnable MCP server**. `docs/mcp.md` explains how to enable a pinned server (Context7 `@upstash/context7-mcp@4.9.15`, MIT) in your own harness, plus audit rules (pin versions, read installers, keep keys out of the repo). `mcp.example.json` is an inert, disabled template validated by `ste check`; harness configs stay untouched until you opt in.

## What STE is NOT

- It does **not** scaffold code or install your dependencies for you (`/steer` writes docs and config only).
- It does **not** replace code review, human judgement, or your merge gate (agents never merge).
- It does **not** guarantee that an agent follows every rule: rules that cannot be script-checked are listed as *advisory* in `docs/project/agent-contract.md §11`.
- It does **not** claim a harness capability without verified official docs; unverified permission syntax is documented as UNVERIFIED instead of shipped.
- It does **not** ship an MCP server or an API key; MCP support is operator opt-in (`docs/mcp.md`).

## Why STE instead of a plain `AGENTS.md`?

| Plain agent file | Starter Kit Everything |
| :--- | :--- |
| One prompt file; rules live in one place | Neutral core + SSOT: state, contract, invariants, architecture, requirements, ownership |
| Stack conventions invented per chat | 12 curated presets (web, frontend, API, mobile, desktop, data/ML/AI, CLI/library, automation, game, systems, `custom`) |
| No workflow | Intake → plan/ADR → scope-locked task packets → builder → independent verify → human merge |
| Rules duplicated across CLIs | One canonical skill home (`.agents/skills/`) + thin verified adapters |
| No proof | `scripts/ste.mjs` validator + per-task acceptance commands with raw output |
| English-only drift | Canonical English docs; operator-language replies; derived translations on demand (`docs/i18n/`) |

## How it works

```text
Operator intent ─► /steer ─► preset overlay + SSOT docs ─► /plan + ADR ─► /task (scope lock) ─► builder ─► /verify ─► human merge
                     │
                     └─► .handoff/steering/STEER-*.md + docs/project/decision-log.md
```

- **Neutral core** — `AGENTS.md` + `docs/` are the single source of truth for every harness; canonical skills live in `.agents/skills/` (ADR-007). Adapters only point, register, or hold generated copies (`.claude/skills/`, created by `node scripts/ste.mjs sync`, hash-checked by `ste check`; no symlinks).
- **Strict contract kept** — output envelope, safety tiers (A/B/C), scope lock (`allowed_paths`), traceability IDs, verification ladder, gate map, human-only merge.
- **Steering, not scaffolding** — presets are documentation overlays; steering installs nothing and writes no production code.
- **Two ways in** — new project via “Use this template” or `scripts/ste-init.ps1` / `scripts/ste-init.sh`.
- **Roles are neutral** — `docs/roles.md` maps lead/architect/research/security/verifier/builder to skills; `.opencode/agents/` is only an OpenCode binding.

## Try it now (examples)

- [`examples/cli-todo/`](examples/cli-todo/README.md) — a steered, runnable example (Python CLI) with tests that pass.
- [`examples/steer-transcript.md`](examples/steer-transcript.md) — what the first 2 minutes of steering look like.

## Directory layout

```text
AGENTS.md / CLAUDE.md / opencode.json   # entrypoints + thin adapters
.agents/skills/        steer, mvp, promote, task-protocol, invariants, milestone-gate, verify, handoff (canonical, ADR-007)
.claude/skills/        generated copies of .agents/skills (node scripts/ste.mjs sync)
ste.config.json                                               # profile/preset/language/budget/gates SSOT
mcp.example.json                                              # inert, disabled, pinned MCP template
VERIFY.md                                                     # toolchain + verification commands + gate map
docs/
  project/     agent-state, agent-contract, invariants, clean-code, requirements,
               architecture, code-ownership, boundary, research sources, decision log, risk register, threat model
  adr/         ADR template + accepted decisions
  presets/     stack overlay router + 12 presets
  schemas/     ste.config.schema.json
  roles.md     harness-neutral role map
  PROFILES.md  mvp vs production gate table
  harnesses.md verified harness capability matrix
  mcp.md       opt-in MCP servers + audit rules
  i18n/        locale policy + derived translations (id, zh-CN, ar)
.opencode/
  agents/      lead, architect, research, security, verifier, builder (OpenCode adapters)
  commands/    steer, status, mvp, promote, plan, task, research, verify, handoff, refactor (OpenCode wrappers)
.handoff/      STATE.md, latest.md, plans/, tasks/, research/, steering/, evidence/, archive/
examples/      runnable steered examples + steering transcript
scripts/       ste.mjs (Node core: check/sync/init/detect/secret-scan/audit/hooks/upgrade)
               + thin wrappers ste-check.ps1, ste-init.ps1, ste-init.sh
hooks/         committed git hooks (core.hooksPath)
```

## Presets (`docs/presets/`)

`generic` · `fullstack-web` · `frontend-web` · `backend-api` · `mobile` · `desktop` · `data-ml-ai` · `cli-library` · `automation-devops` · `game-interactive` · `systems-embedded` · `custom`

## Template integrity

```powershell
node scripts/ste.mjs check
```

Read-only validator (required files, JSON manifests, canonical skill root + generated-copy hashes, skill/agent frontmatter, internal path references, i18n headers, `TBD-PRESET` legality, always-loaded token budget, evidence for done tasks, claims table, profile checks, MCP template pinning/disabled state). After editing `.agents/skills/`, run `node scripts/ste.mjs sync` first. CI runs it on ubuntu, macOS and Windows for every PR, plus the example project's tests.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Security reports: [`SECURITY.md`](SECURITY.md). Translations: canonical English wins; derive on demand under `docs/i18n/<locale>/` with the required header (`docs/i18n/README.md`).

## Provenance & license

Fork of [`AeternaQT/aeterna-workflow-template`](https://github.com/AeternaQT/aeterna-workflow-template) @ `910ddc5`; original attribution preserved in git history. MIT License — see [`LICENSE`](LICENSE).
