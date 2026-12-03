---
title: Badge
status: draft
owner: community
update: December 3, 2026
---

## Purpose

Badges label status, category, or metadata in a compact form. They are not interactive controls.

**Use when:**

- You need a short status or category next to a title, table row, or card
- The meaning is one of a fixed set (info, success, warning, danger, neutral)

**Don't use when:**

- The control starts an action — use a Button
- The content is a long sentence — use body text or a banner
- The user must toggle or filter a value — use a chip

## Anatomy

| Part | Description |
|------|-------------|
| Container | Compact surface with padding, radius, and optional tone border |
| Label | Short status or category text (required) |

## Variants

### Tone

| Tone | Use |
|------|-----|
| Neutral | Default metadata without semantic weight |
| Info | Informational or in-progress context |
| Success | Completed or positive outcome |
| Warning | Caution that needs attention |
| Danger | Error, failure, or destructive context |

### Size

| Size | Height | Use |
|------|--------|-----|
| Small | 20 | Tables and dense lists |
| Medium | 24 | Default next to titles and summaries |

## States

Badges are non-interactive. There is no hover, focus, disabled, or loading state. Color comes from **tone** only.

## Content

- Prefer 1–2 words: “Complete”, “Failed”, “Beta”
- Do not wrap; keep labels short
- Status language should match product voice

## Accessibility

- Badge text must meet WCAG 2.1 AA contrast against its fill for every tone
- Do not rely on color alone — the label carries the meaning
- If the badge is the only status indicator for a control, ensure surrounding copy or `aria` on the parent conveys the same meaning
- Not focusable; do not put click handlers on the badge

## Tokens

| Role | Token names |
|------|-------------|
| Neutral fill / label | `color.bg.feedback.base.idle.default`, `color.text.feedback.base.idle.default` (no border) |
| Info fill / label / border | `color.bg.feedback.info.idle.default`, `color.text.feedback.info.idle.default`, `color.border.feedback.info.idle.default` |
| Success fill / label / border | `color.bg.feedback.success.idle.default`, `color.text.feedback.success.idle.default`, `color.border.feedback.success.idle.default` |
| Warning fill / label / border | `color.bg.feedback.warning.idle.default`, `color.text.feedback.warning.idle.default`, `color.border.feedback.warning.idle.default` |
| Danger fill / label / border | `color.bg.feedback.error.idle.default`, `color.text.feedback.error.idle.default`, `color.border.feedback.error.idle.default` |
| Padding | Small `spacing.2xs`, Medium `spacing.xs` (horizontal only) |
| Corner radius | `radius.sm` |
| Typography | `text.size.sm` + `text.weight.semibold` + `text.face.base` + `text.leading.sm` (`typo.label`) |
| Border width | `border.width.sm` |

## Figma mapping

Published matrix: **Tone** × **Size** = Neutral | Info | Success | Warning | Danger × Small | Medium (10 variants).

### Variant naming

```text
Tone=Neutral, Size=Medium
Tone=Danger, Size=Small
```

### Component properties

| Property | Figma type | Maps to |
|----------|------------|---------|
| `Label` | TEXT | Visible label layer |

## Related components

- Button — for actions, not status

## Open questions

Log unresolved items in [decisions-backlog](../../../docs/governance/decisions-backlog.md).
