// Contrast audit for the Pledge surfaces.
//
// Reads the real token values out of src/styles/variables.css for both themes,
// composites any alpha colour over the surface it actually sits on, and
// measures every foreground/background pair the Pledge components render.
//
// Run: node scripts/contrast-audit.mjs
// Exits non-zero if any pair fails its threshold. Thresholds are WCAG 2.2:
// 4.5:1 for normal text, 3:1 for large text and for non-text UI boundaries.

import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/variables.css', 'utf8');

function blockFor(selector) {
  const re = new RegExp(`^\\${selector}\\s*\\{([\\s\\S]*?)^\\}`, 'm');
  const m = css.match(re);
  if (!m) throw new Error(`no block for ${selector}`);
  const out = {};
  for (const line of m[1].split('\n')) {
    const t = line.match(/^\s*(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/);
    if (t) out[t[1].trim()] = t[2].trim();
  }
  return out;
}

const dark = blockFor(':root');
const light = { ...dark, ...blockFor('.light') };

function parseColor(v) {
  if (!v) return null;
  const s = v.trim();
  let m = s.match(/^#([0-9a-f]{6})$/i);
  if (m) {
    const n = parseInt(m[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  }
  m = s.match(/^#([0-9a-f]{3})$/i);
  if (m) {
    const [r, g, b] = m[1].split('').map((c) => parseInt(c + c, 16));
    return { r, g, b, a: 1 };
  }
  m = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i);
  if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  return null;
}

/** Composite an (possibly translucent) colour over an opaque backdrop. */
function over(fg, bg) {
  if (!fg) return bg;
  const a = fg.a ?? 1;
  if (a >= 1) return { r: fg.r, g: fg.g, b: fg.b, a: 1 };
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

const chan = (v) => {
  const x = v / 255;
  return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
};
const lum = (c) => 0.2126 * chan(c.r) + 0.7152 * chan(c.g) + 0.0722 * chan(c.b);

function ratio(fg, bg) {
  const l1 = lum(fg) + 0.05;
  const l2 = lum(bg) + 0.05;
  return l1 > l2 ? l1 / l2 : l2 / l1;
}

/**
 * A surface is resolved by compositing every layer in order over the page
 * background, which is what the browser does.
 */
function surface(tokens, layers) {
  let base = parseColor(tokens['--bg-primary']);
  for (const name of layers) {
    const c = parseColor(tokens[name]);
    if (c) base = over(c, base);
  }
  return base;
}

// [label, fg token, surface layers, threshold]
const PAGE = ['--bg-primary'];
const CARD = ['--bg-secondary'];
// The pledge console and the landing page's `.building__why-card` share the
// card surface token, so every console text pair is measured against it.
const CARD_SURF = ['--card-bg'];
const TINTED = (t) => ['--bg-secondary', t];

const PAIRS = [
  // ── Console (surface: --card-bg) ────────────────────────────────────────
  ['console Pledged/Received label', '--text-meta', CARD_SURF, 4.5],
  ['console Pledged figure', '--text-primary', CARD_SURF, 4.5],
  ['console Received figure', '--text-primary', CARD_SURF, 4.5],
  ['console percentage caption', '--text-meta', CARD_SURF, 4.5],
  ['console over-target caption', '--nbcfc-warning-text', CARD_SURF, 4.5],
  ['console rail row label', '--text-meta', CARD_SURF, 4.5],
  ['console axis caption', '--text-meta', CARD_SURF, 4.5],
  ['console foot meta', '--text-meta', CARD_SURF, 4.5],
  // The console's 1px card edge is deliberately NOT measured: it is decorative.
  // The card is identified by its surface tone against the page, its boundary
  // conveys no control or state, and WCAG 1.4.11 therefore does not apply — the
  // same reasoning as the rail's decorative outer border below. It measures
  // 1.34:1 dark / 1.31:1 light by design, and the landing page's own
  // `.building__why-card` draws an identical edge at an identical ratio.

  // ── Section header ──────────────────────────────────────────────────────
  ['section heading', '--text-primary', PAGE, 4.5],
  ['section body copy', '--text-secondary', PAGE, 4.5],

  // ── Site footer ─────────────────────────────────────────────────────────
  // Shared component, but it was the only thing between this build and a green
  // accessibility gate: 11 nodes at 3.8:1 in light mode.
  ['footer link / footer text', '--nbcfc-primary-text', PAGE, 4.5],
  ['footer top border (non-text)', '--nbcfc-primary', PAGE, 3],

  // ── Pledge dialog ───────────────────────────────────────────────────────
  ['modal eyebrow', '--nbcfc-primary-text', CARD, 4.5],

  // ── Pledge form ─────────────────────────────────────────────────────────
  ['form label', '--text-secondary', CARD, 4.5],
  ['form input value', '--text-primary', TINTED('--input-bg'), 4.5],
  ['form helper text', '--text-meta', CARD, 4.5],
  ['consent copy', '--text-secondary', CARD, 4.5],
  ['pledge-is-intent note', '--text-meta', CARD, 4.5],
  ['error box copy', '--nbcfc-danger-text', TINTED('--nbcfc-danger-tint'), 4.5],
  ['config warning copy', '--nbcfc-warning-text', TINTED('--nbcfc-warning-tint'), 4.5],
  ['give link', '--nbcfc-primary-text', CARD, 4.5],

  // ── Buttons ─────────────────────────────────────────────────────────────
  ['in-flow Pledge button', '--nbcfc-on-primary', ['--nbcfc-primary-dim'], 4.5],
  ['form submit button', '--nbcfc-on-primary', ['--nbcfc-primary-dim'], 4.5],
  ['sticky Pledge button', '--nbcfc-on-primary', ['--nbcfc-primary-dim'], 4.5],
  ['wipe button (white on red)', null, ['--nbcfc-danger-strong'], 4.5],

  // ── Admin ───────────────────────────────────────────────────────────────
  ['sticky bar amount', '--text-primary', PAGE, 4.5],
  ['sticky bar meta', '--text-meta', PAGE, 4.5],
  ['admin signed-in-as', '--text-meta', PAGE, 4.5],
  ['admin section title', '--text-primary', CARD, 4.5],
  ['admin table header', '--text-secondary', PAGE, 4.5],
  ['admin table cell', '--text-primary', CARD, 4.5],
  ['active filter button', '--nbcfc-on-primary', ['--nbcfc-primary-dim'], 4.5],
  ['active/secondary badge', '--nbcfc-success-text', TINTED('--nbcfc-secondary-tint'), 4.5],
  ['deleted badge', '--nbcfc-danger-text', TINTED('--nbcfc-danger-tint'), 4.5],
  ['row action link', '--nbcfc-primary-text', CARD, 4.5],
  ['danger copy', '--nbcfc-danger-text', CARD, 4.5],

  // ── Non-text: boundaries and indicators (WCAG 1.4.11) ───────────────────
  ['form input boundary (identifiable control)', '--input-border-strong', CARD, 3],
  ['invalid input border', '--nbcfc-danger', CARD, 3],
  ['focus ring on card', '--nbcfc-primary', CARD, 3],
  ['focus ring on page', '--nbcfc-primary', PAGE, 3],
  // The rail is not an interactive control, so 1.4.11 applies to the fill
  // against its track — the thing that carries the state — not to the
  // decorative outer border.
  ['rail Pledged fill vs track', '--nbcfc-primary', ['--bg-tertiary'], 3],
  ['rail Received fill vs track', '--nbcfc-secondary-dim', ['--bg-tertiary'], 3],
];

let failures = 0;
const rows = [];

for (const [label, fgToken, bgLayers, threshold] of PAIRS) {
  for (const [themeName, tokens] of [['dark', dark], ['light', light]]) {
    const bg = surface(tokens, bgLayers);
    const fgRaw = fgToken === null ? { r: 255, g: 255, b: 255, a: 1 } : parseColor(tokens[fgToken]);
    if (!fgRaw) {
      rows.push({ theme: themeName, label, value: 'MISSING TOKEN', threshold, pass: false });
      failures++;
      continue;
    }
    const fg = over(fgRaw, bg);
    const r = ratio(fg, bg);
    const pass = r >= threshold;
    if (!pass) failures++;
    rows.push({ theme: themeName, label, value: r.toFixed(2) + ':1', threshold, pass });
  }
}

const w = (s, n) => String(s).padEnd(n).slice(0, n);
console.log(w('THEME', 6) + w('PAIR', 40) + w('RATIO', 10) + w('MIN', 5) + 'RESULT');
console.log('-'.repeat(70));
for (const r of rows) {
  console.log(
    w(r.theme, 6) + w(r.label, 40) + w(r.value, 10) + w(r.threshold + ':1', 5) + (r.pass ? 'pass' : 'FAIL')
  );
}
console.log('-'.repeat(70));
console.log(`${rows.length} measurements, ${failures} failure(s)`);
process.exit(failures === 0 ? 0 : 1);
