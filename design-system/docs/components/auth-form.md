# AuthForm

> A sign-in recipe at form width: PageHeader plus a Card with email, password, a labelled error summary, and submit-only validation.

**Import:** `import AuthForm from '../components/patterns/AuthForm.astro';` (source: `src/components/patterns/AuthForm.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| eyebrow | `string` | no |
| title | `string` | no |
| lede | `string` | no |
| action | `string` | no |
| error | `string` | no |
| email | `string` | no |
| id | `string` | no |

## Slots

- `below`

## Variants

- id (generated unique suffix when omitted)
- error (one generic server failure message)
- email repopulates the submitted email; the password is never repopulated

## States

- resting
- summary shown (focus moves to it)
- inline field error
- field error cleared on edit

## Events

- None.

## Tokens

- `ink`
- `muted`
- `paper`
- `accent-strong`
- `status-error-soft`
- `status-error-strong`

## Accessibility

- Unique form, summary, and field ids derived from the id prop; labels stay visible with a required asterisk and an All fields are required note
- Error summary is a labelled group (role=group, aria-labelledby, tabindex=-1) headed There is a problem with a linked list; it receives focus on invalid submit and has no live-alert role, so there is no double announcement
- Inline errors link via aria-invalid and aria-describedby, use identical wording, and clear on edit once valid
- Validation runs on submit only (novalidate plus native constraints); server failure is one generic message that never reveals whether the email exists
- Submit is never disabled to enforce validity

## Use for

- Sign-in with email and password using the shipped recipe

## Avoid — use instead

- **Input** — Compose Input/Textarea/Select plus Button for sign-up or contact forms; AuthForm is sign-in only.
- **Toast** — Sign-in failures belong in the summary and inline errors, never in a toast.

## Example

```astro
import AuthForm from '../components/patterns/AuthForm.astro';
<AuthForm id="sign-in" action="/login" />
<!-- After a failed server submit, pass one generic message: -->
<AuthForm id="sign-in" action="/login" error="We could not sign you in with those details." />
```
