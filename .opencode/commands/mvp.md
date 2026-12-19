## Skills Injected
{file:.opencode/skills/mvp/SKILL.md}
{file:.opencode/skills/task-protocol/SKILL.md}
{file:.opencode/skills/invariants/SKILL.md}

## Procedure
1. Run `node scripts/ste.mjs detect .` and read the project SSOT (`.handoff/STATE.md`, requirements, active preset).
2. Follow the `mvp` skill: <= 5 features, explicit deferred list, `REQ-MVP-*`, ordered task packets, executable DoD.
3. Author packets with `task-protocol` (real `base_commit`, `allowed_paths`, acceptance commands) into `.handoff/tasks/` and register them.
4. Do NOT write production code. Report the envelope with `next_action` = first task packet.
