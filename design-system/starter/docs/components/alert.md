# Alert

> A persistent inline alert or banner with four semantic status tones, an icon chip, optional action, and optional dismiss — distinct from transient Toast and full-page ErrorState.

**Import:** `import Alert from '../components/ui/Alert.astro';` (source: `src/components/ui/Alert.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| tone | `'info' \| 'success' \| 'warning' \| 'error'` | no |
| title | `string` | yes |
| headingLevel | `2 \| 3 \| 4` | no |
| body | `string` | no |
| role | `'status' \| 'alert'` | no |
| dismissible | `boolean` | no |
| dismissLabel | `string` | no |
| id | `string` | no |
| class | `string` | no |

## Slots

- `actions`

## Variants

- info (default)
- success
- warning
- error
- punch default / quiet via data-voice wrapper
- optional dismissible + actions slot
- role status or alert opt-in (omitted for static persistent alerts)

## States

- resting
- with action
- dismissible
- dismissed (hidden)
- punch
- quiet

## Events

- ds:alert-dismiss (bubbling CustomEvent dispatched when the dismiss button hides the alert)

## Tokens

- `paper-raised`
- `ink`
- `muted`
- `border`
- `status-info-soft`
- `status-success-soft`
- `status-warning-soft`
- `status-warning-strong`
- `status-error-soft`
- `status-error-strong`
- `accent-ink`
- `accent-strong`
- `radius-punch`
- `radius-card`
- `radius-pill`
- `border-punch`

## Accessibility

- Root is a labelled section (aria-labelledby title id); headingLevel 2/3/4 default 3; keep heading order
- Tone never relies on color alone: status icon chip and visible title/body words carry meaning
- Static persistent alerts omit role; dynamic info/success may pass role=status (polite); dynamic error/urgent warning may pass role=alert (assertive); never role=alert default
- Dismiss is a 44px icon button with aria-label Dismiss alert, no auto-dismiss timer; script hides alert, dispatches ds:alert-dismiss, moves focus to next focusable or main fallback
- Punch paper frame default; data-voice=quiet gives hairline border/card radius/no shadow; no transitions/animations

## Use for

- Persistent in-page service status, maintenance notice, or announcement
- Important non-blocking message with an optional next action
- Inline error/success feedback outside field validation summaries

## Avoid — use instead

- **Toast** — Use Toast for transient confirmations that should not persist in layout.
- **ErrorState** — Use ErrorState for a failed region or page-level failure with recovery.
- **Form error summary** — Use form error summary and inline field errors for field validation errors.

## Example

```astro
import Alert from '../components/ui/Alert.astro';
import Button from '../components/ui/Button.astro';
<Alert tone="warning" title="Planned maintenance on Saturday" body="Requests will be unavailable from 8 pm to 11 pm." dismissible>
  <Button slot="actions" size="sm" href="#status">View status page</Button>
</Alert>
```
