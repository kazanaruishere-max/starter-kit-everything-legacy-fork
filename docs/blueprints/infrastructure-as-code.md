# Blueprint: Infrastructure as Code

**When:** real infrastructure exists (cloud resources, DNS, clusters, managed services).

## Checklist
- [ ] IaC tool chosen in the stack ADR (Terraform/OpenTofu, Pulumi, CDK, Ansible, etc.) - do not assume one.
- [ ] State is remote and locked (never committed); state bucket is access-controlled.
- [ ] `fmt`/`validate`/plan in CI; `apply` only by a human-gated environment.
- [ ] Environments separated (dev/staging/prod) with distinct credentials.
- [ ] Least-privilege cloud identities; no long-lived root keys.
- [ ] Resources tagged (owner, env, cost) and secrets referenced from a secret manager, not plaintext.
- [ ] Destroy/rename protection for stateful resources; plan output reviewed before apply.

## Verify hints
- `terraform fmt -check && terraform validate` (or equivalent) exit 0.
- `plan` shows only expected changes; no credentials in plan/output.

## Risks
- State drift, accidental destroy, over-privileged credentials, secret leakage in plan output.

## Do NOT
- Run `apply`/`destroy` from an agent task without explicit human approval and a reviewed plan.
