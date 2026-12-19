# Browser tests

Browser tests run the built site in real Chrome and drive it through
the Chrome DevTools Protocol (CDP). They cover keyboard, focus, ARIA,
and pointer behaviour that source checks cannot see, plus visual
baselines for key pages in light and dark mode. The suite is version
1.3.0 of the system contract. No Playwright or Puppeteer dependency
is used — say it plainly: there is no Playwright dependency and no
Puppeteer dependency. The harness is zero-dependency, built on Node
builtins and the global WebSocket client in Node 22+.

## Coverage

The suite has 23 tests: 15 interactions and 8 visual baselines,
reported as 23/23 when every test passes.

Interaction tests live in `tests/browser/interactions.test.mjs`:

| Test | What it proves |
|---|---|
| skip link/focus order | Tab focuses the skip link (`Skip to main content`) first, it is visible with a 2px outline, Enter moves focus to `main-content`, and no positive `tabindex` exists |
| theme toggle & no-FOUC | The blocking pre-paint script follows the color-scheme meta, System follows the OS, explicit Light and Dark choices persist in `ds-theme`, System clears the stored choice, and `ds:theme-change` fires |
| tabs keyboard & click | Arrow keys, Home, and End move between tabs with roving `tabindex`, selection and panels follow, and a real click selects |
| accordion independent panels | Enter and Space toggle panels independently, `aria-expanded` and panel visibility agree, and focus stays on the trigger |
| menu | Arrow keys, Home, typeahead, disabled items, Escape, and selection through `ds:menu-select`, with focus returning to the trigger |
| modal | Focus moves inside the native dialog, Tab reaches both controls, the dialog stays open and modal, Escape closes, and focus returns to the Open modal trigger |
| tooltip | Hover and focus reveal the bubble, `aria-describedby` links trigger and bubble, Escape sets the dismissed state without moving focus, and refocus clears it |
| table sort | Enter on a sort button sorts, moves `aria-sort` to the active column only, announces `Sorted by Reference ascending, 4 rows`, and keeps focus on the button |
| table selection | Native checkboxes, indeterminate select-all, the selected count text, and `ds:table-select` events agree |
| table row actions | ArrowDown opens the quiet row Menu, Enter chooses an item, `ds:table-action` fires with row and action ids, and focus returns to the row trigger |
| breadcrumbs | The overflow disclosure opens on Enter and Space, lists hidden levels, closes on Escape and outside click, and returns focus to the overflow button |
| pagination | Current page is a span with `aria-current="page"`, Previous and Next edge rules hold, page links carry labels, and no buttons sit inside the nav |
| toast | Error toasts persist and announce assertively, success toasts announce politely, `ds:toast` dispatches work, focus pauses the countdown, and dismissal returns focus |
| AuthForm | Empty submit shows `There is a problem`, links inline errors, moves focus to the summary, shows `Enter an email address in the format name@example.com.` for a bad address, and clears each error on edit |
| reduced motion | With `prefers-reduced-motion: reduce` emulated, motion durations zero out, transitions and the spinner animation stop, and accordion, menu, and toast changes apply instantly |

Visual tests live in `tests/browser/visual.test.mjs`. The 8 visual
baselines are `home-light`, `home-dark`, `home-mobile-light`,
`lab-tabs-light`, `lab-tabs-dark`, `lab-table-light`,
`form-template-light`, and `form-template-dark`.

Assertions use real keyboard and mouse events plus DOM reads for
focus, ARIA state, and event payloads (`ds:menu-select`,
`ds:table-select`, `ds:table-action`, `ds:toast`).

## Run it

Build first, then run the harness:
```sh
npm run test:browser
```

`npm run test:browser` runs `npm run build` and then
`node scripts/browser-test.mjs`. It requires Node 22+ and an
installed Google Chrome or Chromium. No dependency install is needed
for the harness itself. Set `CHROME_PATH` to override browser
discovery, for example `CHROME_PATH=/path/to/chrome npm run test:browser`.
A failing test exits with code 1. The harness serves the static
`build/` output from a local static server on 127.0.0.1.

