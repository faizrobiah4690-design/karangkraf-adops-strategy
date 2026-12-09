import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(import.meta.dirname, '..');
const htmlPath = path.join(root, 'src', 'easy-read-pdf.html');
const pdfPath = path.join(root, 'Karangkraf-2027-Easy-Read-Executive-Brief.pdf');
const previewDir = 'C:\\Users\\sklei\\.gemini\\antigravity\\brain\\a0e446e0-13cf-419f-8e4f-17c01cf58e55\\previews';
fs.mkdirSync(previewDir, { recursive: true });

const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('1. Running static hygiene checks on src/easy-read-pdf.html...');
const html = fs.readFileSync(htmlPath, 'utf8');
assert.equal(/langitpetang/i.test(html), false, 'HTML must not contain langitpetang');
assert.equal(/transition:\s*all/i.test(html), false, 'CSS must not contain transition: all');
assert.equal(/\b100vw\b/i.test(html), false, 'CSS must not contain 100vw');
const headings = html.match(/<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>/gi) || [];
for (const h of headings) {
  assert.equal(/—|&mdash;/i.test(h), false, `Heading must not contain em-dash: ${h}`);
}
console.log('   Static checks passed.');

console.log('2. Launching headless Chromium via', chromePath);
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu']
});

const consoleErrors = [];
const pageErrors = [];

try {
  // 297mm x 210mm at 96dpi ~= 1123 x 794; printable width (275mm) ~= 1039px
  const context = await browser.newContext({
    viewport: { width: 1123, height: 794 },
    deviceScaleFactor: 2
  });
  const page = await context.newPage();

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);

  // Check overflow and spread geometry in print-like landscape width
  await page.emulateMedia({ media: 'print' });
  await page.setViewportSize({ width: 1039, height: 711 });
  await page.waitForTimeout(200);

  const layoutAudit = await page.evaluate(() => {
    const docOverflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    const spreads = Array.from(document.querySelectorAll('.spread')).map((el) => {
      const r = el.getBoundingClientRect();
      return {
        id: el.id,
        scrollHeight: Math.round(el.scrollHeight),
        clientHeight: Math.round(el.clientHeight),
        rectHeight: Math.round(r.height),
        scrollWidth: Math.round(el.scrollWidth),
        clientWidth: Math.round(el.clientWidth)
      };
    });
    const clippedTables = Array.from(document.querySelectorAll('td, th')).filter(
      (cell) => cell.scrollWidth > cell.clientWidth + 2
    ).length;
    return {
      docOverflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      spreads,
      clippedTables
    };
  });

  console.log('3. Layout audit (print viewport 1039x711):');
  for (const s of layoutAudit.spreads) {
    console.log(`   ${s.id}: scrollH=${s.scrollHeight}px / clientH=${s.clientHeight}px, scrollW=${s.scrollWidth}px / clientW=${s.clientWidth}px`);
    assert.ok(
      s.scrollHeight <= s.clientHeight + 2,
      `${s.id} overflows its single-page height (${s.scrollHeight} > ${s.clientHeight})`
    );
    assert.ok(
      s.scrollWidth <= s.clientWidth + 2,
      `${s.id} overflows horizontally (${s.scrollWidth} > ${s.clientWidth})`
    );
  }
  assert.equal(layoutAudit.docOverflow, false, `Horizontal overflow detected: ${layoutAudit.scrollWidth} > ${layoutAudit.innerWidth}`);
  assert.equal(layoutAudit.clippedTables, 0, `Found ${layoutAudit.clippedTables} horizontally clipped table cells`);
  assert.equal(layoutAudit.spreads.length, 9, `Expected 9 spreads, found ${layoutAudit.spreads.length}`);

  console.log('4. Generating A4 Landscape PDF...');
  await page.pdf({
    path: pdfPath,
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<div style="font-family:Segoe UI,sans-serif; font-size:7.5px; color:#555C65; width:100%; padding:2mm 11mm 0; display:flex; justify-content:space-between;"><span>Karangkraf 2027 Easy-Read Executive Brief &middot; Prepared for Puan Saila &amp; Hiring Team</span><span>Mohd Faiz bin Md Nordin &middot; 018-3904690</span></div>',
    footerTemplate: '<div style="font-family:Segoe UI,sans-serif; font-size:7.5px; color:#555C65; width:100%; padding:0 11mm 2mm; display:flex; justify-content:space-between;"><span>Live Audit Verified 8 Dec 2026 &middot; https://faizrobiah4690-design.github.io/karangkraf-adops-strategy/</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'
  });

  const pdfBytes = fs.readFileSync(pdfPath);
  const pdfSize = pdfBytes.length;
  assert.ok(pdfSize > 102400, `PDF too small (${pdfSize} bytes; expected > 100 KB)`);

  const pdfText = pdfBytes.toString('latin1');
  const mediaBoxes = [...pdfText.matchAll(/\/MediaBox\s*\[\s*([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*\]/g)];
  assert.ok(mediaBoxes.length >= 1, 'Expected /MediaBox entries in generated PDF');
  for (const m of mediaBoxes) {
    const w = parseFloat(m[3]) - parseFloat(m[1]);
    const h = parseFloat(m[4]) - parseFloat(m[2]);
    assert.ok(w > h, `Expected Landscape MediaBox (width > height), got ${w} x ${h}`);
  }

  const pageMatches = pdfText.match(/\/Type\s*\/Page(?!s)\b/g) || [];
  const pagesCountMatches = [...pdfText.matchAll(/\/Type\s*\/Pages\b[\s\S]*?\/Count\s+(\d+)/g)];
  const reportedPageCount = pagesCountMatches.length
    ? Math.max(...pagesCountMatches.map((m) => parseInt(m[1], 10)))
    : pageMatches.length;
  console.log(`   PDF generated: ${(pdfSize / 1024).toFixed(1)} KB (${pdfSize} bytes), Pages=${reportedPageCount} (pageObjs=${pageMatches.length}), MediaBoxes=${mediaBoxes.length} (all Landscape)`);
  assert.equal(pageMatches.length, 9, `Expected 9 /Type /Page objects, got ${pageMatches.length}`);
  assert.equal(mediaBoxes.length, 9, `Expected 9 Landscape /MediaBox entries, got ${mediaBoxes.length}`);
  assert.equal(reportedPageCount, 9, `Expected exactly 9 PDF pages, got ${reportedPageCount}`);

  // Switch back to screen media to capture crisp spread previews for visual inspection
  console.log('5. Capturing spread PNG previews...');
  await page.emulateMedia({ media: 'screen' });
  await page.setViewportSize({ width: 1123, height: 794 });
  await page.waitForTimeout(200);

  for (const num of [1, 2, 3, 7, 8, 9]) {
    const outPng = path.join(previewDir, `spread-${num}.png`);
    await page.locator(`#spread-${num}`).screenshot({ path: outPng });
    console.log(`   Saved ${outPng}`);
  }

  assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join('; ')}`);
  assert.equal(pageErrors.length, 0, `Page errors: ${pageErrors.join('; ')}`);
  console.log('6. All build, MediaBox, page-count, and zero-error assertions passed.');
} finally {
  await browser.close();
}
