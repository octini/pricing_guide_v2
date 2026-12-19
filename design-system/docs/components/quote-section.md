# QuoteSection

> A single editorial pull quote in a semantic figure with an eyebrow label and a name/role/org caption at the narrow measure — no carousel, avatars, or decorative glyphs.

**Import:** `import QuoteSection from '../sections/QuoteSection.astro';` (source: `src/sections/QuoteSection.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| quote | `string` | yes |
| name | `string` | yes |
| role | `string` | no |
| org | `string` | no |

## Slots

- None.

## Variants

- single quote only
- optional label, role, and org

## States

- resting

## Events

- None.

## Tokens

- `paper`
- `ink`
- `muted`
- `layout-section`
- `measure-prose`

## Accessibility

- Landmark section labelled "Quote"; the quotation is a real blockquote and the attribution a figcaption
- The name renders strong in ink while role/org stay muted but full-contrast body text
- Use only real, attributable quotes; a placeholder quote teaches readers to distrust the page

## Use for

- One strong testimonial or press quote at the narrow reading measure
- Breaking up a long page with a single human voice

## Avoid — use instead

- **Card** — A quoted Card with an avatar reads as a testimonial carousel; one figure here is the whole recipe.
- **StatsStrip** — Use StatsStrip for numbers; QuoteSection is for one attributed voice.

## Example

```astro
import QuoteSection from '../sections/QuoteSection.astro';
<QuoteSection label="From the shop" quote="The staff picks shelf does the reading list for me — and every note says why." name="Marion L." role="Thursday fiction club member" />
```
