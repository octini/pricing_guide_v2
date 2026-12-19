# Content primitives

This guide covers the four small parts that hold a page together:
Avatar, Divider, Link, and Figure with media. Small parts structure
composition without becoming objects. The avatar identifies, the
divider separates, the link navigates, and the figure presents.
Avatars, dividers, and figures stay quiet hairlines in both voices.
Links stay underlined at rest. None of the four carries a shadow, a
new hue, or a new token.

This file lives at `docs/content-primitives.md` and syncs to the
starter with the other docs. The components are
`src/components/ui/Avatar.astro`, `src/components/ui/Divider.astro`,
and `src/components/ui/Figure.astro`. Link is the `.ds-link` utility
class in `src/styles/theme.css`, not a component. There is no Link
component. Use `Button` for actions and `.ds-link` for navigation in
prose and text blocks.

Image policy stays in `docs/imagery.md`. Copy rules stay in
`docs/content-voice.md`: sentence case labels, descriptive links,
and a caption written as a full sentence when the caption carries
the point.

## Avatar

`Avatar.astro` is a quiet hairline identity mark. It is never
interactive and never reads as a button. Use a circle for people and
a rounded square for entities such as projects and teams. The frame
is a 1px border in the border token on paper-raised ground, with
`radius-pill` for the circle and `radius-card` for the square. No
presence or status dot, badge, or tooltip ships in v1.

Sizes are fixed so a photo, initials, or a failed photo never change
the row height:

| Size | Box | Initials type |
|---|---|---|
| `sm` | 24px | caption |
| `md` | 32px (default) | caption |
| `lg` | 40px | body-sm |
| `xl` | 48px | body-sm |

Initials sit on `accent-soft` with `accent-strong` bold text. That
pair already passes AA in both modes (8.50 light, 7.33 dark), so the
dark tokens flip the initials automatically. Initials come from
`name`: first letter of the first word plus first letter of the last
word, uppercase. `Alder & Ash` gives `AA`, `Ada Lovelace` gives
`AL`, and a single word such as `Fieldnote` gives `F`.

A photo fills the fixed box with `object-fit: cover`, so faces and
marks crop cleanly inside circle or square. When there is no `src`,
or when the photo fails to load, the initials show instead. The
fallback is a tiny script that marks the root `is-fallback` and
hides the picture, which reveals the initials underneath with no
motion and no layout shift.

| Prop | Type | Required | Default |
|---|---|---|---|
| `name` |string|yes|—|
| `src` |string|no|—|
| `alt` |string|no|`name`|
| `decorative` |boolean|no|false|
| `size` |`sm` `md` `lg` `xl`|no|`md`|
| `shape` |`circle` `square`|no|`circle`|
| `class` |string|no|—|

Remaining props land on the root span. The `alt` value applies to
the photo only: a non-decorative photo uses `alt` when given and
falls back to `name` when it is not.

```astro
import Avatar from '../components/ui/Avatar.astro';

<Avatar name="Ada Lovelace" src="/people/ada.jpg" />
<Avatar name="Ada Lovelace" />
<Avatar name="Ada Lovelace" decorative />
<Avatar name="Alder & Ash" shape="square" size="lg" />
<Avatar name="Fieldnote" size="sm" />
<Avatar name="Mara Kim" size="xl" />
```

Rules:

- Initials are `aria-hidden`, so assistive technology never hears
  letter names as content.
- With no photo and not decorative, the root is `role="img"` with
  `aria-label` set from `name`.
- With a photo and not decorative, the root carries no `role` or
  `aria-label`, because the picture alt text carries the name.
- Set `decorative` when adjacent visible text already names the
  person. The root then takes `aria-hidden="true"` and the picture
  alt is empty, so the name is never read twice.
- Never make an avatar a link or button. Wrap a whole author row in
  a real link when the row itself navigates, and mark the avatar
  decorative inside it.

## Divider

`Divider.astro` is one quiet hairline: 1px in `var(--border)`, in
both voices. Punch is not applied to structure. The horizontal form
renders the native `<hr>` element with class `ds-divider`, which
assistive technology announces as a separator. The vertical form
renders `role="separator"` with `aria-orientation="vertical"` and
stretches to the height of its flex or grid parent, so place it
inside a row that already has height.

| Prop | Type | Required | Default |
|---|---|---|---|
| `orientation` |`horizontal` `vertical`|no|`horizontal`|
| `decorative` |boolean|no|false|
| `class` |string|no|—|

Remaining props land on the root element.

```astro
import Divider from '../components/ui/Divider.astro';

<Divider />
<div class="meta-row">
  <span>Updated December 2026</span>
  <Divider orientation="vertical" decorative />
  <span>6 minute read</span>
</div>
<Divider decorative />
```

