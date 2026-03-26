# ADR-003: Template Repository Distribution

**Status:** Accepted
**Date:** 2026-03-23

## Context

The Checkly baseline is meant to be reusable across multiple client projects maintained by Soulcode Agency. We need a strategy for how other projects adopt and receive updates to the baseline.

### Options evaluated

| Option | Verdict |
|---|---|
| Copy & customize | Works but no versioning or update story |
| Private NPM package | Not viable — Checkly CLI discovers checks by scanning `*.check.ts` files relative to `checkly.config.ts`; files in `node_modules/` are explicitly ignored |
| Git submodule | Technically works but creates friction (init, update, merge conflicts) |
| Separate template repo | Recommended |
| Scaffolding CLI | Overkill for ~13 files |

### The hard constraint

Checkly CLI has no plugin or extends mechanism. All check files, `checkly.config.ts`, and `package.json` must live together in the same directory tree. The CLI uses glob patterns to find `*.check.ts` files relative to the config and ignores `node_modules/`. This rules out any approach that puts baseline code in a dependency.

## Decision

Maintain the baseline as a **separate template repository** (e.g. `SoulcodeAgency/checkly-boilerplate`). Projects adopt it by copying the folder into their repo and customizing.

### Versioning

- Use git tags with semantic versioning (`v1.0.0`, `v1.1.0`)
- Maintain a CHANGELOG documenting what changed between versions
- Projects can diff between versions to see what to update: `git diff v1.0.0..v1.1.0`

### Adoption

Projects copy the baseline, rename the folder, update `checkly.config.ts` (projectName, logicalId), customize checks, and configure CI/CD. A step-by-step adoption guide is provided at `docs/adoption-guide.md`.

## Consequences

**Benefits:**
- Zero tooling overhead — just copy and customize
- Full compatibility with Checkly CLI's file-based discovery
- Projects have full ownership and can diverge as needed
- Versioned with tags for a clear update story

**Trade-offs:**
- Updates are manual — projects must diff and apply changes themselves
- No automatic propagation of baseline improvements
- Projects will naturally diverge over time (check files especially)

**Mitigations:**
- The baseline is small (~13 source files) so manual updates are manageable
- The files that change most (check definitions) are project-specific anyway
- The files that benefit most from upstream updates (pipeline templates, config, dependencies) change infrequently
