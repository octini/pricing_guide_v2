# Brand

Trio + Punch is warm paper, plum ink, and one coral punch. This guide (kept at `docs/brand.md`) covers the brand mark, the local icon and share-card assets shipped in `public/`, and the metadata defaults `src/layouts/Base.astro` emits on every page. Everything here is local to the project: no external requests, no CDN fonts, no remote brand packs.

## Mark

The mark is a punch dot tile: a rounded paper tile with a plum-ink keyline and one large coral dot centred inside it. It is drawn on a 64-unit viewBox — tile `<rect x="2" y="2" width="60" height="60" rx="14">` filled paper `#fbf8f5` with a 4-unit `#30203a` stroke, plus `<circle cx="32" cy="32" r="15">` filled coral `#ff708f`. The dot is about half the tile width, so it stays readable when the mark shrinks to tab size.

Palette (exact values, from the semantic tokens in `tokens/tokens.json`):

- Paper `#fbf8f5`, raised `#ffffff`, ink `#30203a`, muted `#6b5a78`, border `#e3d2cc`.
- Coral accent `#ff708f`, accent-strong `#7a0e35`, accent-soft `#ffdbe4`.
- Supports: periwinkle `#7894ed`, mint `#66dfbf`.
- Dark: paper `#241a2e`, raised `#332539`, line `#4a3a56`, ink `#fbf8f5`, muted `#c4b3cc`, accent-strong `#ffb3c6`.

In dark browser chrome the adaptive SVG favicon swaps the tile to dark paper `#241a2e` and the keyline to paper `#fbf8f5`; the coral dot never changes.

Clear space: keep at least the dot radius (15 units, roughly 25% of the tile width) of empty space on every side of the mark. Do not let type, rules, or other marks enter that clear space.

Minimum sizes: never render the mark below 16px (the favicon floor); use 32px as the minimum for UI placements such as headers and footers, and prefer 48px or larger where space allows.

Header relation: the Header brand mark remains the coral dot on its own — the small dot beside the wordmark in page chrome. The tile is the site icon and share mark: favicon, home-screen icons, manifest icons, and the large mark on the share card. Same dot, two jobs; do not merge them into one drawing.

Do:

- Use the shipped files in `public/` as-is, at their listed sizes.
- Keep the trio palette only: paper, ink, coral, and the two supports on the share card.
- Let the SVG favicon adapt in dark chrome; keep raster icons on solid paper.

Don't:

- Don't recolour the mark, add gradients, extrude it, or add drop shadows or outlines beyond the built-in keyline.
- Don't bake text into icons — icons carry no words, so small sizes stay clean.
- Don't rotate, stretch, or squash the mark, and don't place it on low-contrast surfaces.
- Don't use emoji or pictograph substitutes, and don't hotlink external brand assets.

## Assets

All nine brand assets ship as local files under `public/` and are served from the site root. There are no external requests: every path below is same-origin. The SVG files are the editable masters; the PNG and ICO files are generated rasters shipped alongside them. To regenerate a raster, render its SVG master at the listed size with any SVG renderer (for example a browser export or an image tool); the apple touch icon and maskable icon have their solid paper backgrounds baked in.

| Path | Size | Purpose and usage |
| --- | --- | --- |
| `public/favicon.svg` | scalable (64 viewBox) | Modern browser tab icon; adaptive in dark chrome via a `prefers-color-scheme: dark` rule that swaps tile and keyline. |
| `public/favicon.ico` | 32×32 | Legacy favicon fallback for browsers and tools that still ask for `.ico`; light tile. |
| `public/apple-touch-icon.png` | 180×180 | iOS home-screen icon; solid paper background, full bleed, no transparency, no auto-invert. |
| `public/icon-192.png` | 192×192 | Web app manifest icon (`purpose: any`); transparent corners outside the rounded tile. |
| `public/icon-512.png` | 512×512 | Web app manifest icon (`purpose: any`) for large install surfaces; transparent corners. |
| `public/icon-maskable-512.png` | 512×512 | Maskable manifest icon; full-bleed paper with the mark inside the central 80% safe zone so platform masks never clip it. |
| `public/site.webmanifest` | JSON | Manifest: name `Trio + Punch Design System`, short_name `Trio + Punch`, `start_url` `/`, `display` `browser`, `background_color` and `theme_color` paper `#fbf8f5`, icons 192/512 `any` plus the 512 maskable. |
| `public/og-card.svg` | 1200×630 | Editable vector master of the share card; edit copy here, then re-render the PNG. |
| `public/og-card.png` | 1200×630 | Raster share image referenced by the default `image` prop in `Base`. |

