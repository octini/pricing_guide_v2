# Textarea

> A labelled multi-line text field with the same help and error contract as Input, for messages and notes.

**Import:** `import Textarea from '../components/ui/Textarea.astro';` (source: `src/components/ui/Textarea.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | yes |
| name | `string` | yes |
| id | `string` | no |
| rows | `number` | no |
| value | `string` | no |
| placeholder | `string` | no |
| required | `boolean` | no |
| disabled | `boolean` | no |
| help | `string` | no |
| error | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- rows (default 4)
- required
- disabled
- error
- help

## States

- hover
- focus-visible
- disabled
- error

## Events

- None.

## Tokens

- `ink`
- `muted`
- `paper`
- `border`
- `accent-strong`
- `status-error-strong`
- `radius-card`

## Accessibility

- Visible persistent label tied by for/id
- Error sets aria-invalid and aria-describedby to the error id; help links the same way
- Error border and text use status-error-strong; asterisk and focus ring stay accent-strong
- Resize is vertical only so the field never breaks the layout grid

## Use for

- Contact messages, notes, and any longer free text

## Avoid — use instead

- **Input** — Use Input for one-line values such as an email address.
- **Toast** — Field errors stay inline in the field; Toast is never validation.

## Example

```astro
import Textarea from '../components/ui/Textarea.astro';
<Textarea label="Message" name="message" rows={5} required placeholder="Tell us what you need help with." />
```
