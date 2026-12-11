# Verify

Read in phase 5. Report numbers, not impressions.

| Check | How | Target |
|---|---|---|
| Pin lengths | `scripts/scroll-audit.mjs` | every feature pin ≥ 200vh (run at a desktop size; a phone run finds no pins by design and exits 1) |
| Smoothness | `scripts/scroll-audit.mjs` (wheel scroll, end to end) | 0 frames over 34 ms on a dev laptop |
| Pin drift | `scripts/scroll-audit.mjs` | ≤ 2 px while pinned |
| Page length | `scripts/scroll-audit.mjs` | know it; over ~35 screens, cut holds |
| Clock stories | sit inside a pinned beat without scrolling, sample its items at 0.7 s / 1.2 s / 1.8 s | items arrive over time, all present by ~2 s; gone after scrolling far away; replay on return |
| Fit | every pinned section at 1280x720, 1440x900, 1920x1080 in every font option | content bottom ≤ viewport height, no row overflow |
| Contrast | `scripts/contrast.mjs` + Lighthouse | 4.5:1 body, 3:1 large |
| Load | Lighthouse mobile, `--throttling-method=devtools`, on a production build | perf 90+, a11y 100, LCP < 2.5 s, CLS < 0.1 |
| Modes | phone width, and `prefers-reduced-motion: reduce` | no pins on phones; reduced motion shows every item, no pin spacers |
| Errors | browser console during the full scroll | none from the page's own code |

Lighthouse: `npx lighthouse <url> --form-factor=mobile --throttling-method=devtools --output=json`.
The default simulated throttling can read a page that renders fine as much slower; quote which
method you used.

If the largest paint is slow: inline the page CSS for first-time visitors (Next.js
`experimental.inlineCss`), preload only the hero image, and stop preloading fonts other pages use.
