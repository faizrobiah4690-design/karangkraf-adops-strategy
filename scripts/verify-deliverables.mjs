import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import axe from 'axe-core';

const root = path.resolve(import.meta.dirname, '..');
const qaDir = 'C:\\Users\\sklei\\.gemini\\antigravity\\brain\\6f6a6e66-3a70-45cc-a821-abf7614cc87c\\qa';
fs.mkdirSync(qaDir, { recursive: true });

const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

function checkHtmlHygiene(name, html) {
  assert.equal(/transition:\s*all/i.test(html), false, `${name} CSS must not contain transition: all`);
  assert.equal(/\b100vw\b/i.test(html), false, `${name} CSS must not contain 100vw`);
  const headingMatches = html.match(/<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>/gi) || [];
  for (const h of headingMatches) {
    assert.equal(/—|&mdash;/i.test(h), false, `${name} heading must not contain em-dash: ${h}`);
  }
}

function inspectPdfMediaBoxes(filePath) {
  const bytes = fs.readFileSync(filePath);
  const size = bytes.length;
  assert.ok(size > 102400, `${path.basename(filePath)} too small (${size} bytes; expected > 100 KB)`);

  const pdfText = bytes.toString('latin1');
  const mediaBoxes = [...pdfText.matchAll(/\/MediaBox\s*\[\s*([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*\]/g)];
  assert.ok(mediaBoxes.length >= 1, `${path.basename(filePath)} must contain /MediaBox entries`);

  let portraitCount = 0;
  let landscapeCount = 0;
  for (const m of mediaBoxes) {
    const w = parseFloat(m[3]) - parseFloat(m[1]);
    const h = parseFloat(m[4]) - parseFloat(m[2]);
    if (w > h) landscapeCount++;
    else portraitCount++;
  }

  return {
    name: path.basename(filePath),
    size,
    totalPages: mediaBoxes.length,
    portraitCount,
    landscapeCount
  };
}

console.log('1. Running static anti-slop, consistency & deliverable parity checks...');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const deckHtml = fs.readFileSync(path.join(root, 'Karangkraf-Interactive-Strategy-Deck.html'), 'utf8');
const studyHtml = fs.readFileSync(path.join(root, 'study.html'), 'utf8');
const easyReadHtml = fs.readFileSync(path.join(root, 'src', 'easy-read-pdf.html'), 'utf8');
const sectionsAHtml = fs.readFileSync(path.join(root, 'src', 'sections-a.html'), 'utf8');
const sectionsBHtml = fs.readFileSync(path.join(root, 'src', 'sections-b.html'), 'utf8');
const emailMd = fs.readFileSync(path.join(root, 'follow-up-email.md'), 'utf8');
const readmeMd = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const dossierMd = fs.readFileSync(path.join(root, 'docs', 'KARANGKRAF_STRATEGY_AUDIT_AND_PLAN.md'), 'utf8');
const designMd = fs.readFileSync(path.join(root, 'DESIGN.md'), 'utf8');

assert.equal(indexHtml, deckHtml, 'index.html and Karangkraf-Interactive-Strategy-Deck.html must be byte-identical');

const allDeliverables = [
  ['index.html', indexHtml],
  ['study.html', studyHtml],
  ['src/easy-read-pdf.html', easyReadHtml],
  ['src/sections-a.html', sectionsAHtml],
  ['src/sections-b.html', sectionsBHtml],
  ['follow-up-email.md', emailMd],
  ['README.md', readmeMd],
  ['docs/KARANGKRAF_STRATEGY_AUDIT_AND_PLAN.md', dossierMd],
  ['DESIGN.md', designMd]
];

for (const [name, content] of allDeliverables) {
  assert.equal(/langitpetang/i.test(content), false, `${name} must contain zero references to langitpetang`);
  assert.equal(/(?:RM\s*)?(?:6\.99M|262\.9K)\b|16\.49\b/i.test(content), false, `${name} must contain zero stale simulator figures (6.99M / 262.9K / 16.49)`);
}

for (const [name, content] of [
  ['index.html', indexHtml],
  ['study.html', studyHtml],
  ['src/easy-read-pdf.html', easyReadHtml],
  ['docs/KARANGKRAF_STRATEGY_AUDIT_AND_PLAN.md', dossierMd]
]) {
  assert.ok(content.includes('RM 4.92M'), `${name} must include consistent Base Case simulator uplift RM 4.92M`);
}

for (const token of [
  'Mohd Faiz',
  'Puan Saila',
  'faiz-martech-portfolio.pages.dev',
  'faizrobiah4690-design.github.io/karangkraf-adops-strategy'
]) {
  assert.ok(indexHtml.includes(token), `index.html must contain personalized token: ${token}`);
  assert.ok(emailMd.includes(token), `follow-up-email.md must contain personalized token: ${token}`);
}

for (const token of ['Mohd Faiz', 'RM 4.92M', 'Puan Saila']) {
  assert.ok(studyHtml.includes(token), `study.html must contain token: ${token}`);
}

const unreplacedPlaceholders = emailMd.match(/\[[^\]]+\](?!\()/g) || [];
assert.equal(unreplacedPlaceholders.length, 0, `follow-up-email.md must contain zero bracket placeholders; found: ${unreplacedPlaceholders.join(', ')}`);

checkHtmlHygiene('index.html', indexHtml);
checkHtmlHygiene('study.html', studyHtml);
checkHtmlHygiene('src/easy-read-pdf.html', easyReadHtml);
console.log('   Static hygiene, RM 4.92M consistency, and deliverable parity checks passed.');

console.log('2. Launching headless Chromium via', chromePath);
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu']
});

