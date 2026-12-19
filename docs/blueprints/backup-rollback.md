# Blueprint: Backup & Rollback

**When:** stateful or deployed systems.

## Checklist
- [ ] What to back up: database, object storage, config, secrets (separately), state files.
- [ ] Backup frequency and retention agreed; automated and monitored.
- [ ] Backups encrypted, stored off-host/off-region, access-controlled.
- [ ] **Restore tested**, not just backup: record date and result of the last restore drill.
- [ ] RPO/RTO stated (data-loss window / recovery time) and matched by the design.
- [ ] Release rollback: previous artifact/version retained; DB migrations reversible or forward-fix documented.
- [ ] Incident runbook: detect -> mitigate -> rollback -> verify -> postmortem.

## Verify hints
- A restore into a scratch environment succeeds and the app starts.
- Rollback command/path exists and is documented (dry-run if possible).

## Risks
- Untested backups, missing encryption, irreversible migrations, lost secrets (cannot restore what is not backed up).

## Do NOT
- Assume managed-provider backups are sufficient without checking retention and restore.
