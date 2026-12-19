# Modal

> A native dialog for one blocking decision, opened with data-modal-open and closed with Escape, backdrop click, or data-modal-close.

**Import:** `import Modal from '../components/ui/Modal.astro';` (source: `src/components/ui/Modal.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | yes |
| title | `string` | yes |

## Slots

- `default`

## Variants

- no variants; id plus title are required

## States

- closed
- open (native showModal)
- focus-visible on close button

## Events

- None.

## Tokens

- `paper`
- `paper-raised`
- `ink`
- `muted`
- `border`
- `accent-strong`
- `radius-slab`
- `radius-pill`

## Accessibility

- Native <dialog> provides the focus trap and Escape handling; panel is labelled by its title id
- Close button has an accessible name (Close dialog); focus returns per native dialog behaviour
- One blocking decision only; keep the heading level in order (title renders as h2)

## Use for

- Confirming one decision before continuing
- Brief focused content that must block the page behind it

## Avoid — use instead

- **Toast** — Use Toast for a transient confirmation that does not block; Modal is only for blocking decisions.
- **Card** — Use a plain Card or section for long forms and multi-step flows; do not put them in a Modal.

## Example

```astro
import Modal from '../components/ui/Modal.astro';
import Button from '../components/ui/Button.astro';
<span data-modal-open="delete-project"><Button variant="danger">Delete project</Button></span>
<Modal id="delete-project" title="Delete Atlas project?">
  <p>This removes the project and its files. This cannot be undone.</p>
  <Button variant="danger-solid">Delete project</Button>
</Modal>
```
