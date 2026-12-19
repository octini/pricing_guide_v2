# FaqSection

> The FAQ section wrapper: a quiet heading block over the existing Accordion in the default slot (5–8 real questions recommended), delegating all panel content to static Accordion slots.

**Import:** `import FaqSection from '../sections/FaqSection.astro';` (source: `src/sections/FaqSection.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| title | `string` | yes |
| lede | `string` | no |
| voice | `'quiet' \| 'punch'` | no |

## Slots

- `default`

## Variants

- quiet default
- punch opt-in via voice prop
- 5–8 items via Accordion

## States

- resting
- accordion open/closed inherited from Accordion

## Events

- None.

## Tokens

- `paper`
- `ink`
- `muted`
- `layout-section`
- `measure-prose`

## Accessibility

- Landmark section labelled by its h2; Accordion triggers render at h3 via headingLevel={3}
- Quiet default keeps the FAQ in Calm voice so it never outshouts the page
- Panel content is real static named slots in the consumer's Accordion; APG semantics come from Accordion

## Use for

- A full page or page-level FAQ of 5–8 real questions with short answers
- Objection-handling answers near a form or pricing block

## Avoid — use instead

- **Accordion** — Use bare Accordion for a small in-page disclosure group; a page-level FAQ belongs in FaqSection with its heading block.
- **FeatureRows** — Use FeatureRows when every answer must be visible at a glance, not disclosed on request.

## Example

```astro
import FaqSection from '../sections/FaqSection.astro';
import Accordion from '../components/ui/Accordion.astro';
<FaqSection label="Questions" title="Good to know." lede="Five questions people ask before they order.">
  <Accordion items={[{ id: 'pickup', title: 'When do special orders arrive?' }, { id: 'returns', title: 'Can I return a book?' }]} headingLevel={3}>
    <div slot="pickup"><p>Most special orders arrive in about two days. We email you when the book reaches the counter.</p></div>
    <div slot="returns"><p>Unread books in resalable condition can be returned within 30 days with a receipt.</p></div>
  </Accordion>
</FaqSection>
```
