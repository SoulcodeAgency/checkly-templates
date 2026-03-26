# Checkly Plan Comparison

> **Date:** 2026-03-26
> **Current plan:** Legacy Prepaid ($498/year, billing period Mar 2026 – Mar 2027)
> **Source:** Checkly usage dashboard + `npx checkly account plan` + [checklyhq.com/pricing](https://www.checklyhq.com/pricing/)

## Full Comparison

| Feature | **Legacy Prepaid** | **Hobby** | **Starter** | **Team** | **Enterprise** |
|---|---|---|---|---|---|
| **Price/year** | **$498** | Free | $288 | $768 | Custom |
| | | | | | |
| **Synthetic Checks (definitions)** | | | | | |
| API checks | 500 | — | — | — | — |
| Browser checks | 250 | — | — | — | — |
| Multistep checks | 500 | — | — | — | — |
| Playwright check suites | 250 | — | — | — | — |
| | | | | | |
| **Synthetic Checks (runs/year)** | | | | | |
| API check runs | **120K** | 120K | 300K | 1.2M | Custom |
| Browser check runs | **120K** | 12K | 36K | 144K | Custom |
| | | | | | |
| **Uptime Monitors** | | | | | |
| Monitor slots | **15** | 10 | 50 | 75 | Custom |
| Min frequency | 5 min | 2 min | 1 min | 30 sec | 1 sec |
| | | | | | |
| **Communicate (Status Pages)** | | | | | |
| Status pages | 1 | — | — | — | — |
| Status page cards | 100 | — | — | — | — |
| Status page services | 20 | 20 | 25 | 50 | 100 |
| Status page subscribers | 250 | 250 | 500 | 1,000 | 2,000+ |
| | | | | | |
| **Resolve** | | | | | |
| AI root cause analysis | 10/mo | 10/mo | 50/mo | 150/mo | Custom |
| | | | | | |
| **Team & Platform** | | | | | |
| Account users | **100** | 1 | 3 | 10 | Custom |
| Alert channels | **200** | — | — | — | — |
| Dashboards | **25** | 1 | 1 | 10 | Custom |
| Environment variables | 300 | — | — | — | — |
| Maintenance windows | 50 | — | — | — | — |
| Snippets | 100 | — | — | — | — |
| OpenTelemetry API keys | 10 | — | — | — | — |
| Locations | **22** | 6 | 6 | 22 | 22 |
| Private locations | **50** | No | No | Yes | Yes |
| Data retention (raw) | ? | 7 days | 7 days | 30 days | 180 days |
| Data retention (aggregated) | ? | 30 days | 30 days | 1 year | 25 months |
| SMS alerts | ? | No | 100/mo | 200/mo | Custom |
| Phone alerts | ? | No | No | 200/mo | Custom |
| | | | | | |
| **Overage pricing** | | | | | |
| API runs | ? | Hard cap | $2.60/10K | $2.50/10K | Custom |
| Browser runs | ? | Hard cap | $6.50/1K | $6.25/1K | Custom |

## Current Usage (as of Mar 2026)

| Resource | Used | Included |
|---|---|---|
| Browser check runs | 1,220 | 120,000/year |
| API check runs | 3,356 | 120,000/year |
| Uptime monitors | 12 | 15 |
| Account users | 5 | 100 |
| Alert channels | 5 | 200 |
| Dashboards | 2 | 25 |
| Multistep checks | 2 | 500 |
| Status pages | 0 | 1 |

## Analysis

### Legacy plan strengths (vs current plans)

- **100 account users** — only matched by Enterprise
- **25 dashboards** — exceeds Team (10), only matched by Enterprise
- **22 locations** — matches Team/Enterprise; Hobby and Starter only get 6
- **50 private locations** — matches Team/Enterprise
- **200 alert channels** — generous allowance
- **120K browser runs/year** — better than Starter (36K), close to Team (144K)

### Legacy plan weaknesses

- **15 uptime monitor slots** — lowest of any plan except Hobby (10). Starter has 50, Team has 75.
- **5 min minimum uptime frequency** — slowest. Hobby allows 2 min, Team allows 30 sec.
- **$498/year** — more expensive than Starter ($288) while having fewer uptime monitors.
- **Legacy status** — no longer available, may lose access to new features.

### Upgrade scenarios

| Scenario | Plan | Price/year | Gains | Losses |
|---|---|---|---|---|
| Save money, fix uptime slots | **Starter** | $288 (-$210) | 50 uptime monitors, 300K API runs | Browser runs drop 120K→36K, locations 22→6, users 100→3, no private locations |
| Full upgrade | **Team** | $768 (+$270) | 75 uptime monitors, 1.2M API runs, 144K browser runs, 30-day raw retention | Higher cost, users drop 100→10 |
| Keep everything | **Enterprise** | Custom | All features, custom limits | Likely higher cost |
