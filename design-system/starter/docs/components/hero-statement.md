# HeroStatement

> The typographic hero (half of the hero pair with HeroSplit): left-aligned display type, one primary action row, and a hairline facts list — no visual slot and no placeholder art.

**Import:** `import HeroStatement from '../sections/HeroStatement.astro';` (source: `src/sections/HeroStatement.astro`)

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

- None.

## Variants

- headingLevel 1/2 (default 1)

## States

- resting
- hover/focus actions inherited from Button

## Events

- None.

## Tokens

- `paper`
- `border`
- `border-hairline`
- `ink`
- `muted`
- `layout-gutter`
- `layout-section`
- `measure-lede`

## Accessibility

- Landmark section labelled by its heading (aria-labelledby with a generated heading id)
- The heading renders once at headingLevel; never skip levels after it
- Actions are real Button links (href renders a real anchor); exactly one primary
- Facts are a real ul list in muted body-sm type under a hairline

## Use for

- Opening a page when there is nothing real to show yet
- Editorial or text-led landing pages that earn a display headline

## Avoid — use instead

- **HeroSplit** — Use HeroSplit when a real visual exists; do not fake a visual slot with a stock image or gradient.
- **PageHeader** — PageHeader is the compact inner-page opener; HeroStatement is the full typographic hero.

## Example

```astro
import HeroStatement from '../sections/HeroStatement.astro';
<HeroStatement eyebrow="Tidewater Books" title="A small shop with a deep shelf." lede="New titles every Tuesday, staff picks with shelf notes, and special orders that usually arrive in two days." primaryLabel="Browse new arrivals" primaryHref="#features" facts={['Left-aligned', 'No visual slot', 'Same actions + facts row']} headingLevel={1} />
```