Rules:

- Spacing is external. Layout supplies equal spacing above and
  below through a stack or a margin utility. The divider bakes in
  no margin, label, text, thickness variant, or color variant.
- A divider structures composition between blocks. A border
  builds objects such as cards and inputs. A grouping never relies
  on the line alone, because headings and proximity still carry
  the grouping.
- Set `decorative` when headings and layout already group the
  content. The rule then takes `aria-hidden="true"` and leaves the
  accessibility tree.
- Never place a divider at the start or end of a block, never place
  two rules in a row, and never place one between every list item.

## Links

`.ds-link` is a utility class for navigation in prose and text
blocks. It is not a component, and there is no separate Link
component. Use `Button` for actions. Use `.ds-link` when the words
sit inside a sentence or a paragraph and navigate to another place.

The link is always underlined at rest: `accent-strong` color, 1px
underline, `text-underline-offset` of 0.18em, and skip-ink auto.
Color never travels alone. Hover and `:focus-visible` raise the
underline to 2px. Focus takes the standing ring: 2px solid
`accent-strong` outline with `outline-offset` of 2px. The
`visited` state keeps the same color, because there is no separate
token for it.

```html
<p>Read the <a class="ds-link" href="/guide">setup guide</a> before you start.</p>
```

Rules:

- Link text names the destination or the action, so the link works
  out of context. Never use `Click here`. Never use `Learn more`
  on its own. Write `View the request form` instead.
- Links open in the same window by default. Do not force a new tab
  for ordinary navigation.
- An `external-link` icon is optional and decorative. Pair it with
  visible text, and apply it consistently when you use it at all.
- Inline links take no minimum height, because the text line owns
  the target. A standalone icon-only link still needs a 44px target
  and an `aria-label`, because nothing else names it.
- Keep button labels and link labels distinct in voice: buttons run
  actions, links name places.

## Figures and media

`Figure.astro` presents an image in a semantic `figure` with a
`figcaption` caption below the frame. The frame is quiet in both
voices: a 1px hairline border, `radius-card` corners, overflow
hidden, and paper-raised ground, with no shadow. The same treatment
ships as theme classes (`.ds-figure` and `.ds-media`), so markup
outside the component can use the identical frame. Prose figures in
`.ds-prose` keep their existing styles.

Required props are `src`, `alt`, `width`, and `height`. Alt text is
deliberate every time: write the informative purpose, or pass
`alt=""` for a decorative picture. Width and height reserve the
space before the image loads, and an optional `ratio` reserves the
same space with CSS. A caption is not a replacement for alt text.
Alt serves assistive technology for the picture itself. The caption
serves every reader as context below the picture. The two do
different jobs, so never put the alt text only in the caption.

| Prop | Type | Required | Default |
|---|---|---|---|
| `src` |string|yes|—|
| `alt` |string|yes|—|
| `width` |number|yes|—|
| `height` |number|yes|—|
| `ratio` |`16x9` `2x1` `3x2` `4x3` `1x1`|no|—|
| `fit` |`cover` `contain`|no|`cover`|
| `caption` |string|no|—|
| `credit` |string|no|—|
| `loading` |`lazy` `eager`|no|`lazy`|
| `decoding` |`async` `sync`|no|`async`|
| `sizes` |string|no|—|
| `srcset` |string|no|—|
| `class` |string|no|—|

| Ratio class | Aspect ratio |
|---|---|
| `.ds-media--16x9` | 16 / 9 |
| `.ds-media--2x1` | 2 / 1 |
| `.ds-media--3x2` | 3 / 2 |
| `.ds-media--4x3` | 4 / 3 |
| `.ds-media--1x1` | 1 / 1 |

With no `ratio`, natural proportions rule from `width` and
`height`. With a ratio, the picture fills the frame at 100% width
and height. `fit="cover"` crops to fill, which suits photographs.
`fit="contain"` (`.ds-media--contain`) keeps the whole picture
visible, which suits diagrams that must never crop. Loading stays
`loading="lazy"` with `decoding="async"` by default, so pictures
below the fold stay safe. Use `loading="eager"` only for an
above-the-fold hero. Pair `srcset` and `sizes` for responsive
variants, following `docs/imagery.md`.

```astro
import Figure from '../components/ui/Figure.astro';

<Figure
  src="/images/workshop.jpg"
  alt="Bicycle wheel mounted in a truing stand"
  width={1200}
  height={800}
  ratio="3x2"
  caption="A wheel mounted in the truing stand before final adjustment."
  credit="Alder & Ash workshop"
/>
<Figure
  src="/images/hero.jpg"
  alt="Finished table in a bright workshop"
  width={1600}
  height={900}
  ratio="16x9"
  loading="eager"
/>
<figure class="ds-figure">
  <div class="ds-figure__frame ds-media ds-media--4x3 ds-media--contain">
    <img class="ds-media__img" src="/images/steps.png" alt="Three steps from draft to publish" width="1200" height="900" loading="lazy" decoding="async" />
  </div>
  <figcaption class="ds-figure__caption">Draft, review, and publish in three steps.</figcaption>
</figure>
```

