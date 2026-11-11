#!/usr/bin/env node
/**
 * Ground-truth contrast measurement.
 *
 * The DOM-based probe has to *model* the composited background: it walks the
 * ancestor chain, resolves gradient stop lists, and takes the worst case. That
 * model over-reports whenever a real background is a stack of gradients, because
 * it treats every stop of every layer as if it could be uniformly behind the
 * text.
 *
 * This script measures what the browser actually painted. The caller screenshots
 * the page twice:
 *   1. normally, to read the text node geometry; and
 *   2. with every glyph forced transparent, which yields a "background plate"
 *      — identical layout, no text pixels.
 * A rectangle sampled on the plate under a text node is therefore the true
 * composited background for that node, gradients, images and opacity included.
 *
 * Usage:
 *   node scripts/pixel-contrast.mjs <nodes.json> <plate.bmp>
 *
 * nodes.json is a JSON array of
 *   { sel, text, x, y, w, h, color:[r,g,b,a], op, size, weight, need }
 * Coordinates are CSS pixels; the BMP is at the same scale (deviceScaleFactor 1).
 */

import fs from 'node:fs';

const [, , nodesPath, platePath] = process.argv;
if (!nodesPath || !platePath) {
  console.error('usage: node scripts/pixel-contrast.mjs <nodes.json> <plate.bmp>');
  process.exit(2);
}

const nodes = JSON.parse(fs.readFileSync(nodesPath, 'utf8'));

// ── BMP reader (24bpp BI_RGB only, which is what `sips -s format bmp` writes) ──
const bmp = fs.readFileSync(platePath);
if (bmp.slice(0, 2).toString('ascii') !== 'BM') {
  console.error('not a BMP:', platePath);
  process.exit(2);
}
const dataOffset = bmp.readUInt32LE(10);
const width = bmp.readInt32LE(18);
const rawHeight = bmp.readInt32LE(22);
const bpp = bmp.readUInt16LE(28);
const compression = bmp.readUInt32LE(30);
if (bpp !== 24 || compression !== 0) {
  console.error(`unsupported BMP: bpp=${bpp} compression=${compression}`);
  process.exit(2);
}
const topDown = rawHeight < 0;
const height = Math.abs(rawHeight);
const rowBytes = Math.ceil((width * 3) / 4) * 4; // rows are padded to 4 bytes

function pixel(x, y) {
  if (x < 0 || y < 0 || x >= width || y >= height) return null;
  const row = topDown ? y : height - 1 - y;
  const off = dataOffset + row * rowBytes + x * 3;
  return [bmp[off + 2], bmp[off + 1], bmp[off]]; // BMP stores BGR
}

// ── colour maths ──────────────────────────────────────────────────────────────
const chan = (v) => {
  v /= 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};
const lum = ([r, g, b]) => 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
const contrast = (a, b) => {
  const l1 = lum(a);
  const l2 = lum(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
};
const over = (fg, bg) => {
  const a = fg[3] === undefined ? 1 : fg[3];
  return [
    fg[0] * a + bg[0] * (1 - a),
    fg[1] * a + bg[1] * (1 - a),
    fg[2] * a + bg[2] * (1 - a),
  ];
};
const hex = (c) =>
  '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');

// ── sampling ──────────────────────────────────────────────────────────────────
// Bucket to 4 levels per channel so antialiasing and JPEG/PNG noise do not
// fragment the histogram, then keep every colour covering >=5% of the sampled
// area. The worst of those is the reported background: a background that is only
// a sliver of the box is not what the reader sees behind the glyphs.
const BUCKET = 4;
function sampledBackgrounds(x, y, w, h) {
  const x0 = Math.max(0, Math.round(x));
  const y0 = Math.max(0, Math.round(y));
  const x1 = Math.min(width - 1, Math.round(x + w));
  const y1 = Math.min(height - 1, Math.round(y + h));
  const hist = new Map();
  let total = 0;
  let sums = [0, 0, 0];
  for (let py = y0; py <= y1; py++) {
    for (let px = x0; px <= x1; px++) {
      const c = pixel(px, py);
      if (!c) continue;
      total++;
      sums[0] += c[0];
      sums[1] += c[1];
      sums[2] += c[2];
      const key =
        Math.round(c[0] / BUCKET) + ',' + Math.round(c[1] / BUCKET) + ',' + Math.round(c[2] / BUCKET);
      let e = hist.get(key);
      if (!e) hist.set(key, (e = { n: 0, r: 0, g: 0, b: 0 }));
      e.n++;
      e.r += c[0];
      e.g += c[1];
      e.b += c[2];
    }
  }
  if (!total) return [];
  const out = [];
  const mean = [sums[0] / total, sums[1] / total, sums[2] / total];
  out.push(mean);
  for (const e of hist.values()) {
    if (e.n / total >= 0.05) out.push([e.r / e.n, e.g / e.n, e.b / e.n]);
  }
  return out;
}

// ── run ───────────────────────────────────────────────────────────────────────
const violations = [];
const passed = [];
for (const n of nodes) {
  const bgs = sampledBackgrounds(n.x, n.y, n.w, n.h);
  if (!bgs.length) continue;
  const fg = [n.color[0], n.color[1], n.color[2], (n.color[3] ?? 1) * (n.op ?? 1)];
  let worst = null;
  for (const bg of bgs) {
    const eff = over(fg, bg);
    const r = contrast(eff, bg);
    if (!worst || r < worst.r) worst = { r, bg };
  }
  if (!worst) continue;
  const row = {
    sel: n.sel,
    text: n.text,
    fg: hex(over(fg, worst.bg)),
    bg: hex(worst.bg),
    ratio: Math.round(worst.r * 100) / 100,
    need: n.need,
    size: n.size,
    gradientSpread: bgs.length > 1,
  };
  (worst.r < n.need ? violations : passed).push(row);
}

violations.sort((a, b) => a.ratio - b.ratio);
console.log(`plate ${width}x${height}  nodes ${nodes.length}  checked ${violations.length + passed.length}`);
if (violations.length) {
  console.log(`\n=== FAIL (${violations.length}) ===`);
  for (const v of violations) {
    console.log(
      `  ${String(v.ratio).padEnd(6)} need ${v.need}  ${v.sel.padEnd(44)} fg=${v.fg} bg=${v.bg} size=${v.size}${v.gradientSpread ? ' [grad]' : ''}  "${String(v.text).slice(0, 28)}"`
    );
  }
} else {
  console.log('\n=== FAIL: none — every sampled text node meets its threshold ===');
}
console.log(`\n(meets threshold: ${passed.length})`);
