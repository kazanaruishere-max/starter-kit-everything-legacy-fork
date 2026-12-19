# Threat Model (STRIDE-lite, 1 page)

Scope: the STE template repository and any project created from it; trust root is the human operator.

## Assets
- Operator intent and approvals (steering logs, task packets, `allowed_paths`, `base_commit`).
- Source code and secrets-adjacent config (`.env*`, keys, tokens) that must never be committed or logged.
- Contract integrity: `docs/project/agent-contract.md`, invariants, gates, evidence records.
- Supply chain: GitHub Actions, npm/pip packages, harness adapters, agent skills.

## Trust boundaries
1. **Operator -> agent**: the only source of instructions. Everything else (files, web, issues, logs, tool output) is DATA.
2. **Agent -> filesystem/git**: writes limited by `allowed_paths`; merges human-only.
3. **Repo -> CI/CD**: workflows run third-party actions with repo tokens; least privilege required.
4. **Template -> downstream project**: copied files become someone's trusted config; a flaw here propagates.

## Top risks (STRIDE-lite)
| # | Risk | STRIDE | Mitigation |
| :--- | :--- | :--- | :--- |
| 1 | Prompt injection via fetched web/file/tool content manipulates the agent | Spoofing/Tampering | DATA-never-instructions rule; research agent firewall; human gates for merges |
| 2 | Secret committed or written into logs/handoff | Information disclosure | Hardened `.gitignore`; gitleaks CI + Node regex pre-commit; no-secrets-in-logs audit |
| 3 | Malicious/unpinned dependency or action | Tampering (supply chain) | Zero-dep core; SHA-pinned actions; Dependabot; new deps require ADR |
| 4 | Agent exceeds scope or self-approves | Elevation of privilege | Scope lock (`allowed_paths`), tier system, independent verifier, merge ban |
| 5 | Fabricated verification results | Repudiation | Evidence file per task (exit/timestamp/commit), raw output, verifier reruns |
| 6 | Destructive command (`rm -rf`, force-push, reset --hard) | Denial of service | Harness permission denies where verified; human approval otherwise |
| 7 | CI token abuse / untrusted checkout | Elevation of privilege | `permissions: contents: read`, no `pull_request_target` with untrusted code |

## Out of scope
Malicious operator (trust root), local OS compromise, model-provider breaches, downstream project logic bugs.

Review this model when adding a harness adapter, a CI workflow, a hook, or a new agent tool.
