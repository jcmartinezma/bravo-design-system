---
title: Versioning
status: draft
owner: community
update: November 30, 2026
---

# Versioning

How documentation, tokens, and components are versioned.

## Documentation

This starter uses **semantic intent** for doc changes:

| Change | Version bump | Example |
|--------|--------------|---------|
| Typo, clarify without changing meaning | Patch | Fix link in a vision doc |
| New guideline or component section | Minor | Add form-validation guideline |
| Restructure folders or rename files | Major | Move guidelines into a new tree |

Tag releases in git when you publish meaningful snapshots of your fork (optional for early adopters).

## Tokens

Token files live under `tokens/` (`core/`, `semantic/`, `composite/`, `theme/`).

- **Patch** — Value tweak that preserves token names (e.g. slightly adjust primary hue).
- **Minor** — New tokens, new theme variants, backward compatible.
- **Major** — Rename or remove tokens; requires migration notes in PR and docs.

Document breaking token changes in `docs/governance/` and note affected consumers.

## Components

When code ships:

- Follow semver for package releases if published to npm or similar.
- Pair code releases with updated component specs in `src/components/`.

## Changelog

Maintain a `CHANGELOG.md` at the repo root when you begin tagging releases. Until then, use git history and [decisions-backlog](decisions-backlog.md) for notable decisions.

## Related docs

- [Tokens](../../tokens/)
- [Contribution model](contribution-model.md)
