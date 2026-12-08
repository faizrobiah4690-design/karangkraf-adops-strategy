import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import axe from 'axe-core';

const root = path.resolve(import.meta.dirname, '..');
const qaDir = 'C:\\Users\\sklei\\.gemini\\antigravity\\brain\\205f9321-3da9-46fa-aa5f-ebdf80dde62b\\scratch\\qa';
fs.mkdirSync(qaDir, { recursive: true });

const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('1. Running static anti-slop & deliverable parity checks...');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const deckHtml = fs.readFileSync(path.join(root, 'Karangkraf-Interactive-Strategy-Deck.html'), 'utf8');
const emailMd = fs.readFileSync(path.join(root, 'follow-up-email.md'), 'utf8');
const dossierMd = fs.readFileSync(path.join(root, 'docs', 'KARANGKRAF_STRATEGY_AUDIT_AND_PLAN.md'), 'utf8');
const designMd = fs.readFileSync(path.join(root, 'DESIGN.md'), 'utf8');

assert.equal(indexHtml, deckHtml, 'index.html and Karangkraf-Interactive-Strategy-Deck.html must be byte-identical');
for (const [name, content] of [
  ['index.html', indexHtml],
  ['follow-up-email.md', emailMd],
  ['KARANGKRAF_STRATEGY_AUDIT_AND_PLAN.md', dossierMd],
  ['DESIGN.md', designMd]
]) {
  assert.equal(/langitpetang/i.test(content), false, `${name} must contain zero references to langitpetang`);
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

const unreplacedPlaceholders = emailMd.match(/\[(?:Candidate|Interviewer|Optional|Email|Phone|LinkedIn)[^\]]*\]/gi) || [];
assert.equal(unreplacedPlaceholders.length, 0, `follow-up-email.md must contain zero bracket placeholders; found: ${unreplacedPlaceholders.join(', ')}`);

assert.equal(/transition:\s*all/i.test(indexHtml), false, 'index.html CSS must not contain transition: all');
assert.equal(/\b100vw\b/i.test(indexHtml), false, 'index.html CSS must not contain 100vw');
const headingMatches = indexHtml.match(/<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>/gi) || [];
for (const h of headingMatches) {
  assert.equal(/—|&mdash;/i.test(h), false, `Heading must not contain em-dash: ${h}`);
}
console.log('   Static hygiene checks passed.');

console.log('2. Launching headless Chromium via', chromePath);
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu']
});

