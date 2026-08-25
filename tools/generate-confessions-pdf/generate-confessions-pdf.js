#!/usr/bin/env node
/**
 * generate-confessions-pdf.js
 * ---------------------------
 * Regenerates public/Confessions-for-Finances.pdf from the canonical content
 * in src/pages/Giving/Giving.jsx (the CONFESSIONS array).
 *
 * WHY THIS EXISTS: the previous version of this file was a 33-byte ASCII
 * placeholder ("(binary file omitted for brevity)") — a chat-tool artifact
 * saved as the PDF, which corrupted the giving-page download.
 *
 * This generator emits a structurally valid PDF 1.4 (correct object graph,
 * xref table, content streams) using only Node's stdlib, so it can be
 * re-run any time the confessions content changes.
 *
 * Usage:  node tools/generate-confessions-pdf/generate-confessions-pdf.js
 * Output: public/Confessions-for-Finances.pdf
 */

const fs = require('fs');
const path = require('path');

/* ─── Content (keep in sync with src/pages/Giving/Giving.jsx) ─── */
const CONFESSIONS = [
  {
    title: "Abraham's Blessing Belongs to Me",
    text: "Abraham's BLESSING belongs to me. Abundance and prosperity are God's will for my life, so I call myself debt free in Jesus' Name. I declare my mortgage, cars and debts are paid off. God's favor and BLESSING are active and operating in every area of my life.",
    scripture: 'Galatians 3:14-29; Romans 13:8; Psalm 5:12',
  },
  {
    title: 'Everything I Do Prospers and Succeeds',
    text: 'Everything I do prospers and succeeds. The wisdom of God helps me to make sound financial decisions. I am blessed and highly favored among men.',
    scripture: 'Deuteronomy 30:9; Psalm 1:3',
  },
  {
    title: 'God is My Only Source',
    text: 'My God supplies all my needs according to His riches in glory. He is Jehovah Jireh—my Provider. My job is not my source. My credit cards and my relatives are not my source. God is my only Source of supply, and I trust in Him.',
    scripture: 'Philippians 4:19',
  },
  {
    title: 'I Refuse to Worry',
    text: "I refuse to worry about my financial situation. I will not fall into the temptation to fear or have any anxiety or any care. I cast my cares over onto the Lord because if He takes care of the birds and flowers, He'll certainly take care of me.",
    scripture: 'Matthew 6:25-34',
  },
];

/* ─── Page geometry (A4 portrait, points) ─── */
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 56.7;
const CONTENT_W = PAGE_W - MARGIN * 2;

const TITLE_SIZE = 22;
const SUBTITLE_SIZE = 11;
const CONF_TITLE_SIZE = 15;
const BODY_SIZE = 11;
const SCRIPT_SIZE = 9.5;
const LINE_HEIGHT = 1.45;

