# MVP vs Production Profiles

`ste.config.json` is the declared SSOT (`profile: "mvp" | "production"`). `docs/project/agent-state.md` stays runtime state (`active_task`, `base_commit`, gates, next action). MVP is the default; promotion is explicit and human-approved.

| Concern | `mvp` (default) | `production` |
| :--- | :--- | :--- |
| Goal | One-sentence idea -> working MVP | Ship-ready, auditable system |
| Gates | Build + smoke test + lint | All MVP gates **plus** the list below |
| ADR | Required for stack choice | ADR for **every** architectural decision |
| Threat model | Recommended | Reviewed (`docs/project/threat-model.md`) |
| Dependency audit | Optional | Required (`node scripts/ste.mjs audit .`) |
| License check | Optional | Required (operator records findings) |
| SBOM | Optional | Optional but recommended (`npm sbom --sbom-format=cyclonedx`) |
| Test coverage | Not enforced | Threshold stated in `VERIFY.md` |
| CI | Recommended | Required (`GATE-RELEASE`) |
| Release checklist | Not required | Required + human sign-off |
| `TBD-VERIFY` placeholders | Allowed | Forbidden (`ste-check` fails) |
| Evidence per task | Required | Required |
| Secret scan | Required in CI | Required in CI (pre-commit warns) |

## Commands
- MVP: `node scripts/ste.mjs check`, `node scripts/ste.mjs detect .`, then the project's detected test/lint commands.
- Production: MVP commands + `node scripts/ste.mjs audit .` + `node scripts/ste.mjs secret-scan .` + CI green.

## Switching
Edit `profile` in `ste.config.json` (or let `/promote` propose it). `/promote` never edits code; it produces gap-analysis task packets. A profile change is a Tier A decision recorded in `docs/project/decision-log.md`.
