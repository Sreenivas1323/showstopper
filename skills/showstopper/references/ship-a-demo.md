# Ship a demo

Read in phase 6. The goal is opinions, not a launch.

- Host it somewhere the user owns and that is not the production site (a personal Vercel or
  Netlify project, for example). Ask which account first if there is more than one.
- Send `X-Robots-Tag: noindex, nofollow` (for Vercel, a `headers` entry in `vercel.json`) so the demo
  never competes with the real site in search.
- Turn the review panel on with its env flag on the demo only.
- Forms on a demo usually cannot reach the production backend (CORS, origin checks). Say so in the
  hand-back instead of wiring the demo into live data.
- Vercel blocks a CLI deploy when the latest commit's author is not a member of the team. Deploy from
  a copy without `.git` (rsync excluding `.git`, `node_modules`, `.next`), or add the author.
- Redeploy after each round of changes and re-run the phase 5 checks against the live URL.

Hand-back message, in this order: the link; two or three screenshots; the numbers from phase 5;
what each option in the review panel is; what is not done or not verified.
