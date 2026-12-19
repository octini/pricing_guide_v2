# Theming

The system ships two themes from one semantic token set: light and dark. The same markup renders in both modes because every component consumes semantic tokens only (`paper`, `paper-raised`, `ink`, `muted`, `border`, `accent`, `accent-strong`, `accent-soft`, and the support and status roles) — never primitives and never hard-coded colors. Adding the class `dark` to `<html>` flips every token alias to its dark value; removing it flips back. Every token pair passes AA contrast in both modes (48/48 pairs, checked by `node scripts/contrast.mjs`), so a page that uses semantic tokens is already dark-mode ready before any toggle exists.

## How theme resolution works

The preference model has three states:

- **System** (the default): follow the operating system `prefers-color-scheme` value. While System is active the toggle listens to `matchMedia` change events, so flipping the OS setting re-themes the page live. No key is stored.
- **Light**: an explicit light override, persisted in `localStorage` under the key `ds-theme`.
- **Dark**: an explicit dark override, persisted in `localStorage` under the key `ds-theme`.

Choosing System removes the `ds-theme` key, returning control to the operating system. Every storage read and write is wrapped in try/catch, so blocked storage (private windows, denied site data) still works for the session — the active mode simply is not kept across reloads. A `storage` event listener syncs the choice across tabs: change the theme in one tab and every other open tab follows.

On `<html>` the resolution is visible as three synchronized signals: the class `dark` is present exactly when the resolved theme is dark; `data-theme-mode` holds the preference (`system`, `light`, or `dark`); and the `meta[name="color-scheme"]` content reflects the override — `light dark` for System, `light` or `dark` when explicit. `theme.css` maps the meta onto native rendering with `color-scheme: light dark` on `:root`, narrowed by `:has()` rules keyed on the meta content, so scrollbars and native form controls match the tokens. Token flipping itself still happens only through the `.dark` class.

Every change dispatches a bubbling `ds:theme-change` CustomEvent from `<html>` with `detail: { mode, theme }` — the chosen mode and the resolved theme — so page code can react without polling storage.

## No flash before first paint

A saved dark preference must be honored before the first pixel, or every returning visit opens with a light flash (FOUC). `Base.astro` prevents this with a blocking inline script in the `<head>`, immediately after the color-scheme meta:

```html
<meta name="color-scheme" content="light dark">
<script is:inline>
  (function () {
    var stored = null;
    try {
      stored = window.localStorage.getItem('ds-theme');
    } catch (error) {
      stored = null;
    }
    if (stored !== 'light' && stored !== 'dark') stored = null;
    var readStored = stored;
    var mode = readStored || 'system';
    var prefersDark = false;
    try {
      prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (error) {
      prefersDark = false;
    }
    var resolvedDark = readStored ? readStored === 'dark' : prefersDark;
    var root = document.documentElement;
    root.dataset.themeMode = mode;
    root.classList.toggle('dark', resolvedDark);
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', readStored || 'light dark');
  })();
</script>
```

The script uses only plain `var`/try/catch code with no `type="module"`, `defer`, or `async`, so it executes while the head is still parsing — before the body exists and before first paint. It validates the stored value, resolves dark from storage or from `prefers-color-scheme` in System mode, sets `data-theme-mode`, toggles `.dark`, and updates the meta content. Because the decision happens before render, there is no flash and no FOUC. Without JavaScript the page falls back to the light tokens.

Never apply the theme from a deferred or post-hydration script: the page paints light first and then jumps, which is exactly the flash this pattern exists to avoid.

## ThemeToggle

`ThemeToggle` is the optional three-state control for pages that offer a theme override:

```astro
---
import ThemeToggle from '../components/ui/ThemeToggle.astro';
---
<ThemeToggle />
```

Props: `label` (default `Theme`, used as the group's accessible name), `class`, and any rest attributes passed through to the root element. The root is `role="group"` with `aria-label={label}` and a `data-theme-toggle` hook, containing three native buttons in order — System, Light, Dark — each carrying `data-theme-option` and `aria-pressed`. The selected option uses the `accent-soft` fill with bold `accent-strong` text; unselected options are muted and lift to `paper`/`ink` on hover. Options are 2.75rem (44px) targets with 2px `accent-strong` focus-visible rings.

The control is a fixed quiet hairline segmented group in both voices — it is deliberately not a punch component, so it stays calm in sticky headers and settings panels and never competes with the page's primary action. There are no transitions or animations: the theme changes instantly and completely.

Placement guidance: header actions when there is room, a settings panel, or the footer. One control per page is typical; if a page renders more than one, every instance stays in sync because the script reflects the active mode onto all `[data-theme-toggle]` groups. The control changes the whole page theme through the shared root signals described above, not just its own region.

## Dark mode for pages and images

Rules for content that must look right in both modes:

- Use semantic tokens only — `paper`, `paper-raised`, `ink`, `muted`, `border`, `accent-strong`, the support and status roles. No hard-coded hex or raw colors, no pure black, no neon.
- Let `.dark` flip the tokens; do not fork markup per mode.
- The `color-scheme` mapping keeps native controls and scrollbars in step, and forced-colors mode is not broken by any of this.
- For images, prefer transparent or `currentColor` SVG artwork, which adapts for free. For raster images, provide a light and a dark version and swap them with CSS keyed on the `.dark` class — for example two `img` elements shown/hidden by mode, or a background image overridden under `html.dark`. Keep the `alt` text identical on both versions, and avoid baked-in white backgrounds.
- A `picture` element with `media="(prefers-color-scheme: dark)"` follows the operating system only; it will not track a manual Light/Dark override. If the page offers manual override, swap images via the `.dark` class instead.
- Check contrast in both modes before shipping (the existing 48/48 token pairs already cover text, fills, and focus rings), and keep focus rings visible in dark mode.

## Accessibility

- The root is `role="group"` labelled by the `label` prop (default `Theme`); the three options are native buttons with visible text labels System, Light, and Dark, in DOM order = visual order.
- The active mode is announced with `aria-pressed="true"` on exactly one button. Never use `role="switch"` here: a switch represents two states and cannot express three.
- The selected state is not color alone: `accent-soft` background, bold `accent-strong` text, and `aria-pressed` all carry it.
- Targets are 2.75rem (44px) with 2px `accent-strong` focus-visible rings; focus is never moved or lost when the theme changes.
- Theme changes are immediate — no animation, no flash — and the explicit choice persists across reloads while System keeps following the operating system.
- Without JavaScript the control is inert and the page rests in the light theme; all content remains fully usable.

## Verification

This behavior is covered by the smoke checks for the theme toggle component contract, the Base no-FOUC head script, the theming lab section and docs, and the catalog plus starter sync. After any change to the toggle, Base, or `theme.css`, run:

```bash
npm run build
node scripts/contrast.mjs
node scripts/audit.mjs
```

Confirm the built lab page contains the `lab-theming` section with the System/Light/Dark control, and that the built pages carry the `meta[name="color-scheme"]` tag plus the inline pre-paint script.
