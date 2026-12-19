# Stack Selection Matrix (required in `production`)

Production mode does **not** ship a pre-installed stack. STE ships the *selection process* and the *eligibility standard*; the agent fills the matrix, records the result as a stack ADR, and only then may a blueprint be chosen. This keeps "any language/framework" real: the template carries judgement, not a frozen stack.

## Rules
1. Every production promotion fills this matrix for each candidate decision (language, framework, database, hosting, auth) and records it in `docs/adr/ADR-<NNN>-stack-<slug>.md`.
2. Defaults are opinions, not facts: the preset's default stack is a candidate like any other.
3. Versions come from the registry or a lockfile, never from model memory. External claims route through `research` (`docs/project/RESEARCH_SOURCES.md`).
4. A blueprint (`docs/blueprints/`) may be selected only if the matrix justifies it. Kubernetes is an opt-in blueprint, never a default.
5. Any `TBD` cell blocks `GATE-ARCH` from `PASSED`.

## Criteria (score 1–5, with one-line evidence per cell)
| Criterion | What it measures | Why it matters |
| :--- | :--- | :--- |
| Team skill fit | Familiarity of the people who will maintain it | Maintenance cost dominates TCO |
| Target scale | Expected users/requests/data volume | Prevents premature complexity |
| Compliance & data | PII/GDPR/HIPAA/PCI/residency needs | Drives hosting and storage |
| Ecosystem maturity | Maintained libraries, LTS cadence, community | Security patches and hiring pool |
| Operational cost | Infra, on-call, skills, tooling | Smallest ops surface wins |
| Security posture | CVE history, secure defaults, sandboxing | Fewer components, fewer attack paths |
| Reversibility | Cost to migrate away later | Locks in only what earns it |

## Candidate Table (template)
| Decision | Candidate A | Candidate B | Candidate C | Winner | Why the winner could be wrong |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Language/runtime | `<e.g. TypeScript/Node>` | `<e.g. Python/uv>` | `<e.g. Go>` | `TBD` | `TBD` |
| Framework/UI | `TBD` | `TBD` | `TBD` | `TBD` | `TBD` |
| Database | `<e.g. Postgres>` | `<e.g. SQLite>` | `<e.g. document DB>` | `TBD` | `TBD` |
| Hosting/runtime | `<e.g. managed container/PaaS>` | `<e.g. serverless>` | `<e.g. Kubernetes>` | `TBD` | `TBD` |
| Auth | `TBD` | `TBD` | `TBD` | `TBD` | `TBD` |

Score each candidate per criterion; record the total and the strongest counterargument. The "why wrong" column is mandatory: it is the cheapest falsification test.

## Output Contract (stack ADR)
`ADR-<NNN>-stack-<slug>.md` must contain: matrix filled, winner, rejected alternatives with reasons, version source (registry/lockfile), and the condition under which the decision should be revisited.

## Blueprint Gate
After the ADR is accepted:
- Pick blueprints from `docs/blueprints/README.md` that match the chosen stack.
- Each blueprint is a checklist, not an installer: it produces task packets, and dependencies are added only inside authorized tasks with a lockfile.