Regenerate visual baselines with:

```sh
npm run test:browser:update
```

Run one test or a subset with a name filter:

```sh
node scripts/browser-test.mjs --filter modal
```

`--filter` matches test names by substring; `--update-snapshots`
(used by `npm run test:browser:update`) rewrites baselines.

## Harness

The harness is `scripts/browser-test.mjs`. It uses Node builtins
only, plus the global WebSocket client available in Node 22+. There
is no Playwright dependency and no Puppeteer dependency.

Key behaviours:

- Chrome discovery reads `CHROME_PATH` first, then platform paths:
  `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` on
  macOS, plus Chromium and other Chrome/Chromium installs on macOS,
  Linux, and Windows.
- Chrome launches headless with `--headless=new` and
  `--remote-debugging-port=0`, so the debug port is ephemeral. The
  harness reads the WebSocket endpoint Chrome prints and connects
  with WebSocket.
- Each CDP command has a 30s timeout (30000 ms). A hung command fails
  the test instead of hanging the run.
- Each test runs in an isolated browser context created with
  `Target.createBrowserContext`, with its own target attached via
  `Target.createTarget` and `Target.attachToTarget`. Theme and
  `localStorage` state therefore never leak between tests.
- A static server serves `build/` on 127.0.0.1 at an ephemeral port.
- Navigation waits for `document.readyState === 'complete'`, then
  settles fonts and images with a bounded race so lazy images cannot
  hang the run.
- Clicks dispatch real mouse events (`Input.dispatchMouseEvent`) at
  the element centre after scrolling it into view. Keys dispatch real
  keyboard events (`Input.dispatchKeyEvent`), including Tab, arrows,
  Enter, Space, and Escape.
- Uncaught page exceptions fail the test. The harness listens for
  `Runtime.exceptionThrown` per session and reports every exception.
- Test modules are every `tests/browser/*.test.mjs` file. Each module
  exports `export default function register({ test })` and registers
  tests with `test('name', async (page) => { ... })`.

## Visual snapshots

Visual tests capture PNG screenshots and compare them byte-for-byte
with baselines in `tests/browser/snapshots/`. A single changed byte
fails the test and the harness writes the actual image to a temp
path for inspection.

Baseline filenames follow `<name>-<platform>-chrome<major>.png`. The
current 8 baselines are the darwin set for Chrome 159:
`home-light-darwin-chrome159.png`, `home-dark-darwin-chrome159.png`,
`home-mobile-light-darwin-chrome159.png`,
`lab-tabs-light-darwin-chrome159.png`,
`lab-tabs-dark-darwin-chrome159.png`,
`lab-table-light-darwin-chrome159.png`,
`form-template-light-darwin-chrome159.png`, and
`form-template-dark-darwin-chrome159.png`. The suite reports these as
`darwin-chrome159` baselines.

Before each capture the harness emulates reduced motion
(`prefers-reduced-motion: reduce`), disables transitions, animations,
and the caret with a test-only style, settles fonts and images, and
waits two animation frames. Captures are deterministic on the same
platform and Chrome major version.

Baselines are platform and Chrome-major specific. Regenerate them in
the matching environment with `npm run test:browser:update`, and
review every updated PNG deliberately before committing. Never update
baselines to hide a failure.

## Known limitations

- Headless CDP Chrome 159: a synthetic Tab wrap inside a native
  `<dialog>` falls to `<body>` instead of wrapping. The modal test
  therefore verifies that Tab reaches both dialog controls, that the
  dialog remains open and modal after the wrap attempt, that Escape
  closes it, and that focus returns to the Open modal trigger. A
  hardware keyboard Tab is trapped by the platform. Hardware
  keyboard and assistive technology checks still need a manual pass.
- Automation does not replace a screen reader pass, a 200% zoom
  check, or touch and manual keyboard checklists. Run the manual
  checklists in `docs/definition-of-done.md` alongside this suite.