The caption renders in `.ds-figure__caption` below the frame. The
caption text comes first, then a credit line prefixed with `Photo:`
when `credit` is given. The credit line never goes in alt text, and
the caption never repeats the alt word for word. Cropping choices
stay within the five ratios: `16x9`, `2x1`, `3x2`, `4x3`, and `1x1`.

## Accessibility

- Avatar names: decorative avatars take `aria-hidden` so adjacent
  text is read once. Standalone initials-only avatars take
  `role="img"` with `aria-label` from `name`. Photo avatars let the
  picture alt carry the name. Initials stay `aria-hidden` in every
  case, and the `is-fallback` state changes nothing announced.
- Divider semantics: the horizontal `<hr>` and the vertical
  `role="separator"` announce a break in content. Decorative rules
  take `aria-hidden="true"`. Vertical rules carry
  `aria-orientation="vertical"`. Grouping never relies on the line
  alone (WCAG 1.3.1, 1.4.1).
- Link visibility: the underline is always present, so meaning
  never rides on color alone (WCAG 1.4.1). Focus is visible through
  the 2px ring and the thickened underline (WCAG 2.4.7). Link text
  describes the destination (WCAG 2.4.4).
- Figure text equivalents: alt text is required and deliberate,
  with `alt=""` reserved for decorative pictures (WCAG 1.1.1). The
  caption in `figcaption` adds context and never replaces alt.
  Width, height, and ratio reserve space, so loading causes no
  shift. No essential text is baked into the image.
- Targets and keyboard: avatars and dividers are not interactive
  and take no tab stop. Inline links follow natural tab order.
  Standalone icon-only links keep a 44px target.
- Motion: none of the four primitives transitions or animates, so
  reduced-motion safety holds by construction. Contrast stays
  inside the recorded 80/80 AA matrix in both modes.

## Do and do not

Do:

- Use Avatar for identity beside a name, with initials when no
  photo exists or a photo fails.
- Mark an avatar decorative when the name already sits beside it.
- Use Divider to separate finished blocks, with layout spacing
  outside the rule.
- Underline every link at rest, and name the destination in the
  link text.
- Reserve figure space with `width`, `height`, or a ratio class,
  and write alt text by purpose.
- Keep captions and credits below the frame, in sentence case,
  following `docs/content-voice.md`.

Do not:

- Make an avatar a button, a link, or a status dot.
- Bake margins, labels, or extra thickness into a divider.
- Remove the underline, use `Click here`, or use bare `Learn more`.
- Put a caption in place of alt text, repeat the caption in the
  alt, or start alt text with image-of wording.
- Add a shadow, punch border, or overlay text to a figure frame.
- Ship stock, hotlinked, or text-baked imagery. Follow
  `docs/imagery.md` for sourcing and performance.

## Verification

Before a page ships with content primitives, check:

- Avatar: `name` reads correctly as initials (first and last word),
  decorative adjacency reads the name once, standalone initials
  carry `role="img"` and `aria-label`, a broken photo falls back to
  initials at the same fixed size, and no avatar acts as a control.
- Divider: the horizontal form is a real `<hr>`, the vertical form
  carries `role="separator"` and `aria-orientation="vertical"`,
  decorative rules carry `aria-hidden="true"`, and spacing comes
  from layout rather than the component.
- Link: `.ds-link` stays underlined at rest, thickens on hover and
  focus, shows the 2px `outline-offset` ring on `:focus-visible`,
  keeps one color when `visited`, and names its destination in
  words. Actions stay on `Button`.
- Figure: `src`, `alt`, `width`, and `height` are all set, the ratio
  is one of `16x9`, `2x1`, `3x2`, `4x3`, or `1x1` when a ratio class
  is used, `fit` matches the picture (cover for photos, contain for
  diagrams), `loading="lazy"` and `decoding="async"` hold below the
  fold, captions sit in `figcaption`, credits read `Photo:` below
  the caption, and the frame stays a hairline with `radius-card`
  and no shadow.
- Catalog and starter: `catalog/components.meta.json` carries the
  three components, generated cards exist for each, and the starter
  sync copies `Avatar.astro`, `Divider.astro`, `Figure.astro`, and
  this guide byte for byte.
- Built pages: tab order reaches every link with a visible ring,
  at 360px and 200% zoom nothing overflows, dark mode flips from
  the same semantic tokens, and audit plus contrast stay green.
