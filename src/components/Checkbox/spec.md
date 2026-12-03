---
title: Checkbox
status: draft
owner: community
update: December 3, 2026
---

## Purpose

Checkbox lets the user select one option independently, or represent a mixed parent selection.

**Use when:**

- The user can turn a single option on or off
- A parent control reflects a mix of selected children (indeterminate)

**Don't use when:**

- Exactly one option from a set must be chosen — use Radio
- The control starts an immediate action — use a Button or Switch for on/off settings without a form submit

## Anatomy

| Part | Description |
|------|-------------|
| Box | 20×20 control surface with border and radius |
| Icon | Check (checked) or minus (indeterminate); hidden when unchecked |
| Label | Optional text to the right of the box |

## Variants

### Value

| Value | Use |
|-------|-----|
| Unchecked | Not selected |
| Checked | Selected |
| Indeterminate | Mixed / partial selection (parent of mixed children) |

## States

| State | Behavior |
|-------|----------|
| Default | Idle box and label |
| Hover | Stronger border; checked/indeterminate use action hover fill |
| Focus | Double ring: 1px `color.bg.surface.canvas` + 3px `color.outline` |
| Disabled | Non-interactive; muted input fill/border, label, and icon |

## Content

Follow [writing-guidelines](../../../docs/vision/writing-guidelines.md).

- Prefer a short noun or verb phrase: “Email me updates”, “Select all”
- Do not wrap the label when possible

## Accessibility

- Native `<input type="checkbox">` for keyboard and screen readers
- Activate with **Space**
- Visible focus on the box via `:focus-visible`
- Associate label with the control (`<label htmlFor>` / wrapping label)
- When the label is hidden, provide `aria-label`
- Indeterminate is exposed via the native `indeterminate` IDL attribute (not a third `checked` value)
- Meet WCAG 2.1 AA contrast for box, icon, and label in every value × state

## Tokens

| Role | Token names |
|------|-------------|
| Unchecked fill | `color.bg.input.base.idle.default`, hover `color.bg.input.base.hover.default` |
| Unchecked border | `color.border.input.base.idle.default`, hover `color.border.input.base.hover.default` |
| Checked / indeterminate fill | `color.bg.action.base.idle.default`, hover `color.bg.action.base.hover.default` |
| Checked / indeterminate border | `color.border.action.base.idle.default`, hover `color.border.action.base.hover.default` |
| Icon (selected) | `color.icon.action.base.idle.inverse` (hover inverse) |
| Disabled box | `color.bg.input.base.disabled.default`, `color.border.input.base.disabled.default` |
| Disabled icon | `color.icon.neutral.base.disabled.default` |
| Label | `color.text.surface.default`; disabled `color.text.neutral.base.disabled.default` |
| Focus ring | 1px `color.bg.surface.canvas` + 3px `color.outline` |
| Radius | `radius.sm` |
| Gap (box ↔ label) | `spacing.xs` |
| Label typography | `typo.body-small` (`text.size.sm` + `text.weight.normal`) |

## Figma mapping

Published matrix: **Value** × **State** = Unchecked | Checked | Indeterminate × Default | Hover | Focus | Disabled (12 variants).

### Variant naming

```text
Value=Unchecked, State=Default
Value=Checked, State=Focus
Value=Indeterminate, State=Disabled
```

### Component properties

| Property | Figma type | Maps to |
|----------|------------|---------|
| `Label` | TEXT | Visible label |
| `Show label` | BOOLEAN | Hide/show label |

## Related components

- Text input — free-form text
- Button — actions, not selection

## Open questions

Log unresolved items in [docs/governance/decisions-backlog.md](../../../docs/governance/decisions-backlog.md).

- …
