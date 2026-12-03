---
title: Button
status: draft
owner: community
update: December 3, 2026
---

<!-- Metadata Area -->

## Purpose

Buttons are the primary way users commit to an action. Prefer one clear primary button per view so hierarchy stays obvious.

**Use when:**

- The user starts or confirms an action (save, create, continue)
- You need a visible, focusable control with a verb label

**Don't use when:**

- The control only navigates to another page with no side effect — prefer a text link
- You need a binary on/off control — prefer a toggle or checkbox
- Multiple actions sit in a dense toolbar — prefer icon-only buttons with accessible names, or a menu

## Anatomy

| Part | Description |
|------|-------------|
| Container | Hit target; holds padding, background, and radius (no border stroke) |
| Label | Visible text that names the action (required unless loading or icon-only) |
| Leading icon (optional) | Icon before the label; decorative or reinforces the action |
| Trailing icon (optional) | Icon after the label (e.g. chevron for “open”) |
| Spinner (loading) | Replaces label/icons while the action is in progress |

## Variants

### Appearance

| Variant | Use |
|---------|-----|
| Primary | The single most important action on the screen |
| Ghost | Low-emphasis actions in toolbars or dense UI (no fill by default) |
| Danger | Destructive actions (delete, remove) — pair with a confirmation pattern when irreversible |

### Size

| Size | Height | Use |
|------|--------|-----|
| Small | `spacing.lg` (32) | Compact toolbars, tables, dense forms |
| Medium | 40 | Default for most product UI |

Do not invent ad-hoc sizes. Stick to these two so Figma variants and code props stay in sync.

## States

| State | Behavior |
|-------|----------|
| Idle (Default) | Resting appearance; interactive |
| Hover | Stronger surface feedback; pointer cursor |
| Active (pressed) | Brief pressed appearance while the pointer is down |
| Focus | Double ring: 1px `color.bg.surface.canvas` + 3px `color.outline` |
| Disabled | Non-interactive; appearance-specific muted fill and label |
| Loading | Shows spinner, keeps accessible name, sets `aria-busy`, blocks activation |

Hover and focus are **interaction** states. In Figma they appear in the published variant matrix as `State=Hover` / `State=Focus` / `State=Active` / `State=Disabled` alongside Idle.

## Content

Follow [writing-guidelines](../vision/writing-guidelines).

- **Label:** Verb + object when helpful — “Create project”, not “Submit”
- **Length:** Aim for 1–3 words; avoid wrapping
- **Danger:** Name the object when possible — “Delete project”, not “Delete”
- **Loading:** Keep the same accessible name as the resting label (e.g. still “Save changes”) so screen readers do not hear a mystery control
- **Icon-only:** Always provide an accessible name via `label` / `aria-label` (e.g. “Go back”). Icons alone are not enough.

Example:

> [← Back] ← Ghost, medium, leading icon  
> [Continue →] ← Primary, medium, trailing icon  
> [→] ← Primary, icon-only, accessible name “Go forward”

## Accessibility

- **Keyboard:** Focusable in tab order. Activate with **Enter** or **Space**.
- **Focus:** Always show a visible focus indicator. Do not remove outlines without a token-backed replacement.
- **Role:** Native `<button>` (or `role="button"` only when native is impossible). Use `type="button"` unless it submits a form (`type="submit"`).
- **Name:** Accessible name must match or reasonably include the visible label. Icon-only buttons need `aria-label`.
- **Disabled:** Prefer `disabled` on native buttons. If the control stays focusable, use `aria-disabled="true"` and ignore activation.
- **Loading:** Set `aria-busy="true"` while loading; announce completion via the resulting UI change (toast, navigation) rather than only a visual spinner.
- **Contrast:** Label and icons must meet WCAG 2.1 AA against the button background in every appearance × state you ship.
- **Target size:** Aim for at least **44×44 CSS px** hit area (padding can enlarge a visually smaller control).
- **Motion:** Spinner and hover transitions honor `prefers-reduced-motion` — see `tokens/semantic/motion.semantic.json` and `tokens/composite/transition.composite.json`.

## Tokens (when available)

Use **semantic** token names (and composites) — never hardcode hex or px in specs or Figma fills.

| Role | Token names |
|------|-------------|
| Primary fill | `color.bg.action.base.idle.default`, hover `color.bg.action.base.hover.default`, active `color.bg.action.base.active.default`, disabled `color.bg.action.base.disabled.default` |
| Ghost hover / active fill | `color.bg.action.base.hover.subtle`, `color.bg.action.base.active.subtle` (idle/disabled: transparent) |
| Danger fill | `color.bg.action.error.idle.default`, hover / active / disabled counterparts |
| Label on primary | `color.text.action.base.idle.inverse` (hover/active inverse; disabled inverse) |
| Label on ghost | `color.text.action.base.idle.default` (hover/active default; disabled default) |
| Label on danger | `color.text.action.error.idle.default` (hover/active/disabled counterparts) |
| Focus ring | 1px `color.bg.surface.canvas` + 3px `color.outline` |
| Padding | Small: `spacing.2xs` × `spacing.xs`; Medium: `spacing.xs` all sides |
| Gap (icon ↔ label) | `spacing.2xs` |
| Corner radius | `radius.md` |
| Label typography | `text.size.sm` + `text.weight.semibold` + `text.face.base` + `text.leading.sm` (`typo.label`) |
| Icon size | Small 16px, Medium 20px |
| Hover / press motion | `transition.fast` |

**Figma Variables:** bind fills, padding, gap, and radius to the **Semantic** collection (aliases into **Core**). Do not paste raw Core hex into the component. Values: [`tokens/`](../../../tokens/).

## Figma mapping

Use this section when building or syncing the Button in Figma so the library matches this doc and stays under the ~30-variant cap.

### Component properties (not variants)

| Property | Figma type | Maps to |
|----------|------------|---------|
| `Label` | TEXT | Visible label layer (also accessible name for icon-only) |
| `Show label` | BOOLEAN | When false + leading icon → icon-only button |
| `Has leading icon` | BOOLEAN | Show/hide leading slot (`icon-arrow-left` from `public/svg`) |
| `Has trailing icon` | BOOLEAN | Show/hide trailing slot (`icon-arrow-right` from `public/svg`) |
| `Loading` | BOOLEAN | When true: show spinner, hide label/icons, treat as non-interactive in prototypes |

Swap the leading/trailing instance manually when a different icon is needed — do **not** add a variant per icon.

### Variant naming (Figma)

Use comma-separated property pairs Figma expects, for example:

```text
Appearance=Primary, Size=Medium, State=Idle
Appearance=Danger, Size=Small, State=Disabled
Appearance=Ghost, Size=Medium, State=Focus
```

Published matrix: **Appearance** × **Size** × **State** = Primary | Ghost | Danger × Small | Medium × Idle | Hover | Active | Focus | Disabled (30 variants).

## Related components

- …

## Open questions

Log unresolved items in [decisions-backlog](../../../docs/governance/decisions-backlog.md).

- …
