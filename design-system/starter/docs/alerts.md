# Alerts

Alert is a persistent inline Alert/Banner that stays in the page where the message belongs. It is distinct from Toast (a transient confirmation that should not persist in layout and may auto-dismiss), from ErrorState (a failed region or full-page failure with recovery), and from a form validation error summary with inline field errors (which own field validation). Use Alert for important persistent in-page status: service announcements, planned maintenance, saved state that must remain visible, non-blocking warnings, and inline errors that are not field errors. Keep alerts sparing — banner blindness sets in when banners everywhere mean nothing in particular.

## Choose the surface

| Surface | Use when | Do not use when |
| --- | --- | --- |
| Alert | A persistent in-page status, announcement, maintenance notice, or non-blocking warning belongs in the reading flow and must stay until dealt with. | The message is transient, a whole-page failure, or a field validation error. |
| Toast | A lightweight transient confirmation after an action (saved, copied, sent), possibly with auto-dismiss. | The message must persist in layout, is legally or operationally important, or is a validation error. |
| ErrorState | A region or page failed to load, search, or save and the reader needs a recovery step in place of the content. | The page is still usable and the message is only status or a warning. |
| Form error summary | One or more fields failed validation on submit; pair the summary with inline field errors. | The problem is not field validation at all. |

Do not stack alerts. One clear alert at a time beats three competing banners. Do not put validation errors in Alert when a form error summary and inline field errors apply. An urgent site-wide notice may use Alert at the top of the page, still sparingly and with a clear action or dismiss choice.

## Tones

Tone never relies on color alone: the tinted status icon chip plus visible title and body words always carry the meaning. Include the alert type or outcome word in the title where useful (for example "Saved", "Could not save", "Planned maintenance"). Keep titles short and clear, bodies concise, and the surface a neutral paper frame — no full tinted slabs, no gradients, no emoji.

| Tone | Chip | Icon | Title |
| --- | --- | --- | --- |
| info | `status-info-soft` background, `accent-ink` icon | info | ink |
| success | `status-success-soft` background, `accent-ink` icon | check | ink |
| warning | `status-warning-soft` background, `status-warning-strong` icon | warning | `status-warning-strong` |
| error | `status-error-soft` background, `status-error-strong` icon | warning | `status-error-strong` |

The body is neutral muted text in every tone. Warning and error titles take their strong status color (`status-warning-strong` and `status-error-strong` respectively); info and success titles stay ink. The chip icon is decorative (`aria-hidden`); the words do the work.

## Component usage

Import Alert from `src/components/ui/Alert.astro`. Props: `tone` (`info` default, `success`, `warning`, or `error`), `title` (required string), `headingLevel` (2, 3, or 4; default 3), `body` (optional string), `role` (optional `status` or `alert`; see Live semantics), `dismissible` (default false), `dismissLabel` (default `Dismiss alert`), `id` (auto-generated unique id when omitted), `class`, and any other props forwarded to the root `section`. The named `actions` slot renders below the body; use at most one primary action.

```astro
---
import Alert from '../components/ui/Alert.astro';
import Button from '../components/ui/Button.astro';
---
<Alert tone="info" title="New: draft saving is on" body="Drafts now save as you type. Your changes are kept for 30 days." dismissible>
  <Button slot="actions" size="sm" href="#status">Learn more</Button>
</Alert>
<Alert tone="success" title="Request AA-1042 saved" body="Your changes are saved. You can keep editing or return to the project list.">
  <Button slot="actions" size="sm" variant="secondary" href="#status">View request</Button>
</Alert>
<Alert tone="warning" title="Planned maintenance on Saturday" body="Requests will be unavailable from 8 pm to 11 pm.">
  <Button slot="actions" size="sm" href="#status">View status page</Button>
</Alert>
<Alert tone="error" title="Could not save changes" body="Check your connection and try again." dismissible>
  <Button slot="actions" size="sm" variant="secondary" href="#status">Try again</Button>
</Alert>
```

Alert is punch by default: a 2px ink border, `radius-punch`, and a 3px hard shadow on raised paper. Wrap the alert region in `data-voice="quiet"` for the quiet override — hairline border, `radius-card`, no shadow — and any Button inside calms with it. There are no auto-dismiss timers: a persistent alert stays until the reader dismisses it or the page changes. Keep heading levels in order (the title heading follows `headingLevel`), let ids auto-generate so they stay unique, and put actions below the body, not beside the chip.

When `dismissible` is set, a 44px icon-only button (`aria-label` from `dismissLabel`, default `Dismiss alert`) appears at the top-right. Its inline script hides the alert, dispatches a bubbling `ds:alert-dismiss` CustomEvent with the alert id in `detail.id`, and — only when focus was inside the alert — moves focus to the next focusable element, falling back to `main` (`#main-content`). No JavaScript is required when the alert is not dismissible.

## Live semantics

Static persistent alerts omit `role` entirely. The root is a labelled section (`aria-labelledby` pointing at the title id), so reading order and landmark/heading navigation find it, with no automatic announcement. That is the default and the right choice for page-load content.

Reserve live roles for dynamically inserted content. A dynamically inserted info or success alert may use `role="status"` (polite). A dynamically inserted error or urgent warning may use `role="alert"` (assertive). Never make `role="alert"` the default, never put `role="alert"` on a focusable summary, and avoid live-region spam and duplicate announcements — one insertion, one announcement. Focus is never moved into an alert automatically, even when it contains an action or dismiss button; the live role only announces the inserted content. Use `role="alert"` sparingly, only when the message genuinely must be read immediately.

## Accessibility and layout

The title is a real heading (level from `headingLevel`, default 3) whose id is referenced by the section's `aria-labelledby`, so the labelled section name matches the visible title. The chip icon is decorative (`aria-hidden`); meaning lives in the icon shape plus visible title and body words, never color-only. The dismiss button is a 44px target (2.75rem square) with `aria-label="Dismiss alert"` by default, a 2px `accent-strong` focus ring, and no hover-only affordance; include it only when dismissing is appropriate — critical messages may omit dismiss entirely. Actions in the `actions` slot are real Button links.

Layout wraps cleanly at 360px: the chip leads, the title and body wrap in the middle column, and the dismiss button stays pinned top-right. A `data-voice="quiet"` wrapper inherits the hairline frame. Alert declares no transitions or animations, so reduced-motion settings have nothing to honor. Status token pairs already pass the 48/48 AA contrast gate in light and dark semantic tokens. Do not use Alert as a whole-page failure surface — that is ErrorState.

## Verification

Key strings: `# Alerts`, `Alert`, `Toast`, `ErrorState`, `role="status"`, `role="alert"`, `aria-labelledby`, `dismissible`, `Dismiss alert`, `ds:alert-dismiss`, `data-voice="quiet"`, `status-warning-strong`, `status-error-strong`, `headingLevel`, `actions`, `auto-dismiss`. Run `npm run audit`, the catalog check, the starter sync check, the Astro build, and the contrast check (`node scripts/contrast.mjs`, still 48/48) after changing Alert, its docs, or the quiet override.
