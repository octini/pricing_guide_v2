# Figure

> A semantic figure with a quiet hairline frame and reserved space: required src, alt, width, and height, optional ratio and fit, and a caption with optional credit below the frame.

**Import:** `import Figure from '../components/ui/Figure.astro';` (source: `src/components/ui/Figure.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| src | `string` | yes |
| alt | `string` | yes |
| width | `number` | yes |
| height | `number` | yes |
| ratio | `'16x9' \| '2x1' \| '3x2' \| '4x3' \| '1x1'` | no |
| fit | `'cover' \| 'contain'` | no |
| caption | `string` | no |
| credit | `string` | no |
| loading | `'lazy' \| 'eager'` | no |
| decoding | `'async' \| 'sync'` | no |
| sizes | `string` | no |
| srcset | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- ratio 16x9/2x1/3x2/4x3/1x1 (unset: natural proportions from width and height)
- fit cover (default) / contain
- caption and credit below the frame
- loading eager opt-in for above-the-fold heroes (lazy default)

## States

- resting
- loading (lazy/async by default)

## Events

- None.

## Tokens

- `border`
- `paper-raised`
- `muted`
- `radius-card`
- `type-caption-size`
- `type-caption-leading`
- `type-caption-tracking`

## Accessibility

- Semantic figure/figcaption; alt is required and deliberate (alt="" only for a decorative picture) and a caption is not a replacement for alt text
- Width and height, plus an optional ratio class, reserve space before the image loads so layout does not jump
- Fit cover (object-fit: cover) crops photos to the frame; fit contain keeps diagrams whole; caption and credit sit below the frame, credit prefixed Photo:
- Loading lazy with decoding async by default; loading="eager" only for an above-the-fold hero; srcset and sizes follow docs/imagery.md
- Quiet hairline frame (1px border, radius-card, no shadow) in both voices; no JavaScript and no transitions

## Use for

- Photographs, screenshots, and diagrams that supplement the writing with a caption and credit
- Above-the-fold hero images with loading=eager and a reserved ratio

## Avoid — use instead

- **Raw img in prose** — Use Figure (or the .ds-figure/.ds-media classes) so width, height, ratio, frame, and caption stay consistent; prose figures keep their existing styles.
- **Card** — A figure frame is a hairline picture frame with no shadow or overlay; use Card to group content, never to frame a picture.

## Example

```astro
import Figure from '../components/ui/Figure.astro';
<Figure src="/images/workshop.jpg" alt="Bicycle wheel mounted in a truing stand" width={1200} height={800} ratio="3x2" caption="A wheel mounted in the truing stand before final adjustment." credit="Alder & Ash workshop" />
<Figure src="/images/steps.png" alt="Three steps from draft to publish" width={1200} height={900} ratio="4x3" fit="contain" />
```
