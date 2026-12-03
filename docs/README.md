---
title: Documentation
status: draft
owner: community
update: November 30, 2026
---

# Documentation

Human-facing map of this design-system starter. AI agents should start at root [AGENTS.md](../AGENTS.md).

## Suggested reading path

1. [Get started](../README.md) — clone, tokens, Storybook, and install-as-dependency.
2. Vision — principles, voice, writing, agent workflow
3. Tokens — values under [`tokens/`](../tokens/)
4. Components and guidelines — specs and examples
5. Governance — how *your* system evolves

## Live resources

| Resource | Link |
|----------|------|
| Storybook | [bravo.jcmartinez.net](https://bravo.jcmartinez.net/) |
| Figma | [Bravo Demo](https://www.figma.com/design/ArGL69PcOZxU1vSAjdXz5b/Bravo-Demo?node-id=295-1715) |

## Vision

| Doc | Purpose |
|-----|---------|
| [Design principles](vision/design-principles.md) | Core principles with do/don't examples |
| [Agentic workflow](vision/agentic-workflow.md) | How agents should read and extend the system |
| [Voice and tone](vision/voice-and-tone.md) | Brand personality and tone by context |
| [Writing guidelines](vision/writing-guidelines.md) | UI copy rules for labels, errors, empty states |

## Tokens

Token **values** live under [`tokens/`](../tokens/) (`core/`, `semantic/`, `composite/`, `theme/`). Browse them in Storybook foundations. After JSON changes, run `npm run tokens:build`.

## Components

Single reusable UI elements. Specs are co-located with React code under [`src/components/`](../src/components/). Copy [`_template/`](../src/components/_template/) (`metadata.json` + `spec.md`) to add a new spec.

| Doc | Purpose |
|-----|---------|
| [Button](../src/components/Button/spec.md) | Multi-variant button with Figma mapping |
| [Badge](../src/components/Badge/spec.md) | Status / category label |
| [Text input](../src/components/TextInput/spec.md) | Labelled single-line field with helper / error |
| [Checkbox](../src/components/Checkbox/spec.md) | Binary or mixed selection with optional label |
| [Switch](../src/components/Switch/spec.md) | Immediate on/off setting with optional label |

**Component vs guideline:** a **component** is one element (Button, Badge). A **guideline** (pattern) combines components to solve a user scenario (empty state, form layout).

## Guidelines

| Doc | Purpose |
|-----|---------|
| [_template.md](guidelines/_template.md) | Template for new guidelines |
| [Empty state (example)](guidelines/example-empty-state.md) | Filled example pattern |

## Governance

| Doc | Purpose |
|-----|---------|
| [Contribution model](governance/contribution-model.md) | Who contributes and how |
| [Versioning](governance/versioning.md) | How **your** docs and tokens version |
| [Quality bar](governance/quality-bar.md) | Definition of done for specs |
| [Decisions backlog](governance/decisions-backlog.md) | Open gaps and deferred decisions |

## When you add or rename docs

1. Update **this file** with links.
2. Follow [quality-bar](governance/quality-bar.md).
