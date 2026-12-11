#!/usr/bin/env node
// WCAG contrast check for theme palettes. No dependencies.
//
// Usage: node contrast.mjs <palettes.json> [--large]
// palettes.json: { "rose": [["#111216", "#e8579a", "hero text"], ...], "noir": [...] }
// Each pair is [text, background, label?]. Body text needs 4.5:1; --large checks 3:1 (display text).

import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file || file === "--help") {
  console.log('Usage: node contrast.mjs <palettes.json> [--large]\n  {"name": [["#text", "#background", "label"], ...]}');
  process.exit(file ? 0 : 2);
}
const min = process.argv.includes("--large") ? 3 : 4.5;

const lum = (hex) => {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`Not a hex colour: ${hex}`);
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const palettes = JSON.parse(readFileSync(file, "utf8"));
let failed = 0;
for (const [name, pairs] of Object.entries(palettes)) {
  const results = pairs.map(([fg, bg, label]) => ({ label: label ?? `${fg} on ${bg}`, r: ratio(fg, bg) }));
  const low = results.filter((x) => x.r < min);
  failed += low.length;
  const worst = Math.min(...results.map((x) => x.r)).toFixed(2);
  console.log(`${low.length ? "FAIL" : "ok  "} ${name.padEnd(12)} lowest ${worst}:1` +
    (low.length ? `  ${low.map((x) => `${x.label} ${x.r.toFixed(2)}`).join(", ")}` : ""));
}
process.exit(failed ? 1 : 0);
