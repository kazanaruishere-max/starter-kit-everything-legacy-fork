# Contributing to Starter Kit Everything (STE)

Thanks for helping make STE better. Keep changes small, traceable, and verified.

## Before you start
1. Read `AGENTS.md` and `.handoff/STATE.md`. This repo is the **template itself** (`steered: false`); the strict contract in `docs/project/agent-contract.md` applies.
2. Open an issue first for anything larger than a small fix. Describe the problem and the smallest falsifiable test.

## Working rules
- Work on a branch from `main`: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`. One behavior per PR; keep diffs focused.
- **Never weaken invariants** in `docs/project/invariant-cheatsheet.md` without a steering/ADR discussion.
- Every new file must be registered in `docs/project/code-ownership.md`.
- Canonical docs stay English. Translations are derived on-demand under `docs/i18n/<locale>/` (see `docs/i18n/README.md`).
- Harness adapters must stay thin pointers/manifests; never duplicate contract rules. Re-verify official docs before changing adapters (`docs/harnesses.md`).
- Never commit secrets. Never run `git merge` / `gh pr merge` - humans merge.

## Verify before opening a PR (must pass)
```powershell
node scripts/ste.mjs check   # template integrity, exit 0
# example project (if you touched examples/)
#   uv run pytest -q  (from examples/cli-todo/)
git diff --check            # no whitespace/conflict errors
```
Attach the verbatim output of every check you ran. Do not summarize or fabricate results.

## PR checklist
- [ ] Scope stays within the issue; no drive-by refactors.
- [ ] `node scripts/ste.mjs check` exits 0 (paste output).
- [ ] New files registered in `docs/project/code-ownership.md`.
- [ ] Docs updated (`README.md`/`docs/*`) when behavior or layout changed; `CHANGELOG.md` entry added.
- [ ] No secrets, no absolute local paths, no copied rule text in adapters.

## Contributing a preset
1. Copy the shape of an existing `docs/presets/<id>.md` (use when, default stack, verify commands, conventions, invariants, ownership seeds).
2. Never invent commands: list only commands that exist, or mark the toolchain setup as the first task.
3. Add the preset to the router table in `docs/presets/README.md` and to the `preset` enum docs (`docs/project/agent-state.md`, `steer` skill).
4. Keep it <= 40 lines and run `node scripts/ste.mjs check`.

## Reporting bugs / requesting features
Use the issue templates. For security issues follow `SECURITY.md` (do not open a public issue).
