# Accordion

> Independent disclosure panels for secondary detail a reader chooses to open, such as shipping, returns, or billing questions.

**Import:** `import Accordion from '../components/ui/Accordion.astro';` (source: `src/components/ui/Accordion.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| items | `AccordionItem[]` | yes |
| headingLevel | `2 \| 3 \| 4` | no |

## Slots

- `named slot per item.id (static)`

## Variants

- headingLevel 2/3/4 (default 3)
- punch default
- quiet via data-voice wrapper

## States

- collapsed
- open
- focus-visible

## Events

- None.

## Tokens

- `paper-raised`
- `paper`
- `ink`
- `border`
- `accent-strong`
- `radius-punch`

## Accessibility

- Heading plus real button trigger with aria-expanded and aria-controls
- Panel is a labelled region (role=region, aria-labelledby) and hidden while collapsed
- Panels are independent: multiple may be open, all start collapsed, none are disabled
- No arrow-key overrides; native Tab/Enter/Space only
- Height reveal is instant under prefers-reduced-motion

## Use for

- Frequently asked questions readers may skip
- Secondary details that would clutter a page at a glance

## Avoid — use instead

- **PageHeader** — Use plain editorial sections, not disclosure, for primary content every reader needs.
- **Tabs** — Use Tabs when only one of several peer views should show at a time.

## Example

```astro
import Accordion from '../components/ui/Accordion.astro';
<Accordion items={[{ id: 'shipping', title: 'Shipping and delivery' }, { id: 'returns', title: 'Returns' }]}>
  <div slot="shipping"><p>Orders ship within two business days, with tracking sent by email as soon as the parcel leaves.</p></div>
  <div slot="returns"><p>Returns are free within 30 days. Start one from your orders page.</p></div>
</Accordion>
```
