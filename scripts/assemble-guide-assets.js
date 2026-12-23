#!/usr/bin/env node
/**
 * assemble-guide-assets.js
 * ------------------------
 * Rebuilds the binary discussion-guide assets from the base64 parts
 * committed under tools/discussion-guide/dist/ (the GitHub file API
 * cannot carry a >100 KB binary in one call, so the PDF and thumbnail
 * are stored as .b64 parts and decoded here at build time).
 *
 * Safe to run repeatedly: it only writes when the parts exist and the
 * decoded bytes differ from what is already in public/.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'tools', 'discussion-guide', 'dist');
const PUBLIC = path.join(ROOT, 'public');

const TARGETS = [
  {
    out: 'The Prince of Peace - Discussion Guide.pdf',
    parts: Array.from({ length: 8 }, (_, i) => `prince-of-peace.pdf.b64.${i}`),
  },
  {
    out: 'prince-of-peace-thumb.jpg',
    parts: ['prince-of-peace-thumb.jpg.b64.0', 'prince-of-peace-thumb.jpg.b64.1'],
  },
];

let wrote = 0;
for (const t of TARGETS) {
  const paths = t.parts.map((p) => path.join(DIST, p));
  if (!paths.every((p) => fs.existsSync(p))) {
    console.log(`[assemble-guide-assets] parts missing for ${t.out} — skipping`);
    continue;
  }
  const b64 = paths.map((p) => fs.readFileSync(p, 'utf8').trim()).join('');
  const buf = Buffer.from(b64, 'base64');
  const dest = path.join(PUBLIC, t.out);
  const existing = fs.existsSync(dest) ? fs.readFileSync(dest) : null;
  if (existing && existing.equals(buf)) {
    console.log(`[assemble-guide-assets] ${t.out} up to date (${buf.length} bytes)`);
    continue;
  }
  fs.mkdirSync(PUBLIC, { recursive: true });
  fs.writeFileSync(dest, buf);
  wrote++;
  console.log(`[assemble-guide-assets] wrote ${t.out} (${buf.length} bytes)`);
}
console.log(`[assemble-guide-assets] done, ${wrote} file(s) written`);
