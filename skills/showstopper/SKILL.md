---
name: showstopper
description: "Runs an award-level marketing or landing page build end to end (story, direction, type and colour, scroll motion, checks, a shareable demo) and hands each step to the specialist design and motion skill for it. Use when someone asks for a landing page, homepage or product site that should look Awwwards-level, \"kick-ass\", premium or not AI-generated, or asks to plan, pace or review a scroll-driven story page. Not for dashboards or app screens."
---

# Showstopper

The conductor for a landing page that people remember. It owns the order of work, the
handoffs and the checks. The specialist skills own the craft; call them, don't re-derive them.
Which skill does what, with install commands: `references/routing.md`.

## Rules that hold in every phase

1. **Brief a story, not an award.** "Make it award-winning" yields a centred hero, a gradient and a
   fade-in. Write one sentence the page argues, the audience, and the order of beats (problem,
   proof, product, people, ask) before any pixels.
2. **Real material only.** Use the product's real screenshots, data and copy. Never invent customers,
   vendor names, stats or testimonials; label sample data as sample data.
3. **One idea per screen.** Each feature beat gets its own screen and its own small story.
4. **Show options, let the human pick.** Type and colour are taste calls: build a switcher and share
   links, don't decide alone. Never assume a typeface is liked; ask, or offer several.
5. **Measure, don't eyeball.** Pacing, fit, contrast, frame rate and load are numbers. Run
   `scripts/` and report them.
6. **Ask before touching production.** Demos go to a throwaway preview the user owns, marked noindex.
   Do not add branches, domains or deploys to the live site's hosting without a yes.

## Flow

Work top to bottom. Each phase ends with something the user can see.

### 1. Story and direction
- Story: write the beats (rule 1). Decide what each beat *does* on screen, in one line each.
- Directions: produce 2-3 genuinely different directions as static comps. Use `hallmark` for new
  pages, or `design-shotgun` for a comparison board. Run an anti-template pass with
  `design-taste-frontend` or `frontend-design`.
- Stop and get a pick. Building one direction you chose alone wastes the build.

### 2. Type and colour
- Shortlist pairings and palettes for the picked direction (`better-typography`, `better-colors`).
- Check every text/background pair: `node scripts/contrast.mjs palettes.json` (4.5:1 body, 3:1 large).
- Ship them as switchable themes on CSS variables. Normalise display sizes by measured width so a
  font swap does not break layout. Method and the review-panel pattern: `references/type-and-colour.md`.

### 3. Build
- Content in the DOM, server-rendered, real headings; motion is a layer on top, never the content.
- Scope the page's styles so the rest of the site is untouched.
- Three modes from day one: wide screens (full motion), phones (stacked, no pinning),
  `prefers-reduced-motion` (static, everything visible).

### 4. Motion and pacing
Stack: Lenis smooth scroll + GSAP ScrollTrigger (`gsap-react`, `gsap-scrolltrigger`,
`gsap-timeline`). Choreography: `choreograph`. Values: `better-motion`.
- **Pause per beat.** Pin each feature section for at least 200vh of scroll.
- **Scroll drives travel; the clock drives stories.** Movement through space (slides between panels,
  wipes, strike-throughs) follows the scroll. Things that happen *in place* (cards arriving, a log
  typing, a stamp landing) play on time once the section has settled, reset when it is fully off
  screen, and replay on return. A fast scroll must never squash a story into a blink.
- Each pinned section must fit one viewport at 1280x720 in every font option.
- Patterns, timings and pitfalls: `references/motion.md`.

### 5. Verify
Run all of it, report the numbers. Details and targets: `references/verify.md`.
- `node scripts/scroll-audit.mjs <url>`: pin lengths, dropped frames, pin drift, page length.
- Fit check per viewport x font; contrast; keyboard and reduced-motion pass (`better-accessibility`).
- Lighthouse mobile with devtools throttling: performance 90+, accessibility 100, LCP under 2.5 s, CLS under 0.1.
- Motion and craft review: `review-animations`, `animation-performance`, `fix-layout-shift`,
  then `impeccable` (critique/polish) or `design-review` for the whole page.

### 6. Ship a demo, collect opinions
Preview on the user's own host, noindex, review panel on, shareable `?palette=&type=` links.
Hand back: the link, screenshots, the numbers from phase 5, and what is not done.
Steps and gotchas: `references/ship-a-demo.md`. Turn the feedback into rules with `learn-taste`.

## When a specialist skill is missing
Say which one, give its install line from `references/routing.md`, and continue with the rules
above. Never fake its output.
