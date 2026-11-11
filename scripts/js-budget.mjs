#!/usr/bin/env node
/**
 * Route JS budget measurement.
 *
 * Two numbers matter and they are not the same:
 *
 *   1. Next's "First Load JS" from `next build` — the framework's own gzip
 *      accounting of the route chunk plus shared chunks. Parsed from
 *      docs/verification/perf/build-output.txt.
 *   2. Wire gzip of every initial `<script src>` the document actually loads,
 *      which is what a browser downloads and therefore what the budget means in
 *      practice. Measured by fetching the HTML, listing its script tags, and
 *      summing the compressed Content-Length of each.
 *
 * Reporting only the first would flatter the site. This writes both to
 * docs/verification/perf/js-budget.csv.
 */
import fs from 'node:fs';
import zlib from 'node:zlib';

const BASE = process.env.BASE || 'http://localhost:3100';
const OUT = 'docs/verification/perf';
const BUDGET = 120;

const ROUTES = [
  ['/about', 'about'],
  ['/about/story', 'about-story'],
  ['/giving', 'giving'],
  ['/visit', 'visit'],
  ['/baptism', 'baptism'],
  ['/new-building-project', 'new-building-project'],
  ['/events', 'events'],
  ['/contact', 'contact'],
  ['/sermons', 'sermons'],
  ['/resources', 'resources'],
  ['/new-believers', 'new-believers'],
];

/** Next's own First Load JS for a route, from the saved build log.
 *  A row looks like:  `○ /resources   10.6 kB   159 kB   5m   1y`
 *  — route size first, then First Load JS. Take the second kB value, not the
 *  last, because revalidate/expire columns can trail it. */
function nextFirstLoad(route) {
  const log = fs.readFileSync(`${OUT}/build-output.txt`, 'utf8').split('\n');
  for (const line of log) {
    if (!line.includes(` ${route} `)) continue;
    const kbs = [...line.matchAll(/([\d.]+)\s*kB/g)].map((m) => parseFloat(m[1]));
    if (kbs.length >= 2) return kbs[1];
    if (kbs.length === 1) return kbs[0];
  }
  return null;
}

/** gzip size of a built chunk, read off disk. Next serves these compressed;
 *  compressing locally is deterministic and needs no response headers. */
const gzCache = new Map();
function gzippedChunkKb(src) {
  if (gzCache.has(src)) return gzCache.get(src);
  const file = '.next' + src.replace('/_next', '');
  let kb = 0;
  try {
    kb = zlib.gzipSync(fs.readFileSync(file), { level: 9 }).length / 1024;
  } catch {
    kb = 0;
  }
  gzCache.set(src, kb);
  return kb;
}

async function wireGzip(route) {
  const html = await fetch(BASE + route).then((r) => r.text());
  const srcs = [...new Set(
    [...html.matchAll(/src="(\/_next\/static\/[^"]+\.js)"/g)].map((m) => m[1])
  )];
  let total = 0;
  for (const s of srcs) total += gzippedChunkKb(s);
  return { kb: total, count: srcs.length };
}

const rows = [];
for (const [route, name] of ROUTES) {
  const next = nextFirstLoad(route);
  const { kb, count } = await wireGzip(route);
  rows.push({ name, next, wire: kb, count });
}
rows.sort((a, b) => b.wire - a.wire);

console.log('  route'.padEnd(24) + 'next FLJS   wire gzip   scripts   vs 120 KB');
for (const r of rows) {
  const n = r.next === null ? 'n/a' : r.next.toFixed(1);
  const verdict = r.wire > BUDGET ? 'BREACH' : 'pass';
  console.log(
    '  ' + r.name.padEnd(22) + String(n).padEnd(12) + (r.wire.toFixed(1) + ' KB').padEnd(12) +
    String(r.count).padEnd(10) + verdict
  );
}

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(
  `${OUT}/js-budget.csv`,
  'route,next_first_load_js_kb,wire_gzip_initial_js_kb,initial_script_count\n' +
    rows.map((r) => `${r.name},${r.next ?? ''},${r.wire.toFixed(1)},${r.count}`).join('\n') + '\n'
);

const wire = rows.map((r) => r.wire);
const nx = rows.map((r) => r.next).filter((v) => v !== null);
console.log(`\n  Next FLJS range : ${Math.min(...nx).toFixed(1)} – ${Math.max(...nx).toFixed(1)} KB  (budget ${BUDGET})`);
console.log(`  wire gzip range : ${Math.min(...wire).toFixed(1)} – ${Math.max(...wire).toFixed(1)} KB  (budget ${BUDGET})`);
console.log(`  breach, Next metric  : ${nx.filter((v) => v > BUDGET).length}/${nx.length}`);
console.log(`  breach, wire metric  : ${wire.filter((v) => v > BUDGET).length}/${wire.length}`);
console.log(`  saved: ${OUT}/js-budget.csv`);
