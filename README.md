# Showstopper

**An orchestrator skill for landing pages that look Awwwards-level, not AI-generated.**

In fashion, the showstopper is the final look of a runway show, the one people remember.

Showstopper doesn't teach one craft. It runs the whole build in order (story, direction, type and colour, scroll motion, checks, a shareable demo) and hands each step to the best specialist skill for it: Hallmark, Impeccable, Emil Kowalski's and Jakub Krehel's skills, the official GSAP skills, gstack and more. It adds the rules the specialists don't cover, and two scripts that measure what usually gets eyeballed.

Works with Claude Code and any agent that reads `SKILL.md` skills.

## Install

```bash
npx skills add Sreenivas1323/showstopper
```

Or as a Claude Code plugin:

```
/plugin marketplace add Sreenivas1323/showstopper
/plugin install showstopper@showstopper
```

Or copy `skills/showstopper/` into `~/.claude/skills/`.

Then ask your agent for a landing page, or name it: *"Use showstopper to build the homepage for …"*.

### The specialists it calls

You don't need all of them. Showstopper tells you which one is missing when it needs it. A good starting set:

```bash
npx skills add Nutlope/hallmark
npx skills add greensock/gsap-skills
npx skills add emilkowalski/skills --skill choreograph --skill review-animations --skill animation-performance
npx skills add jakubkrehel/skills --skill better-typography --skill better-colors --skill better-motion --skill better-accessibility
npx skills add pbakaus/impeccable
```

The full routing table, with what each skill is used for, is in [`skills/showstopper/references/routing.md`](skills/showstopper/references/routing.md).

## What it adds on top of the specialists

- **A story before pixels.** "Make it award-winning" gets you a centred hero, a gradient and a fade-in. Write what the page argues and its beats first.
- **A pause per beat.** Each feature section pins for at least 200vh of scroll.
- **Scroll drives travel; the clock drives stories.** Slides and wipes follow the scroll. Things that happen in place (cards arriving, a log typing, a stamp landing) play on time once the section settles, reset when it leaves, and replay when you come back. A fast scroll never squashes a story into a blink.
- **Options, not guesses.** Palettes and font pairings ship as switchable themes with shareable `?palette=&type=` links, with display sizes normalised by measured font width so a swap never breaks the layout.
- **Numbers, not vibes.** Pin lengths, dropped frames, pin drift, fit at 1280x720, contrast and Lighthouse targets.
- **Demos stay demos.** Preview on your own host with noindex. Nothing touches production without a yes.

## Scripts

```bash
# Pin lengths (vh), page length, dropped frames and pin drift over a real wheel scroll.
# Needs: npm i -D playwright && npx playwright install chromium
node skills/showstopper/scripts/scroll-audit.mjs https://your-page.example --width 1440 --height 900

# WCAG contrast for every text/background pair in every palette. No dependencies.
node skills/showstopper/scripts/contrast.mjs palettes.json
```

Example audit of the page this skill came from:

```
https://…vercel.app/ at 1440x900: 32.1 screens, wheel run 46.4s
  ok   #top                       200vh  drift 0px
  ok   .rw-struck                 200vh  drift 0px
  ok   #show                     1590vh  drift 0px
  ok   #front-row                 200vh  drift 0px
  ok   #ai                        200vh  drift 0px
  ok   #questions                 200vh  drift 0px
  frames 2778, over 34 ms: 0, average 16.7 ms
```

## Layout

```
skills/showstopper/
  SKILL.md                 the flow and the rules (loaded on use)
  references/              routing, motion, type and colour, verify, ship a demo (read when needed)
  scripts/                 scroll-audit.mjs, contrast.mjs
.claude-plugin/            Claude Code plugin and marketplace manifests
CITATIONS.md               every skill, library and source it builds on, with licences
```

## Credits

Showstopper stands on other people's work, linked rather than copied. See [CITATIONS.md](CITATIONS.md).

## License

MIT for the files in this repository. The skills it routes to keep their own licences.
