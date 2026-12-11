# Type and colour options

Read in phase 2, when building switchable themes.

## Themes on variables
- Put every colour the page uses behind names that describe a job, not a hue: `--season` (big
  surfaces), `--on-season`, `--accent`, `--on-accent`, `--deep` and `--deep-em` (one dark section),
  `--tone-b`, `--tone-c` (alternating panels). Each palette sets all of them on
  `[data-palette="name"]`.
- Type the same way: `--display`, `--dw` (weight), `--dtrack`, `--dvar` (variation settings),
  `--em-style` (italic for serifs, colour emphasis for grotesques), `--sans`.
- When the emphasis colour equals the surface colour, reset it on that surface or the word vanishes.

## Normalise display sizes by measured width
Fonts at the same `font-size` differ in width by up to 2x, so a swap breaks the layout.
1. In the browser, render the hero word (for example "Operating") at 100px in each pairing,
   off screen, after `document.fonts.load(...)`.
2. `scale = referenceWidth / fontWidth`, capped at about 1.25 so condensed faces do not get too tall.
3. Store it as `--dscale` per pairing; write every display size as `calc(<vw> * var(--dscale))`.

Fonts not in the default pairing should not preload; they download only when picked.

## Review panel (demo only)
- A small fixed panel lists palettes (with swatches) and pairings (each label set in its own font).
- Choosing writes `?palette=&type=` with `history.replaceState`; a "copy link" button lets reviewers
  send back exactly what they mean. Read the params on mount.
- After a switch, wait for `document.fonts.ready`, then `ScrollTrigger.refresh()`.
- Gate it behind an env flag set only on the demo host, so it can never ship to the real site.
- It must fit the viewport without scrolling: a 4-column grid at desktop, 2 on phones.

## Contrast
`node scripts/contrast.mjs <palettes.json>` checks every text/background pair per palette.
Body text needs 4.5:1, large display text 3:1.
