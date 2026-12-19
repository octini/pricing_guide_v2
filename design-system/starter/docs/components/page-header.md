# PageHeader

> The compact page opener: an eyebrow, the single display h1, a lede at the reading measure, and one optional actions row.

**Import:** `import PageHeader from '../components/patterns/PageHeader.astro';` (source: `src/components/patterns/PageHeader.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| eyebrow | `string` | no |
| title | `string` | yes |
| lede | `string` | no |

## Slots

- `actions`

## Variants

- eyebrow optional
- lede optional
- actions slot only rendered when present

## States

- resting

## Events

- None.

## Tokens

- `ink`
- `muted`
- `accent-strong`

## Accessibility

- Renders the page h1 exactly once; use it once per page and never skip heading levels after it
- Title uses the h1 role and the lede is capped at the lede measure for readable line length
- The actions wrapper only renders when the slot has content, so no empty row appears

## Use for

- Opening each page before its main content

## Avoid — use instead

- **Card** — A Card title is an h2/h3 inside content; the page opener belongs in PageHeader.
- **Badge** — An eyebrow is plain text here; do not turn it into a pill Badge hero.

## Example

```astro
import PageHeader from '../components/patterns/PageHeader.astro';
import Button from '../components/ui/Button.astro';
<PageHeader eyebrow="Guide" title="Returning a library book" lede="Renew online, by phone, or at the front desk. Your card number is all you need.">
  <span slot="actions"><Button href="/contact">Ask the library</Button></span>
</PageHeader>
```
