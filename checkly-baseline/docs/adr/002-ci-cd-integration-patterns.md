# ADR-002: Multiple CI/CD Integration Patterns

**Status:** Accepted
**Date:** 2026-03-18

## Context

Different projects integrate Checkly into their CI/CD differently depending on how deployments work:

- **Some projects** have a single pipeline that builds, deploys, and can run post-deploy checks in one flow.
- **Other projects** (like LLB) produce artifacts (e.g. Sitecore packages) that are deployed to environments by a separate team or process. The build pipeline doesn't know when the site is actually live.

## Decision

The baseline provides **two Azure DevOps pipeline options** and a GitHub Actions workflow:

### Option A: Standalone pipeline (`checkly-standalone.yml`)
A self-contained pipeline that can be triggered manually or on a schedule. Useful when:
- Deployments are handled by a separate team
- You can't hook into the deploy pipeline
- You want periodic validation independent of deployments

### Option B: Pipeline template (`templates/checkly-job.yml`)
A reusable job template that slots into an existing pipeline as a post-deploy stage. Useful when:
- Your pipeline builds and deploys in one flow
- You want immediate post-deploy validation
- You want to gate releases on check results

### Option C: GitHub Actions (`checkly.yml`)
Triggers on `deployment_status` events for GitHub-based deployments.

## Consequences

- Projects choose the pattern that fits their deployment process
- Both Azure DevOps options share the same `checkly-secrets` variable group convention
- The standalone pipeline includes commented-out schedule configuration for easy activation
- No breaking change if a project later switches from one pattern to another
