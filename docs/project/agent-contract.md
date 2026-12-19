# Universal Agent Contract

This document defines mandatory hard constraints for all AI agents and subagents. Any output violating this contract is automatically `BLOCKED`.

---

## 1. Context Gate

1. Before producing analysis or decisions, agents MUST read:
   - `AGENTS.md`
   - `docs/project/agent-state.md`
   - `docs/project/invariant-cheatsheet.md`
   - Module-specific `REQUIRED CONTEXT`
2. Every final response MUST begin with `context_manifest` listing files/sections read and why.
3. If required documents are missing or anomalous, do NOT guess—set `status: BLOCKED` and list questions in `open_questions`.

### 1.1 Universal Capability & Skill Binding (Harness-Agnostic)
1. Applies to any agentic CLI: Claude Code, Codex CLI, DeepSeek harness, Antigravity, OpenCode, omp, or generic.
2. Canonical task protocol is `task-protocol`. Steering protocol is `steer`.
3. If your harness supports skills, load required skills on Turn 1 (`task-protocol`, `invariants`, `milestone-gate`, `verify`, `handoff`, and `steer` while unsteered).
4. If your harness does NOT support skills, read the equivalent `.opencode/skills/*/SKILL.md` and `docs/project/` files as plain text.
5. Every builder report MUST declare:
   ```yaml
   skills_loaded: [...]
   fallback_docs_read: [...]
   builder_harness: claude-code | codex-cli | deepseek-harness | antigravity-cli | opencode | omp | generic
   ```
6. Never claim to have loaded a skill unavailable in your harness. Omitting this declaration marks the output `BLOCKED`.
7. Harness adapters are listed in `docs/harnesses.md`; they are thin pointers/manifests and never restate contract rules.

### 1.2 Steering Gate (Project Setup)
1. `steered: false` in `docs/project/agent-state.md` means the project SSOT is still the unsteered template. Any `/plan`, `/task`, or build request MUST first run the `steer` skill (or be rejected with `NEEDS_DECISION`).
2. Steering is legal only while `active_task: null`. It writes project-owned docs (`VERIFY.md`, `docs/project/*`, `docs/adr/*`, `.handoff/steering/*`) and never production source or dependencies.
3. Every steer/re-steer appends a log in `.handoff/steering/` and a row in `docs/project/decision-log.md`. Recorded operator intent outranks agent assumptions; it never overrides this contract or `invariant-cheatsheet.md`.
4. Re-steer supersedes, never erases: accepted ADRs are immutable; a new ADR supersedes them.
5. A task packet is only authorizable when `steered: true`.

### 1.3 Context Budget
1. At session start read ONLY `.handoff/STATE.md` (plus `AGENTS.md`, always loaded as the entrypoint).
2. `STATE.md` <= 60 lines; `AGENTS.md` <= 100 lines; adapter files (`CLAUDE.md`, `GEMINI.md`) <= 20 lines and pointer-only.
3. Always-loaded total (AGENTS + adapter + STATE + harness instruction payload) <= 2,000 tokens (`chars/4`), enforced by `scripts/ste.mjs check` with per-file measurements.
4. Load skills and detailed docs on demand (progressive disclosure); never duplicate a rule across files.

---

## 2. Evidence Rule & No-Guessing

1. Zero unsubstantiated claims.
2. Every technical finding or recommendation MUST cite:
   - `file_path:line_number`, OR
   - Document section (`architecture.md §3.3`), OR
   - Verbatim terminal command output.
3. If two documents contradict each other, do NOT pick one silently—record in `contradictions` and set `status: NEEDS_DECISION`.
4. Every task marked done MUST have `.handoff/evidence/<task-id>.md` with the command, exit code, raw output tail, timestamp, and commit SHA. `scripts/ste.mjs check` enforces this.
5. Dependency/version claims MUST come from a lockfile or the package registry, never from memory.

---

## 3. Completeness Sweep & Traceability

1. Every work item MUST carry traceability IDs:
   - `REQ-<DOMAIN>-<NUM>`
   - `TASK-<MILESTONE>-<NUM>`
   - `TEST-<MODULE>-<NUM>`
   - `GATE-<MILESTONE>`
   - `ADR-<NUM>`
   - `STEER-<YYYYMMDD>-<slug>` (steering log)
2. Every requirement in scope must have a disposition: `COVERED`, `DEFERRED` (with rationale), or `REJECTED` (with rationale).

---

## 4. Code Ownership & Single Responsibility

1. Every file, function, and module must have a single clear responsibility.
2. No orphan code: register every new file in `docs/project/code-ownership.md`.
3. No dead code, unused imports, or premature abstractions.

---

## 5. Clean Code Gate & Numeric Limits

- **Max Function Length**: 50 lines.
- **File Length**: Typically 200–400 lines, hard max 800 lines.
- **Max Nesting Depth**: 4 levels.
- **Immutability**: Prefer immutable data structures by default.
- **Error Handling**: Zero silent error swallowing (`except: pass`, production `.unwrap()`, `_ = err`).
- **Linter/Typecheck**: 100% pass with zero warnings/errors.

