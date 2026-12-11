# Motion and pacing

Read in phase 4, when building or tuning scroll motion.

## Setup (React / Next.js)
- `gsap`, `@gsap/react`, `lenis`. GSAP and all its plugins (ScrollTrigger, SplitText) are free.
- Register plugins once in a client module. Drive Lenis from GSAP's ticker
  (`gsap.ticker.add(t => lenis.raf(t * 1000))`, `lagSmoothing(0)`, `lenis.on("scroll", ScrollTrigger.update)`).
  Skip Lenis entirely under `prefers-reduced-motion`.
- Every animation inside `useGSAP(..., { scope })` and `gsap.matchMedia()` with three branches:
  wide + motion OK, narrow + motion OK, reduced motion (no branch: the CSS end state shows).

## Pinned beats
- One `ScrollTrigger` with `pin: true, end: "+=200%"` per feature section (more for multi-step scenes).
- A sideways run of panels is one pinned timeline: per panel, `slide (0.6 screens) + settle and hold (1.6)`.
  Express the timeline in screens (1 unit = 100vh) and set `end: () => "+=" + tl.duration() * innerHeight`.
- Mark positions with labels (`look-3`, `story-3`) and drive counters and HUDs from
  `tl.currentLabel()` in the timeline's `onUpdate`. Flip a counter at mid-slide, not at slide start.
- `scrub: 0.5`. Above that, on top of Lenis, motion trails the hand and feels floaty.
- Pinned sections size from the viewport (`svh`, `min()` against the width) so they fit at 1280x720.

## Clock-driven stories (the rule that matters most)
A scrubbed in-place animation plays as fast as the visitor scrolls. Flicking past turns it into a blink.
- Build each in-place story as a paused timeline and give every one the same real length
  (`.duration(1.8)`), so all beats feel equal.
- From the pinned timeline's `onUpdate`: when the playhead passes the panel's settle label and before
  the next slide starts, `story.restart()` once. When the panel is fully off screen (before its own
  slide or after the next panel settles), `story.pause(0)`. Scrolling back replays it.
- A standalone pinned section: `onEnter` / `onEnterBack` restart; a second trigger spanning the
  section plus one viewport resets it on `onLeave` / `onLeaveBack`.
- Phones: `toggleActions: "restart none restart reset"` on each block.
- Keep scroll in charge of spatial travel: panel slides, wipes, strike-throughs.

## Small things that read as craft
- Headline lines rise from a mask (SplitText `mask: "lines"`); revert the split when done, so a later
  font switch re-wraps plain text.
- A strike-through as a `background` on inline text with `box-decoration-break: clone` crosses every
  wrapped line; an absolutely positioned bar does not.
- Magnetic buttons only on `(hover: hover) and (pointer: fine)`.
- Animate `transform`, `opacity`, `clip-path`. Never `width`, `top` or `margin` in a scroll handler.

## Pitfalls seen in real builds
- Starting an element at 0.15 opacity fails contrast audits; start from 0 or from full.
- A fixed card that follows the pointer duplicates content for screen readers: `aria-hidden` it and
  keep the text in the row.
- Pinning a section taller than the viewport hides its bottom; restructure the layout first.
- `next/font` needs literal options in every call; a spread object fails at build time.
