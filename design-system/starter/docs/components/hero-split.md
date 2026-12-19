# HeroSplit

> The editorial split hero (Option A, half of the hero pair with HeroStatement): left-aligned copy with a real visual in the visual slot, or a single full-width copy column when no slot is given.

**Import:** `import HeroSplit from '../sections/HeroSplit.astro';` (source: `src/sections/HeroSplit.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| eyebrow | `string` | no |
| title | `string` | yes |
| lede | `string` | yes |
| primaryLabel | `string` | yes |
| primaryHref | `string` | yes |
| secondaryLabel | `string` | no |
| secondaryHref | `string` | no |
| facts | `string[]` | no |
| headingLevel | `1 \| 2` | no |

## Slots

- `visual`

## Variants

- headingLevel 1/2 (default 1)
- with visual slot (7fr/5fr at md)
- without visual slot (full-width copy, no placeholder)

## States

- resting
- hover/focus actions inherited from Button

## Events

- None.

## Tokens

- `paper`
- `paper-raised`
- `border`
- `border-hairline`
- `ink`
- `muted`
- `accent-strong`
- `radius-card`
- `radius-pill`
- `layout-gutter`
- `layout-section`
- `measure-lede`

## Accessibility

- Landmark section labelled by its heading (aria-labelledby with a generated heading id)
- The heading renders once at headingLevel; never skip levels after it
- Actions are real Button links (href renders a real anchor); exactly one primary
- The visual slot wrapper is a plain div: give any content inside it its own accessible name
- Facts render as muted body-sm text with decorative separators aria-hidden

## Use for

- Opening a page that has a real visual to show beside the headline
- Landing pages that lead with one clear action and supporting facts

## Avoid — use instead

- **HeroStatement** — Use HeroStatement for a type-only page opener with nothing real to show yet; never fill the visual slot with placeholder art or a gradient glow.
- **PageHeader** — PageHeader is the compact inner-page opener; HeroSplit is the full hero at the top of a landing page.

## Example

```astro
import HeroSplit from '../sections/HeroSplit.astro';
<HeroSplit eyebrow="Tidewater Books" title="Order books online and pick them up on Barrington Street." lede="A small shop with a deep shelf, a weekly book club, and special orders that usually arrive in two days." primaryLabel="Browse new arrivals" primaryHref="#features" secondaryLabel="Join the book club" secondaryHref="#faq" facts={['Mon–Sat 10–6', 'Special orders in about 2 days']} headingLevel={1}>
  <div slot="visual">Real content: a staff-pick card, a photo with alt text, or a short list.</div>
</HeroSplit>
```