---

## 6. Refactor Safety & Side-Effect Ban

1. **Behavior-Preserving**: Refactoring must not alter external behavior.
2. **Characterization Tests First**: Lock existing behavior with tests before refactoring.
3. **Commit Separation**: Never mix `refactor:` and `feat:` in the same commit.
4. **Side-Effect Ban**: Never alter public APIs, DB schemas, config formats, or log formats outside task scope without explicit declaration.

### 6.1 Absolute Merge Automation Ban
1. `gh pr merge`, `git merge`, or auto-merge APIs are **STRICTLY FORBIDDEN** for all agents and builders.
2. `verifier` only issues recommendations: `MERGE_READY` or `CHANGES_REQUESTED`.
3. Only the **human operator** may merge PRs.

### 6.2 Verification Ladder
1. **Builder Self-Verification**: Run all acceptance commands, lint, typecheck, and tests; attach `Verification Audit Report` + verbatim raw output.
2. **Lead Evidence Review**: Lead reviews completeness and consistency of self-verification.
3. **Independent Verifier by Exception**: Mandatory for Tier A / gates, security/financial/risk changes, contradictions, incomplete evidence, or operator request.
4. Human approval gate cannot be bypassed by any agent or skill.

---

## 7. Standard Output Envelope

All agents and subagents must structure final responses using this schema:

```yaml
envelope:
  status: READY | BLOCKED | NEEDS_DECISION
  role: <role>
  milestone: M<1-N>
  tier: A | B | C

context_manifest:
  - file: "docs/project/agent-state.md"
    sections: ["frontmatter", "§3"]
    reason: "Verify active task and base commit"

findings:
  - id: FIND-001
    severity: P0 | P1 | P2 | P3
    claim: "Technical finding description"
    evidence: "file:line or command output"
    impact: "Impact on system/security/correctness"

decisions:
  - id: ADR-00X
    decision: "Technical decision made"
    rationale: "First-principles rationale"
    alternatives: ["Alternative A (rejected because X)"]

contradictions: []
open_questions: []
coverage_sweep: []

side_effects:
  public_api: "UNCHANGED"
  database_schema: "UNCHANGED"
  runtime_config: "UNCHANGED"
  logging_format: "UNCHANGED"

next_action: "Concrete next step"
```

---

## 8. Language Policy & i18n

1. Canonical technical docs are English (`docs/project/`, `VERIFY.md`, `.opencode/skills/`, `docs/harnesses.md`, `docs/presets/`).
2. Agents reply in the operator's language (`operator_language: auto` mirrors the operator).
3. Derived translations live under `docs/i18n/<bcp47-locale>/` and MUST declare YAML header fields `derived_from`, `lang`, `synced_rev`. English wins every conflict. Translations never duplicate SSOT rules; they translate and link.
4. Translations are generated on demand; do not bulk-translate the repo.

---

## 9. Harness Neutrality

1. `AGENTS.md` + `docs/` are the single source of truth for rules. Harness adapters (`.opencode/`, `.agents/`, `CLAUDE.md`, etc.) are thin pointers or discovery manifests and MUST NOT restate contract rules.
2. `docs/harnesses.md` records the verified entry files, skill discovery, and fallback behavior per harness.
3. A harness without skill support reads `.opencode/skills/*/SKILL.md` + `docs/project/*` as plain text and declares `fallback_docs_read`.

---

## 10. Template Integrity

1. `pwsh -NoProfile -File scripts/ste-check.ps1` validates required files, JSON manifests, skill frontmatter, internal path references, `TBD-PRESET` markers, and template state.
2. It MUST exit 0 after any change to template-level files (enforced as a template-level check in `VERIFY.md`).
3. `TBD-PRESET` placeholders are legal while `steered: false`; any remaining placeholder in `VERIFY.md` or `docs/project/invariant-cheatsheet.md` when `steered: true` is a failure.
4. `scripts/ste-check.ps1` is read-only: it never edits files, never touches the network, and never kills processes.

---

## 11. Enforced vs Advisory

**Enforced by `scripts/ste.mjs check` (mechanical):**
required files · JSON manifests · skill/agent frontmatter · internal path references · i18n headers · `steered`/`TBD-PRESET` legality · always-loaded token budget and line caps (AGENTS/adapter/STATE) · `latest.md`/`STATE.md` line caps · task-packet fence length · `INVARIANTS-BEFORE-BUILDER` mandate · evidence file for every done task · Claims→Evidence table in handoff · `TBD-VERIFY` in production profile.

**Advisory (agent obedience; mandatory but not script-checkable):**
scope lock (`allowed_paths`) · merge ban · envelope format · tier classification · honest raw output · no secrets in prose · exact command selection per stack · permission-mapping semantics · harness doc re-verification before adapter changes · “never trust builder summary” in review.

Advisory rules are still binding for agents; they are listed so nobody assumes a script enforces them.
