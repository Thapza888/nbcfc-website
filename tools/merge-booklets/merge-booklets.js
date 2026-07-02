#!/usr/bin/env node
const { PDFDocument } = require('pdf-lib');
const fs = require('fs').promises;
const path = require('path');

async function main() {
  const publicDir = path.join(__dirname, '..', '..', 'public');
  const srcDir = path.join(publicDir, 'booklets', 'original');
  const orderFile = path.join(publicDir, 'booklets', 'order.txt');
  const outFile = path.join(publicDir, 'good-news-booklet.pdf');

  try {
    await fs.mkdir(path.join(publicDir, 'booklets'), { recursive: true });
  } catch (e) {
    // ignore
  }

  let files = [];
  try {
    const orderExists = await fs.stat(orderFile).then(() => true).catch(() => false);
    if (orderExists) {
      const content = await fs.readFile(orderFile, 'utf8');
      files = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    } else {
      const dirFiles = await fs.readdir(srcDir).catch(() => []);
      files = dirFiles.filter(f => f.toLowerCase().endsWith('.pdf')).sort();
    }
    if (files.length === 0) {
      console.error('No PDF files found in', srcDir);
      process.exit(1);
    }

    const mergedPdf = await PDFDocument.create();
    for (const fileName of files) {
      const filePath = path.join(srcDir, fileName);
      const data = await fs.readFile(filePath).catch(() => null);
      if (!data) {
        console.error('Warning: could not read', filePath, '— skipping');
        continue;
      }
      const pdf = await PDFDocument.load(data);
      const copied = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copied.forEach(p => mergedPdf.addPage(p));
      console.log('Appended', fileName);
    }

    const bytes = await mergedPdf.save();
    await fs.writeFile(outFile, bytes);
    console.log('Merged PDF written to', outFile);
  } catch (err) {
    console.error('Error while merging PDFs:', err);
    process.exit(1);
  }
}

main();
