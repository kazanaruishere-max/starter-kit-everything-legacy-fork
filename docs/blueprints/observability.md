# Blueprint: Observability

**When:** anything runs beyond a laptop.

## Checklist
- [ ] Structured logs (JSON or consistent format) with levels; no secrets/PII in logs.
- [ ] Error tracking with correlation IDs across request boundaries.
- [ ] Health/readiness endpoint defined and tested.
- [ ] Metrics for the golden signals (latency, traffic, errors, saturation) if a service.
- [ ] Alert policy for SLO/error budget (start simple: one availability alert).
- [ ] Dashboards minimal and versioned; retention and cost documented.
- [ ] Vendor chosen explicitly (or self-hosted); no vendor assumed by the template.

## Verify hints
- Health endpoint returns expected status in tests.
- Logs from a smoke run contain no secrets (`audit`).
- Alert rule files parse/lint if tooling exists.

## Risks
- Log spam/cost, missing correlation, alert fatigue, sensitive data in traces.

## Do NOT
- Add a full observability vendor stack during MVP; start with logs + one health check + one alert.
