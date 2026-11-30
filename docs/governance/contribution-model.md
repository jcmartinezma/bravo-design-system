---
title: Contribution Model
status: draft
owner: community
update: November 30, 2026
---

# Contribution Model

How humans and agents propose changes to this design system.

## Who can contribute

Anyone using this starter is encouraged to adapt it for their team. For the public template:

- **Contributors** — Propose doc updates, new guidelines, token improvements via pull requests.
- **Maintainers** — Review PRs, triage [decisions-backlog](decisions-backlog.md), align releases with [versioning](versioning.md).

## Contribution flow

1. **Check existing docs** — Avoid duplicating guidance in `docs/vision/`, `docs/guidelines/`, or `src/components/`.
2. **Open an issue or PR** — Describe the change and which layer it affects.
3. **Follow templates** — Copy `src/components/_template/` for components, or `docs/guidelines/_template.md` for guidelines.
4. **Update navigation** — Add links in [docs/README](../README.md).
5. **Review against [quality-bar](quality-bar.md)** — Self-check before requesting review.

## Agent-assisted contributions

When an AI agent drafts documentation:

- The **human owner** approves all merges.
- Agents must flag gaps in [decisions-backlog](decisions-backlog.md) instead of inventing conflicting rules.
- Agents should not commit secrets, proprietary brand assets, or client-specific data to the public starter.

## Scope of changes

| Change type | Typical path |
|-------------|--------------|
| Fix typo / clarify wording | Direct PR |
| New guideline doc | PR + update docs/README.md |
| New component spec / code | PR under `src/components/` + docs/README.md |
| Breaking rename | Issue first; follow versioning |

## Related docs

- [CONTRIBUTING.md](../../CONTRIBUTING.md)
- [Quality bar](quality-bar.md)
- [Decisions backlog](decisions-backlog.md)
