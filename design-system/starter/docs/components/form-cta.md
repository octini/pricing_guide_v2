# FormCta

> A compact contact CTA: editorial copy beside a quiet Card form with fixed Name, Email address, and Message fields (visible labels, required markers, autocomplete, unique ids) and one never-disabled submit.

**Import:** `import FormCta from '../sections/FormCta.astro';` (source: `src/sections/FormCta.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| title | `string` | yes |
| lede | `string` | no |
| submitLabel | `string` | no |
| action | `string` | no |
| note | `string` | no |

## Slots

- None.

## Variants

- quiet Card form
- optional label, lede, note

## States

- resting
- field focus/error inherited from Input and Textarea

## Events

- None.

## Tokens

- `paper`
- `ink`
- `muted`
- `layout-gutter`
- `layout-section`
- `measure-lede`

## Accessibility

- Landmark section labelled by its h2; every field has a visible label and a required marker
- Autocomplete is name/email; ids are generated unique per instance
- The submit is never disabled; the form posts to the action prop (default #) with no custom JS
- Quiet Card voice keeps the single CTA calm beside the copy column

## Use for

- One short contact or request form beside a clear promise
- Replacing a bare mailto link with a real labelled form

## Avoid — use instead

- **AuthForm** — AuthForm is for sign-in flows; FormCta is a contact/request form with fixed fields.
- **Button** — A lone Button cannot collect a request; use the form fields here and point action at a real endpoint.

## Example

```astro
import FormCta from '../sections/FormCta.astro';
<FormCta label="Contact" title="Ask us to order a book." lede="Tell us the title and author and we will confirm availability before you pay." submitLabel="Send request" action="/api/order" note="We reply within one business day." />
```
