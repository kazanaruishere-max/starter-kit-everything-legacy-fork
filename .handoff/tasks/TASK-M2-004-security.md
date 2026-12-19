# TASK-M2-004: Security Hardening (T4)

metadata:
  task_id: TASK-M2-004
  protocol: task-protocol
  protocol_version: "2.0.0"
  tier: A
  target_milestone: M2
  target_branch: feat/m2-security
  worktree_dir: .worktrees/security
  covers_req: [REQ-STE-012, REQ-STE-013]
  depends_on: [TASK-M2-002]
  base_commit: <pin-at-approval>
  builder_harness: opencode
  status: READY

---

## 1. Required Reading
1. `.handoff/STATE.md`
2. `docs/project/invariant-cheatsheet.md`
3. `docs/adr/ADR-004-secret-scanning.md`
4. `docs/project/REPO_BOUNDARY.md`
5. `.handoff/research/AUDIT-2026-12-19.md` P1

---

## 2. Scope (`allowed_paths`)
- `docs/project/threat-model.md` (new, STRIDE-lite ≤1 page)
- `AGENTS.md` (prompt-injection DATA rule)
- `.gitignore` (hardened patterns)
- `hooks/` (committed hooks; `core.hooksPath` documented) + Node-core invocation
- `.github/workflows/ste-check.yml` (top `permissions: contents: read`, SHA-pinned actions incl. gitleaks)
- `.github/dependabot.yml` (actions + dependencies)
- `scripts/ste.mjs` (init hardening: quoting, traversal reject, no download-exec; regex secret fallback)
- `scripts/ste-init.ps1`, `scripts/ste-init.sh` (thin wrappers)
- `SECURITY.md` (supported versions + SLA), `VERIFY.md` (production: dep audit, license check, SBOM-optional note, no-secrets-in-logs check)

## 3. Forbidden Scope
- `pull_request_target` with untrusted checkout.
- Unpinned third-party actions; new deps without ADR amendment (gitleaks justified by ADR-004).

## 4. Requirements
1. Threat model published (assets, trust boundaries, top risks).
2. Pre-commit: gitleaks if present else Node regex + warning; CI: gitleaks mandatory (SHA pinned, amendment recorded).
3. CI least-privilege + Dependabot; ste-init rejects traversal/overwrite-without-flag; no downloaded code executed.
4. Production profile adds dep-audit + license-check commands to VERIFY.md (profile key respected pre-T6 via config stub only if present).

## 5. Requirement Traceability Matrix (RTM)
| REQ ID | Implementation | Test Case | Target Output |
| :--- | :--- | :--- | :--- |
| `REQ-STE-012` | CI workflow + hooks | seeded-secret fixture repo | scan FAILs |
| `REQ-STE-013` | threat-model + AGENTS rule | ste-check | exit 0 |

## 6. Hard Invariants
- Zero plaintext secrets; merge ban; operator = trust root.

## 7. Test Matrix
| Test Type | Test File | Scenario |
| :--- | :--- | :--- |
| **Negative** | temp fixture | fake AWS key staged → hook/CI regex catches |
| **Positive** | repo | clean tree exit 0 |

## 8. Acceptance Commands
```powershell
node scripts/ste.mjs check
git diff --check
# seeded-secret negative in evidence file (temp dir, deleted after)
```

## 9. Definition of Done
- Raw outputs + evidence; stop after PR.
