# Icon

> A curated bounded set of 60 Phosphor Regular icons in semantic kebab-case names, drawn in currentColor and decorative by default unless a label makes one standalone icon meaningful.

**Import:** `import Icon from '../components/ui/Icon.astro';` (source: `src/components/ui/Icon.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| name | `IconName` | yes |
| size | `number` | no |
| label | `string` | no |

## Slots

- None.

## Variants

- curated 60-name bounded set across six groups (navigation, actions & controls, content & media, connection & account, status & feedback, data & commerce)
- single Phosphor Regular weight, currentColor, size default 20 (ladder 14/16/18/20/24 plus dense 12 in Badge/Table)
- decorative default aria-hidden or labelled standalone role=img via label

## States

- resting

## Events

- None.

## Tokens

- `ink`
- `muted`
- `accent-strong`
- `accent-ink`
- `status-warning-strong`
- `status-error-strong`

## Accessibility

- No label: aria-hidden="true" decorative icon; the adjacent visible text carries the meaning
- With label: standalone informative icon renders role=img with aria-label from label; never auto-derive a name from the icon name
- Icon-only controls put the accessible name on the owning control (Button ariaLabel, Menu triggerLabel) plus a Tooltip for sighted hover/focus and at least 44px targets where the icon is the sole target
- Colour is inherited currentColor through semantic tokens, so set ink/muted/accent-strong/status strong tokens on the parent, never a raw colour; non-text contrast 3:1+ (WCAG 1.4.11) is covered by the existing 48/48 AA pairs
- Never colour or icon alone for status/meaning: pair with a visible word; one consistent meaning per icon across pages (WCAG 3.2.4); single Regular weight only, no mixed weights or emoji

## Use for

- Leading icons inside Button and Badge beside visible text
- Navigation, actions, content, connection, status, and commerce glyphs paired with visible text
- A standalone informative icon with label rendered as role=img

## Avoid — use instead

- **Button** — An icon alone is not a control; wrap it in Button and give an ariaLabel when icon-only, with a Tooltip and a 44px target.
- **Badge** — Use Badge plus an Icon for a tag; a bare Icon carries no pill or label.
- **Visible text label** — Prefer visible text for primary navigation and primary actions; icon-only is for standardized/universal actions or dense toolbars, and never auto-label a decorative icon.
- **Mixed icon packs or weights** — Use only this curated Regular set in currentColor; do not mix packs, weights, emoji, or per-icon colours.

## Example

```astro
import Icon from '../components/ui/Icon.astro';
<Icon name="search" size={20} />
<Icon name="phone" label="Call us" />
```