/* ─── Text helpers ─── */
function escapePdfText(s) {
  return s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

/* Helvetica widths (1/1000 em) — enough to wrap text correctly. */
const WIDTHS = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667,
  "'": 191, '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333,
  '.': 278, '/': 278, '0': 556, '1': 556, '2': 556, '3': 556, '4': 556,
  '5': 556, '6': 556, '7': 556, '8': 556, '9': 556, ':': 278, ';': 278,
  '<': 584, '=': 584, '>': 584, '?': 556, '@': 1015, A: 667, B: 667,
  C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500,
  K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722,
  S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
  '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556, '`': 333, a: 556,
  b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222,
  j: 222, k: 500, l: 222, m: 833, n: 556, o: 556, p: 556, q: 556,
  r: 333, s: 500, t: 278, u: 556, v: 500, w: 722, x: 500, y: 500,
  z: 500, '{': 334, '|': 260, '}': 334, '~': 584, '—': 556, '–': 556,
  '’': 822, '‘': 822, '“': 556, '”': 556, '…': 1000,
};
function textWidth(text, size) {
  let w = 0;
  for (const ch of text) w += WIDTHS[ch] || 556;
  return (w / 1000) * size;
}
function wrap(text, size) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (textWidth(candidate, size) <= CONTENT_W || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/* ─── Document builder ─── */
function buildPdf() {
  const pages = []; // one content stream per page
  let content = '';
  let y = PAGE_H - MARGIN;

  const newPage = () => {
    pages.push(content);
    content = '';
    y = PAGE_H - MARGIN;
  };

  const ensureSpace = (needed) => {
    if (y - needed < MARGIN) newPage();
  };

  const drawText = (text, size, font, x, dy) => {
    const lines = wrap(text, size);
    for (const line of lines) {
      ensureSpace(size * LINE_HEIGHT);
      y -= size * LINE_HEIGHT;
      content += `BT /${font} ${size} Tf ${x} ${y} Td (${escapePdfText(line)}) Tj ET\n`;
    }
  };

  const drawRule = (x1, y1, x2) => {
    ensureSpace(8);
    y -= 8;
    content += `${x1} ${y} m ${x2} ${y} l S\n`;
  };

  /* Title block */
  y -= 24;
  drawText('CONFESSIONS FOR FINANCES', TITLE_SIZE, 'F1b', MARGIN, 0);
  drawRule(MARGIN, y, MARGIN + 130);
  y -= 14;
  drawText(
    'Speak these financial confessions over your life and trust God for abundance and provision.',
    SUBTITLE_SIZE,
    'F1',
    MARGIN,
    0
  );
  y -= 14;

  /* Confessions */
  for (const conf of CONFESSIONS) {
    ensureSpace(90);
    y -= 8;
    drawText(conf.title, CONF_TITLE_SIZE, 'F1b', MARGIN, 0);
    y -= 2;
    drawText(conf.text, BODY_SIZE, 'F1', MARGIN, 0);
    y -= 6;
    drawText(`Scripture: ${conf.scripture}`, SCRIPT_SIZE, 'F1i', MARGIN, 0);
    y -= 22;
  }

  pages.push(content); // final page

  /* Footer on every page (drawn after pagination is known) */
  const footer = pages.map((_, i) => {
    const label = `Confessions for Finances — Page ${i + 1} of ${pages.length}`;
    const f = `BT /F1 9 Tf ${MARGIN} ${MARGIN - 24} Td (${escapePdfText(label)}) Tj ET\n`;
    return f;
  });

  /* ── Object graph ──
   * 1: Catalog
   * 2: Pages
   * 3..3+n-1: Page objects
   * 3+n: Helvetica
   * 4+n: Helvetica-Bold
   * 5+n: Helvetica-Oblique
   * 6+n..6+2n-1: content streams
   */
  const n = pages.length;
  const fontF1 = 3 + n;
  const fontF1b = 4 + n;
  const fontF1i = 5 + n;
  const firstContent = 6 + n;

  const bodies = [];
  bodies.push('<< /Type /Catalog /Pages 2 0 R >>'); // 1
  bodies.push(
    `<< /Type /Pages /Kids [${pages.map((_, i) => `${3 + i} 0 R`).join(' ')}] /Count ${n} >>` // 2
  );
  for (let i = 0; i < n; i++) {
    bodies.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
        `/Resources << /Font << /F1 ${fontF1} 0 R /F1b ${fontF1b} 0 R /F1i ${fontF1i} 0 R >> >> ` +
        `/Contents ${firstContent + i} 0 R >>`
    );
  }
  bodies.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'); // F1
  bodies.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'); // F1b
  bodies.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>'); // F1i
  for (let i = 0; i < n; i++) {
    const stream = contentStreams(pages[i] + footer[i]);
    bodies.push(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
  }

  /* Serialize with correct byte offsets */
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  bodies.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefStart = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${bodies.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${bodies.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return pdf;
}

/* Content streams must be binary-safe latin1 strings. */
function contentStreams(text) {
  return Buffer.from(text, 'latin1').toString('latin1');
}

/* ─── Main ─── */
const outPath = path.join(__dirname, '..', '..', 'public', 'Confessions-for-Finances.pdf');
const pdf = buildPdf();

if (!pdf.startsWith('%PDF-1.4') || !pdf.includes('%%EOF') || !pdf.includes('startxref')) {
  console.error('FATAL: generated PDF failed self-check');
  process.exit(1);
}

fs.writeFileSync(outPath, pdf, 'latin1');
console.log(`OK: wrote ${outPath} (${fs.statSync(outPath).size} bytes)`);