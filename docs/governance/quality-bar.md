---
title: Quality Bar
status: draft
owner: community
update: November 30, 2026
---

# Quality Bar

Definition of done for documentation, guidelines, and components.

## All documentation

- [ ] Frontmatter includes `title`, `status`, `owner` and `update`
- [ ] Written in plain language; terms explained for beginners
- [ ] Cross-links to related docs where helpful
- [ ] Listed in [docs/README](../README.md) if new file
- [ ] No hardcoded design values without token names (when tokens exist)

## Component specs

- [ ] Copied from **src/components/_template/** (`metadata.json` + `spec.md`)
- [ ] Purpose, anatomy, variants, and states defined
- [ ] **Accessibility** section complete (keyboard, ARIA, focus, contrast)
- [ ] Content guidelines reference [writing-guidelines](../vision/writing-guidelines.md)

## Guideline docs

- [ ] Copied from **guidelines/_template.md**
- [ ] Problem and solution stated clearly
- [ ] Lists which components compose the guideline
- [ ] Responsive and empty/error states considered
- [ ] **Accessibility** section covers flow and announcements

## Review checklist (maintainers)

- [ ] Aligns with [design-principles](../vision/design-principles.md)
- [ ] No duplicate guidance elsewhere (or cross-linked if intentional)
- [ ] Open questions captured in [decisions-backlog](decisions-backlog.md)

## Related docs

- [Contribution model](contribution-model.md)
- [Tokens](../../tokens/)