const consoleErrors = [];
const pageErrors = [];

try {
  /* ==================== A. VERIFY INDEX.HTML & STRATEGY REPORT PDF ==================== */
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[index.html] ${msg.text()}`);
  });
  page.on('pageerror', (err) => {
    pageErrors.push(`[index.html] ${err.message}`);
  });

  await page.goto(pathToFileURL(path.join(root, 'index.html')).href, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(400);

  await page.screenshot({ path: path.join(qaDir, 'deck-desktop.png') });

  console.log('3. Running axe-core accessibility audit on index.html...');
  await page.addScriptTag({ content: axe.source });
  const indexAxe = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] }
    });
  });
  const indexBlocking = indexAxe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  assert.equal(indexBlocking.length, 0, `Expected 0 critical/serious axe violations on index.html, found ${indexBlocking.length}`);
  console.log(`   index.html axe-core passed (0 critical/serious; ${indexAxe.violations.length} total).`);

  for (const vp of [
    { name: '1440x900', width: 1440, height: 900 },
    { name: '1024x768', width: 1024, height: 768 },
    { name: '390x844', width: 390, height: 844 }
  ]) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.waitForTimeout(150);
    const overflow = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth
    }));
    assert.ok(
      overflow.scrollW <= overflow.innerW + 1,
      `index.html horizontal overflow at ${vp.name}: scrollWidth=${overflow.scrollW}, innerWidth=${overflow.innerW}`
    );
  }
  console.log('   index.html zero horizontal overflow verified at 1440x900, 1024x768, 390x844.');

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.click('[data-audit-filter="critical"]');
  assert.equal(await page.locator('.audit-card:not([hidden])').count(), 3, 'index.html critical filter should show 3 audit cards');
  await page.click('[data-audit-filter="all"]');
  await page.locator('.audit-toggle').first().click();
  assert.equal(await page.locator('.audit-evidence').first().isVisible(), true, 'index.html first audit evidence should expand');

  await page.locator('#sec-adstxt').scrollIntoViewIfNeeded();
  await page.click('[data-spo-metric="dupes"]');
  await page.waitForTimeout(150);
  const svgText = await page.locator('#spo-chart-svg').textContent();
  assert.ok(svgText.includes('6,300') && svgText.includes('2,906'), 'index.html SPO chart should render Exact Duplicates values');
  await page.click('[data-spo-metric="total"]');

  await page.click('[data-comp-tab="sph"]');
  assert.ok((await page.locator('#comp-panel-body').textContent()).includes('182 ads.txt lines'), 'index.html SPH tab should display 182 ads.txt lines');

  await page.locator('#sec-simulator').scrollIntoViewIfNeeded();
  const beforeTotal = await page.locator('#sim-total-yr').textContent();
  assert.equal(beforeTotal.trim(), 'RM 4.92M', 'index.html Base Case initial total should be RM 4.92M');
  await page.click('[data-sim-preset="stretch"]');
  await page.waitForTimeout(120);
  assert.equal((await page.locator('#sim-total-yr').textContent()).trim(), 'RM 11.39M', 'index.html Stretch preset should show RM 11.39M');
  await page.click('[data-sim-preset="base"]');
  await page.waitForTimeout(100);

  await page.click('[data-arch-node="warehouse"]');
  assert.ok((await page.locator('#arch-inspector').textContent()).includes('BigQuery + dbt'), 'index.html Architecture inspector should update');

  await page.click('[data-sql-tab="paywall"]');
  assert.ok((await page.locator('#sql-title').textContent()).includes('Redirect Leak Guard'), 'index.html SQL tab should switch');

  await page.click('#deck-mode-toggle');
  await page.waitForTimeout(150);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(150);
  assert.equal((await page.locator('#deck-counter').textContent()).trim(), 'Slide 3 / 12', 'Deck mode ArrowRight twice should reach Slide 3 / 12');
  await page.click('#deck-notes-toggle');
  await page.waitForTimeout(150);
  assert.equal(await page.locator('#presenter-notes-panel').isVisible(), true, 'Presenter notes should become visible');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.body.classList.contains('deck-mode')), false, 'Escape should exit deck mode');

  // Export Strategy Report PDF BEFORE overriding emulateMedia (Playwright emulateMedia('screen') locks @media print @page rules)
  console.log('4. Exporting Karangkraf-2027-Regional-No1-Strategy-Report.pdf & verifying MediaBoxes...');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);

  const reportPdfPath = path.join(root, 'Karangkraf-2027-Regional-No1-Strategy-Report.pdf');
  await page.pdf({
    path: reportPdfPath,
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<div style="font-size:8px; color:#555C65; width:100%; padding:0 12mm; display:flex; justify-content:space-between;"><span>Karangkraf 2027 Strategic Audit &amp; Regional #1 Growth Plan</span><span>Prepared by Mohd Faiz bin Md Nordin</span></div>',
    footerTemplate: '<div style="font-size:8px; color:#555C65; width:100%; padding:0 12mm; display:flex; justify-content:space-between;"><span>For Sinar Karangkraf Sdn. Bhd. &middot; Live Audit 8 Dec 2026</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'
  });

  const reportMeta = inspectPdfMediaBoxes(reportPdfPath);
  assert.ok(reportMeta.portraitCount >= 1, `${reportMeta.name} must contain portrait pages, got ${reportMeta.portraitCount}`);
  assert.ok(reportMeta.landscapeCount >= 6, `${reportMeta.name} must contain >=6 landscape pages, got ${reportMeta.landscapeCount}`);
  console.log(`   ${reportMeta.name}: ${(reportMeta.size / 1024).toFixed(1)} KB, totalPages=${reportMeta.totalPages}, portrait=${reportMeta.portraitCount}, landscape=${reportMeta.landscapeCount}`);

  const easyPdfPath = path.join(root, 'Karangkraf-2027-Easy-Read-Executive-Brief.pdf');
  const easyMeta = inspectPdfMediaBoxes(easyPdfPath);
  assert.ok(easyMeta.landscapeCount >= 8, `${easyMeta.name} must contain >=8 landscape pages, got ${easyMeta.landscapeCount}`);
  assert.equal(easyMeta.portraitCount, 0, `${easyMeta.name} must contain 0 portrait pages, got ${easyMeta.portraitCount}`);
  console.log(`   ${easyMeta.name}: ${(easyMeta.size / 1024).toFixed(1)} KB, totalPages=${easyMeta.totalPages}, portrait=${easyMeta.portraitCount}, landscape=${easyMeta.landscapeCount}`);

  // Print-media wide-table check at 1040px width
  console.log('5. Checking print-media landscape table fit (1040px)...');
  await page.emulateMedia({ media: 'print' });
  await page.setViewportSize({ width: 1040, height: 794 });
  await page.waitForTimeout(200);

  const printTableCheck = await page.evaluate(() => {
    const tables = Array.from(document.querySelectorAll('.pdf-landscape-section table'));
    return tables.map((tbl, idx) => ({
      index: idx,
      sectionId: tbl.closest('.pdf-landscape-section')?.id || 'unknown',
      scrollWidth: Math.round(tbl.scrollWidth),
      clientWidth: Math.round(tbl.clientWidth)
    }));
  });
  assert.ok(printTableCheck.length >= 2, `Expected >=2 tables inside .pdf-landscape-section, found ${printTableCheck.length}`);
  for (const t of printTableCheck) {
    assert.ok(
      t.scrollWidth <= t.clientWidth + 2,
      `Print table overflow in #${t.sectionId}: scrollWidth=${t.scrollWidth} > clientWidth=${t.clientWidth}`
    );
  }
  console.log(`   Print-media check passed for ${printTableCheck.length} tables inside .pdf-landscape-section (max diff <= 2px).`);

  await page.locator('#sec-adstxt').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(qaDir, 'report-print-landscape.png') });

  await context.close();

  /* ==================== B. FULL VERIFICATION OF STUDY.HTML ==================== */
  console.log('5. Verifying standalone study.html (axe-core, viewports, interactive controls, screenshots)...');
  const studyContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const studyPage = await studyContext.newPage();

  studyPage.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[study.html] ${msg.text()}`);
  });
  studyPage.on('pageerror', (err) => {
    pageErrors.push(`[study.html] ${err.message}`);
  });

  await studyPage.goto(pathToFileURL(path.join(root, 'study.html')).href, { waitUntil: 'domcontentloaded' });
  await studyPage.waitForTimeout(400);

  await studyPage.screenshot({ path: path.join(qaDir, 'study-desktop.png') });

  await studyPage.addScriptTag({ content: axe.source });
  const studyAxe = await studyPage.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] }
    });
  });
  if (studyAxe.violations.length > 0) {
    console.error('study.html axe violations:', JSON.stringify(studyAxe.violations, null, 2));
  }
  assert.equal(studyAxe.violations.length, 0, `Expected 0 critical/serious/minor axe violations on study.html, found ${studyAxe.violations.length}`);
  console.log('   study.html axe-core WCAG 2A/2AA passed with 0 violations (critical/serious/moderate/minor).');

  for (const vp of [
    { name: '1440x900', width: 1440, height: 900 },
    { name: '1024x768', width: 1024, height: 768 },
    { name: '390x844', width: 390, height: 844 }
  ]) {
    await studyPage.setViewportSize({ width: vp.width, height: vp.height });
    await studyPage.waitForTimeout(150);
    const overflow = await studyPage.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth
    }));
    assert.ok(
      overflow.scrollW <= overflow.innerW + 1,
      `study.html horizontal overflow at ${vp.name}: scrollWidth=${overflow.scrollW}, innerWidth=${overflow.innerW}`
    );
  }
  console.log('   study.html zero horizontal overflow verified at 1440x900, 1024x768, 390x844.');

  await studyPage.setViewportSize({ width: 390, height: 844 });
  await studyPage.evaluate(() => window.scrollTo(0, 0));
  await studyPage.waitForTimeout(150);
  await studyPage.screenshot({ path: path.join(qaDir, 'study-mobile.png') });

  // Interactive checks on study.html at 1440x900
  await studyPage.setViewportSize({ width: 1440, height: 900 });
  assert.equal(await studyPage.locator('.rail-link').count(), 6, 'study.html must have 6 chapter rail links');
  assert.equal(await studyPage.locator('#mobile-jump-select option').count(), 6, 'study.html mobile selector must have 6 chapters');

  await studyPage.click('[data-audit-filter="critical"]');
  assert.equal(await studyPage.locator('.audit-card:not([hidden])').count(), 3, 'study.html critical filter should show 3 cards');
  await studyPage.click('[data-audit-filter="all"]');
  await studyPage.click('#toggle-all-evidence');
  assert.equal(await studyPage.locator('.audit-evidence').first().isVisible(), true, 'study.html Expand All Evidence should reveal evidence');
  await studyPage.click('#toggle-all-evidence');

  await studyPage.click('[data-spo-metric="dupes"]');
  const studySpoSvg = await studyPage.locator('#spo-chart-svg').textContent();
  assert.ok(studySpoSvg.includes('6,300') && studySpoSvg.includes('2,906'), 'study.html SPO chart should render Exact Duplicates');
  await studyPage.click('[data-spo-cohort="karangkraf"]');
  assert.equal(await studyPage.locator('#spo-table-body tr').count(), 4, 'study.html Karangkraf cohort should show 4 domains');
  await studyPage.click('[data-spo-cohort="all"]');

  await studyPage.click('[data-comp-tab="sph"]');
  assert.ok((await studyPage.locator('#comp-panel-body').textContent()).includes('182 ads.txt lines'), 'study.html SPH tab should render');

  await studyPage.click('[data-horizon-tab="h2"]');
  assert.ok((await studyPage.locator('#horizon-panel-body').textContent()).includes('Karangkraf ID & Commerce Flywheel'), 'study.html Horizon 2 tab should render');

  assert.equal((await studyPage.locator('#sim-total-yr').textContent()).trim(), 'RM 4.92M', 'study.html default Base Case should be RM 4.92M');
  await studyPage.click('[data-sim-preset="conservative"]');
  assert.equal((await studyPage.locator('#sim-total-yr').textContent()).trim(), 'RM 2.36M', 'study.html Conservative preset should be RM 2.36M');
  await studyPage.click('[data-sim-preset="stretch"]');
  assert.equal((await studyPage.locator('#sim-total-yr').textContent()).trim(), 'RM 11.39M', 'study.html Stretch preset should be RM 11.39M');
  await studyPage.click('[data-sim-preset="base"]');
  assert.equal((await studyPage.locator('#hero-uplift-readout').textContent()).trim(), 'RM 4.92M', 'study.html Hero uplift readout should sync to RM 4.92M');

  await studyPage.click('[data-arch-node="warehouse"]');
  assert.ok((await studyPage.locator('#arch-inspector').textContent()).includes('BigQuery + dbt'), 'study.html Architecture inspector should update');

  await studyPage.click('[data-sql-tab="paywall"]');
  assert.ok((await studyPage.locator('#sql-title').textContent()).includes('Redirect Leak Guard'), 'study.html SQL tab should switch');

  await studyPage.click('[data-plan-filter="adops"]');
  assert.equal(await studyPage.locator('.task-item:not([hidden])').count(), 4, 'study.html adops filter should show 4 tasks');
  await studyPage.click('[data-plan-filter="all"]');
  assert.equal(await studyPage.locator('.task-item:not([hidden])').count(), 12, 'study.html all filter should show 12 tasks');

  await studyPage.click('a.rail-link[href="#sec-sim-arch"]');
  await studyPage.waitForTimeout(250);

  await studyContext.close();

  assert.equal(consoleErrors.length, 0, `Console errors encountered: ${consoleErrors.join('; ')}`);
  assert.equal(pageErrors.length, 0, `Uncaught page errors encountered: ${pageErrors.join('; ')}`);
  console.log('6. All index.html, study.html, MediaBox, and zero-error assertions passed.');
} finally {
  await browser.close();
}
