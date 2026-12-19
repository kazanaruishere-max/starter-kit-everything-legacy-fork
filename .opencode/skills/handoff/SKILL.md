---
name: handoff
description: Captures session state, completed work, blockers, claims-to-evidence, and next actions into .handoff/latest.md and .handoff/STATE.md.
compatibility: universal
---

# Handoff Skill

## Procedure
1. Read `docs/project/agent-state.md`, `.handoff/STATE.md`, and `.handoff/latest.md`.
2. Summarize: what changed (commits/PRs/tasks), gate statuses, blockers, `NEEDS_DECISION` items, risks, exact `next_action`.
3. End every entry with a **Claims -> Evidence** table (claim | evidence path | `unverified` if none).
4. Update `.handoff/STATE.md` (<= 60 lines: done / in progress / next / blockers / questions).
5. Append to `.handoff/latest.md`; keep the last N entries (default 5).

## Compaction (keep context small)
- When `latest.md` exceeds 80 lines: move all but the newest entry to `.handoff/archive/<YYYY-MM-DD>-latest.md`.
- Maintain `.handoff/archive/SUMMARY.md` as a rolling <= 10-line summary of archived entries.
- `ste-check` enforces `latest.md <= 80` lines and `STATE.md <= 60` lines.

## Rules
- Never invent unverified claims; label them `unverified`.
- Never record secrets, tokens, or private data in handoff files.
