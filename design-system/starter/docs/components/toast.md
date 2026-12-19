# Toast

> A once-per-page singleton region for lightweight confirmations (saved, copied, sent) and persistent errors, driven by the ds:toast event.

**Import:** `import Toast from '../components/ui/Toast.astro';` (source: `src/components/ui/Toast.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| ariaLabel | `string` | no |

## Slots

- None.

## Variants

- status success (mint chip, check icon, auto-dismiss)
- status info (periwinkle chip, info icon, auto-dismiss)
- status error (error chip, persists until dismissed)

## States

- entering
- visible
- paused on hover/focus
- closing
- reduced-motion instant

## Events

- ds:toast CustomEvent on document; detail { status: 'success' | 'info' | 'error', title, message?, duration? } — duration 0 persists

## Tokens

- `paper-raised`
- `ink`
- `muted`
- `accent-ink`
- `accent-soft`
- `accent-strong`
- `status-success-soft`
- `status-info-soft`
- `status-error-soft`
- `status-error-strong`
- `radius-punch`
- `radius-pill`

## Accessibility

- Persistent sr-only announcers: polite role=status for success/info, assertive role=alert for errors only; the visual toast is never aria-live
- Focus is never moved into the toast; if the focused close button is removed, focus returns to the triggering element
- Success/info auto-dismiss after 5s, pausable on hover/focus; errors persist with a Stays until dismissed badge
- Success/info chips pair status soft fills with accent-ink text plus an icon and status word; never colour alone
- Fixed punch exception: the quiet wrapper does not calm Toast

## Use for

- Saved, copied, and sent confirmations after an action
- A failure the reader must see but that does not block the page

## Avoid — use instead

- **Input** — Validation errors belong inline in Input/Textarea via aria-invalid, not in a toast.
- **ErrorState** — Use ErrorState (or a banner) for important, time-sensitive, or legal messages; Toast can be missed.

## Example

```astro
import Toast from '../components/ui/Toast.astro';
<!-- Render once per page, then dispatch from any control: -->
<Toast />
```
```js
document.dispatchEvent(new CustomEvent('ds:toast', { detail: { status: 'success', title: 'Changes saved', message: 'Your profile is up to date.' } }));
```
