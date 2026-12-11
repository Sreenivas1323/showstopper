#!/usr/bin/env node
// Scroll audit for pinned, scroll-driven pages (GSAP ScrollTrigger pins).
// Reports: each pin's length in vh, page length in screens, dropped frames and pin drift
// during a real mouse-wheel scroll from top to bottom.
//
// Usage: node scroll-audit.mjs <url> [--width 1440] [--height 900] [--min-pin 200] [--json]
// Needs Playwright: `npm i -D playwright && npx playwright install chromium`.

const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith("--"));
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : def;
};
if (!url || args.includes("--help")) {
  console.log("Usage: node scroll-audit.mjs <url> [--width 1440] [--height 900] [--min-pin 200] [--json]");
  process.exit(url ? 0 : 2);
}
const width = opt("width", 1440);
const height = opt("height", 900);
const minPin = opt("min-pin", 200);

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright is not installed here. Run: npm i -D playwright && npx playwright install chromium");
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message.split("\n")[0]));
await page.goto(url, { waitUntil: "load" });
await page.waitForTimeout(2500);
await page.mouse.move(width / 2, height / 2);

const pins = await page.evaluate(() =>
  [...document.querySelectorAll(".pin-spacer")].map((sp) => {
    const el = sp.firstElementChild;
    const label = el.id ? `#${el.id}` : `.${[...el.classList][0] ?? el.tagName.toLowerCase()}`;
    return { el: label, vh: Math.round(((sp.offsetHeight - el.offsetHeight) / innerHeight) * 100) };
  })
);

// Mark pinned elements so their drift can be tracked, then record every frame while wheeling.
await page.evaluate(() => {
  const pinned = [...document.querySelectorAll(".pin-spacer")].map((sp) => sp.firstElementChild);
  window.__audit = { frames: [], drift: pinned.map(() => 0) };
  let last = performance.now();
  const loop = (t) => {
    window.__audit.frames.push(t - last);
    last = t;
    pinned.forEach((el, i) => {
      // Only while ScrollTrigger holds it (position: fixed): it should not move more than a pixel or two.
      if (getComputedStyle(el).position !== "fixed") return;
      const top = Math.abs(el.getBoundingClientRect().top);
      window.__audit.drift[i] = Math.max(window.__audit.drift[i], top);
    });
    if (!window.__audit.stop) requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
});

const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const started = Date.now();
for (;;) {
  await page.mouse.wheel(0, 100);
  await page.waitForTimeout(100);
  const y = await page.evaluate(() => scrollY);
  if (y >= total - 5 || Date.now() - started > 180_000) break;
}
await page.waitForTimeout(1000);
const run = await page.evaluate(() => {
  window.__audit.stop = true;
  const f = window.__audit.frames.slice(5);
  return {
    frames: f.length,
    over34ms: f.filter((x) => x > 34).length,
    avgMs: +(f.reduce((a, b) => a + b, 0) / f.length).toFixed(1),
    drift: window.__audit.drift.map((d) => +d.toFixed(1)),
  };
});
await browser.close();

const report = {
  url,
  viewport: `${width}x${height}`,
  pageScreens: +(total / height).toFixed(1),
  wheelSeconds: +((Date.now() - started) / 1000).toFixed(1),
  pins: pins.map((p, i) => ({ ...p, driftPx: run.drift[i], ok: p.vh >= minPin && run.drift[i] <= 2 })),
  frames: { total: run.frames, over34ms: run.over34ms, avgMs: run.avgMs },
  pageErrors: errors,
};

if (args.includes("--json")) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`${report.url} at ${report.viewport}: ${report.pageScreens} screens, wheel run ${report.wheelSeconds}s`);
  if (!pins.length) console.log("No ScrollTrigger pins found (.pin-spacer). Is the page pinning on this viewport?");
  for (const p of report.pins) console.log(`  ${p.ok ? "ok  " : "FAIL"} ${p.el.padEnd(24)} ${String(p.vh).padStart(5)}vh  drift ${p.driftPx}px`);
  console.log(`  frames ${report.frames.total}, over 34 ms: ${report.frames.over34ms}, average ${report.frames.avgMs} ms`);
  if (errors.length) console.log(`  page errors: ${errors.join(" | ")}`);
}
const pass = pins.length > 0 && report.pins.every((p) => p.ok) && report.frames.over34ms === 0 && !errors.length;
process.exit(pass ? 0 : 1);