`Base.astro` links these assets on every page: `favicon.ico` at 32×32, then `favicon.svg`, then `apple-touch-icon.png`, then `site.webmanifest`.

## Share card

The share card (`og-card.png`, master `og-card.svg`) is a 1200×630 editorial paper card: paper background `#fbf8f5`, a 2px ink keyline inset 36px, an eyebrow `PORTABLE DESIGN SYSTEM · V1.2`, the headline “Warm paper, plum ink, and a little punch.” set in a display stack, a supporting line (“Semantic tokens, accessible components, one coral accent.”), the swatch trio (coral, periwinkle, mint) beside the wordmark `Trio + Punch`, and the punch dot tile large on the right. Safe margins keep every element at least 64px from the card edges inside the keyline, so chat clients that crop aggressively still show the headline.

Default alt text is `Trio + Punch — warm paper, plum ink, and a little punch.` (the `imageAlt` default in `Base`). To adapt the card for another site, edit the copy in `og-card.svg` and re-render `og-card.png` at 1200×630. Don't put critical text only in tiny thumbnails: the headline must survive being shown at a few hundred pixels wide, and the alt text carries the same message for assistive tech and link previews that drop images. Social platforms need an absolute URL for the image; `Base` generates that absolute URL from the `site` config or an absolute `image` prop (see below), never a relative path.

## Base metadata defaults

`src/layouts/Base.astro` owns the document head for every page. Its props, types, and defaults:

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `string` | `Trio + Punch — Design system` |
| `description` | `string` | `Warm paper, plum ink, and a little punch. A portable, accessible design system built on semantic tokens.` |
| `lang` | `string` | `en` |
| `canonical` | `string` | undefined (no canonical link emitted) |
| `image` | `string` | `/og-card.png` |
| `imageAlt` | `string` | `Trio + Punch — warm paper, plum ink, and a little punch.` |
| `siteName` | `string` | `Trio + Punch` |
| `type` | `string` | `website` |
| `themeColorLight` | `string` | token-derived light paper (`#fbf8f5` from `tokens/tokens.json`) |
| `themeColorDark` | `string` | token-derived dark paper (`#241a2e` from `tokens/tokens.json`) |
| `imageWidth` | `number` | `1200` |
| `imageHeight` | `number` | `630` |
| `dark` | `boolean` | `false` (legacy initial-class seed; the pre-paint script may override it) |

The theme-color defaults are derived from the token file at build time — the semantic paper aliases resolve to primitive paper 50 (light) and paper 900 (dark) — so this layout file contains no literal colour values. Pages may override `themeColorLight` / `themeColorDark` with their own colours.

Simple page usage — set a unique title and description per page:

```astro
---
import Base from '../layouts/Base.astro';
---
<Base title="Fieldnote — Publish your first guide" description="A short guide to publishing your first fieldnote.">
  <!-- page content -->
</Base>
```

Configured site usage — set `site` once in `astro.config.mjs`, then relative values resolve to absolute URLs:

```js
// astro.config.mjs
site: 'https://example.com',
```

With `site` configured, the default relative `image` (`/og-card.png`) and an optional relative `canonical` such as `canonical="/guide/"` resolve against `Astro.site` into absolute URLs. Alternatively, pass absolute `canonical` or `image` URLs as props and no `site` config is needed for those tags.

