# ADR-001: BrowserCheck over Playwright Check Suites

**Status:** Accepted
**Date:** 2026-03-18

## Context

Checkly offers two ways to run Playwright-based browser monitoring:

### Option A: `BrowserCheck` construct
Each check is defined individually, pointing to a single `.spec.ts` file:

```typescript
new BrowserCheck('homepage-check', {
  name: 'Homepage Check',
  code: { entrypoint: './homepage.spec.ts' },
})
```

- One check = one spec file = one monitor in Checkly
- Full control over frequency, group, retries, and alerts per check
- Checks can be activated/deactivated independently

### Option B: `PlaywrightCheck` / Check Suites
Takes an entire `playwright.config.ts` and runs all matching tests as a single Checkly check:

```typescript
// in checkly.config.ts
playwrightConfigPath: './playwright.config.ts',
playwrightChecks: [
  {
    logicalId: 'my-suite',
    name: 'Full Test Suite',
    pwProjects: ['chromium', 'firefox'],
  }
]
```

- Runs the whole Playwright test suite as one unit
- Useful for reusing an existing test suite for monitoring
- Less granular control over individual tests

## Decision

This baseline uses **`BrowserCheck` constructs** (Option A).

## Consequences

**Benefits:**
- Simpler and more explicit — each check is self-contained
- Granular control — different frequencies, groups, and retry strategies per check
- Better fit for a baseline — monitoring is built from scratch, not reusing an existing suite
- Easier to activate/deactivate individual checks during rollout

**Trade-offs:**
- More boilerplate per check (a `.check.ts` + `.spec.ts` pair for each)
- If a project already has a large Playwright test suite, Check Suites would avoid rewriting tests

**Migration path:**
The `checkly.config.ts` contains a commented-out `playwrightChecks` block. Projects with an existing Playwright suite can uncomment it and point `playwrightConfigPath` at their config to use Check Suites instead of or alongside individual `BrowserCheck` constructs.
