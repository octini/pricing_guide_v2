# Imagery

This guide covers photographs, screenshots, diagrams, and
illustrations in Trio and Punch pages. It lives at
`docs/imagery.md` and syncs to the starter with the other docs.
Charts built from data follow `docs/data-viz.md` instead.

Evidence over decoration is the whole policy in one line. The
brand is type, color, and structure led. Written content carries
all essential information, and an image supplements the writing
only when it adds information the words cannot carry as well:
showing something real, or explaining how something works.

## When to use images

Use an image only when at least one of these is true:

- It shows something real that words describe poorly, such as a
  product, a place, a material, or a finished piece of work.
- It explains a task or a spatial relationship, such as a diagram
  of steps, a screenshot of the exact control to press, or a
  flat diagram of how parts connect.
- It is a portrait or avatar that identifies a real person next
  to their name, role, or words.

If the heading and body text already say it, leave the image out.
A decorative picture on a task page, a form, an error state, or a
data page is refused. Decoration is not a neutral choice here: it
slows the page, competes with the task, and can imply a claim the
writing never made.

## Sourcing and illustration

Allowed sources:

- Real photographs of real people, places, or products, taken or
  licensed for this use, with credit where a credit is due.
- Screenshots of the real interface, cropped to remove personal
  details that are not part of the point.
- Flat diagrams and simple illustrations redrawn from tokens:
  boxes, lines, and arrows in ink, muted, accent-soft, and the
  support soft tints. Flat diagrams explain; they do not sell a
  feeling.
- CSS figures and patterns built from system tokens, when a
  diagram is really just labeled structure.

Refused sources:

- Generic stock photography staged to look candid, including
  posed handshakes and identikit professionals.
- AI-generated or manipulated imagery presented as real. An
  illustration is fine when it is honestly a diagram; a
  synthetic photograph is not.
- Gradient washes, glow, blobs, and 3D rendered decoration.
- emoji, clip art, and sticker collages used as imagery.
- Line illustrations that draw people. People appear only in
  real photographs, so no drawn figure ever stands in for a
  person.
- Images with text baked in. Words belong in HTML, where they
  can be read, searched, translated, and resized.
- Watermarked previews, unlicensed images, and images taken
  without permission.

Every image needs a source check before it ships: who made it,
what license or permission covers this use, whether the people
in it consented, and whether the people shown fit the setting
authentically rather than as a stock casting call. Authentic,
inclusive imagery means real subjects in real contexts. Never
invent a photographer credit; when no credit is required by the
license, the caption still says what the image shows.

## Aspect ratios and framing

Crop to one of five ratios. Reserve the space before the image
loads with explicit `width` and `height`, or CSS `aspect-ratio`,
so the layout does not jump.

| Ratio | Use | Generated size at 1200px wide |
|---|---|---|
| 16:9 | Hero image, landscape embed, video poster | 1200 × 675 |
| 2:1 | Optional wide band only, when a subject needs width | 1200 × 600 |
| 3:2 | Photography default (the standard camera ratio) | 1200 × 800 |
| 4:3 | Editorial images and card imagery | 1200 × 900 |
| 1:1 | Avatars and thumbnails | 800 × 800 |

Framing is quiet. An image sits in a hairline frame: a 1px
`border-border` outline, `radius-card` corners, and no punch
shadow. Inside a `data-voice="quiet"` wrapper or a prose figure
the same frame holds; punch borders and hard shadows stay for
controls, not pictures. Put no text, buttons, or badges over an
image.

Do not use oval, circle (except a true avatar crop), blob, or
other irregular masks. One calm rectangle per image keeps a
page of photographs readable as a set.

Caption and credit sit immediately below the figure, in the
caption type role, in muted text. The caption names what is
shown and any credit line the license requires.

```html
<figure class="ds:rounded-card ds:border ds:border-border ds:overflow-hidden">
  <img src="/images/workshop.jpg" alt="Bicycle wheel mounted in a truing stand" width="1200" height="800" loading="lazy" decoding="async" srcset="…" sizes="…" />
  <figcaption class="ds-type-caption ds:text-muted">Caption · Photo: Name</figcaption>
</figure>
```

## Alt text and captions

Alt text decision tree, applied to every image:

1. Is the image decorative only? Then the alt is empty:
   `alt=""`. The image is removed from the accessibility tree
   and carries no information.
