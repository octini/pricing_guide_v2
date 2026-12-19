# Navigation

Site navigation is the responsive `Header` pattern: a sticky paper bar whose `Nav` links and optional actions collapse below 56rem into a non-modal in-flow disclosure panel controlled by a quiet hairline Menu/Close toggle. This guide is the contract for `src/components/patterns/Header.astro` and `src/components/ui/Nav.astro`. It is distinct from the action `Menu` component, which handles action lists, never page links. The live page header demonstrates the pattern (lab section data-lab="mobile-nav").

## Site navigation vs action Menu

Site navigation uses a nav landmark with an unordered list of ordinary anchors: `Header` composes `Nav`, and `Nav` renders `<nav>` plus `<ul>` plus `<li>` plus `<a>`. Site navigation never uses `role="menu"`, `role=menuitem`, roving tabindex, or typeahead. The action `Menu` component is a Menu Button for action lists only — table overflow actions, toolbar more-actions, and account action lists — where items activate commands and selection is announced with its own event. Never use the action Menu component for a list of page links, and never use site navigation anchors to run actions.

The mobile disclosure is not a modal drawer, sheet, or dialog. It opens in flow inside the sticky header, pushes page content down, keeps the page scrollable and readable, and needs no backdrop, no inert background, and no body offset. Reserve Modal for one blocking decision.

## Responsive disclosure

`Header.astro` props: `brandLabel` (default `Studio`), `brandHref` (default `/`), `items` (required `NavItem[]`), optional `navLabel` (default `Primary`, passed to `Nav` as its aria-label), and an optional named actions slot. Below 56rem — the layout md token, kept in step in CSS (`max-width: 55.99rem` / `min-width: 56rem`) and in JavaScript (`window.matchMedia('(min-width: 56rem)')`) — the nav and actions collapse into a panel below the top row. At or above 56rem the desktop layout is the unchanged inline row: brand, links, and actions side by side, toggle not displayed.

The toggle is a real `<button type="button">` with `aria-expanded="false"` at rest and `aria-controls` pointing at a unique panel id (`ds-site-nav-` plus a random suffix), plus `data-ds-nav-toggle`. Its accessible name is visible text: label spans read Menu when closed and Close when open, each beside a decorative menu or close icon span marked `aria-hidden="true"`, so the icon never carries the name alone and there is no icon-only hamburger. The toggle is a quiet hairline pill (`min-height: 2.75rem`, paper-raised ground, hairline border, pill radius) on hover its border and text move to `accent-strong`, and it takes a 2px `accent-strong` focus ring. It stays quiet hairline in both voices and is never punch.

The panel `.ds-sitehead__panel` (`data-ds-nav-panel`, the `aria-controls` target) contains the `<Nav>` and, when provided, the actions slot inside `.ds-sitehead__actions`. The actions wrapper only renders when the slot has content, so an omitted actions slot leaves no empty row. Keep at most one primary action in the slot.

On narrow screens the panel is a grid below the top row with a hairline top border: the Nav list stacks (`display: grid`, small gap) with each link a flex row at `min-height: 2.75rem` (44px), and the current link (`aria-current="page"`) reads `accent-strong` bold on an `accent-soft` background with no bottom border — tint plus weight, never colour alone. The actions row sits below a hairline divider with wrapping flex buttons at `min-height: 2.75rem`, so the call to action moves into the panel full-width instead of being squeezed out of the top row or hidden.

## No-JavaScript fallback

The toggle renders with the `hidden` attribute and `display: none`, so without JavaScript it stays hidden and the panel stays visible: stacked and wrapped at narrow widths, inline on desktop. The small bundled module script adds an `is-enhanced` class to each `[data-ds-sitehead]` header, unhides its toggle, and binds behaviour per header, idempotently (a `dsSiteheadBound` dataset flag guards double-binding). If the script fails to load, links and actions remain reachable — never hide links permanently behind a dead button, and never render markup that depends on the script to be usable.

