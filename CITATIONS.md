# Citations

Showstopper is an orchestrator. It decides the order of work and when to hand off; the craft lives
in the skills and libraries below, written by other people. Showstopper **links to** them and tells
your agent when to call them. It does not copy or bundle their files. Install them from their own
repositories, under their own licences.

Star counts and licences were checked on 12 December 2026.

## Skills it routes to

| Skill(s) | Author / repo | Licence | Used for |
|---|---|---|---|
| `hallmark` | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) (`skills/hallmark`) | MIT | New pages that look designed, not generated (phase 1) |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | Design, critique, audit and polish (phases 1 and 5) |
| `design-taste-frontend` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (`skills/taste-skill`) | MIT | Anti-template aesthetic direction (phase 1) |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) (`skills/frontend-design`) | see repo | Aesthetic direction and type choices (phase 1) |
| `design-shotgun`, `design-review`, `qa`, `benchmark` | [garrytan/gstack](https://github.com/garrytan/gstack) | MIT | Direction boards, designer's-eye QA, functional QA, page speed |
| `emil-design-eng`, `choreograph`, `find-animation-opportunities`, `review-animations`, `animation-performance`, `fix-layout-shift`, `learn-taste` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT | Interaction philosophy, choreography, motion review, frame budget, layout shift, turning feedback into rules |
| `better-typography`, `better-colors`, `better-layout`, `better-ui`, `better-motion`, `better-accessibility` | [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | MIT | Exact values for type, colour, layout, surfaces, motion; WCAG 2.2 review |
| `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance` (and the rest of the set) | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | MIT | Correct GSAP: `useGSAP`, pinning and scrub, timelines, performance |
| `design-system` and siblings (optional) | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | Design-system generation if the page needs one |

## Read, credited, not required

| Source | Licence | What it contributed |
|---|---|---|
| `premium-web-design` in [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates) | MIT | The idea of a blacklist of AI-design tells (default fonts, purple gradients, hero-cards-testimonials order) |
| [DevMartinese/awwwards-animations-skill](https://github.com/DevMartinese/awwwards-animations-skill) | none stated | A library decision matrix and Lenis + GSAP setup notes. No licence, so it is linked only; nothing is copied from it |
| [skillselion: Awwwards website skills for Claude Code](https://skillselion.com/guides/awwwards-website-skills-claude-code) | n/a (article) | The starting reading list, and "brief the concept, not the award" |

## Libraries and tools the workflow uses

- [GSAP](https://gsap.com/) with ScrollTrigger and SplitText ([greensock/GSAP](https://github.com/greensock/GSAP)), free for all uses
- [Lenis](https://github.com/darkroomengineering/lenis) by darkroom.engineering, MIT
- [Playwright](https://playwright.dev/) for `scripts/scroll-audit.mjs`, Apache-2.0
- [Lighthouse](https://github.com/GoogleChrome/lighthouse) for load and accessibility scores, Apache-2.0
- [WCAG 2.2 contrast ratio](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio), the formula in `scripts/contrast.mjs`
- [`skills` CLI](https://skills.sh) for installs

## What is original here

The phase order, the rules in `SKILL.md`, the references (`motion.md`, `type-and-colour.md`,
`verify.md`, `ship-a-demo.md`) and both scripts. They were distilled from building a scroll-story
landing page for a fashion-tech product in November and December 2026, including the mistakes:
scroll-scrubbed stories that blinked past on a fast scroll, pinned sections taller than the
screen, fonts that broke the layout when swapped, and a contrast miss at 4.35:1.

If you are an author listed here and want a description corrected or your work removed, open an issue.