const consoleErrors = [];
const pageErrors = [];

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  const fileUrl = pathToFileURL(path.join(root, 'index.html')).href;
  await page.goto(fileUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(400);

  // Screenshot 1: Desktop Opening
  await page.screenshot({ path: path.join(qaDir, 'desktop-opening.png') });

  // Accessibility Audit via axe-core
  console.log('3. Running axe-core accessibility audit...');
  await page.addScriptTag({ content: axe.source });
  const axeResults = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] }
    });
  });
  const blocking = axeResults.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  if (blocking.length > 0) {
    console.error('Blocking axe violations:', JSON.stringify(blocking, null, 2));
  }
  assert.equal(blocking.length, 0, `Expected 0 critical/serious axe violations, found ${blocking.length}`);
  console.log(`   axe-core passed (0 critical/serious; ${axeResults.violations.length} minor/moderate total).`);

  // Horizontal overflow checks across desktop, tablet, mobile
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
      `Horizontal overflow detected at ${vp.name}: scrollWidth=${overflow.scrollW}, innerWidth=${overflow.innerW}`
    );
  }
  console.log('   Zero horizontal overflow verified at 1440x900, 1024x768, 390x844.');

  // Capture mobile screenshots
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(qaDir, 'mobile-opening.png') });

  await page.locator('#sec-simulator').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(qaDir, 'mobile-simulator.png') });

  // Return to desktop 1440x900 for interactive tests & desktop screenshots
  await page.setViewportSize({ width: 1440, height: 900 });

  // Interactive test 1: Audit filter + accordion
  await page.click('[data-audit-filter="critical"]');
  const visibleAuditCards = await page.locator('.audit-card:not([hidden])').count();
  assert.equal(visibleAuditCards, 3, 'Critical filter should show 3 audit cards');
  await page.click('[data-audit-filter="all"]');
  await page.locator('.audit-toggle').first().click();
  assert.equal(await page.locator('.audit-evidence').first().isVisible(), true, 'First audit evidence accordion should expand');

  // Interactive test 2: ads.txt switcher & screenshot
  await page.locator('#sec-adstxt').scrollIntoViewIfNeeded();
  await page.click('[data-spo-metric="dupes"]');
  await page.waitForTimeout(150);
  const svgText = await page.locator('#spo-chart-svg').textContent();
  assert.ok(svgText.includes('6,300') && svgText.includes('2,906'), 'SPO chart should render Exact Duplicates values');
  await page.screenshot({ path: path.join(qaDir, 'desktop-ads-benchmark.png') });

  // Interactive test 3: Competitor tabs
  await page.click('[data-comp-tab="sph"]');
  const compText = await page.locator('#comp-panel-body').textContent();
  assert.ok(compText.includes('182 ads.txt lines'), 'SPH tab should display 182 ads.txt lines benchmark');

  // Interactive test 4: Revenue Simulator preset & slider
  await page.locator('#sec-simulator').scrollIntoViewIfNeeded();
  const beforeTotal = await page.locator('#sim-total-yr').textContent();
  await page.click('[data-sim-preset="stretch"]');
  await page.waitForTimeout(150);
  const afterPresetTotal = await page.locator('#sim-total-yr').textContent();
  assert.notEqual(beforeTotal, afterPresetTotal, 'Simulator preset click must recalculate annual revenue');
  await page.screenshot({ path: path.join(qaDir, 'desktop-simulator.png') });

  // Reset simulator back to Base Case before PDF export
  await page.click('[data-sim-preset="base"]');
  await page.waitForTimeout(100);

  // Interactive test 5: Architecture SVG node click
  await page.click('[data-arch-node="warehouse"]');
  const archText = await page.locator('#arch-inspector').textContent();
  assert.ok(archText.includes('BigQuery + dbt'), 'Architecture inspector should update to Warehouse layer');

  // Interactive test 6: SQL tab switch
  await page.click('[data-sql-tab="paywall"]');
  const sqlTitle = await page.locator('#sql-title').textContent();
  assert.ok(sqlTitle.includes('Redirect Leak Guard'), 'SQL tab should switch to Paywall Leak Guard');

  // Screenshot 6 & 7: 90-Day Capability Fit & Closing Contact Card
  await page.locator('#sec-90day').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(qaDir, 'desktop-90day-fit.png') });

  await page.locator('#sec-sources').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(qaDir, 'desktop-closing.png') });

  // Interactive test 7: Deck Mode + Keyboard + Notes + Screenshot
  await page.click('#deck-mode-toggle');
  await page.waitForTimeout(150);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(150);
  const counter = await page.locator('#deck-counter').textContent();
  assert.equal(counter.trim(), 'Slide 3 / 12', 'Deck mode ArrowRight twice should advance to Slide 3 / 12');
  await page.click('#deck-notes-toggle');
  await page.waitForTimeout(150);
  assert.equal(await page.locator('#presenter-notes-panel').isVisible(), true, 'Presenter notes should become visible');
  await page.screenshot({ path: path.join(qaDir, 'desktop-deck-mode.png') });

  // Exit Deck Mode cleanly before PDF export
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.body.classList.contains('deck-mode')), false, 'Escape should exit deck mode');

  // Generate A4 PDF Report
  console.log('4. Generating A4 PDF report...');
  const pdfPath = path.join(root, 'Karangkraf-2027-Regional-No1-Strategy-Report.pdf');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' },
    displayHeaderFooter: true,
    headerTemplate: '<div style="font-size:8px; color:#555C65; width:100%; padding:0 12mm; display:flex; justify-content:space-between;"><span>Karangkraf 2027 Strategic Audit &amp; Regional #1 Growth Plan</span><span>Prepared by Mohd Faiz bin Md Nordin</span></div>',
    footerTemplate: '<div style="font-size:8px; color:#555C65; width:100%; padding:0 12mm; display:flex; justify-content:space-between;"><span>For Sinar Karangkraf Sdn. Bhd. &middot; Live Audit 8 Dec 2026</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'
  });

  const pdfSize = fs.statSync(pdfPath).size;
  assert.ok(pdfSize > 100000, `Generated PDF too small (${pdfSize} bytes)`);
  console.log(`   PDF generated cleanly (${(pdfSize / 1024).toFixed(1)} KB).`);

  assert.equal(consoleErrors.length, 0, `Console errors encountered: ${consoleErrors.join('; ')}`);
  assert.equal(pageErrors.length, 0, `Uncaught page errors encountered: ${pageErrors.join('; ')}`);
  console.log('5. Zero console errors and zero uncaught page errors confirmed.');
} finally {
  await browser.close();
}