## Keyboard and dismissal

Tab order is the natural DOM order: toggle, then nav links, then the action, then the page. There is no roving tabindex and no focus trap. Enter and Space toggle the panel with native button behaviour. Escape closes the panel, calls `preventDefault`, and returns focus to the toggle. An outside click closes the panel without stealing focus. A `focusout` handler closes the panel when `relatedTarget` moves outside the header; focus moving inside the header keeps it open, and a null `relatedTarget` is ignored (the outside-click path covers pointer dismissal). Clicking any panel link closes via link activation without `preventDefault`, so navigation proceeds and focus moves naturally. Crossing to the desktop breakpoint closes stale open state through the `matchMedia('(min-width: 56rem)')` change listener. There is no body scroll lock, no backdrop or inert background, no document transforms, and no horizontal overflow. Toggle labels Menu and Close are visible text, so the accessible name follows the visible state. There are no animations and no transitions in this pattern — reduced-motion safety holds by construction, with instant open and close.

## Accessibility and layout

The `Nav` landmark carries its `aria-label` from `navLabel` (default `Primary`), the list and anchors are ordinary navigation, and the current page link carries `aria-current="page"`. Toggle state is synchronized through `aria-expanded`, and `aria-controls` points to the panel containing both the nav and the actions. Targets are 44px (`2.75rem` minimum) on the toggle, stacked links, and panel actions, with 2px `accent-strong` focus-visible rings. The toggle is a fixed quiet hairline in both voices (not punch), so it never competes with the header call to action. The current-link pair is `accent-strong` on `accent-soft` (8.50:1 light / 7.33:1 dark) — an existing pair already covered by the 48/48 contrast set, so no new pair is introduced. The sticky header keeps the theme `scroll-padding-top: 5rem` clearance unchanged. At 360px the brand truncates against `min-width: 0` rather than pushing the toggle out, and the panel wraps without overflow. Keep one primary action in the actions slot, keep the visible Menu/Close word (no icon-only hamburger), and keep no animations.

## Do and don't

Do:

- Test at 360px width, at 200% zoom, in landscape, with a keyboard only, with a screen reader, and with JavaScript disabled (no-JS).
- Keep site navigation as nav landmark, list, and anchors inside `Header`/`Nav`, marking the current page.
- Put at most one primary action in the actions slot and let it move into the narrow panel.
- Keep the 56rem breakpoint in step across the CSS media queries and the JavaScript `matchMedia` check.

Don't:

- Don't use Modal, a focus trap, inert, or a scroll lock for ordinary site nav.
- Don't put `role="menu"` (or `role=menuitem`) on site navigation links; that role is the action Menu component's alone.
- Don't animate the disclosure (no slide, no morphing hamburger, no transitions); open and close instantly.
- Don't hide links in markup without the no-JS fallback, and don't render a visible toggle with no script behind it.
- Don't hide the call to action entirely on mobile; move it into the panel instead.
- Don't add duplicate nav landmarks, nest a second Header per page, or make the toggle punch (2px ink border plus hard shadow).

## Verification

The design lab page header is the live pattern: resize below 56rem and operate the Menu/Close toggle. Lab section `data-lab="mobile-nav"` (`id="lab-mobile-nav"`) summarises the contract and links back here. Check the built page for `data-ds-sitehead`, `aria-expanded`, `aria-controls`, `ds-sitehead__panel`, Menu, and Close; check that pages with actions render the actions row and pages without actions omit it. Key contract strings for smoke checks: `# Navigation`, `Header`, `Nav`, `Menu`, `disclosure`, `aria-expanded`, `aria-controls`, `56rem`, `Menu`, `Close`, `Escape`, `outside click`, `focusout`, `link activation`, `breakpoint`, `no focus trap`, `no scroll lock`, `no-JS`, `hidden`, `role="menu"`, `aria-current="page"`, `44px`, `2.75rem`, `quiet hairline`, `no animations`, `docs/navigation.md`.
