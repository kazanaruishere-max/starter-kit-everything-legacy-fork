# Harness Support Matrix

- **Verified:** 2026-12-19 (re-check official docs before changing adapters; agent CLIs change fast).
- **Rule:** `AGENTS.md` + `docs/` are the neutral core (SSOT). Adapter files only point to, or register, that core. Never restate contract rules in an adapter.

## 1. Matrix

| Harness | Entry auto-read | Skills discovery | Agents / commands | Adapter files here | Verified source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **OpenCode** | `AGENTS.md` + `opencode.json` `instructions` | Native: project `.opencode/skills/*/SKILL.md`; allowlist in `opencode.json` (plus global installs such as `diagnose`, `tdd-workflow`, `coding-standards`, `verification-loop`, `security-review`) | Native: `.opencode/agents/*.md`, `.opencode/commands/*.md` (`/steer`, `/status`, `/plan`, `/task`, `/research`, `/verify`, `/handoff`, `/refactor`) | `opencode.json`, `.opencode/**` | This repo config + base template |
| **Claude Code** | `CLAUDE.md` (pointer -> `AGENTS.md`) | Not wired separately in this template (avoids duplicated skills); read `.opencode/skills/*/SKILL.md` as fallback docs | Read `.opencode/commands/*.md` / `.opencode/agents/*.md` as plain procedures | `CLAUDE.md`, `.claude/settings.json` (permissions) | `code.claude.com/docs/en/settings` (accessed 2026-12-19) |
| **Codex CLI** | `AGENTS.md` (project scope; Codex walks from repo root to cwd, merges root -> cwd; `AGENTS.override.md` wins in a directory; default cap 32 KiB) | Fallback docs: read `.opencode/skills/<name>/SKILL.md` and declare `fallback_docs_read` | Read `.opencode/commands/*.md` as procedures | none required (`AGENTS.md` is native) | `developers.openai.com/codex/guides/agents-md` (accessed 2026-12-19) |
| **Antigravity** (App / CLI / IDE) | `AGENTS.md` and `GEMINI.md` in workspace and parent folders up to repo root | Native: `.agents/skills/<name>/SKILL.md`; discovery manifest `.agents/skills.json` (`entries[].path` scanned one level deep) | Custom agents use `.agents/agents/*.md` with Antigravity's own frontmatter (`name`, `description`, `tools`, ...); this template keeps roles in `.opencode/agents/*.md` as docs fallback | `.agents/skills.json` (points at `.opencode/skills`) | `antigravity.google/docs/customization-discovery`, `/docs/skills`, `/docs/subagents` (accessed 2026-12-19) |
| **omp** (oh-my-pi) | `AGENTS.md` and/or `CLAUDE.md` | Discovers project skills from `.claude`, `.codex`, `.opencode`/`opencode.json`, `.agents` | Discovers project commands/agents from `.opencode` / `.claude` | Reuses `opencode.json`, `.opencode/**`, `CLAUDE.md` | `github.com/can1357/oh-my-pi` README §Discovery / §15 (accessed 2026-12-19) |
| **Generic** | `AGENTS.md` | Fallback docs: `.opencode/skills/*/SKILL.md` + `docs/project/*` as plain text | Read `.opencode/commands/*.md` as procedures | none | `docs/project/agent-contract.md §9` |

## 2. Permission Posture (verified-only rule: ADR-005)

Shipped: `opencode.json` (`permission.edit/bash` deny rules) and `.claude/settings.json` (`permissions.allow/deny`). Verified sources: `opencode.ai/docs/permissions` and `code.claude.com/docs/en/settings` (both accessed 2026-12-19). Semantics (`last match wins`, `deny` beats `ask` beats `allow`, list keys merge across files) are documented there.

| Harness | Posture | Notes |
| :--- | :--- | :--- |
| OpenCode | **verified** (`opencode.ai/docs/permissions`, 2026-12-19) | `permission.edit/bash` object form with `deny` for secrets, `rm -rf`, force-push, `reset --hard`, pipe-to-shell. Local CLI `1.19.6` still loads the legacy `permission` schema (`opencode debug config`). V2 uses `permissions` array; the object form is the shipped, documented legacy form. |
| Claude Code | **verified** (`code.claude.com/docs/en/settings`, 2026-12-19) | `.claude/settings.json` -> `permissions.allow/deny` with `Bash(...)` / `Read(...)` rules. |
| Codex CLI | **UNVERIFIED (not shipped)** | Official reference fetched 2026-12-19 documents `approval_policy` (`on-request \| never \| {granular=...}`) and `sandbox_mode` (`read-only \| workspace-write \| danger-full-access`) for `~/.codex/config.toml` / project `.codex/config.toml` (trusted projects). No project config shipped: it is user/machine policy and may change approvals globally. |
| Antigravity | **UNVERIFIED (not shipped)** | Workspace `.agents/` layout verified for skills/agents; permission config not verified this session. |
| omp | **UNVERIFIED (not shipped)** | Discovers `.opencode`/`.claude`/`.agents`/`AGENTS.md`; permission syntax not verified this session. |
| Generic | **not supported** | Advisory only (contract §11). |

Destructive defaults: `rm -rf`, `git push --force`, `git reset --hard`, network pipe-to-shell, `.env`/key reads are denied where the harness supports it. Anything a harness cannot enforce stays advisory.

## 3. Command Map (any harness)

No slash commands in your harness? Open the matching file and follow its procedure; report which files you read.

| Command | Procedure file | Injected skills / roles |
| :--- | :--- | :--- |
| `/steer` | `.opencode/commands/steer.md` | `steer`, `invariants` |
| `/mvp` | `.opencode/commands/mvp.md` | `mvp`, `task-protocol`, `invariants` |
| `/promote` | `.opencode/commands/promote.md` | `promote`, `milestone-gate`, `invariants` |
| `/status` | `.opencode/commands/status.md` | `invariants`, `milestone-gate` |
| `/plan` | `.opencode/commands/plan.md` | `invariants` + `architect` |
| `/task` | `.opencode/commands/task.md` | `task-protocol` |
| `/research` | `.opencode/commands/research.md` | `invariants` + `research` |
| `/verify` | `.opencode/commands/verify.md` | `verify`, `milestone-gate` + `verifier` |
| `/handoff` | `.opencode/commands/handoff.md` | `handoff` |
| `/refactor` | `.opencode/commands/refactor.md` | `task-protocol` + `architect` |

## 4. Fallback Declaration
When a harness cannot load a skill natively, state in the report:
```yaml
skills_loaded: []
fallback_docs_read:
  - ".opencode/skills/steer/SKILL.md"
  - "docs/project/AUTONOMOUS_BUILDER.md"
builder_harness: claude-code | codex-cli | deepseek-harness | antigravity-cli | opencode | omp | generic
```
Never claim a skill was loaded when it was only read as a file; never omit the declaration (contract §1.1 marks it `BLOCKED`).

## 5. Changing an Adapter
1. Re-verify the harness's current official docs (source column) and record the access date.
2. Change only the thin adapter/manifest, never duplicate contract rules.
3. Run `node scripts/ste.mjs check` and update this matrix.
