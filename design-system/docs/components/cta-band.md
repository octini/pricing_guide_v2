# CtaBand

> The full-bleed ink call-to-action band: one primary Button action plus an optional paper text link on the inverse paper/ink pair — once per page, before the footer.

**Import:** `import CtaBand from '../sections/CtaBand.astro';` (source: `src/sections/CtaBand.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| title | `string` | yes |
| body | `string` | no |
| primaryLabel | `string` | yes |
| primaryHref | `string` | yes |
| secondaryLabel | `string` | no |
| secondaryHref | `string` | no |
| headingLevel | `2 \| 3` | no |

## Slots

- None.

## Variants

- headingLevel 2/3 (default 2)
- one primary + optional paper text link

## States

- resting
- hover/focus inherited from Button; paper focus ring on ink

## Events

- None.

## Tokens

- `ink`
- `paper`
- `accent`
- `layout-section`
- `measure-lede`

## Accessibility

- Landmark section labelled by its heading; never skip heading levels
- The primary Button focus ring is overridden to paper so it stays visible on ink
- The optional secondary action is a real paper text link with underline offset and a paper focus ring
- One primary action only; use once per page so the band stays the closing beat

## Use for

- The single closing action before the footer
- A high-contrast final beat after pricing or FAQ sections

## Avoid — use instead

- **FooterColumns** — The band is the loud closing action; the footer below it stays quiet and structural — never compete with it.
- **Button** — A lone Button lacks the full-bleed inverse band; use CtaBand once, not a row of bands.

## Example

```astro
import CtaBand from '../sections/CtaBand.astro';
<CtaBand label="Visit the shop" title="Come in and browse the new arrivals." body="We are on Barrington Street, Monday to Saturday, 10 to 6." primaryLabel="Back to the top" primaryHref="#top" secondaryLabel="Read the FAQ" secondaryHref="#faq" />
```
