#!/usr/bin/env node
/**
 * Replaces straight apostrophes that ESLint flags as unescaped JSX text with the
 * typographic apostrophe (U+2019).
 *
 * `react/no-unescaped-entities` fires on a literal `'` inside JSX text. The two
 * mechanical ways out are `&apos;` (renders the same straight glyph) and U+2019
 * (the correct glyph for a possessive or contraction). This codebase is
 * design-led, so it takes the typographic apostrophe: same meaning, better
 * setting, and no entity noise in the source.
 *
 * Only the exact character at the reported line/column is touched, so string
 * literals, attributes, and code are never affected.
 *
 * Usage: node scripts/fix-jsx-apostrophes.mjs <eslint.json> [--write]
 */

import fs from 'node:fs';
import path from 'node:path';

const [, , reportPath, ...flags] = process.argv;
const write = flags.includes('--write');
if (!reportPath) {
  console.error('usage: node scripts/fix-jsx-apostrophes.mjs <eslint.json> [--write]');
  process.exit(2);
}

const RULE = 'react/no-unescaped-entities';
const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

/** @type {Map<string, Array<{line:number,col:number,msg:string}>>} */
const byFile = new Map();
for (const file of report) {
  for (const m of file.messages) {
    if (m.ruleId !== RULE || m.severity !== 2) continue;
    if (m.column == null || m.line == null) continue;
    if (!byFile.has(file.filePath)) byFile.set(file.filePath, []);
    byFile.get(file.filePath).push({ line: m.line, col: m.column, msg: m.message });
  }
}

let changedFiles = 0;
let changedChars = 0;
const skipped = [];

for (const [filePath, hits] of byFile) {
  let text = fs.readFileSync(filePath, 'utf8');
  const lines = text.split('\n');
  // Bottom-up, right-to-left: earlier positions stay valid while we edit.
  const sorted = [...hits].sort((a, b) => b.line - a.line || b.col - a.col);

  for (const hit of sorted) {
    const idx = hit.line - 1;
    const line = lines[idx];
    if (line === undefined) {
      skipped.push(`${filePath}:${hit.line} (no such line)`);
      continue;
    }
    const at = hit.col - 1;
    const ch = line[at];
    if (ch !== "'") {
      // Not the character we assumed — leave it for a human.
      skipped.push(`${filePath}:${hit.line}:${hit.col} expected ' got ${JSON.stringify(ch)}`);
      continue;
    }
    lines[idx] = line.slice(0, at) + '\u2019' + line.slice(at + 1);
    changedChars++;
  }

  const next = lines.join('\n');
  if (next !== text) {
    changedFiles++;
    if (write) fs.writeFileSync(filePath, next);
  }
}

console.log(`  files touched: ${changedFiles}`);
console.log(`  apostrophes replaced: ${changedChars}`);
if (skipped.length) {
  console.log(`\n  SKIPPED (${skipped.length}) — needs a human:`);
  for (const s of skipped) console.log(`    ${s}`);
}
if (!write) console.log('\n  dry run — pass --write to apply');
