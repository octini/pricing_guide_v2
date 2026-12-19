# Tabs

> Peer views of the same content in one tab row (two to six short tabs), with automatic activation and static named-slot panels.

**Import:** `import Tabs from '../components/ui/Tabs.astro';` (source: `src/components/ui/Tabs.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| tabs | `TabItem[]` | yes |
| ariaLabel | `string` | no |

## Slots

- `named slot per tab.id (static)`

## Variants

- no variants; tabs plus optional ariaLabel
- punch default / quiet via data-voice wrapper

## States

- selected
- unselected
- focus-visible
- panel focusable

## Events

- None.

## Tokens

- `ink`
- `paper-raised`
- `accent-soft`
- `accent-strong`
- `radius-pill`
- `radius-punch`

## Accessibility

- APG tablist/tab/tabpanel roles with aria-selected, aria-controls, and aria-labelledby
- Roving tabindex (one tab stop); ArrowLeft/ArrowRight move and select with wrap, Home/End jump; no disabled tabs
- Panel is focusable (tabindex=0) and its heading matches the tab label
- Content comes from static named slots keyed by tab.id; the row scrolls horizontally and never wraps

## Use for

- Two to six peer views such as Overview, Activity, and Files

## Avoid — use instead

- **Accordion** — Use Accordion when several sections may stay open at once or stack vertically.
- **Pagination** — Use Pagination for ordered pages in one set, Tabs for named peer views.

## Example

```astro
import Tabs from '../components/ui/Tabs.astro';
<Tabs ariaLabel="Project views" tabs={[{ id: 'overview', label: 'Overview' }, { id: 'files', label: 'Files' }]}>
  <div slot="overview"><h3>Overview</h3><p>Project summary, recent decisions, and the next milestone in one place.</p></div>
  <div slot="files"><h3>Files</h3><p>Shared documents and exports for this project.</p></div>
</Tabs>
```
