# Tooltip

> Brief plain-text help revealed on hover or focus of one real interactive trigger, described via aria-describedby with no extra tab stop.

**Import:** `import Tooltip from '../components/ui/Tooltip.astro';` (source: `src/components/ui/Tooltip.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| text | `string` | yes |
| position | `'top' \| 'bottom'` | no |

## Slots

- `default (one real interactive trigger)`

## Variants

- position top (default)
- position bottom

## States

- hidden
- revealed on hover/focus-within
- dismissed with Escape

## Events

- None.

## Tokens

- `ink`
- `paper`
- `radius-sm`

## Accessibility

- Wrap exactly one real interactive trigger (Button, link, or icon button with its own accessible name); the wrapper is non-focusable
- Script merges the bubble id into the trigger's aria-describedby, preserving existing ids
- Plain-text bubble only (role=tooltip), never focusable or interactive; wraps at a maximum of 18rem and is hoverable via a bridge
- Escape dismisses without moving focus; dismissed state clears on focus, blur, or pointer leave; instant under reduced motion

## Use for

- A short hint on a control whose label is not self-evident
- Supplementary help that is not needed to complete the task

## Avoid — use instead

- **Input** — Essential instructions belong in a label or help text, not a tooltip on static text.
- **Modal** — Rich or interactive hover content needs a dialog/disclosure pattern, not a Tooltip bubble.

## Example

```astro
import Tooltip from '../components/ui/Tooltip.astro';
import Button from '../components/ui/Button.astro';
<Tooltip text="Copies a shareable link to your clipboard"><Button variant="outline">Copy share link</Button></Tooltip>
```
