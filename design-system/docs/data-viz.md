# Data visualization

This guide covers charts in Trio and Punch pages. It lives at
`docs/data-viz.md` and syncs to the starter with the other docs.
Photographs, screenshots, and explanatory diagrams follow
`docs/imagery.md` instead.

A chart here is a figure with a job: state a takeaway from data,
then prove it with labeled marks and a table. Color supports the
labels; it never carries meaning on its own. Any chart that
cannot survive being read in grayscale, printed, or skimmed by
keyboard needs to be redrawn, not explained away.

## Choosing a chart

Pick by the question the reader brings, not by decoration:

| Question | Chart |
|---|---|
| Compare values across categories | Bar or column chart |
| Show change over time | Line chart |
| Show parts of a whole | Stacked bar or 100% bar |
| Rank items, especially with long labels | Horizontal bar chart |
| One single value with context | A large stat with its label and unit |

Avoid a pie chart or donut with more than 3 slices; for part to
whole questions use a stacked or 100% bar with direct labels
instead. Also refuse 3D effects, decorative gradient fills,
drop shadow on marks, a dual y-axis, and animated reveals. Each
of those trades accuracy or honesty for novelty.

## Chart rules

- The title states the takeaway in plain language, not the
  chart type. Right under it, one sentence of summary says what
  changed and by how much.
- Bar and column charts start at a zero baseline. Line charts
  may start above zero only when the title and axis say so
  plainly. Units live in the title, axis label, or direct
  labels, and numbers use tabular numerals to align.
- Gridlines and axes are hairlines in the border color. Labels
  use ink for values and muted for axis text.
- Direct labels sit on or beside the marks they describe.
  A legend appears only when direct labels cannot fit, and
  then its order and position match the chart exactly.
- Color is never the only encoding. Pair each series with a
  secondary encoding: position, direct label text, dash
  pattern for lines, marker shape, or pattern fill where a
  fill must repeat.
- Nothing essential hides behind hover, and nothing animates.
  A tooltip may add detail, but every value it shows also
  exists in a label or in the data table, and charts render
  in their final state under reduced motion as well.

## Data color roles

Chart color comes from semantic data tokens in
`tokens/tokens.json`, generated into `dist/tokens.css` and
mapped in the theme. Every role meets at least 3:1 on paper and
on paper-raised in its mode (WCAG 1.4.11 for non-text marks).
Text on or beside a chart still meets 4.5:1 (WCAG 1.4.3 uses
the same paper surfaces; the contrast script gates the text
pairs at 4.5:1). Lowest gated data pair is 4.59:1.

Categorical roles, in fixed order:

| Token | Light | On paper | On paper-raised | Dark | On paper | On paper-raised |
|---|---|---|---|---|---|---|
| data-1 | #7a0e35 | 10.22:1 | 10.82:1 | #ffb3c6 | 9.92:1 | 8.55:1 |
| data-2 | #3f57b8 | 6.08:1 | 6.43:1 | #a9bbff | 8.90:1 | 7.67:1 |
| data-3 | #0e6a55 | 6.18:1 | 6.54:1 | #7fe6cb | 11.16:1 | 9.62:1 |
| data-neutral | #6b5a78 | 5.91:1 | 6.25:1 | #c4b3cc | 8.45:1 | 7.28:1 |

Rules for categorical color:

- Use data-1, data-2, and data-3 in that fixed order for the
  first three series. data-neutral is for Other, totals, and
  unclassified remainder. Maximum 3 categorical series plus
  Other; group anything beyond that into Other.
- Never cycle back to data-1 for a fourth series, and never
  invent a hue outside these roles. No rainbow sequences.
- Status colors are reserved for meaning and never appear as
  data series. Keep a paper gap between adjacent fills (a
  hairline border in the surface color, or a visible gap) so
  neighboring marks never blend.

## Sequential scales

Ordered values (low to high) use this coral sequence, not the
categorical roles:

| Token | Light | On paper | On paper-raised | Dark | On paper | On paper-raised |
|---|---|---|---|---|---|---|
| data-seq-1 | #b81f4d | 5.94:1 | 6.29:1 | #f06085 | 5.32:1 | 4.59:1 |
| data-seq-2 | #9c1743 | 7.58:1 | 8.02:1 | #ff708f | 6.31:1 | 5.44:1 |
| data-seq-3 | #7a0e35 | 10.22:1 | 10.82:1 | #ffb3c6 | 9.92:1 | 8.55:1 |
| data-seq-4 | #57233a | 11.63:1 | 12.30:1 | #ffdbe4 | 13.08:1 | 11.27:1 |

In light mode higher values are darker (data-seq-1 low to
data-seq-4 high); in dark mode higher values are lighter, so
the low to high reading holds. State the direction in words
next to the scale. Never use a gradient as the encoding: four
flat steps with labels, separated by a paper gap or hairline
border, replace any smooth fade. Interpolate nothing.

## Labels and table alternative

