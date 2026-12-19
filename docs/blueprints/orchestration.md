# Blueprint: Orchestration (Opt-in, Kubernetes is not a default)

**When:** only if the stack-selection matrix justifies it - multi-service scale, a team that already operates a cluster, compliance/isolation needs, or multi-region requirements. A single service usually belongs on a managed container/PaaS.

## Checklist (only after the matrix justifies orchestration)
- [ ] Hosting decision recorded in the stack ADR: why not a simpler runtime (PaaS/managed container)?
- [ ] Cluster access is least-privilege; no long-lived admin kubeconfigs in repo.
- [ ] Manifests/Helm/Kustomize validated in CI (`kubectl --dry-run=server` if reachable, or `kubeconform`).
- [ ] Resource requests/limits, probes, network policies, pod security standards.
- [ ] Secrets via external secret store, not plain manifests.
- [ ] Rollout strategy + rollback (`kubectl rollout undo` or GitOps revert) documented.
- [ ] Image pinned by digest; image pull policy documented.
- [ ] Cost/ownership: cluster owner, upgrade cadence, backup of cluster state (etcd/config repo).

## Verify hints
- Manifests lint/validate exit 0.
- A staging deploy + rollback drill recorded before production.

## Risks
- Attack surface: RBAC, network policy, secrets, image supply chain. Operational burden and cost.
- Premature complexity for small teams.

## Do NOT
- Pre-install Kubernetes in the template, or let an agent deploy to a cluster without a human-gated environment.
