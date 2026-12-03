---
title: Switch
status: draft
owner: community
update: December 3, 2026
---

## Purpose

Switch turns a single setting on or off with immediate effect.

**Use when:**

- The change applies right away (notifications, dark mode, feature flag)
- The binary choice is a setting, not an item in a list to submit later

**Don't use when:**

- The user selects one or more options to submit in a form — use Checkbox or Radio
- The control starts a one-shot action — use a Button

## Anatomy

| Part | Description |
|------|-------------|
| Track | 40×20 surface; fill and border show Off vs On |
| Thumb | 12×12 indicator that sits at the start (Off) or end (On) |
| Label | Optional text to the right of the track |

## Variants

### Value

| Value | Use |
|-------|-----|
| Off | Setting is inactive |
| On | Setting is active |

## States

| State | Behavior |
|-------|----------|
| Default | Idle track and thumb |
| Hover | Stronger track border/fill |
| Focus | Double ring: 1px `color.bg.surface.canvas` + 3px `color.outline` |
| Disabled | Non-interactive; muted track, thumb, and label |

## Content

Follow [writing-guidelines](../../../docs/vision/writing-guidelines.md).

- Prefer the setting name, not “On/Off”: “Email notifications”
- Keep labels short; avoid wrapping

## Accessibility

- Native control with `role="switch"` and `aria-checked` from checked state
- Activate with **Space**
- Visible focus on the track via `:focus-visible`
- Associate label with the control
- When the label is hidden, provide `aria-label`
- Thumb position and track fill together convey state — not colour alone
- Meet WCAG 2.1 AA for track, thumb, and label in every value × state

## Tokens

| Role | Token names |
|------|-------------|
| Off track fill | `color.bg.input.base.idle.default`, hover `color.bg.input.base.hover.default` |
| Off track border | `color.border.input.base.idle.default`, hover `color.border.input.base.hover.default` |
| Off thumb | `color.bg.input.base.idle.strong` |
| On track fill | `color.bg.action.base.idle.default`, hover `color.bg.action.base.hover.default` |
| On track border | `color.border.action.base.idle.default`, hover `color.border.action.base.hover.default` |
| On thumb | `color.bg.input.base.idle.subtle` |
| Off disabled track | `color.bg.input.base.disabled.default`, `color.border.input.base.disabled.default` |
| On disabled track | `color.bg.neutral.base.disabled.default`, `color.border.neutral.base.disabled.default` |
| Disabled thumb (off / on) | `color.bg.input.base.idle.subtle` / `color.bg.input.base.disabled.default` |
| Label | `color.text.surface.default`; disabled `color.text.neutral.base.disabled.default` |
| Focus ring | 1px `color.bg.surface.canvas` + 3px `color.outline` |
| Track radius | `radius.md` |
| Thumb radius | `radius.sm` |
| Track padding | `spacing.2xs` |
| Gap (track ↔ label) | `spacing.xs` |
| Label typography | `typo.body` (`text.size.md` + `text.weight.normal`) |

## Figma mapping

Published matrix: **Value** × **State** = Off | On × Default | Hover | Focus | Disabled (8 variants).

### Variant naming

```text
Value=Off, State=Default
Value=On, State=Focus
```

### Component properties

| Property | Figma type | Maps to |
|----------|------------|---------|
| `Label` | TEXT | Visible label |
| `Show label` | BOOLEAN | Hide/show label |

## Related components

- Checkbox — form selections, including indeterminate
- Button — discrete actions

## Open questions

Log unresolved items in [docs/governance/decisions-backlog.md](../../../docs/governance/decisions-backlog.md).

- …