Every chart ships with a semantic HTML data table holding the
same values:

- Small data: the full table is visible with the chart.
- Medium data: a summarized visible table (totals, ranges, the
  values the takeaway rests on).
- Large data: a summarized visible table, with the full table
  as a download so the complete data set stays reachable.

The chart itself also carries an accessible name (its title)
and an accessible description (its takeaway summary). Readers
who get the table and the summary have everything the chart
shows; readers who see the chart get direct labels for the
same values. Interactive charts, where points are focusable,
keep keyboard operation and a visible focus ring, and the
tooltip is a supplement to, never a replacement for, labels
and the table.

## Accessible markup

Build charts as figures. The pattern:

```html
<figure>
  <h3 id="chart-title">Requests quoted rose from May to June</h3>
  <p id="chart-summary">Takeaway: quoted requests rose from 8 in May to 12 in June, with won and closed counts unchanged in proportion.</p>
  <svg role="img" aria-labelledby="chart-title" aria-describedby="chart-summary" viewBox="0 0 640 360">
    <title>Quoted, won, and closed requests by month</title>
    <desc>Bar chart. May: quoted 8, won 6, closed 4. June: quoted 12, won 9, closed 5. Data table follows.</desc>
    <rect x="80" y="120" width="60" height="160" style="fill: var(--data-1)" />
    <rect x="160" y="80" width="60" height="200" style="fill: var(--data-2)" />
    <rect x="240" y="160" width="60" height="120" style="fill: var(--data-3)" />
  </svg>
  <table>
    <caption>Requests by month and outcome</caption>
    <thead>
      <tr><th scope="col">Month</th><th scope="col">Quoted</th><th scope="col">Won</th><th scope="col">Closed</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">May</th><td>8</td><td>6</td><td>4</td></tr>
      <tr><th scope="row">June</th><td>12</td><td>9</td><td>5</td></tr>
    </tbody>
  </table>
</figure>
```

Mark rules:

- Marks use `fill: var(--data-1)` (or `var(--data-2)` /
  `var(--data-3)`) and `stroke: var(--data-*)` for lines. Text
  uses `var(--ink)` for values, muted for axis labels, and the
  border token for axis and grid hairlines.
- The `role="img"` svg is labelled by the visible title and
  described by the visible summary. Inside, `<title>` names
  the chart and `<desc>` spells out the values.
- The table uses a `caption`, `th scope` headers
  (`scope="col"` across the top, `scope="row"` down the side),
  and tabular numerals for aligned values.
- Dark mode needs no extra work: data tokens flip with `.dark`
  and both modes pass 3:1 on their surfaces.
- Color is never alone (WCAG 1.4.1): direct labels, position,
  dash, markers, or pattern carry each series beside its color.
  Marks meet 3:1 (WCAG 1.4.11); name, description, and table
  satisfy 1.1.1.

## Do and do not

Do:

- State the takeaway as the title and prove it with direct
  labels, a zero baseline, and a data table.
- Use data-1, data-2, data-3 in fixed order, data-neutral for
  Other, and data-seq-1 to data-seq-4 for low to high values.
- Pair every color with labels or a secondary encoding, and
  keep a paper gap between adjacent fills.
- Keep charts keyboard reachable with visible focus when they
  are interactive, and honor reduced motion by never animating.
- Check the chart in grayscale: labels, order, and table must
  still carry the whole story.

Do not:

- Cycle colors, exceed max 3 categorical series plus Other, or
  borrow status colors as series colors. Status stays reserved
  for meaning.
- Use a pie or donut past 3 slices, 3D effects, gradient fills,
  drop shadow, a dual y-axis, or animation.
- Hide essential values in a hover tooltip, a legend-only
  encoding, or color alone.
- Invent hues or hardcode hex in chart markup (tokens only,
  so both modes stay gated), or ship a chart with no table
  alternative, accessible name, or description.

## Verification

Before a page ships with a chart, check:

- Title states the takeaway, summary states the change, units
  are shown, and bar baselines sit at zero.
- Colors come from the data tokens in fixed order, max 3
  categorical series plus Other, sequential steps labeled low
  and high, and status colors absent from series roles.
- Direct labels or a secondary encoding (dash, markers,
  pattern, position) accompany every color, with a paper gap
  between adjacent fills and tabular numerals on values.
- The visible data table matches the chart values, with a
  caption and `th scope` headers; medium data is summarized
  and large data is downloadable.
- Markup follows the figure pattern: `role="img"`,
  `aria-labelledby`, `aria-describedby`, `<title>`, `<desc>`,
  and token-based fills such as `var(--data-1)`.
- Keyboard focus reaches interactive points with a visible
  ring, hover tooltips add nothing essential, and reduced
  motion leaves a static, complete chart.
- Contrast rechecked after any token change, plus a grayscale
  pass: the chart still reads through labels, order, and the
  table, with chart pairs at 3:1 and text pairs at 4.5:1.
