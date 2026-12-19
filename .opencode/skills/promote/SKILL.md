---
name: promote
description: Gap analysis from mvp to production - tests, CI, security scan, observability, error handling, migrations, rollback, docs, release checklist - producing task packets only. Use when an MVP works and must become production-ready. Don't use to implement the fixes itself.
compatibility: universal
---

# Promote Skill — MVP to Production Gap Analysis

## 1. Purpose
Assess a working MVP against the `production` profile and emit task packets for the gaps. Promotion never edits code by itself; it proposes, the operator approves packets, builders execute.

## 2. Preconditions
1. Read `ste.config.json` (current profile), `.handoff/STATE.md`, `docs/PROFILES.md`, `docs/project/stack-selection.md`, `docs/blueprints/README.md`, `VERIFY.md`, `docs/project/threat-model.md`, and the task index.
2. MVP acceptance evidence exists (`.handoff/evidence/`). If not, report `BLOCKED` (a promotion of unverified work is not a promotion).

## 3. Procedure
1. **Gap scan** against `docs/PROFILES.md` production column. For each gap record: current state, target, evidence needed, severity (`P0`-`P3`).
2. **Stack selection gate**: fill `docs/project/stack-selection.md` for any undecided stack choice (language, framework, DB, hosting, auth) and record it in a stack ADR. Do not select a blueprint before the matrix justifies the stack.
3. **Blueprint selection**: from `docs/blueprints/README.md` pick only the blueprints matching the chosen stack/needs; each unresolved checklist item becomes a packet.
4. Required categories (mark `N/A (reason)` only with justification):
   - tests (coverage threshold stated in `VERIFY.md`)
   - CI (green on ubuntu/macos/windows once T8 lands)
   - security scan (gitleaks + dependency audit + threat-model review)
   - observability (logs/metrics/health checks)
   - error handling (no silent catches; user-facing errors)
   - migrations (data/schema change plan)
   - rollback plan (deploy/revert steps)
   - docs (README/runbook/API)
   - release checklist (version, changelog, sign-off)
5. **Task packets:** one gap per packet (`TASK-PROD-*`) with `allowed_paths`, acceptance commands, and profile gate reference. Register them.
6. **Proposal:** update `ste.config.json` `profile` only after the operator approves (record in `decision-log.md`). The skill itself does not flip the profile.
7. **Report:** envelope with gap table (`REQ-PROD-*` rows added to requirements) and `next_action`.

## 4. Output Format
```markdown
Promotion: <project> (mvp -> production)
| Gap | Current | Target | Severity | Packet |
| ... |
Blockers before profile switch: ...
Next: TASK-PROD-...
```

## 5. Hard Stops
- No MVP evidence -> `BLOCKED`.
- Gap needs a file outside a packet's `allowed_paths` -> split the packet, never widen silently.
- Profile switch without operator approval -> `NEEDS_DECISION`.
