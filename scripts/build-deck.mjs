import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const css = fs.readFileSync(path.join(root, 'src', 'styles.css'), 'utf8');
const secA = fs.readFileSync(path.join(root, 'src', 'sections-a.html'), 'utf8');
const secB = fs.readFileSync(path.join(root, 'src', 'sections-b.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="author" content="Mohd Faiz bin Md Nordin">
  <meta name="description" content="Post-interview forensic AdOps audit, regional competitor benchmark, and 2027 growth roadmap prepared by Mohd Faiz bin Md Nordin for Sinar Karangkraf Sdn. Bhd.">
  <title>Karangkraf 2027 Strategic Audit &amp; Regional #1 Growth Plan | Mohd Faiz</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,600;6..72,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
${css}
  </style>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <a href="#sec-brief" class="brand-lockup">
        <span class="brand-mark" aria-hidden="true">K</span>
        <span>
          <span class="brand-title">Karangkraf 2027 Strategic Dossier</span>
          <span class="brand-subtitle">Prepared by Mohd Faiz bin Md Nordin &middot; For Sinar Karangkraf Sdn. Bhd.</span>
        </span>
      </a>

      <div class="header-actions no-print">
        <label for="jump-select" class="sr-only">Jump to section</label>
        <select id="jump-select" class="jump-select">
          <option value="sec-brief">1. Executive Brief</option>
          <option value="sec-audit">2. 6-Pillar Forensic Audit</option>
          <option value="sec-adstxt">3. Live ads.txt Benchmark</option>
          <option value="sec-competitors">4. Regional Competitor Matrix</option>
          <option value="sec-oss">5. Open-Source AdOps Blueprint</option>
          <option value="sec-strategy">6. Five-Pillar #1 Strategy</option>
          <option value="sec-simulator">7. Revenue &amp; Yield Simulator</option>
          <option value="sec-arch">8. Unified Architecture Map</option>
          <option value="sec-sql">9. Day-1 SQL Playbook</option>
          <option value="sec-90day">10. 30-60-90 Day Action Plan</option>
          <option value="sec-roadmap">11. 2027 Quarterly Roadmap</option>
          <option value="sec-sources">12. Methodology &amp; Sources</option>
        </select>
        <a class="btn" id="study-page-link" href="./study.html">Research &amp; Strategy Page</a>
        <a class="btn" id="easy-pdf-link" href="./Karangkraf-2027-Easy-Read-Executive-Brief.pdf" download="Karangkraf-2027-Easy-Read-Executive-Brief.pdf">Easy-Read PDF</a>
        <a class="btn btn-primary" id="download-pdf-link" href="./Karangkraf-2027-Regional-No1-Strategy-Report.pdf" download="Karangkraf-2027-Regional-No1-Strategy-Report.pdf">Full Report PDF</a>
        <button type="button" class="btn" id="export-pdf-btn">Print</button>
        <button type="button" class="btn btn-dark" id="deck-mode-toggle" aria-pressed="false">Deck Mode</button>
      </div>
    </div>
    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" id="reading-progress"></div>
    </div>
  </header>

  <main class="report-main">
${secA}
${secB}
  </main>

  <div class="deck-controls no-print" role="region" aria-label="Presentation deck controls">
    <div class="deck-controls-inner">
      <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
        <span class="deck-status tabular-nums" id="deck-counter">Slide 1 / 12</span>
        <span class="deck-status" id="deck-slide-title">Executive Brief</span>
      </div>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn" id="deck-prev">Previous</button>
        <button type="button" class="btn btn-primary" id="deck-next">Next</button>
        <button type="button" class="btn" id="deck-notes-toggle" aria-pressed="false">Presenter Notes</button>
        <button type="button" class="btn" id="deck-exit">Report View</button>
      </div>
    </div>
    <div class="presenter-notes-panel" id="presenter-notes-panel">
      <strong style="display:block; margin-bottom:4px; color:var(--brand-crimson);">45-Second Talking Points</strong>
      <p id="presenter-notes-text" style="margin:0; max-width:none;"></p>
    </div>
  </div>

  <footer class="site-footer">
    <div class="footer-inner">
      <span>Prepared by <strong>Mohd Faiz bin Md Nordin</strong> for Puan Saila &amp; the Sinar Karangkraf Hiring Team (Follow-Up to 12 Nov 2026 Interview)</span>
      <span class="candidate-links">
        <a href="https://faiz-martech-portfolio.pages.dev" target="_blank" rel="noopener noreferrer">Portfolio</a>
        <a href="https://www.linkedin.com/in/mohd-faiz-md-nordin-896205283" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:mfaiz.mdnordin@gmail.com">mfaiz.mdnordin@gmail.com</a>
        <a href="tel:+60183904690">018-3904690</a>
        <span>&middot; Verified 8 Dec 2026</span>
      </span>
    </div>
  </footer>

  <script>
${js}
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(root, 'Karangkraf-Interactive-Strategy-Deck.html'), html, 'utf8');
console.log('Built index.html and Karangkraf-Interactive-Strategy-Deck.html (' + Buffer.byteLength(html, 'utf8') + ' bytes)');
