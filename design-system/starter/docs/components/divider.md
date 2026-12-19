# Divider

> One quiet 1px hairline that structures composition between blocks, horizontal as a native hr or vertical as a separator stretched by its flex or grid parent.

**Import:** `import Divider from '../components/ui/Divider.astro';` (source: `src/components/ui/Divider.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| orientation | `'horizontal' \| 'vertical'` | no |
| decorative | `boolean` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- horizontal (default)
- vertical
- decorative opt-in

## States

- resting

## Events

- None.

## Tokens

- `border`

## Accessibility

- Horizontal renders the native <hr> separator; vertical renders role=separator with aria-orientation=vertical and stretches to its parent height
- Decorative takes aria-hidden=true and leaves the accessibility tree, for when headings and layout already group the content
- Hairline in var(--border) in both voices with no label, thickness, or margin baked in: layout supplies equal spacing, and grouping never relies on the line alone
- A divider structures composition between blocks; a border builds objects such as cards and inputs

## Use for

- Separating finished blocks or sections with equal layout spacing
- Vertical separation between metadata items in a flex or grid row

## Avoid — use instead

- **Card border** — A border builds an object such as a card or input; use Divider only to structure composition between blocks.
- **Repeated list item borders** — Do not place a divider between every list item, at the start or end of a block, or two rules in a row; proximity and headings carry list grouping.

## Example

```astro
import Divider from '../components/ui/Divider.astro';
<Divider />
<Divider orientation="vertical" />
<Divider decorative />
```
