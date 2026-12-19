# Security Policy

## Supported versions
| Version | Supported |
| :--- | :--- |
| `main` (latest) | Yes |
| Latest tagged release (v1.x+) | Yes |
| Older tags | No — upgrade to the latest release |

## Reporting a vulnerability
Please **do not** open a public issue for security problems.

Use GitHub private vulnerability reporting when available:
`Security` tab -> **Report a vulnerability** on this repository.
If private reporting is unavailable, contact the maintainer through the GitHub profile linked from this repo.

Include: affected file(s), reproduction or proof-of-concept, impact, and a suggested fix if known.
Keep reports free of secrets and private data.

## Response
- Acknowledgement target: 7 days.
- Triage + severity assessment: 14 days.
- Fix or documented mitigation: as soon as practical, coordinated with the reporter.
These are best-effort targets for a small maintainer team, not a contractual SLA.

## Scope
In scope: template/contract flaws that could cause secret leakage, unsafe agent behavior, or integrity-check bypasses; `scripts/ste.mjs` and `scripts/ste-init.*`/`hooks/` defects (e.g. path traversal, unsafe copy, process execution, secret-scan bypass); CI workflow permission/pinning issues.
Out of scope: vulnerabilities in downstream projects created from this template; issues requiring local write access or a malicious operator (the operator is the trust root); model-provider breaches.

## Disclosure
Fixes land via PR with checks; disclosure happens after a fix is available, coordinated with the reporter.