2. Does the image add information beyond the surrounding text?
   Write alt text that states the purpose and the essential
   content in at most two sentences. Describe what a reader
   needs from the image, not a full visual inventory.
3. Is the image a link with no other link text? The alt
   describes the destination or action, in the words a reader
   would expect from the link itself.
4. Does the caption or body text already say the same thing?
   Shorten the alt or mark the image decorative. Alt text never
   repeats the caption word for-word.

Rules that hold in every branch:

- Never start alt text with "Image of" or "Photo of". Assistive
  technology already announces the element as an image.
- Never name the photographer in alt text. Credit belongs in
  the caption.
- Text that matters is never only in the image. If an image
  contains essential words, write those words in the page.
- A complex image (a chart, a dense diagram, a screenshot with
  many values) gets a text equivalent: a long description, a
  structured summary, or a data table. See `docs/data-viz.md`
  for charts.

## Performance

- Serve AVIF or WebP first, with a sensible fallback format for
  older browsers.
- Provide responsive variants with `srcset` and `sizes` matched
  to the rendered slot, not the stored file size.
- Always set `width` and `height`, or reserve space with CSS
  `aspect-ratio`, to prevent layout shift while images load.
- Use `loading="lazy"` for every image below the fold. Above
  the fold images load normally; nothing here needs an eager
  hero exception by default.
- Use `decoding="async"` so a large image does not block
  rendering of the text around it.
- Aim for under 500 KB per image at the largest delivered size.
  Recompress or resize anything larger.
- No autoplay video anywhere. A still poster frame carries the
  visual job without motion or data cost.
- No external hotlinks and no image CDNs. Every asset is served
  locally from the project, so licensing and weight stay owned
  and auditable.

## Dark mode

Some images are built for one mode. A photograph usually works
in both, but a diagram drawn in ink on paper may not survive
dark plum paper.

- Produce paired assets: a light version and a dark version of
  the same image, swapped with `.dark` CSS or a `<picture>`
  element. The two versions carry the same alt text, word for
  word, because the information does not change with the mode.
- Redraw a diagram that fails on dark surfaces. Do not invert
  colors blindly; tints that were backgrounds in light mode
  become contrast problems in dark mode.
- Inline SVG diagrams use `currentColor` or semantic token
  variables for strokes and fills, plus transparent backgrounds
  where the surface shows through. Token-driven SVG flips with
  the mode automatically and needs no paired asset.

## Do and do not

Do:

- Add a caption and credit to every informative image.
- Crop to 16:9, 2:1, 3:2, 4:3, or 1:1 and frame it quietly with
  a hairline border, `radius-card`, and no punch shadow.
- Write alt text by purpose: informative purpose, empty for
  decorative, destination for linked images.
- Keep written content complete without the image. The image
  supplements; it never replaces.
- Check license, permission, and consent before shipping, and
  keep images under 500 KB with lazy loading below the fold.

Do not:

- Use stock, AI-generated, or manipulated imagery presented as
  real, and do not use emoji, clip art, gradients, or 3D sheen
  as decoration.
- Draw people in line illustrations.
- Bake text into an image, or cover an image with overlaid
  text or controls.
- Start alt text with "Image of", name the photographer in alt
  text, or repeat the caption in the alt.
- Hotlink external images, autoplay video, or ship a watermark
  preview.
- Use oval or irregular masks, or punch borders and shadows on
  figures.

## Verification

Before a page ships with imagery, check:

- Every image has a stated job: real subject, task help, or
  identification. Decorative-only images on task pages are gone.
- Source, license, permission, and consent are on record, and
  the credit line matches the license terms.
- Every informative image has a caption and credit, a quiet
  hairline frame, and one of the five ratios reserved in layout.
- Alt text follows the decision tree: purpose in two sentences
  or fewer, `alt=""` for decorative, no "Image of", no
  photographer name, no caption repeat.
- Essential text exists in HTML, never only baked into pixels.
- Files are local, in AVIF or WebP with fallback, sized with
  `srcset` and `sizes`, dimensioned with `width` and `height`
  or `aspect-ratio`, lazy below the fold, async decoded, and
  under 500 KB.
- Dark mode checked: paired assets swapped where needed with
  identical alt text, or token-driven SVG with `currentColor`.
- Built HTML inspected for `figure` and `figcaption` markup and
  for a quiet wrapper or prose figure where the voice is quiet.
