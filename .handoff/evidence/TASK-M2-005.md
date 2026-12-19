# TASK-M2-005 evidence

- **Task:** TASK-M2-005 (harness permissions, verified only)
- **Date:** 2026-12-19
- **Base:** `f9ec268` (feat/m2-security)
- exit: 0
- timestamp: 2026-12-19T18:10:17Z
- commit: f9ec268

## Official sources fetched (URL + date)
- `https://opencode.ai/docs/permissions` (2026-12-19): rules `{action, resource, effect}`, last match wins, `deny` beats `ask` beats `allow`; local CLI 1.19.6 still loads the legacy `permission` object (`opencode debug config`).
- `https://code.claude.com/docs/en/settings` (2026-12-19): `.claude/settings.json` `permissions.allow/ask/deny`, `Bash(...)`/`Read(...)` rules, list keys merge.
- `https://developers.openai.com/codex/config-file/config-reference` (2026-12-19): `approval_policy` (`on-request | never | {granular=...}`), `sandbox_mode` (`read-only | workspace-write | danger-full-access`) in `~/.codex/config.toml` / project `.codex/config.toml` (trusted projects only) -> **documented, not shipped** (machine-level user policy).

## Shipped (verified)
- `opencode.json`: `permission.edit` deny for `*.env*`, `*.pem`, `*.key`, `*.p12`, `*.pfx`; `permission.bash` deny for `rm -rf *`, `git push --force*`, `git reset --hard*`, pipe-to-shell (`curl|wget|iwr`), `.env` reads; everything else `ask`.
- `.claude/settings.json`: `permissions.deny` for `.env*`, key/cert reads, `rm -rf`, force-push, `reset --hard`, pipe-to-shell; `allow` for `git status/diff/log`; `$schema` = `https://json.schemastore.org/claude-code-settings.json`.

## Not shipped (UNVERIFIED)
Antigravity permission config, omp permission config, Codex project config (user/machine policy).

## Acceptance output (raw tail)

```text
$ node scripts/ste.mjs check
budget: total ~933 / 2000 tokens
verify: profile=mvp tbd-verify-markers=2
STE check OK: 452 checks passed          (exit 0)

$ node -e "JSON.parse(opencode.json); JSON.parse(.claude/settings.json)" -> both JSON OK

$ opencode --pure debug config -> exit 0 (shipped opencode.json loads)
```

## Notes
`ste.mjs` now skips `.opencode/node_modules` (installed harness packages) when scanning markdown, so external READMEs cannot break the template check.
