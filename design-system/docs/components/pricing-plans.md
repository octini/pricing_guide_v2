# PricingPlans

> Pricing plans in Cards: quiet hairline plans beside at most one punch recommended plan (accent Badge and the only primary Button), with tabular-numeral prices and full-width card CTAs.

**Import:** `import PricingPlans from '../sections/PricingPlans.astro';` (source: `src/sections/PricingPlans.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| title | `string` | yes |
| lede | `string` | no |
| plans | `Plan[]` | yes |
| note | `string` | no |

## Slots

- None.

## Variants

- 2–3 plans recommended
- max 1 recommended (punch + accent Badge + primary Button)
- all other plans quiet with secondary Buttons

## States

- recommended plan punch
- secondary plans quiet
- hover/focus inherited from Card and Button

## Events

- None.

## Tokens

- `paper`
- `paper-raised`
- `border`
- `ink`
- `muted`
- `accent-soft`
- `accent-strong`
- `radius-pill`
- `layout-gutter`
- `layout-section`
- `measure-prose`

## Accessibility

- Landmark section labelled by its h2; each plan name is an h3 so levels never skip
- Exactly one primary action on the page comes from the recommended plan; the rest are secondary
- Prices use tabular numerals; the period is muted caption text beside the amount
- The Recommended Badge is text, not colour alone, and names its plan

## Use for

- Two or three real plans with comparable features and prices
- One recommended plan a reader should notice first

## Avoid — use instead

- **Button** — Do not style every plan CTA primary; only the recommended plan earns the primary Button.
- **Card** — Hand-built Cards lose the quiet/punch split and the full-width CTA; compose PricingPlans instead.

## Example

```astro
import PricingPlans from '../sections/PricingPlans.astro';
<PricingPlans label="Gift plans" title="Gift subscriptions, three ways." lede="One new paperback a month, picked for the reader." plans={[{ name: 'Monthly', price: '$18', period: 'per month', description: 'One new paperback each month.', features: ['One new paperback each month', 'Staff pick with a shelf note', 'Free pickup on Barrington Street'], ctaLabel: 'Choose monthly', ctaHref: '#formcta' }, { name: 'Three months', price: '$48', period: 'one time', description: 'Three monthly picks, prepaid and gift-wrapped.', features: ['Three monthly picks', 'Staff pick with a shelf note', 'Free pickup on Barrington Street', 'Gift wrap included'], ctaLabel: 'Choose three months', ctaHref: '#formcta', recommended: true }]} note="Prices include taxes. Swap a pick at the counter any month." />
```