- A full run takes about 2 minutes because it builds first and drives
  real Chrome per test.
- There is no Playwright dependency and no Puppeteer dependency, so
  there is no browser download, no driver install, and no test runner
  API to learn. The trade-off is a small hand-written harness.

## Portable recipe for generated sites

The harness and tests are root-repo-only. Copy the recipe below into
a generated site; the starter ships this guide only.

1. Copy `scripts/browser-test.mjs` into the project root. Add two
   package scripts: `"test:browser": "npm run build && node scripts/browser-test.mjs"`
   and `"test:browser:update": "npm run build && node scripts/browser-test.mjs --update-snapshots"`.
   Keep the harness at the same relative path so its `tests/browser`
   and `build/` lookups still resolve, or adjust the two path
   constants at the top of the copy.
2. Create `tests/browser/smoke.test.mjs` (or copy and adapt
   `tests/browser/interactions.test.mjs`) using this shape:
   `export default function register({ test }) { test('...', async (page) => { ... }) }`.
3. Write tests for the skip link moving focus to `main-content`,
   theme persistence across reload, a primary form error summary
   receiving focus on failed submit, table sort and selection
   events, menu, modal, and tooltip focus return to their triggers,
   and reduced motion with `prefers-reduced-motion: reduce`
   emulated.
4. Add light and dark snapshots plus one 360px snapshot with
   `page.screenshot(name, { selector? })`. Use the selector form for
   component regions and the full-page form for templates.
5. Run `npm run test:browser:update` first, open and review every
   PNG baseline, then run `npm run test:browser` to confirm 23/23-style
   green (your own count may differ).
6. In CI, install Chrome or Chromium and set `CHROME_PATH` to the
   binary when it is not on the default platform path.
7. Keep the harness and tests out of the starter copy-in set. The
   starter ships this guide (`docs/browser-tests.md`) only. Generated
   sites copy the harness in themselves.

## Do and do not

Do:

- Run `npm run test:browser` after component, script, or token
  changes that affect behaviour or rendering.
- Review updated baseline PNGs visually before accepting them.
- Use `--filter` to reproduce one failing test quickly.
- Keep tests on real keyboard and pointer events, and assert ARIA
  state and public events (`ds:menu-select`, `ds:table-select`,
  `ds:table-action`, `ds:toast`), not only visible text.
- Set `CHROME_PATH` in CI and document the Chrome major version used
  to generate baselines.

Do not:

- Do not add a Playwright or Puppeteer dependency to make a test
  pass. Fix the harness or the component instead.
- Do not update snapshots with `npm run test:browser:update` to hide
  a regression. Inspect the diff first.
- Do not weaken an assertion to synthetic wrap behaviour in a native
  dialog. Follow the known-limitation pattern instead.
- Do not share browser state between tests. Each test gets its own
  `Target.createBrowserContext` context.
- Do not treat a green suite as a substitute for screen reader, zoom,
  touch, or hardware keyboard checks.

## Verification

Recorded against Node v26.0.0 and Google Chrome 159.0.8154.113 on
macOS (the `darwin-chrome159` baselines). The browser suite passed
23/23 twice (15 interactions + 8 visual baselines), with no baseline
bytes changed between runs.

Static gates at the same revision:

- smoke: 190 checks, all passing, including the four browser checks
- starter sync: 138 files (50 single files, 27 UI, 7 patterns, 10
  sections, 44 cards), `starter:check` in sync
- catalog: 44 components / 45 files, in sync
- audit: 53 root files and 54 starter files, 0 errors / 0 warnings
- contrast: 80/80 AA (48 text pairs at 4.5:1 plus 32 chart pairs at
  3:1, light and dark)
- builds: 8 pages for the root build and 8 pages for the starter
  build, homepage facts unchanged (27 primitives, 7 patterns, 80
  contrast checks)
- doctor: clean
- versions: 1.2.0 everywhere (`VERSION`, root `package.json`,
  `DESIGN.md` frontmatter, `components.json` `systemVersion`)