Absolute-only URL policy: `Base` resolves `canonical` and `image` with `new URL(value, Astro.site)` when a site is configured, accepts only `http:`/`https:` results, and otherwise passes the value through `new URL(value)` on its own. Without `site` configured and with a relative `image` or `canonical`, no canonical or image tags are emitted at all — never a bare relative path, never a localhost or development origin. There is no fake domain anywhere in the defaults. Pass absolute URLs to override.

Tag order in the emitted head:

1. `<meta charset="utf-8">`
2. viewport meta (`width=device-width, initial-scale=1`)
3. `<meta name="color-scheme" content="light dark">`
4. The blocking inline pre-paint theme script, immediately after `color-scheme` and before everything else — the no-FOUC order is preserved (no FOUC, no flash of the wrong theme). The script is unchanged by the metadata work.
5. `<title>` and the `description` meta
6. Canonical link (only when an absolute canonical URL resolves)
7. Two `theme-color` metas, light and dark, each with its `prefers-color-scheme` media
8. Icon links: `favicon.ico` (32×32), `favicon.svg`, `apple-touch-icon.png`, `site.webmanifest`
9. `og:type`, `og:site_name`, `og:title`, `og:description`
10. Conditional `og:url`, then the conditional image set: `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`
11. Conditional Twitter set (only when the image URL resolves): `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`

`<html lang={lang}>` carries the `lang` prop, so non-English pages set `lang` instead of editing the layout.

Adaptation checklist for a new project:

- Set `site` in `astro.config.mjs`, or pass absolute `canonical`/`image` URLs, so share tags resolve.
- Give every page a unique `title` and `description`; don't leave the defaults on real pages.
- Write real `imageAlt` text describing the share image each page uses.
- Replace the brand assets in `public/` (mark, icons, manifest, share card) for another project, and update `siteName`/`themeColorLight`/`themeColorDark` defaults if the palette changes.
- Test the favicon in light and dark browser chrome, and both theme-color metas.
- Keep the metadata defaults rather than blanking props: an omitted `description` still emits the default description.

## Accessibility and theming

- The mark reads by shape, not colour alone: a rounded square, a keyline, and one large centred dot survive greyscale, dark chrome, and small tab widths. Icons are decorative next to visible page text and carry no baked-in words for assistive tech to miss.
- Share imagery gets alt text: `imageAlt` defaults to a full description of the card, and `og:image:alt` / `twitter:image:alt` emit it whenever the image resolves.
- `theme-color` metas match the papers: light `#fbf8f5`, dark `#241a2e`, token-derived so they track `tokens/tokens.json`.
- The `color-scheme` meta and the pre-paint script order are preserved exactly, so the persisted or system theme still settles before first paint with no FOUC.
- The apple touch icon is solid paper with no transparency and is never auto-inverted; the maskable icon keeps key content inside the central safe zone.
- The dark SVG favicon adapts its tile and keyline while the coral dot stays constant.
- The share card SVG uses no external fonts: its font stacks fall back locally (system sans/display stacks) when the brand fonts are unavailable, and it makes no external requests.
- Palette contrast is owned by the token system (see `docs/accessibility.md`); brand colours here are the same token values, not new hues.

## Verification

Phase checks for this guide and the asset set:

- Brand assets complete and local: all nine files exist under `public/` (`public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, `public/site.webmanifest`, `public/og-card.svg`, `public/og-card.png`), PNG dimensions match 32/180/192/512 and 1200×630, the ICO header parses, the manifest JSON parses, and no asset references an external URL.
- Base metadata defaults and no-FOUC: built pages carry the default `description`, both `theme-color` metas, `og:title`, `og:type`, `og:site_name`, the favicon/apple/manifest links, and `<html lang="en">`; without a configured site, no `og:image` or `twitter:card` is emitted; the pre-paint script still sits after the `color-scheme` meta and before `<title>`.
- Sizes on record: favicon 16px floor and 32px ICO, apple touch icon 180, manifest icons 192 and 512, maskable 512 with its safe zone, share card 1200 by 630.
- Starter sync: `docs/brand.md` and the nine `public/` assets are copied byte-for-byte into `starter/` by `scripts/sync-starter.mjs`.
