#!/usr/bin/env node
/**
 * validate-assets.js — Asset Guardian
 * ----------------------------------
 * Scans public/ for corrupt or suspicious files before every build/dev run.
 * Fails (exit 1) if any asset is broken, so a corrupt download can NEVER
 * ship to production again.
 *
 * Detects:
 *   1. Chat-tool placeholder artifacts — files whose entire content is an
 *      AI truncation message like "(binary file omitted for brevity)".
 *   2. Wrong magic bytes — a file claiming to be a PDF but not starting
 *      with %PDF, an .xlsx that isn't a PK zip, etc.
 *   3. Suspiciously tiny binaries — a "PDF" under 1KB, an "xlsx" under 3KB,
 *      etc. (legit files can be small, so this is a WARNING unless magic
 *      bytes are also wrong).
 *   4. macOS AppleDouble metadata (._*) — breaks builds if picked up.
 *
 * Usage:  node scripts/validate-assets.js
 * Wired:  npm run predev / prebuild (see package.json)
 */

const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

/* Magic-byte signatures per extension (hex prefixes). */
const SIGNATURES = {
  '.pdf': ['25504446'], // %PDF
  '.xlsx': ['504b0304', '504b0506', '504b0708'], // PK zip (OOXML)
  '.docx': ['504b0304', '504b0506', '504b0708'],
  '.zip': ['504b0304', '504b0506', '504b0708'],
  '.jpg': ['ffd8ff'],
  '.jpeg': ['ffd8ff'],
  '.png': ['89504e47'],
  '.gif': ['47494638'],
  '.webp': ['52494646'], // RIFF....WEBP
  '.mp4': ['00000018', '00000020', '66747970'], // ftyp box
  '.webm': ['1a45dfa3'],
  '.mov': ['66747970'],
  '.ttf': ['00010000', '4f54544f', '74727565'], // 0x00010000 / OTTO / true
  '.woff': ['774f4646'], // wOFF
  '.woff2': ['774f4632'], // wOF2
  '.ico': ['00000100'],
  '.svg': ['3c737667', '3c3f786d6c'], // <svg / <?xml
  '.json': ['7b', '5b'], // { or [
  '.js': ['2f2f', '2f2a', '2775736520737472696374', '2866756e6374696f6e', '5b', '7b'], // // /* 'use strict (function [ {
  '.mp3': ['494433', 'fff3', 'fff2', 'fff1'],
  '.mp4a': ['494433'],
  '.wav': ['52494646'],
  '.css': ['2f2a', '2e', '2368', '406d', '3a'],
};

/* AI-chat placeholder signatures — the exact corruption we've seen. */
const PLACEHOLDER_PATTERNS = [
  /binary file omitted for brevity/i,
  /\(binary\)/i,
  /\[binary data omitted\]/i,
  /\[binary content omitted\]/i,
  /file omitted for brevity/i,
  /omitted for brevity/i,
];

/* Minimum sane sizes for binary types (bytes). */
const MIN_BINARY_SIZE = {
  '.pdf': 1024,
  '.xlsx': 3000,
  '.docx': 3000,
  '.zip': 3000,
  '.jpg': 500,
  '.jpeg': 500,
  '.png': 200,
  '.gif': 200,
  '.webp': 200,
  '.mp4': 20000,
  '.mp3': 20000,
  '.ttf': 5000,
  '.woff': 5000,
  '.woff2': 5000,
};

function listFiles(dir, out = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue;
      listFiles(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function hexPrefix(buf, len) {
  return buf.toString('hex').slice(0, len).toUpperCase();
}

const errors = [];
const warnings = [];

for (const file of listFiles(PUBLIC_DIR)) {
  const rel = path.relative(PUBLIC_DIR, file);
  const base = path.basename(file);

  /* macOS AppleDouble metadata */
  if (base.startsWith('._')) {
    warnings.push(`macOS metadata file should not ship: ${rel}`);
    continue;
  }

  const stat = fs.statSync(file);
  if (!stat.isFile()) continue;

  // Read first 8 bytes + full content if small enough to check text
  const head = fs.readFileSync(file).subarray(0, 16);
  const ext = path.extname(base).toLowerCase();

  /* 1. Placeholder text check (read whole file when < 64KB) */
  if (stat.size < 65536) {
    const text = fs.readFileSync(file, 'utf8');
    for (const pattern of PLACEHOLDER_PATTERNS) {
      if (pattern.test(text)) {
        errors.push(`CORRUPT: ${rel} contains placeholder text "${pattern.source}" — real binary expected`);
      }
    }
  }

/* 2. Magic-byte check */
  if (SIGNATURES[ext]) {
    const expected = SIGNATURES[ext];
    const ok = expected.some((sig) => hexPrefix(head, sig.length).startsWith(sig.toUpperCase()));
    if (!ok) {
      /* Known-family fallback: a JPEG with .png name still renders in every
         browser — flag as warning, not a build blocker. */
      const jpegMagic = hexPrefix(head, 6) === 'FFD8FF';
      const pngMagic = hexPrefix(head, 8) === '89504E47';
      const isCrossLabeled = (ext === '.png' && jpegMagic) || (ext === '.jpg' && pngMagic);
      if (isCrossLabeled) {
        warnings.push(
          `MISLABELED: ${rel} — extension "${ext}" but content is ${jpegMagic ? 'JPEG' : 'PNG'}. Renders fine; rename for correctness.`
        );
      } else {
        errors.push(
          `CORRUPT: ${rel} — extension "${ext}" but magic bytes 0x${hexPrefix(head, 8)} (expected one of ${expected.join(', ')}). Is it a real binary or a chat-tool artifact?`
        );
      }
    }
  } else if (ext === '.txt' || ext === '' || ext === '.md') {
    /* text files — nothing to check */
  } else if (ext === '.avif') {
    /* AVIF is ISO-BMFF: bytes 4-7 must be the box type "ftyp". */
    if (hexPrefix(head, 16).slice(8, 16) !== '66747970') {
      errors.push(
        `CORRUPT: ${rel} — extension ".avif" but bytes 4-7 are not the ISO-BMFF "ftyp" box (0x${hexPrefix(head, 16)}).`
      );
    }
  } else {
    warnings.push(`UNKNOWN TYPE: ${rel} — unverified extension "${ext}"`);
  }

  /* 3. Suspiciously small binary */
  if (MIN_BINARY_SIZE[ext] && stat.size < MIN_BINARY_SIZE[ext]) {
    warnings.push(
      `SUSPICIOUSLY SMALL: ${rel} — ${stat.size} bytes (min expected ~${MIN_BINARY_SIZE[ext]}). Verify manually.`
    );
  }
}

console.log(`\nAsset Guardian — scanned ${listFiles(PUBLIC_DIR).length} files in public/\n`);

if (warnings.length) {
  console.log(`WARNINGS (${warnings.length}):`);
  warnings.forEach((w) => console.log(`  ! ${w}`));
}

if (errors.length) {
  console.log(`\nERRORS (${errors.length}) — build BLOCKED:`);
  errors.forEach((e) => console.log(`  ✖ ${e}`));
  console.log('\nFix the listed assets (replace with real binary files), then re-run.');
  process.exit(1);
}

console.log('✓ All assets valid — build may proceed.\n');
process.exit(0);