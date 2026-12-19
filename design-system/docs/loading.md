# Loading states

Loading indicators in this system are quiet, token-only, and announce state without shouting. Four indicators cover four different waits. Choose by what the reader is waiting for, not by which indicator is most visible: an action in progress belongs in its button, a short unknown wait beside a label, an initial layout in static shapes that hold the page still, and work with a knowable amount in a labelled bar.

## Choose an indicator

| Waiting for | Use | Why |
| --- | --- | --- |
| A button's own submit or save to finish | Button loading | Keeps the visible label and accessible name, swaps in a spinner, sets `aria-busy="true"`, and disables activation so the action cannot fire twice. |
| A short inline or standalone wait with no percentage | Spinner | A small quiet ring beside a visible label, or on its own. Decorative by default; a `label` makes it a status region. |
| Initial content that should hold its shape | Skeleton | Static placeholders matching the final layout, so content landing causes no jump. |
| A task with a known percentage, or a long task of unknown duration | Progress | Determinate when `value` is given; indeterminate when it is omitted. |

Avoid these: a Toast for loading (a toast confirms a finished action, it does not report an in-progress one), multiple stacked spinners for one wait, fake progress ticking toward an invented percentage, and an animated skeleton with shimmer or pulse (the Skeleton is static by design). Brief waits under roughly 300ms generally show nothing at all — an indicator that flashes causes more anxiety than it cures.

## Components

### Button loading

```astro
---
import Button from '../components/ui/Button.astro';
---
<Button loading>Save changes</Button>
```

The `loading` prop preserves the visible label word for word, replaces any leading icon with a spinner in `currentColor`, sets `aria-busy="true"`, and applies the effective disabled state (`loading || disabled`): a native button is disabled, and a link-style button with `href` renders a disabled button, the same convention as `disabled`. The spinner is hidden from assistive technology; the unchanged label carries the meaning. A `data-voice="quiet"` wrapper stays quiet while loading.

### Spinner

```astro
---
import Spinner from '../components/ui/Spinner.astro';
---
<Spinner />
<Spinner label="Loading requests" />
```

Without a `label`, the spinner is decorative (`aria-hidden="true"`) and sits beside visible loading text or inside a labelled busy region. With a `label`, it becomes `role="status"` with a visually hidden label, so assistive technology announces the wait once. Sizes are `sm`, `md` (default), and `lg`. Use it for short waits only; Button uses its own spinner, so do not compose a Spinner inside a Button.

### Skeleton

```astro
---
import Skeleton from '../components/ui/Skeleton.astro';
---
<Skeleton lines={3} label="Loading drafts" />
<Skeleton variant="block" />
<Skeleton variant="circle" />
```

The `text` variant renders `lines` pill-shaped lines at descending widths; `block` and `circle` are single shapes. Like Spinner, a `label` makes it `role="status"` with visually hidden text, and without one it is decorative. Skeleton never animates — no pulse, no shimmer — so it is reduced-motion safe by construction. Match the shapes to the final content proportions, then replace them with the real content when it loads.

### Progress

```astro
---
import Progress from '../components/ui/Progress.astro';
---
<Progress label="Uploading photos" value={60} />
<Progress label="Checking availability" />
```

`label` is required and always visible. `value` from 0 to 100 makes the bar determinate; anything else (omitted, undefined, or not finite) makes it indeterminate. The visible percent shows by default on determinate bars and can be turned off with `showValue={false}`. The track is a quiet hairline pill on raised paper with an accent fill: determinate width transitions on the slow motion pair, and the indeterminate segment slides along the track.

## Motion and reduced motion

The loading context is the only place motion auto-loops, because the wait is genuinely in progress. Durations are derived from the slow motion token with no raw millisecond literals in component code: the Button and Spinner spin runs `calc(var(--motion-duration-slow) * 4) linear infinite`, and the indeterminate progress slide runs `calc(var(--motion-duration-slow) * 8) var(--motion-ease-out) infinite`.

Under `prefers-reduced-motion: reduce`, every loop stops and a static indicator remains visible: the Button and Spinner rings freeze in place, the indeterminate progress fill parks partway along the track, and the determinate width transition is removed so the fill jumps straight to its value. The theme safety net also zeroes the motion-duration tokens under reduced motion, so derived durations collapse with them. Skeleton never animates in any mode. No auto-loop exists outside a loading context.

## Accessibility and announcements

- Button loading sets `aria-busy="true"`, keeps the visible label as the accessible name, hides the spinner with `aria-hidden`, and disables activation. Never hide all feedback while loading: the label stays visible.
- Spinner and Skeleton are decorative (`aria-hidden="true"`) by default when a visible label nearby already says what is happening; with a `label` they become `role="status"` regions carrying visually hidden text and announce once.
- Progress labels its track with `role="progressbar"` and `aria-labelledby` pointing at the visible label. `aria-valuemin`, `aria-valuemax`, and `aria-valuenow` appear only when determinate; the indeterminate state omits the value attributes entirely. The visible percent is `aria-hidden="true"` because the value attributes carry the number.
- Progress has no live region on purpose, so a moving percentage cannot spam announcements. When a whole region is blocking while it loads, put `aria-busy="true"` on that region instead.
- Never rely on the spinner, the bar, or color alone: pair every indicator with visible words. Reduced-motion users keep a static indicator plus the same words.
- Loading never steals focus, never times out on its own, and never invents progress. A Toast reports a finished action; it is never a loading indicator.

## Layout and composition

Keep the layout stable while waiting. Skeleton shapes should match the final content so nothing jumps when real content lands; Progress spans the full width of its column so it still reads at 360px; a Spinner sits beside its label or short loading text. All four indicators are quiet hairline primitives built from semantic tokens — no punch frames, no hard shadows, no new colors — and contrast is unchanged because no new token pairs are introduced. The `data-voice="quiet"` wrapper still calms a loading Button inside a calm region. When the wait resolves, swap the indicator for the real content, an EmptyState, or an ErrorState as the outcome requires.

## Verification

The loading contract is covered by the smoke checks (Button loading state, loading components, lab and docs, catalog and starter sync) and this guide, `docs/loading.md`. Run the project audit, builds, and contrast check after any change: the contract keeps animations token-derived (`calc(var(--motion-duration-slow)`), guarded by `prefers-reduced-motion`, and free of raw millisecond literals.
