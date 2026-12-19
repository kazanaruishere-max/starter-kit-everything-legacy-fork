# ADR-005: Harness Permission Mapping — Verified Only, Else UNVERIFIED

- **Status:** Accepted
- **Date:** 2026-12-19
- **Deciders:** Operator (`kazanaruishere-max`), lead agent
- **Supersedes:** -
- **Superseded by:** -

## Context
Safety tiers A/B/C exist in the contract, but no repo file maps them to real harness permission configs. `opencode.json:9-11` only sets `edit/bash: ask`; `.claude/settings.json` is absent. Shipping guessed config syntax would violate Pillar 5 (no fabricated flags). Operator rule: **ship only configurations verified from official documentation in that session (URL + retrieval date); everything else stays UNVERIFIED and is not shipped.**

## Decision
1. T5 fetches each harness's official permission/config docs, records URL + access date in `docs/harnesses.md`, and ships only verified keys:
   - OpenCode: extend `opencode.json` permissions (deny destructive bash, pipe-to-shell, secret reads, writes outside repo) — tiers map to ask/deny profiles documented in the config comments/ADR amendment.
   - Claude Code: `.claude/settings.json` **only if** official docs confirm the exact keys used.
   - Codex CLI / Antigravity / omp / generic: document verified entry points; ship config only where syntax is verified, else UNVERIFIED.
2. Defaults (where the harness supports them): deny `rm -rf`, `git push --force`, `git reset --hard`, network-pipe-to-shell, reads of `.env`/keys/credentials, writes outside repo. Unsupported controls are documented as advisory.
3. `docs/harnesses.md` gains a per-harness "permission posture" column: `verified (URL, date)` | `UNVERIFIED` | `not supported`. ste-check validates JSON only, never semantics it cannot verify.

## Alternatives Considered
1. **Ship best-guess configs for every harness** — rejected: fabricated keys silently ignored or, worse, falsely trusted.
2. **Text-only tier descriptions forever** — rejected: enforcement beats text where the harness allows it (Pillar 5); verified subset still improves posture.
3. **OpenCode-only permissions** — rejected: operator requires neutral core; other harnesses get verified-or-UNVERIFIED treatment, not exclusion.

## Consequences
- **Positive:** no hallucinated config ships; OpenCode (primary harness) gets real deny rules; gaps are explicit and auditable.
- **Negative / Trade-offs:** coverage will be uneven until docs are verified (expected; honest UNVERIFIED beats fake parity).
- **Follow-up:** T5 executes research-first; T8 re-verifies dates when editing `docs/harnesses.md`.

## Evidence
- Current minimal permissions before T5: `opencode.json:9-11`; tier contract: `docs/project/agent-contract.md` §6.2.
- T5 verification (2026-12-19): `https://opencode.ai/docs/permissions/` (V2 `permissions` array; legacy object form still loaded by local CLI 1.19.6 via `opencode debug config`), `https://code.claude.com/docs/en/settings` (`permissions.allow/deny` in `.claude/settings.json`). Codex `https://developers.openai.com/codex/config-file/config-reference` documented but not shipped (machine-level user policy).
- Audit unknown: `.handoff/research/AUDIT-2026-12-19.md` P1 / Unknowns section.
- Operator rule quoted in `.handoff/steering/STEER-20261219-ste-harden.md`.
