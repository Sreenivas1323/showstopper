# Routing: which skill does what

Read when you need to pick a specialist, or tell the user what to install.
Every skill below is someone else's work; full credits and licences are in the repo's `CITATIONS.md`.
Install with the open `skills` CLI (`npx skills add <owner/repo> --skill <name>`) or by copying the
skill folder into your agent's skills directory.

| Phase | Need | Skill | Source repo | Install |
|---|---|---|---|---|
| 1 | New page from a prompt, looks designed not generated | `hallmark` | Nutlope/hallmark | `npx skills add Nutlope/hallmark` |
| 1 | Several directions side by side, collect feedback | `design-shotgun` | garrytan/gstack | gstack install (see its README) |
| 1 | Anti-template aesthetic direction | `design-taste-frontend` | Leonxlnx/taste-skill | `npx skills add Leonxlnx/taste-skill` |
| 1 | Aesthetic direction and type choices | `frontend-design` | anthropics/skills | `npx skills add anthropics/skills --skill frontend-design` |
| 1, 5 | Design, critique, audit and polish a whole page | `impeccable` | pbakaus/impeccable | `npx skills add pbakaus/impeccable` |
| 2 | Type scale, font features, wrapping | `better-typography` | jakubkrehel/skills | `npx skills add jakubkrehel/skills --skill better-typography` |
| 2 | Palettes, tokens, contrast | `better-colors` | jakubkrehel/skills | `npx skills add jakubkrehel/skills --skill better-colors` |
| 3 | Grouping, alignment, responsive structure | `better-layout` | jakubkrehel/skills | `npx skills add jakubkrehel/skills --skill better-layout` |
| 3 | Radius, shadows, optical alignment | `better-ui` | jakubkrehel/skills | `npx skills add jakubkrehel/skills --skill better-ui` |
| 3 | Interaction and detail philosophy | `emil-design-eng` | emilkowalski/skills | `npx skills add emilkowalski/skills --skill emil-design-eng` |
| 4 | GSAP in React/Next: `useGSAP`, cleanup | `gsap-react` | greensock/gsap-skills | `npx skills add greensock/gsap-skills` |
| 4 | Pinning, scrub, containerAnimation | `gsap-scrolltrigger` | greensock/gsap-skills | (same repo) |
| 4 | Sequencing, labels, nesting | `gsap-timeline` | greensock/gsap-skills | (same repo) |
| 4 | What moves, in what order, overlap | `choreograph` | emilkowalski/skills | `npx skills add emilkowalski/skills --skill choreograph` |
| 4 | Exact durations, easing, distances | `better-motion` | jakubkrehel/skills | `npx skills add jakubkrehel/skills --skill better-motion` |
| 4 | Where motion would help, and where not | `find-animation-opportunities` | emilkowalski/skills | `npx skills add emilkowalski/skills --skill find-animation-opportunities` |
| 5 | Motion code review, high bar | `review-animations` | emilkowalski/skills | `npx skills add emilkowalski/skills --skill review-animations` |
| 5 | Frame budget, jank | `animation-performance`, `gsap-performance` | emilkowalski/skills, greensock/gsap-skills | as above |
| 5 | Layout shift from fonts and images | `fix-layout-shift` | emilkowalski/skills | `npx skills add emilkowalski/skills --skill fix-layout-shift` |
| 5 | Keyboard, ARIA, reduced motion, WCAG 2.2 | `better-accessibility` | jakubkrehel/skills | `npx skills add jakubkrehel/skills --skill better-accessibility` |
| 5 | Designer's-eye QA of the live page | `design-review` | garrytan/gstack | gstack install |
| 5 | Functional QA, page speed | `qa`, `benchmark` | garrytan/gstack | gstack install |
| 6 | Turn feedback into lasting rules | `learn-taste` | emilkowalski/skills | `npx skills add emilkowalski/skills --skill learn-taste` |

Also worth reading, not installing as a dependency: `premium-web-design`
(davila7/claude-code-templates, a blacklist of AI-design tells) and `awwwards-animations`
(DevMartinese/awwwards-animations-skill, Lenis + GSAP recipes; no licence, so link only).

Overlaps: `hallmark`, `impeccable`, `design-taste-frontend` and `frontend-design` all steer
direction. Use one per phase, not all four; prefer whichever the user already has installed.
