---
title: Text input
status: draft
owner: community
update: December 3, 2026
---

## Purpose

Text input collects a single line of text. It pairs a label, field, and optional helper or error message.

**Use when:**

- The user enters short free-form text (name, email, search query)
- You need a labelled control with optional guidance or validation copy

**Don't use when:**

- The value is a long paragraph — use a textarea
- The user picks from a fixed set — use select, radio, or checkbox
- The control only starts an action — use a Button

## Anatomy

| Part | Description |
|------|-------------|
| Label | Names the field (visible by default) |
| Field | Rounded container with border, optional leading icon, and the editable value |
| Leading icon (optional) | Reinforces the field purpose (e.g. search) |
| Helper / error text | Guidance under the field; turns into error copy in the error state |

## Variants

### Size

| Size | Field height | Use |
|------|--------------|-----|
| Small | 32 (`spacing.lg`) | Dense forms and toolbars |
| Medium | 40 | Default forms aligned with Button medium |

## States

| State | Behavior |
|-------|----------|
| Default | Idle border and fill |
| Hover | Stronger border; hover fill |
| Focus | Focus border (`color.border.input.base.focus.default`), thicker stroke |
| Error | Error border; helper uses error text color |
| Disabled | Non-interactive; muted label, field, icon, and helper |

## Content

Follow [writing-guidelines](../../../docs/vision/writing-guidelines.md).

- **Label:** Noun that names the data — “Email”, “Project name”
- **Placeholder:** Hint for format, not a substitute for the label
- **Helper:** Short guidance shown before validation fails
- **Error:** Specific and actionable — “Enter a valid email”, not “Invalid”

## Accessibility

- Associate the visible label with the control via `htmlFor` / `id`
- When the label is hidden, provide an accessible name (`aria-label` or visually hidden label)
- Set `aria-invalid="true"` in the error state
- Point `aria-describedby` at helper/error text
- Disabled uses native `disabled` on the input
- Do not rely on color alone for errors — keep the helper message
- Meet WCAG 2.1 AA contrast for label, value, placeholder, and helper in every state

## Tokens

| Role | Token names |
|------|-------------|
| Field fill | `color.bg.input.base.idle.default`, hover `color.bg.input.base.hover.default`, disabled `color.bg.input.base.disabled.default` |
| Field border | `color.border.input.base.idle.default`, hover / focus / disabled counterparts |
| Error border | `color.border.input.error.idle.default` (hover/focus counterparts when interactive) |
| Label / value | `color.text.input.base.idle.default` |
| Placeholder / helper | `color.text.input.base.idle.subtle` |
| Error helper | `color.text.feedback.error.idle.default` |
| Disabled text / icon | `color.text.input.base.disabled.default`, `color.icon.input.base.disabled.default` |
| Leading icon | `color.icon.input.base.idle.subtle` |
| Radius | `radius.md` |
| Field padding | Left `spacing.xs`, right `spacing.sm`, gap `spacing.xs` |
| Stack gap | `spacing.2xs` |
| Label typography | `typo.label` (`text.size.sm` + `text.weight.semibold`) |
| Value typography | `typo.body-small` (`text.size.sm` + `text.weight.normal`) |
| Helper typography | `typo.caption` (`text.size.xs` + `text.weight.medium`) |

## Figma mapping

Published matrix: **Size** × **State** = Small | Medium × Default | Hover | Focus | Error | Disabled (10 variants).

### Variant naming

```text
Size=Small, State=Default
Size=Medium, State=Error
```

### Component properties

| Property | Figma type | Maps to |
|----------|------------|---------|
| `Label` | TEXT | Visible label |
| `Show label` | BOOLEAN | Hide/show label |
| `Placeholder` | TEXT | Placeholder |
| `Show placeholder` | BOOLEAN | Figma-only; code uses native placeholder |
| `Value` | TEXT | Input value |
| `Show value` | BOOLEAN | Figma-only preview of filled value |
| `Helper` | TEXT | Helper / error text |
| `Show helper` | BOOLEAN | Omit `helperText` in code to hide |
| `Icon` | INSTANCE_SWAP | `leadingIcon` |
| `Show icon` | BOOLEAN | Omit `leadingIcon` to hide |

## Related components

- Button — actions next to the field
- Badge — status, not editable text

## Open questions

Log unresolved items in [docs/governance/decisions-backlog.md](../../../docs/governance/decisions-backlog.md).

- …
