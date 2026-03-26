# ADR-005: Uptime Monitoring Strategy — Checkly + updown.io Hybrid

**Status:** Accepted
**Date:** 2026-03-25

## Context

LLB uses both Checkly and updown.io for monitoring. The question arose whether Checkly should fully replace updown.io for uptime monitoring or whether both tools should coexist.

### Checkly plan constraints (Legacy Prepaid — $498/year)

> **Note:** This is a legacy plan no longer available for new subscriptions.
> Checkly shows: "Your current plan is no longer available."
> Billing period: Mar 2026 – Mar 2027.

The plan has two types of limits: **definition limits** (how many checks you can create) and **run limits** (how many times they can execute per year).

**Definition limits** (from `npx checkly account plan`):

| Check type | Max definitions | Min frequency | Purpose |
|---|---|---|---|
| Uptime monitors (UrlMonitor, TcpMonitor, DnsMonitor, IcmpMonitor) | **15** | 5 min | Simple URL/protocol checks |
| API checks (ApiCheck) | **500** | 10 sec | HTTP checks with assertions, scripts, auth |
| Browser checks (BrowserCheck) | **250** | 1 min | Playwright-based UI checks |
| Multistep checks | **500** | — | Multi-step API flows |
| Playwright check suites | **250** | — | Full Playwright test suites |

**Run limits** (from usage dashboard):

| Check type | Annual run quota | Billing model |
|---|---|---|
| Uptime monitors | Unlimited (slot-based) | Slot-based — frequency has no quota impact |
| API check runs | **120,000/year** | Run-based — every execution counts |
| Browser check runs | **120,000/year** | Run-based — every execution counts |

**Uptime monitors** are slot-based: each UrlMonitor occupies one of the 15 available slots regardless of how often it runs. Frequency does **not** consume API or browser check runs — only the number of slots matters.

**API and browser checks** are run-based: every execution (scheduled or on-demand via `npx checkly test`) counts against the annual quota. Frequency and number of locations are multipliers — e.g. EVERY_5M from 2 locations = ~210K runs/year, which would exceed the 120K quota.

The 15-monitor uptime limit is the hard constraint for uptime. Each UrlMonitor per environment (production, staging) counts as a separate slot. With multiple URLs and environments, this quota is consumed quickly (currently 12/15 used).

### Options evaluated

| Option | Verdict |
|---|---|
| Replace updown.io with Checkly UrlMonitors | Hits the 15-monitor limit fast with multiple URLs × environments |
| Replace updown.io with Checkly ApiChecks | 120K run quota gives headroom, but ApiChecks are heavier (Node.js runtime) and overkill for simple uptime pings |
| Keep updown.io for uptime, Checkly for everything else | Recommended — each tool used for its strength |
| Upgrade Checkly plan for more uptime monitors | Adds cost for a problem already solved by updown.io |

### Key factors

- **updown.io** is purpose-built for uptime monitoring: lightweight HTTP pings, high-frequency checks (15s+), simple status pages, and already paid for.
- **Checkly** excels at browser-based smoke tests, deployment validation, API health checks with complex assertions, and monitoring-as-code workflows.
- Using Checkly UrlMonitors purely for "is it 200?" wastes a scarce resource (15 monitors) on something updown.io already handles well.

## Decision

Use a **hybrid approach**:

- **updown.io** — Pure uptime monitoring (HTTP ping, status code, response time). High frequency, low cost, already operational.
- **Checkly** — Deployment validation (browser smoke tests after releases), API health checks with business logic assertions, and monitoring-as-code workflows integrated into CI/CD.

### Responsibility split

| Concern | Tool | Why |
|---|---|---|
| "Is the site up?" (uptime) | updown.io | Purpose-built, high frequency, no quota pressure |
| "Does the homepage render correctly?" (smoke test) | Checkly BrowserCheck | Playwright-based, catches rendering/JS errors |
| "Did this deployment break anything?" (post-deploy) | Checkly (deployment tags) | CI/CD integrated, runs on-demand |
| "Is the API healthy?" (health endpoint) | Checkly ApiCheck | Supports assertions, auth, setup scripts |
| Status page for customers | updown.io | Already configured and operational |

### Optional bridge

The existing "LLB Monitoring" BrowserCheck that screenshots the updown.io dashboard can be kept as a bridge — it documents updown.io availability results inside Checkly for a unified view.

## Consequences

**Benefits:**
- Each tool used for its strength — no wasted Checkly quota on simple pings
- updown.io continues providing high-frequency uptime monitoring without change
- Checkly quota preserved for high-value checks (browser, API, deployment validation)
- No additional cost — both tools already operational

**Trade-offs:**
- Two monitoring tools to maintain instead of one
- Alert configuration split across two systems
- Team needs to know which tool to check for which concern

**Mitigations:**
- Clear responsibility split documented above reduces confusion
- The BrowserCheck bridge provides a single-pane view when needed
- Both tools support email alerts — can route to the same channel
