# ThemeToggle

> A three-state theme preference control (System, Light, Dark) that persists explicit choices and keeps the page's theme, color-scheme meta, and token classes in sync without flashing.

**Import:** `import ThemeToggle from '../components/ui/ThemeToggle.astro';` (source: `src/components/ui/ThemeToggle.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- three-state segmented control: System (default), Light, Dark
- quiet hairline fixed control in both voices

## States

- system active follows OS preference
- light active
- dark active
- focus-visible
- cross-tab/storage sync

## Events

- ds:theme-change (bubbling CustomEvent with detail { mode, theme })

## Tokens

- `paper-raised`
- `paper`
- `ink`
- `muted`
- `border`
- `accent-soft`
- `accent-strong`
- `radius-pill`

## Accessibility

- Root is role=group with aria-label Theme; three native buttons System/Light/Dark with visible labels and aria-pressed for active mode; never role=switch for three states
- Selected state is not color alone: accent-soft background, accent-strong bold text, and aria-pressed
- 2.75rem (44px) option targets with 2px accent-strong focus-visible rings; no transitions/animations
- System (default) follows prefers-color-scheme and listens for OS changes; Light/Dark persist in localStorage key ds-theme; choosing System removes the key; storage errors are caught; Meta color-scheme and html.dark/data-theme-mode stay in sync; Base pre-paint inline script prevents FOUC; light fallback without JS

## Use for

- Optional site theme override when both light and dark themes are supported
- Header actions (when space allows), settings, footer, or lab demos

## Avoid — use instead

- **Native select** — Use a native select in a longer settings form, or ThemeToggle for a compact three-state control.
- **Two-state icon button** — A binary sun/moon button cannot express System default or let users return to following the OS preference.

## Example

```astro
import ThemeToggle from '../components/ui/ThemeToggle.astro';
<ThemeToggle />
```
