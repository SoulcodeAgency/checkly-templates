# ADR-004: Checkly CLI Skill over Static Rules File

**Status:** Accepted
**Date:** 2026-03-25

## Context

AI coding agents (Claude Code, Cursor, Copilot, etc.) need Checkly construct references and best practices when generating monitoring-as-code. Initially this was provided via a static `.claude/checkly.rules.md` file (663 lines) containing construct examples and usage guidelines.

### Options evaluated

| Option | Verdict |
|---|---|
| Static rules file (`.claude/checkly.rules.md`) | Works but becomes stale as Checkly CLI evolves, large context overhead |
| Official Checkly CLI skill (`checkly/checkly-cli@checkly`) | Recommended — maintained by Checkly, progressive disclosure via `npx checkly skills` |
| Manual documentation links | Requires user to look things up and paste into context |

### Key factors

- The static rules file was 663 lines loaded into every conversation, regardless of whether Checkly work was happening.
- The official skill uses **progressive disclosure**: only the SKILL.md (~100 lines) is loaded initially; detailed construct references are fetched on-demand via `npx checkly skills configure <construct>`.
- The skill is maintained by Checkly and updated via `npx skills update`.

## Decision

Replace the static `.claude/checkly.rules.md` with the official `checkly/checkly-cli@checkly` skill installed via `npx skills add`.

### Installation

The skill is installed project-locally (not globally) via:

```bash
npx skills add checkly/checkly-cli@checkly -y
```

This creates:
- `.agents/skills/checkly/` — the actual skill files (universal, works with multiple agents)
- `.claude/skills/checkly/` — symlink for Claude Code (on Windows, git commits both as regular file copies)

### File duplication note

On Windows, git resolves the symlink and commits identical files in both `.agents/` and `.claude/` directories. This is intentional — it ensures the skill works on all platforms and CI environments regardless of symlink support. Both copies update together when running `npx skills update`.

## Consequences

**Benefits:**
- Always up-to-date with latest Checkly CLI constructs and APIs
- Smaller context footprint — loads ~100 lines instead of ~663
- On-demand detail retrieval avoids wasting context on unused constructs
- Works across multiple AI agents (Claude Code, Cursor, Copilot, etc.)
- Managed by Checkly — no maintenance burden on the project

**Trade-offs:**
- Requires `npx checkly` to be available for on-demand lookups
- Skill updates need a manual `npx skills update` followed by a commit
- Two copies of skill files in git (`.agents/` and `.claude/`) due to Windows symlink handling
