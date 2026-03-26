# ADR-001: Deployment Check Frequency Set to EVERY_24H

## Status

Accepted

## Context

Checkly check groups require a `frequency` property even when the group is deactivated (`activated: false`). Our deployment validation checks are designed to run **on-demand only** — triggered manually via `npx checkly test --tags deployment` after a release, either locally or through the CI/CD pipeline.

The deployment group was initially configured with `Frequency.EVERY_15M`. While this has no effect as long as the group remains deactivated, it poses a risk: if someone accidentally activates the group in the Checkly dashboard, it would start consuming API check runs (120K/year quota) every 15 minutes from 2 locations — roughly 192 runs/day, or ~70K runs/year unnecessarily.

## Decision

Set the deployment group frequency to `Frequency.EVERY_24H` (the slowest available value).

## Rationale

- **Safety net**: If accidentally activated, EVERY_24H consumes only ~2 runs/day instead of ~192 runs/day.
- **Intent signaling**: The slowest frequency makes it clear to anyone reading the code that this group is not meant for scheduled execution.
- **No functional impact**: Deployment checks are always triggered on-demand. The frequency value only matters if the group is activated in the dashboard.

## Alternatives Considered

- **Keep EVERY_15M**: No safety net. Risk of wasting ~70K runs/year if accidentally activated.
- **Remove frequency entirely**: Not possible — Checkly requires it on CheckGroupV2.
