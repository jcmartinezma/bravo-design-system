---
title: Agentic Workflow
status: draft
owner: community
update: November 30, 2026
---

# Agentic Workflow

How AI agents should use this repository when helping build or extend a design system.

## Before generating UI or copy

1. Read [AGENTS.md](../../AGENTS.md) at the repo root.
2. Apply rules in `.cursor/rules/`.
3. Follow the read order below for domain context.

## Read order

When answering design system questions or implementing UI, consult docs in this order:

1. **Governance** — [contribution-model](../governance/contribution-model.md), [quality-bar](../governance/quality-bar.md), [decisions-backlog](../governance/decisions-backlog.md)
2. **Vision** — [design-principles](design-principles.md), [voice-and-tone](voice-and-tone.md), [writing-guidelines](writing-guidelines.md)
3. **Tokens** — `tokens/core/`, `semantic/`, and `composite/` (DTCG JSON); Storybook under `src/stories/`
4. **Guidelines** — check `docs/guidelines/` for existing compositions
5. **Components** — check `src/components/` for individual element specs

Dependencies flow **downward**: tokens support components; components support guidelines. Do not invent token names that contradict existing JSON.

## When information is missing

If a guideline, token, component spec, or pattern does not exist:

1. **Do not silently guess** or hardcode values that contradict principles.
2. **Tell the user** what is missing and the impact.
3. **Ask the user** to add an entry to [decisions-backlog](../governance/decisions-backlog.md) with: date, category, description, severity, and suggested action.

## When adding documentation

- Copy from [src/components/_template/](../../src/components/_template/) or [guidelines/_template.md](../guidelines/_template.md).
- Update [docs/README](../README.md) with links to new files.
- Cross-link related vision docs.

## Layering reminder

```
vision → tokens → components → guidelines
         (why)    (values)     (pieces)     (compositions)
```

Governance wraps all layers and defines how changes are proposed and reviewed.

## Related docs

- [Design principles](design-principles.md)
- [Decisions backlog](../governance/decisions-backlog.md)
