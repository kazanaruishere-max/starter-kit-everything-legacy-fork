---
name: verify
description: Runs deterministic test suites, linters, typecheckers, and scope audits per VERIFY.md.
compatibility: universal
---

# Verify Skill

## Procedure
1. Verify `git diff --stat` contains ONLY `allowed_paths`.
2. Run `git diff --check` (zero whitespace/conflict errors).
3. Execute every `acceptance_command` in the active task packet; for stack commands prefer detected ones: `node scripts/ste.mjs detect <project-root>`. Only commands that exist may be listed; never invent one.
4. Verify clean code rules (`docs/project/clean-code-rules.md`): `< 50` lines/fn, nesting `<= 4`, zero silent error swallowing.
5. Write evidence to `.handoff/evidence/<task-id>.md`:
   - `- exit: <code>`
   - `- timestamp: <ISO-8601 UTC>`
   - `- commit: <git rev-parse HEAD>`
   - raw output tail (<= 40 lines inline; full log path if longer).
6. Attach verbatim raw output in the report; never summarize or fabricate pass counts.
