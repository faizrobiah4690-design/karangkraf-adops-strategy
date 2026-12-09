import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const css = fs.readFileSync(path.join(root, 'src', 'study.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'src', 'study.js'), 'utf8');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="author" content="Mohd Faiz bin Md Nordin">
  <meta name="description" content="Kajian Karangkraf & Pelan Strategi Masa Depan 2027-2028: Live forensic AdOps audit, ads.txt SPO benchmark, revenue simulator, and 90-day plan prepared by Mohd Faiz bin Md Nordin for Sinar Karangkraf Sdn. Bhd.">
  <title>Kajian Karangkraf &amp; Pelan Strategi Masa Depan 2027&ndash;2028 | Mohd Faiz bin Md Nordin</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,600;6..72,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
${css}
  </style>
</head>
<body>
  <header class="study-header">
    <div class="header-inner">
      <a href="#sec-context" class="brand-lockup">
        <span class="brand-mark" aria-hidden="true">K</span>
        <span class="brand-text">
          <span class="brand-title">Kajian Karangkraf &amp; Pelan Strategi Masa Depan 2027&ndash;2028</span>
          <span class="brand-subtitle">Mohd Faiz bin Md Nordin &middot; Dossier Penyelidikan &amp; Strategi untuk Sinar Karangkraf</span>
        </span>
      </a>

      <nav class="header-nav no-print" aria-label="Deliverable suite links">
        <a class="btn btn-dark" href="./index.html">Interactive Slide Deck</a>
        <a class="btn" href="./Karangkraf-2027-Easy-Read-Executive-Brief.pdf" download="Karangkraf-2027-Easy-Read-Executive-Brief.pdf">Easy-Read PDF</a>
        <a class="btn btn-primary" href="./Karangkraf-2027-Regional-No1-Strategy-Report.pdf" download="Karangkraf-2027-Regional-No1-Strategy-Report.pdf">Full Boardroom PDF</a>
      </nav>
    </div>

    <div class="mobile-chapter-bar no-print">
      <div class="mobile-chapter-inner">
        <label for="mobile-jump-select" class="mobile-chapter-label">Bab</label>
        <select id="mobile-jump-select" class="jump-select">
          <option value="sec-context">Ringkasan Eksekutif &amp; Konteks</option>
          <option value="sec-audit">Seksyen A: Kajian Forensik (6 Tunjang)</option>
          <option value="sec-spo">Seksyen B: Penanda Aras SPO &amp; Pesaing</option>
          <option value="sec-strategy">Seksyen C: Pelan Strategi 2027-2028</option>
          <option value="sec-sim-arch">Seksyen D: Simulasi Kewangan &amp; Seni Bina</option>
          <option value="sec-capability">Seksyen E: Kejujuran Kapasiti &amp; Pelan 90 Hari</option>
        </select>
      </div>
    </div>

    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" id="reading-progress"></div>
    </div>
  </header>

  <div class="editorial-shell">
    <aside class="chapter-rail no-print" aria-label="Chapter navigation and reading progress">
      <p class="rail-heading">Kandungan Kajian</p>
      <nav aria-label="Study chapters">
        <ul class="rail-list">
          <li><a class="rail-link is-active" href="#sec-context" aria-current="location">Ringkasan Eksekutif</a></li>
          <li><a class="rail-link" href="#sec-audit">Seksyen A: Kajian Forensik</a></li>
          <li><a class="rail-link" href="#sec-spo">Seksyen B: Penanda Aras SPO</a></li>
          <li><a class="rail-link" href="#sec-strategy">Seksyen C: Pelan Strategi 2027&ndash;2028</a></li>
          <li><a class="rail-link" href="#sec-sim-arch">Seksyen D: Simulasi &amp; Seni Bina</a></li>
          <li><a class="rail-link" href="#sec-capability">Seksyen E: Kapasiti &amp; Pelan 90 Hari</a></li>
        </ul>
      </nav>

      <div class="rail-progress-box">
        <div class="rail-progress-meta">
          <span>Kemajuan Bacaan</span>
          <strong class="tabular-nums" id="rail-progress-pct">0%</strong>
        </div>
        <div class="rail-progress-track" aria-hidden="true">
          <div class="rail-progress-bar" id="rail-progress-bar"></div>
        </div>
      </div>

      <div class="rail-quick-links">
        <a href="./index.html">Buka Slide Deck Interaktif &rarr;</a>
        <a href="./Karangkraf-2027-Easy-Read-Executive-Brief.pdf" download="Karangkraf-2027-Easy-Read-Executive-Brief.pdf">Muat Turun Easy-Read PDF &darr;</a>
        <a href="./Karangkraf-2027-Regional-No1-Strategy-Report.pdf" download="Karangkraf-2027-Regional-No1-Strategy-Report.pdf">Muat Turun Boardroom PDF &darr;</a>
        <a href="https://faiz-martech-portfolio.pages.dev" target="_blank" rel="noopener noreferrer">Portfolio MarTech (PRJ-01&ndash;06) &nearr;</a>
      </div>
    </aside>

    <main class="study-article">
      <!-- OPENING EXECUTIVE CONTEXT -->
      <section id="sec-context" class="study-section" aria-labelledby="h-context">
        <div class="section-header">
          <p class="section-kicker">Post-Interview Strategic Research Portal &middot; 8 December 2026 Audit</p>
          <h1 id="h-context" class="hero-title">Kajian Karangkraf &amp; Pelan Strategi Masa Depan 2027&ndash;2028</h1>
          <p class="section-lead">Prepared by <strong>Mohd Faiz bin Md Nordin</strong> for <strong>Puan Saila &amp; the Sinar Karangkraf Hiring Team</strong> following our <strong>12 November 2026</strong> interview in Shah Alam for the <strong>Executive (Data Analyst &amp; Digital Ad Operations)</strong> role, pairing live 8 December 2026 forensic telemetry with verified Malaysian &amp; Nusantara media benchmarks.</p>
        </div>

        <div class="hero-dossier">
          <div>
            <p>Because I did not bring a structured strategy presentation to our 12 November interview, this interactive research dossier consolidates a live technical audit across Karangkraf's programmatic supply chain, <code>ads.txt</code> hygiene, B2B media kit, identity/PDPA posture, AI search crawlability, and regional competitive peers into an actionable 2027&ndash;2028 roadmap.</p>
            <div class="meta-strip">
              <div class="meta-cell">
                <span class="meta-label">Prepared By</span>
                <span class="meta-val">Mohd Faiz bin Md Nordin</span>
              </div>
              <div class="meta-cell">
                <span class="meta-label">Prepared For</span>
                <span class="meta-val">Puan Saila &amp; Sinar Karangkraf</span>
              </div>
              <div class="meta-cell">
                <span class="meta-label">Audit &amp; Regulatory Anchor</span>
                <span class="meta-val">8 Dec 2026 &middot; PDPA 2024/2026</span>
              </div>
            </div>
          </div>

          <div class="kpi-grid-4">
            <div class="kpi-box kpi-box--accent">
              <span class="kpi-label">SPO Bloat Reduction</span>
              <span class="kpi-figure tabular-nums">-85%</span>
              <span class="kpi-note">Trim 7,854&ndash;9,877 ads.txt lines to &lt;400 curated paths</span>
            </div>
            <div class="kpi-box kpi-box--emerald">
              <span class="kpi-label">Active Viewability Floor</span>
              <span class="kpi-figure tabular-nums">52% &rarr; 72%</span>
              <span class="kpi-note">Replace 17 article slots with 8 lazy-loaded units</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">Karangkraf ID Auth Share</span>
              <span class="kpi-figure tabular-nums">18%</span>
              <span class="kpi-note">Authenticated 1P PPID inventory across Sinar &amp; Mall</span>
            </div>
            <div class="kpi-box kpi-box--emerald">
              <span class="kpi-label">Modeled Annual Uplift</span>
              <span class="kpi-figure tabular-nums" id="hero-uplift-readout">RM 4.92M</span>
              <span class="kpi-note">Live Base Case projection (adjustable in Section D)</span>
            </div>
          </div>
        </div>

        <div class="industry-strip" aria-label="Verified industry and Karangkraf market context">
          <div class="industry-stat">
            <strong class="tabular-nums">+28.6% YoY</strong>
            <span>MDA/MSA/MAA Q1 2026 Malaysia Digital ADEX reached <strong>RM442M</strong> (~RM736.5M market view); Social 44.5%, Video 27.2%, Display 12%&ndash;14%, 68%&ndash;73% programmatic.</span>
          </div>
          <div class="industry-stat">
            <strong class="tabular-nums">7M&ndash;8.7M</strong>
            <span>Similarweb monthly visits on <code>sinarharian.com.my</code> (1m 48s duration, 2.21 pages/visit, 48.5% bounce), ~466K YouTube subs, and 22M modeled network pageviews.</span>
          </div>
          <div class="industry-stat">
            <strong class="tabular-nums">+15% Sales</strong>
            <span>Grup Buku Karangkraf growth (Alaf 21, Buku Prima, Karya Bestari) driving BookTok/TikTok Shop/Shopee sales, PBAKL crowds, and 49% stake in Oct 2026 <strong>seeNI</strong> JV.</span>
          </div>
          <div class="industry-stat">
            <strong class="tabular-nums">RM1M Fine Cap</strong>
            <span>Malaysia PDPA (Amendment) Act 2024 (2025&ndash;2026 rollout) enforces direct processor liability, mandatory DPO governance, and 72-hour breach telemetry.</span>
          </div>
        </div>

        <div class="disclosure-banner">
          <strong>Evidence &amp; Modeling Disclosure:</strong> All technical diagnostics (HTTP status codes, <code>ads.txt</code> line counts, Prebid/GAM script telemetry, DOM slot counts, and broken portal assets) were directly observed on <strong>8 December 2026</strong>. Financial figures in Section D are <strong>illustrative modeled scenarios</strong> calibrated to public traffic benchmarks, not internal Karangkraf financials.
        </div>

        <div class="candidate-bar">
          <span><strong>Candidate Contact &amp; Credentials:</strong> SKM Tahap 3 Operasi Pemasaran Digital (<em>Terampil</em>, Oct 2026) &middot; Google Marketing Analytics (<strong>99.37%</strong>) &middot; Clinical Research &amp; HSEQ Audit Background</span>
          <span class="candidate-links">
            <a href="mailto:mfaiz.mdnordin@gmail.com">mfaiz.mdnordin@gmail.com</a>
            <a href="tel:+60183904690">018-3904690</a>
            <a href="https://faiz-martech-portfolio.pages.dev" target="_blank" rel="noopener noreferrer">faiz-martech-portfolio.pages.dev</a>
            <a href="https://www.linkedin.com/in/mohd-faiz-md-nordin-896205283" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
        </div>
      </section>

      <!-- SECTION A: KAJIAN FORENSIK KARANGKRAF -->
      <section id="sec-audit" class="study-section" aria-labelledby="h-audit">
        <div class="section-header">
          <p class="section-kicker">Seksyen A &middot; Forensic Diagnostics (8 December 2026)</p>
          <h2 id="h-audit" class="section-title">Kajian Forensik Karangkraf: Six-Pillar Stack &amp; Commercial Scorecard</h2>
          <p class="section-lead">Karangkraf's editorial trust and D2C commerce moat earn an <strong>A-</strong>, while five solvable technical &amp; AdOps bottlenecks cause silent yield and subscription leakage. Filter by severity and inspect live proof.</p>
        </div>

        <div class="control-bar">
          <div class="filter-group" role="group" aria-label="Filter audit pillars by severity">
            <button type="button" class="filter-btn" data-audit-filter="all" aria-pressed="true">All Pillars (6)</button>
            <button type="button" class="filter-btn" data-audit-filter="critical" aria-pressed="false">Critical Gaps (3)</button>
            <button type="button" class="filter-btn" data-audit-filter="high" aria-pressed="false">High Priority (2)</button>
            <button type="button" class="filter-btn" data-audit-filter="moat" aria-pressed="false">Core Moat (1)</button>
          </div>
          <button type="button" class="btn" id="toggle-all-evidence" data-state="closed">Expand All Evidence</button>
        </div>

        <div class="audit-grid">
          <article class="audit-card" data-severity="critical">
            <div class="audit-top">
              <div>
                <h3 class="audit-title">Programmatic Supply Path Hygiene</h3>
                <div class="audit-status-line">CRITICAL &middot; Sinar Harian, Sinar Daily, SinarPlus</div>
              </div>
              <div class="audit-grade grade-critical" aria-label="Grade D plus">D+</div>
            </div>
            <p class="audit-summary">Severe <code>ads.txt</code> bloat (7,854 to 9,877 lines) with 17%&ndash;30% exact duplicate entries and ~80%+ reseller paths dilutes DSP bid density and CPMs.</p>
            <button type="button" class="audit-toggle" aria-expanded="false">Inspect Forensic Evidence</button>
            <div class="audit-evidence" hidden>
              <ul>
                <li><strong>Live Counts (8 Dec 2026):</strong> <code>sinardaily.my/ads.txt</code> = 9,877 lines (2,802 duplicates, 595 SSPs); <code>sinarplus.sinarharian.com.my/ads.txt</code> = 9,548 lines (2,906 duplicates, 576 SSPs); <code>sinarharian.com.my/ads.txt</code> = 7,854 lines (1,340 duplicates, 564 SSPs, 82.7% RESELLER).</li>
                <li><strong>Wrapper &amp; Console Errors:</strong> Managed via <code>MANAGERDOMAIN=anymanager.io</code> (AnyMind Prebid <code>prebid_2026_10_12_11_17_34.js</code>) alongside Pubstack PBS, Sparteo, Vidoomy, and GliaCloud. Browser console fires deprecated <code>document.browsingTopics()</code> error and Sharethrough DNS <code>ERR_NAME_NOT_RESOLVED</code>.</li>
                <li><strong>Day-1 Remediation:</strong> Deduplicate all <code>ads.txt</code> files, enforce strict <code>DIRECT</code> priority (&lt;400 lines), and remove dead bidder endpoints.</li>
              </ul>
            </div>
          </article>

          <article class="audit-card" data-severity="critical">
            <div class="audit-top">
              <div>
                <h3 class="audit-title">Ad Quality &amp; Subscription Leakage</h3>
                <div class="audit-status-line">CRITICAL &middot; Sinar Harian Article to Premium Funnel</div>
              </div>
              <div class="audit-grade grade-critical" aria-label="Grade D">D</div>
            </div>
            <p class="audit-summary">Navigating from a Sinar Harian article to a Sinar Premium story spawned 2 unsolicited affiliate pop-up tabs to Shopee, hijacking high-intent paying traffic.</p>
            <button type="button" class="audit-toggle" aria-expanded="false">Inspect Forensic Evidence</button>
            <div class="audit-evidence" hidden>
              <ul>
                <li><strong>Redirect Telemetry:</strong> Live browser click spawned two background tabs landing on <code>shopee.com.my/verify/traffic/error</code> carrying <code>utm_medium=affiliates&amp;utm_source=an_12480240000&amp;utm_content=ADX-v2_13843_56805_...</code>.</li>
                <li><strong>Slot Density:</strong> Homepage loads 7 GPT slots (72 iframes); free articles load <strong>17 GPT slots</strong>, sticky bottom anchor, floating <code>&gt; baca lgi</code> video player, and 2 floating side tabs.</li>
                <li><strong>Day-1 Remediation:</strong> Block pop-under/redirect affiliate line items in GAM/AnyMind immediately; cap article slots at 8 lazy-loaded units; zero third-party popups on <code>/berita-premium</code>.</li>
              </ul>
            </div>
          </article>

          <article class="audit-card" data-severity="critical">
            <div class="audit-top">
              <div>
                <h3 class="audit-title">B2B Ad Sales Portal &amp; Corporate UX</h3>
                <div class="audit-status-line">CRITICAL &middot; advertising.karangkraf.com &amp; karangkraf.com</div>
              </div>
              <div class="audit-grade grade-critical" aria-label="Grade F">F</div>
            </div>
            <p class="audit-summary">Agency media buyers inspecting <code>advertising.karangkraf.com</code> encounter 2015&ndash;2021 media assets, broken cloud images, dead nav links, and pre-seeNI branding.</p>
            <button type="button" class="audit-toggle" aria-expanded="false">Inspect Forensic Evidence</button>
            <div class="audit-evidence" hidden>
              <ul>
                <li><strong>Stale Assets:</strong> Hero showcases <em>"Belanjawan 2021"</em>; video embeds feature <em>Sinar Turbo 2015</em>, <em>Iklan Raya 2018</em>, and a 404 YouTube thumbnail. Navigation still displays legacy <em>Ideaktiv</em> branding despite the late-October 2026 rebrand to <strong>seeNI</strong>.</li>
                <li><strong>Broken Infrastructure:</strong> <code>Our Solutions</code> and <code>Contact Us</code> nav links resolve to <code>#</code>; Azure Blob masthead throws <code>ERR_NAME_NOT_RESOLVED</code>; legacy footer image returns <code>HTTP 522</code>.</li>
                <li><strong>Corporate Site Gaps:</strong> <code>karangkraf.com</code> (WordPress 7.1.5) footer social icons point to <code>#</code>; events stop at 23/10/2025; no main-nav link to <code>karangkrafmall.com</code>.</li>
              </ul>
            </div>
          </article>

          <article class="audit-card" data-severity="high">
            <div class="audit-top">
              <div>
                <h3 class="audit-title">MarTech &amp; First-Party Data Silos</h3>
                <div class="audit-status-line">HIGH PRIORITY &middot; Network-Wide Identity &amp; PDPA</div>
              </div>
              <div class="audit-grade grade-high" aria-label="Grade C minus">C-</div>
            </div>
            <p class="audit-summary">Karangkraf already pays for enterprise MarTech (Netcore Smartech + Hansel CDP, Newsroom BI, Pubstack, ID5, Clarity), but properties run separate GA4 IDs with no unified PPID.</p>
            <button type="button" class="audit-toggle" aria-expanded="false">Inspect Forensic Evidence</button>
            <div class="audit-evidence" hidden>
              <ul>
                <li><strong>Fragmented Measurement:</strong> <code>karangkraf.com</code> runs GA4 <code>G-1GZ4RC9CZ1</code> and legacy <code>GTM-BS3J</code>, whereas <code>advertising.karangkraf.com</code> runs GA4 <code>G-4XQVP7W437</code>.</li>
                <li><strong>Disconnected Identity:</strong> Google One Tap, Netcore Smartech, iZooto push, Sinar Premium (RM7.90/mo &ndash; RM205.90/yr), and Karangkraf Mall logins are not stitched into a single hashed <strong>Karangkraf ID</strong> or GAM <code>PPID</code>.</li>
                <li><strong>PDPA 2024/2026 Exposure:</strong> Direct processor liability and RM1M fine ceiling require unified Consent Management (CMP) + DPO audit logs before activating 1P audience PMPs.</li>
              </ul>
            </div>
          </article>

          <article class="audit-card" data-severity="high">
            <div class="audit-top">
              <div>
                <h3 class="audit-title">AI Search (GEO/AEO) &amp; Technical SEO</h3>
                <div class="audit-status-line">HIGH PRIORITY &middot; Crawlability &amp; LLM Citations</div>
              </div>
              <div class="audit-grade grade-high" aria-label="Grade D plus">D+</div>
            </div>
            <p class="audit-summary">Zero AI-crawler governance (<code>/llms.txt</code> returns HTTP 404 on both flagship domains), retired crawler directives, and missing sitemap pointer in <code>robots.txt</code>.</p>
            <button type="button" class="audit-toggle" aria-expanded="false">Inspect Forensic Evidence</button>
            <div class="audit-evidence" hidden>
              <ul>
                <li><strong>Live Checks (8 Dec 2026):</strong> <code>sinarharian.com.my/llms.txt</code> and <code>karangkraf.com/llms.txt</code> both return <code>HTTP 404</code>.</li>
                <li><strong><code>robots.txt</code> Hygiene:</strong> <code>sinarharian.com.my/robots.txt</code> omits a <code>Sitemap:</code> line, permits <code>Google-Extended</code> unconditionally, and still lists retired <code>User-agent: grapeshot</code> (shut down Sept 2024). Error/404 templates emit insecure <code>http://</code> Open Graph tags.</li>
                <li><strong>Day-1 Remediation:</strong> Ship curated <code>/llms.txt</code> indexes for Sinar Harian, Sinar Daily, and Karangkraf Mall; enforce HTTPS canonicals and AI-bot access telemetry.</li>
              </ul>
            </div>
          </article>

          <article class="audit-card" data-severity="moat">
            <div class="audit-top">
              <div>
                <h3 class="audit-title">Brand Equity, Content &amp; Commerce Moat</h3>
                <div class="audit-status-line">CORE MOAT &middot; Multi-Vertical Malay &amp; Nusantara Reach</div>
              </div>
              <div class="audit-grade grade-moat" aria-label="Grade A minus">A-</div>
            </div>
            <p class="audit-summary">Karangkraf holds unmatched Malay-language trust, 2025 brand rejuvenation under 2nd-gen leadership, growing D2C book sales, and a 49% JV in newly rebranded seeNI.</p>
            <button type="button" class="audit-toggle" aria-expanded="false">Inspect Forensic Evidence</button>
            <div class="audit-evidence" hidden>
              <ul>
                <li><strong>Flagship Scale:</strong> Sinar Harian commands ~7M&ndash;8.7M monthly visits (1m 48s duration, 2.21 pages/visit, 48.5% bounce via Similarweb) plus ~466K YouTube subscribers and multi-million social reach.</li>
                <li><strong>D2C &amp; Purpose Anchors:</strong> Grup Buku Karangkraf (+15% sales growth across Alaf 21, Buku Prima, Karya Bestari) drives BookTok/TikTok Shop/Shopee conversion and PBAKL crowds; <em>World #QuranHour</em> anchors regional Nusantara authority.</li>
                <li><strong>Strategic Synergy:</strong> 49% stake in Astro's <strong>seeNI</strong> (rebranded Oct 2026: Mingguan Wanita, Nona, Remaja, Rasa, Pa&amp;Ma) unlocks cross-vertical clean-room audience packaging.</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <!-- SECTION B: PENANDA ARAS ADS.TXT SPO & PESAING SERANTAU -->
      <section id="sec-spo" class="study-section" aria-labelledby="h-spo">
        <div class="section-header">
          <p class="section-kicker">Seksyen B &middot; Live Competitive Benchmark (8 Dec 2026)</p>
          <h2 id="h-spo" class="section-title">Penanda Aras <code>ads.txt</code> SPO &amp; Pesaing Serantau</h2>
          <p class="section-lead">Live HTTP fetches across 10 Malaysian and ASEAN publishers reveal why SPH Media's 182-line file protects premium CPMs while duplicate reseller bloat depresses programmatic yield.</p>
        </div>

        <div class="panel" style="margin-bottom:22px;">
          <div class="control-bar">
            <div class="filter-group" role="group" aria-label="Select ads.txt metric">
              <button type="button" class="filter-btn" data-spo-metric="total" aria-pressed="true">Total Records</button>
              <button type="button" class="filter-btn" data-spo-metric="dupes" aria-pressed="false">Exact Duplicates</button>
              <button type="button" class="filter-btn" data-spo-metric="ssps" aria-pressed="false">Unique SSPs</button>
              <button type="button" class="filter-btn" data-spo-metric="resellerPct" aria-pressed="false">Reseller Share %</button>
            </div>
            <div class="filter-group" role="group" aria-label="Filter publisher cohort">
              <button type="button" class="filter-btn" data-spo-cohort="all" aria-pressed="true">All 10 Domains</button>
              <button type="button" class="filter-btn" data-spo-cohort="karangkraf" aria-pressed="false">Karangkraf &amp; JV</button>
              <button type="button" class="filter-btn" data-spo-cohort="malaysia" aria-pressed="false">Malaysia Peers</button>
              <button type="button" class="filter-btn" data-spo-cohort="regional" aria-pressed="false">Regional Peers</button>
            </div>
          </div>

          <div class="chart-frame">
            <svg id="spo-chart-svg" viewBox="0 0 920 390" role="img" aria-labelledby="spo-svg-title">
              <title id="spo-svg-title">Competitive ads.txt Supply Path Optimization Chart</title>
            </svg>
          </div>

          <div class="table-wrap" tabindex="0" aria-label="ads.txt benchmark comparison table">
            <table>
              <thead>
                <tr>
                  <th><button type="button" class="sort-btn" data-sort-key="domain">Domain <span aria-hidden="true">&varr;</span></button></th>
                  <th>Group</th>
                  <th class="tabular-nums"><button type="button" class="sort-btn" data-sort-key="total">Total Lines <span aria-hidden="true">&varr;</span></button></th>
                  <th class="tabular-nums"><button type="button" class="sort-btn" data-sort-key="dupes">Exact Dupes <span aria-hidden="true">&varr;</span></button></th>
                  <th class="tabular-nums"><button type="button" class="sort-btn" data-sort-key="direct">Direct <span aria-hidden="true">&varr;</span></button></th>
                  <th class="tabular-nums"><button type="button" class="sort-btn" data-sort-key="resellerPct">Reseller % <span aria-hidden="true">&varr;</span></button></th>
                  <th class="tabular-nums"><button type="button" class="sort-btn" data-sort-key="ssps">Unique SSPs <span aria-hidden="true">&varr;</span></button></th>
                </tr>
              </thead>
              <tbody id="spo-table-body"></tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <h3 style="font-size:21px; margin-bottom:6px;">Competitor Playbooks &amp; Karangkraf's Asymmetric White Space</h3>
          <p style="font-size:14.5px; color:var(--ink-secondary); margin-bottom:14px;">Select a regional or domestic peer to compare their commercial weapon, what Karangkraf should adopt, and where Karangkraf holds an uncontested moat.</p>
          <div class="tab-list" role="tablist" aria-label="Competitor profiles">
            <button type="button" class="tab-btn" role="tab" aria-selected="true" data-comp-tab="rev">REV Media Group</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-comp-tab="astro">Astro &amp; seeNI JV</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-comp-tab="star">Star Media Group</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-comp-tab="kg">KG Media (Indonesia)</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-comp-tab="sph">SPH Media (Singapore)</button>
          </div>
          <div id="comp-panel-body" aria-live="polite"></div>
        </div>
      </section>

      <!-- SECTION C: PELAN STRATEGI MASA DEPAN 2027-2028 -->
      <section id="sec-strategy" class="study-section" aria-labelledby="h-strategy">
        <div class="section-header">
          <p class="section-kicker">Seksyen C &middot; 2027&ndash;2028 Masterplan &amp; Phase Explorer</p>
          <h2 id="h-strategy" class="section-title">Pelan Strategi Masa Depan 2027&ndash;2028: Five Pillars to Regional #1</h2>
          <p class="section-lead">Sequenced so immediate AdOps hygiene funds first-party identity, B2B self-serve, D2C commerce, and Nusantara AI Search leadership.</p>
        </div>

        <div class="pillar-grid">
          <article class="pillar-card">
            <div class="pillar-meta">Pillar 1 &middot; Days 1&ndash;45</div>
            <h3>Project CleanPipe: Programmatic &amp; UX Reset</h3>
            <ul class="clean-list">
              <li>Eliminate unsolicited Shopee affiliate pop-unders immediately via AnyMind/GAM blocklists.</li>
              <li>Prune <code>ads.txt</code> from 7,854&ndash;9,877 lines to &lt;400 deduplicated high-yield direct &amp; select reseller paths.</li>
              <li>Reduce article slots from 17 to 8 viewability-first, lazy-loaded placements with &le;800ms Prebid timeouts.</li>
              <li>Deploy geo-tiered GAM Unified Pricing Rules (Klang Valley, Tier-2 States, SG/BN/ID diaspora).</li>
            </ul>
          </article>

          <article class="pillar-card">
            <div class="pillar-meta">Pillar 2 &middot; Months 2&ndash;5</div>
            <h3>Karangkraf ID &amp; PDPA-First Audience Graph</h3>
            <ul class="clean-list">
              <li>Stitch Netcore Smartech, Google One Tap, Sinar Premium, SinarLife App, and Karangkraf Mall into one hashed <strong>Karangkraf ID</strong> &rarr; GAM <code>PPID</code>.</li>
              <li>Embed Malaysia PDPA Amendment 2024/2026 compliance: granular CMP consent, DPO audit logs, vendor DPAs, 72h breach telemetry.</li>
              <li>Negotiate a privacy-safe clean-room data bridge with 49%-owned <strong>seeNI</strong> (Mingguan Wanita, Pa&amp;Ma, Nona, Remaja).</li>
              <li>Package 6 vertical 1P PMPs: Islamic Finance, Halal F&amp;B, Parenting, Auto/Telco, Travel/Umrah, Govt/GLC.</li>
            </ul>
          </article>

          <article class="pillar-card">
            <div class="pillar-meta">Pillar 3 &middot; Months 2&ndash;8</div>
            <h3>Karangkraf Ads Portal &amp; Halal SME Self-Serve</h3>
            <ul class="clean-list">
              <li>Rebuild broken <code>advertising.karangkraf.com</code> within 45 days featuring live reach metrics, 2027 rate cards, and seeNI-updated case studies.</li>
              <li>Launch interactive RFP &amp; audience-estimator tool for agency planners (matching MDA Q1 2026 Social + Video demand).</li>
              <li>Phase 2: Roll out self-serve SME ad manager targeting Malaysia's Halal F&amp;B, Modest Fashion, and EdTech SMEs with automated Bahasa Malaysia creatives.</li>
            </ul>
          </article>

          <article class="pillar-card">
            <div class="pillar-meta">Pillar 4 &middot; Months 4&ndash;10</div>
            <h3>Karangkraf Plus Media-to-Commerce Flywheel</h3>
            <ul class="clean-list">
              <li>Evolve Sinar Premium (RM71.90/yr) into <strong>Karangkraf Plus</strong>: ad-free news + Karangkraf Mall member rebates + PBAKL fast-track + <em>My #QuranTime</em> digital access.</li>
              <li>Embed contextual native commerce widgets (Alaf 21 novels, Karya Bestari Al-Qurans) inside matching Sinar Plus &amp; Sinar Bestari stories.</li>
              <li>Connect BookTok/TikTok Shop &amp; Shopee campaign UTMs back into BigQuery for true ROAS attribution.</li>
            </ul>
          </article>

          <article class="pillar-card pillar-card--wide">
            <div class="pillar-meta">Pillar 5 &middot; Months 6&ndash;12+</div>
            <h3>Nusantara Scale &amp; AI Search (GEO/AEO) Authority</h3>
            <ul class="clean-list">
              <li>Ship structured <code>/llms.txt</code>, clean HTTPS schema markup, and unbranded Bahasa Malaysia + English AEO benchmarks across ChatGPT, Perplexity, and Gemini.</li>
              <li>Package <em>World #QuranHour</em> and <em>Sinar Daily</em> ASEAN desks as cross-border sponsorships spanning Malaysia, Brunei, Singapore, and Indonesia.</li>
              <li>Monetize AI licensing &amp; verified factual journalism feeds while blocking uncredited scrapers.</li>
            </ul>
          </article>
        </div>

        <div class="panel" style="margin-bottom:22px;">
          <p class="section-kicker" style="margin-bottom:4px;">Interactive Phase Explorer</p>
          <div class="tab-list" role="tablist" aria-label="Strategic rollout horizons">
            <button type="button" class="tab-btn" role="tab" aria-selected="true" data-horizon-tab="h1">Horizon 1: Days 1&ndash;90 CleanPipe</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-horizon-tab="h2">Horizon 2: Q2&ndash;Q3 2027 Karangkraf ID &amp; Commerce</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-horizon-tab="h3">Horizon 3: Q4 2027&ndash;2028 Nusantara &amp; AEO #1</button>
          </div>
          <div id="horizon-panel-body" aria-live="polite"></div>
        </div>

        <div class="panel">
          <h3 style="font-size:20px; margin-bottom:6px;">2027 Quarterly Trajectory &amp; Governance Success Gates</h3>
          <div class="table-wrap" style="margin-top:10px;" tabindex="0" aria-label="2027 quarterly trajectory table">
            <table>
              <thead>
                <tr>
                  <th>Quarter</th>
                  <th>Strategic Theme</th>
                  <th>Key Deliverables</th>
                  <th>Success Gate</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Q1 2027</strong></td>
                  <td>Core Hygiene &amp; B2B Reset</td>
                  <td>CleanPipe SPO (&lt;400 <code>ads.txt</code> lines), zero affiliate pop-unders, 8-slot lazy load, unified BigQuery + dbt warehouse, relaunched <code>advertising.karangkraf.com</code></td>
                  <td>Active View &ge;68%; &ge;18% programmatic eCPM lift; 0 broken portal assets</td>
                </tr>
                <tr>
                  <td><strong>Q2 2027</strong></td>
                  <td>Identity Graph &amp; First-Party PMPs</td>
                  <td>Karangkraf ID SSO + GAM PPID live across Sinar + Mall + App; PDPA DPO consent center; 6 vertical 1P PMPs; seeNI clean-room bridge; <code>/llms.txt</code> baseline</td>
                  <td>15%+ authenticated impressions; +38% PMP CPM premium over open exchange</td>
                </tr>
                <tr>
                  <td><strong>Q3 2027</strong></td>
                  <td>Commerce Flywheel &amp; SME Self-Serve</td>
                  <td>Launch <strong>Karangkraf Plus</strong> bundle (Sinar Premium + Mall + PBAKL); Halal SME self-serve pilot; contextual book/Al-Quran cards inside editorial</td>
                  <td>20K+ paid Plus members; positive self-serve SME recurring ROAS</td>
                </tr>
                <tr>
                  <td><strong>Q4 2027</strong></td>
                  <td>Nusantara Expansion &amp; AEO Dominance</td>
                  <td>Cross-border ASEAN sponsorships around <em>World #QuranHour</em> &amp; <em>Sinar Daily</em>; Bahasa Malaysia + English AI Search citation leadership; automated yield optimization</td>
                  <td>#1 Malay digital publisher RPM &amp; authenticated reach benchmark in region</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- SECTION D: SIMULASI IMPAK KEWANGAN & SENI BINA SISTEM -->
      <section id="sec-sim-arch" class="study-section" aria-labelledby="h-sim-arch">
        <div class="section-header">
          <p class="section-kicker">Seksyen D &middot; Financial Yield Model, Architecture &amp; SQL</p>
          <h2 id="h-sim-arch" class="section-title">Simulasi Impak Kewangan, Seni Bina Sistem &amp; Playbook SQL</h2>
          <p class="section-lead">Test illustrative revenue scenarios calibrated to Karangkraf's 22M monthly network pageview baseline, inspect the 5-layer MarTech glue architecture, and copy Day-1 BigQuery guardrails.</p>
        </div>

        <div class="sim-layout" style="margin-bottom:24px;">
          <div class="panel">
            <div class="filter-group" style="margin-bottom:18px;" role="group" aria-label="Simulator scenario presets">
              <button type="button" class="filter-btn" data-sim-preset="conservative" aria-pressed="false">Conservative</button>
              <button type="button" class="filter-btn" data-sim-preset="base" aria-pressed="true">Base Case</button>
              <button type="button" class="filter-btn" data-sim-preset="stretch" aria-pressed="false">Regional #1 Stretch</button>
            </div>

            <div class="slider-group">
              <div class="slider-head">
                <label for="sim-pv">Monthly Network Pageviews</label>
                <span class="slider-val tabular-nums" id="val-pv">22.0M</span>
              </div>
              <input id="sim-pv" type="range" min="15" max="45" step="0.5" value="22">
            </div>

            <div class="slider-group">
              <div class="slider-head">
                <label for="sim-ecpm">Baseline Blended Display eCPM (RM)</label>
                <span class="slider-val tabular-nums" id="val-ecpm">RM 4.20</span>
              </div>
              <input id="sim-ecpm" type="range" min="2.5" max="8.0" step="0.1" value="4.2">
            </div>

            <div class="slider-group">
              <div class="slider-head">
                <label for="sim-lift">SPO + Floor + Viewability eCPM Lift (%)</label>
                <span class="slider-val tabular-nums" id="val-lift">+24%</span>
              </div>
              <input id="sim-lift" type="range" min="5" max="40" step="1" value="24">
            </div>

            <div class="slider-group">
              <div class="slider-head">
                <label for="sim-auth">Karangkraf ID Authenticated Share (%)</label>
                <span class="slider-val tabular-nums" id="val-auth">18%</span>
              </div>
              <input id="sim-auth" type="range" min="5" max="35" step="1" value="18">
            </div>

            <div class="slider-group">
              <div class="slider-head">
                <label for="sim-subs">Karangkraf Plus Incremental Paid Subs</label>
                <span class="slider-val tabular-nums" id="val-subs">20,000</span>
              </div>
              <input id="sim-subs" type="range" min="5000" max="60000" step="1000" value="20000">
            </div>

            <div class="slider-group" style="margin-bottom:0;">
              <div class="slider-head">
                <label for="sim-comm">Mall Contextual &amp; Retail Media Uplift (RM M/yr)</label>
                <span class="slider-val tabular-nums" id="val-comm">RM 2.40M</span>
              </div>
              <input id="sim-comm" type="range" min="0.5" max="8.0" step="0.1" value="2.4">
            </div>
          </div>

          <div class="panel">
            <div class="kpi-grid-4" style="margin-bottom:16px;">
              <div class="kpi-box kpi-box--accent">
                <span class="kpi-label">Annual Incremental Revenue</span>
                <span class="kpi-figure tabular-nums" id="sim-total-yr">RM 4.92M</span>
                <span class="kpi-note">Combined AdOps, 1P PMP, Subs &amp; Commerce</span>
              </div>
              <div class="kpi-box kpi-box--emerald">
                <span class="kpi-label">Effective Page RPM Shift</span>
                <span class="kpi-figure tabular-nums" id="sim-rpm-shift">RM 12.60 &rarr; RM 16.69</span>
                <span class="kpi-note">At normalized 3.0 viewability-weighted slots/pv</span>
              </div>
              <div class="kpi-box">
                <span class="kpi-label">Monthly Programmatic + 1P Uplift</span>
                <span class="kpi-figure tabular-nums" id="sim-prog-mo">RM 90.0K</span>
                <span class="kpi-note">SPO cleanup + +38% PMP CPM on auth traffic</span>
              </div>
              <div class="kpi-box">
                <span class="kpi-label">Est. Annual Subs + Commerce</span>
                <span class="kpi-figure tabular-nums" id="sim-nonad-yr">RM 3.84M</span>
                <span class="kpi-note">Subs modeled at RM 71.90/yr Sinar Premium base</span>
              </div>
            </div>

            <div class="chart-frame">
              <svg id="sim-bridge-svg" viewBox="0 0 760 270" role="img" aria-labelledby="sim-svg-title">
                <title id="sim-svg-title">Modeled Annual Incremental Revenue Breakdown</title>
              </svg>
            </div>
          </div>
        </div>

        <div class="arch-grid" style="margin-bottom:24px;">
          <div class="panel">
            <h3 style="font-size:20px; margin-bottom:6px;">5-Layer Unified Data &amp; AdOps Architecture</h3>
            <p style="font-size:14px; color:var(--ink-secondary); margin-bottom:12px;">Zero rip-and-replace: retain GAM, AnyMind, Pubstack, Netcore Smartech, Newsroom BI, and ID5 while adding the PDPA CMP, Karangkraf ID PPID bridge, and BigQuery + dbt warehouse.</p>
            <div class="chart-frame">
              <svg id="arch-map-svg" viewBox="0 0 740 430" role="group" aria-labelledby="arch-svg-title">
                <title id="arch-svg-title">Karangkraf Unified Data and AdOps Architecture Map</title>
                <defs>
                  <marker id="arrow-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
                  </marker>
                </defs>

                <g class="arch-node-btn" tabindex="0" role="button" aria-pressed="false" data-arch-node="touchpoints" aria-label="Layer 1: Audience Touchpoints">
                  <rect x="20" y="16" width="700" height="68" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.5" />
                  <text x="40" y="42" font-size="14" font-weight="700" fill="var(--brand-crimson)">LAYER 1 &middot; AUDIENCE TOUCHPOINTS</text>
                  <text x="40" y="65" font-size="14" fill="var(--ink-primary)">Sinar Harian &bull; Sinar Daily &bull; SinarPlus &bull; Karangkraf Mall &bull; SinarLife App &bull; seeNI Clean Room</text>
                </g>

                <line x1="370" y1="84" x2="370" y2="104" stroke="var(--ink-muted)" stroke-width="2" marker-end="url(#arrow-head)" />

                <g class="arch-node-btn is-selected" tabindex="0" role="button" aria-pressed="true" data-arch-node="identity" aria-label="Layer 2: PDPA Consent and Karangkraf ID">
                  <rect x="20" y="106" width="700" height="68" rx="6" fill="var(--brand-crimson-soft)" stroke="var(--brand-crimson)" stroke-width="2" />
                  <text x="40" y="132" font-size="14" font-weight="700" fill="var(--brand-crimson)">LAYER 2 &middot; PDPA CMP &amp; KARANGKRAF ID GRAPH</text>
                  <text x="40" y="155" font-size="14" fill="var(--ink-primary)">PDPA 2024/2026 Granular Consent &bull; Google One Tap &bull; Netcore Smartech &bull; ID5 &bull; Hashed GAM PPID</text>
                </g>

                <line x1="370" y1="174" x2="370" y2="194" stroke="var(--ink-muted)" stroke-width="2" marker-end="url(#arrow-head)" />

                <g class="arch-node-btn" tabindex="0" role="button" aria-pressed="false" data-arch-node="yield" aria-label="Layer 3: Programmatic Yield Engine">
                  <rect x="20" y="196" width="700" height="68" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.5" />
                  <text x="40" y="222" font-size="14" font-weight="700" fill="var(--brand-crimson)">LAYER 3 &middot; PROGRAMMATIC YIELD &amp; AD QUALITY</text>
                  <text x="40" y="245" font-size="14" fill="var(--ink-primary)">GAM 360 / AdX &bull; Hybrid Prebid (&le;800ms) &bull; Pubstack Telemetry &bull; Geo-Tiered UPR &bull; Clean ads.txt (&lt;400)</text>
                </g>

                <line x1="370" y1="264" x2="370" y2="284" stroke="var(--ink-muted)" stroke-width="2" marker-end="url(#arrow-head)" />

                <g class="arch-node-btn" tabindex="0" role="button" aria-pressed="false" data-arch-node="warehouse" aria-label="Layer 4: BigQuery and dbt Warehouse">
                  <rect x="20" y="286" width="700" height="68" rx="6" fill="var(--signal-emerald-soft)" stroke="var(--signal-emerald)" stroke-width="1.5" />
                  <text x="40" y="312" font-size="14" font-weight="700" fill="var(--signal-emerald)">LAYER 4 &middot; BIGQUERY + DBT REVENUE WAREHOUSE</text>
                  <text x="40" y="335" font-size="14" fill="var(--ink-primary)">GAM Data Transfer + Prebid Logs + Unified GA4 + Newsroom BI + Mall Orders &rarr; Automated QA Tests</text>
                </g>

                <line x1="370" y1="354" x2="370" y2="374" stroke="var(--ink-muted)" stroke-width="2" marker-end="url(#arrow-head)" />

                <g class="arch-node-btn" tabindex="0" role="button" aria-pressed="false" data-arch-node="activation" aria-label="Layer 5: Commercial and Executive Activation">
                  <rect x="20" y="376" width="700" height="44" rx="6" fill="var(--bg-ink)" stroke="var(--bg-ink)" stroke-width="1.5" />
                  <text x="40" y="403" font-size="14" font-weight="700" fill="var(--ink-on-dark)">LAYER 5 &middot; 6x 1P PMPs &bull; Karangkraf Ads Self-Serve &bull; Looker Yield Alerts &bull; AEO / llms.txt</text>
                </g>
              </svg>
            </div>
          </div>

          <div class="panel" id="arch-inspector" aria-live="polite"></div>
        </div>

        <div class="panel" style="margin-bottom:24px;">
          <h3 style="font-size:20px; margin-bottom:6px;">Copy-Ready Week-1 Starter SQL Guardrails</h3>
          <p style="font-size:14px; color:var(--ink-secondary); margin-bottom:14px;">Starter BigQuery / dbt anomaly templates to validate against Karangkraf's GAM, AnyMind, and GA4 schema under senior AdOps review, complementing the Google Sheets &amp; Looker Studio alerts I already build today.</p>

          <div class="tab-list" role="tablist" aria-label="SQL Guardrail Queries">
            <button type="button" class="tab-btn" role="tab" aria-selected="true" data-sql-tab="discrepancy">GAM vs. SSP Discrepancy</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-sql-tab="latency">Prebid Latency &amp; Win Rate</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-sql-tab="floors">Geo-Tiered Floor Elasticity</button>
            <button type="button" class="tab-btn" role="tab" aria-selected="false" data-sql-tab="paywall">Paywall &amp; Redirect Leak Guard</button>
          </div>

          <div class="code-header">
            <div>
              <h4 id="sql-title" style="font-size:18px;"></h4>
              <p id="sql-desc" style="margin:4px 0 0; font-size:14px; color:var(--ink-secondary);"></p>
            </div>
            <button type="button" class="btn no-print" id="copy-sql-btn">Copy SQL</button>
          </div>
          <pre class="code-box" tabindex="0" aria-label="Starter SQL query code"><code id="sql-code-block"></code></pre>
        </div>

        <div class="panel">
          <h3 style="font-size:20px; margin-bottom:6px;">Open-Source Frameworks &amp; PRJ-01 to PRJ-06 MarTech Mapping</h3>
          <p style="font-size:14px; color:var(--ink-secondary); margin-bottom:12px;">Zero-cost automation systems built independently at RM 0/month middleware cost (<a href="https://faiz-martech-portfolio.pages.dev" target="_blank" rel="noopener noreferrer" style="color:var(--brand-crimson); font-weight:600;">faiz-martech-portfolio.pages.dev</a>) paired with proven publisher open-source repositories.</p>

          <div class="prj-grid">
            <div class="prj-card">
              <strong>PRJ-02: Broken-Link &amp; Net POAS Monitor</strong>
              Hourly HTTP 404/500 crawler directly adapts to catch broken <code>advertising.karangkraf.com</code> assets (HTTP 522 / Azure Blob) and dead landing links before media buyers see them.
            </div>
            <div class="prj-card">
              <strong>PRJ-05: TikTok Shop &amp; Shopee Settlement Ledger</strong>
              7-tab RM 0.00 variance ledger directly adapts to reconcile <em>Karangkraf Mall</em>, BookTok, and Shopee net cash after fees, vouchers, SST 8%, and RTS returns.
            </div>
            <div class="prj-card">
              <strong>PRJ-06: Attribution Deduplication Engine</strong>
              Detects +60.8% platform over-claiming against bank-settled cash; adapts to triangulate GAM, GA4, Meta, and TikTok reports against actual Sinar Premium and Mall cash.
            </div>
            <div class="prj-card">
              <strong>PRJ-01 &amp; PRJ-04: Sub-10s B2B Lead Router &amp; WhatsApp CAPI</strong>
              RM 0/month webhook corporate-domain qualifier and 7-day Meta Messaging CAPI loop; adapts to route <code>advertising.karangkraf.com</code> agency RFPs and track WhatsApp sales.
            </div>
          </div>

          <div class="table-wrap" tabindex="0" aria-label="Open-source marketing frameworks table">
            <table>
              <thead>
                <tr>
                  <th>Repository / Framework</th>
                  <th>Core Methodology</th>
                  <th>Karangkraf Operational Application</th>
                  <th>Target Outcome</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>prebid/Prebid.js &amp; Prebid Server</strong></td>
                  <td>Hybrid client + S2S header bidding wrapper, timeout governance (&le;800ms), first-party <code>ortb2</code> data modules</td>
                  <td>Supplement AnyMind wrapper telemetry with strict bidder timeout pruning, lazy-load <code>fetchMarginPercent</code>, and GAM <code>PPID</code> + ID5 enrichment</td>
                  <td>Lower mobile latency, raise viewability to 70%+, cut wasted bid requests</td>
                </tr>
                <tr>
                  <td><strong>dbt-labs/dbt-core</strong></td>
                  <td>Version-controlled SQL transformation pipelines, automated data quality tests, lineage graphs</td>
                  <td>Model unified daily revenue tables joining GAM, Prebid/Pubstack, GA4, Netcore, and Karangkraf Mall orders inside BigQuery</td>
                  <td>Eliminate manual CSV reconciliation; catch &gt;5% SSP billing discrepancies daily</td>
                </tr>
                <tr>
                  <td><strong>graphed-inc/marketing-skills (OpenAEO)</strong></td>
                  <td>AI Search (GEO/AEO) visibility audits, <code>/llms.txt</code> indexing, render-parity &amp; unbranded prompt tracking</td>
                  <td>Publish structured <code>/llms.txt</code> across Sinar Harian, Sinar Daily, and Karangkraf Mall; benchmark AI citations for Malay/Islamic queries</td>
                  <td>Capture zero-click AI search referrals &amp; protect content licensing</td>
                </tr>
                <tr>
                  <td><strong>indranilbanerjee/digital-marketing-pro</strong></td>
                  <td>Multi-dimensional SEO/GEO audits, competitor telemetry, structured growth reporting</td>
                  <td>Automate weekly editorial SEO/AEO scorecards and B2B advertiser proof-of-performance reports for Sinar Karangkraf sales</td>
                  <td>Shorten agency RFP turnaround from days to hours</td>
                </tr>
                <tr>
                  <td><strong>Ditectrev Digital Growth Engine</strong></td>
                  <td>5-stage lifecycle funnel: Attract &rarr; Engage &rarr; Convert &rarr; Retain &rarr; Expand</td>
                  <td>Connect top-of-funnel Sinar Harian news traffic &rarr; Sinar Daily/Newsletter &rarr; Karangkraf ID &rarr; Sinar Premium + Karangkraf Mall repeat basket</td>
                  <td>Convert anonymous readers into multi-product LTV subscribers</td>
                </tr>
                <tr>
                  <td><strong>ds4cabs/AwesomeMarketing &amp; bestofmarketing</strong></td>
                  <td>SWOT/PESTLE market positioning, segmentation matrices, attribution analytics</td>
                  <td>Standardize 6 vertical PMP audience personas (Islamic Finance, Halal F&amp;B, Parenting, Auto, Umrah/Travel, Govt/GLC)</td>
                  <td>Command +38% to +55% PMP CPM premiums over open exchange</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- SECTION E: KEJUJURAN KAPASITI DIRI & PELAN 30-60-90 HARI -->
      <section id="sec-capability" class="study-section" aria-labelledby="h-capability">
        <div class="section-header">
          <p class="section-kicker">Seksyen E &middot; Honest Capability Fit &amp; 30-60-90 Day Ramp</p>
          <h2 id="h-capability" class="section-title">Kejujuran Kapasiti Diri &amp; Pelan Pelaksanaan 30-60-90 Hari</h2>
          <p class="section-lead">Candid transparency on Day-1 transferable strengths, Weeks 1&ndash;2 shadow-first SOP discipline, and reversible early wins inside Sinar Karangkraf.</p>
        </div>

        <div class="capability-grid">
          <article class="cap-card cap-card--proven">
            <h3>Day-1 Proven Strengths (Transferable &amp; Verified)</h3>
            <ul class="clean-list">
              <li><strong>Audit-Grade Data Accuracy:</strong> Former Clinical Research Nurse (protocol compliance, audit-ready reporting, zero-falsification governance) and HSEQ Executive (SOP design, SLA tracking), built for PDPA 2024/2026 hygiene and zero-variance reporting.</li>
              <li><strong>Certified Analytics &amp; MarTech Execution:</strong> SKM Tahap 3 Operasi Pemasaran Digital (<em>Terampil</em>, Oct 2026), 6 Google-Coursera certificates (<strong>99.37%</strong> in Marketing Analytics &amp; Measurement), and 6 working automation builds (<code>PRJ-01</code>&ndash;<code>PRJ-06</code>).</li>
              <li><strong>Bilingual Malay Content &amp; Social Fluency:</strong> Hands-on TikTok Affiliate creator (<code>@pesanpesan_exhort</code>: 10s/15s/30s BM hooks) and local business digital marketing since 2021.</li>
            </ul>
          </article>

          <article class="cap-card cap-card--growth">
            <h3>Honest Learning Curve &amp; Shadow-First Discipline</h3>
            <ul class="clean-list">
              <li><strong>Candid Career-Transition Honesty:</strong> I am newer to formal corporate publisher marketing and do not claim prior solo tenure on enterprise GAM 360 or high-traffic Prebid wrappers; I study fast and verify every assumption against live telemetry.</li>
              <li><strong>Shadow-First Weeks 1&ndash;2 Rule:</strong> Before touching live production tags, I will shadow Senior AdOps, Commercial, Editorial, and IT teams to master Karangkraf's internal AnyMind, GAM, Netcore, and approval SOPs.</li>
              <li><strong>Zero-Risk Early Value:</strong> Every Week-1 deliverable (<code>ads.txt</code> deduplication diffs, HTTP 404/522 asset crawlers, Looker Studio baseline dashboards, PDPA pixel logs) is non-destructive, reversible, and peer-reviewed.</li>
            </ul>
          </article>
        </div>

        <div class="control-bar">
          <div class="filter-group" role="group" aria-label="Filter 90-day tasks by workstream">
            <button type="button" class="filter-btn" data-plan-filter="all" aria-pressed="true">All Workstreams</button>
            <button type="button" class="filter-btn" data-plan-filter="adops" aria-pressed="false">AdOps &amp; Yield</button>
            <button type="button" class="filter-btn" data-plan-filter="data" aria-pressed="false">Data Analytics</button>
            <button type="button" class="filter-btn" data-plan-filter="growth" aria-pressed="false">B2B &amp; Commerce</button>
            <button type="button" class="filter-btn" data-plan-filter="pdpa" aria-pressed="false">PDPA &amp; AI Search</button>
          </div>
        </div>

        <div class="horizon-grid" style="margin-bottom:24px;">
          <div class="horizon-card">
            <h3>Days 1&ndash;30: Shadow, Audit &amp; Zero-Risk Hygiene</h3>
            <div class="task-item" data-stream="adops">
              <strong>Log &amp; Escalate Affiliate Pop-Under Repro</strong>
              Shadow Senior AdOps to reproduce Shopee redirect tags and verify blocklists with AnyMind AM on Sinar Harian &amp; Premium routes.
              <span class="task-owner">Support: Senior AdOps + AnyMind AM &middot; Exit: 0 unsolicited popups</span>
            </div>
            <div class="task-item" data-stream="adops">
              <strong>Prepare Deduplicated <code>ads.txt</code> Diff Sheet</strong>
              Generate clean &lt;400-line candidate list for Senior AdOps/IT sign-off; flag Sharethrough dead DNS and deprecated Topics script.
              <span class="task-owner">Support: Senior AdOps + IT Web &middot; Exit: Approved clean file diff</span>
            </div>
            <div class="task-item" data-stream="data">
              <strong>Deploy Link Monitor &amp; Daily Yield Sheet</strong>
              Adapt <code>PRJ-02</code> HTTP 404/522 monitor and build unified GA4 + GAM + Pubstack daily Looker Studio / BigQuery baseline.
              <span class="task-owner">Owner: Mohd Faiz (Data Analyst) &middot; Exit: Daily automated morning digest</span>
            </div>
            <div class="task-item" data-stream="pdpa">
              <strong>Compile PDPA 2024/2026 Pixel Register</strong>
              Inventory Netcore, Clarity, ID5, TikTok &amp; Meta pixels across portals and document vendor data flows for DPO review.
              <span class="task-owner">Support: Data Analyst + DPO &middot; Exit: Audit-ready register</span>
            </div>
          </div>

          <div class="horizon-card">
            <h3>Days 31&ndash;60: Co-Execute Yield &amp; Portal Fixes</h3>
            <div class="task-item" data-stream="adops">
              <strong>Support 8-Slot Lazy-Load A/B Reporting</strong>
              Track Active View, Prebid latency (&le;800ms), and geo-tiered UPR eCPM lift alongside Senior AdOps and Product teams.
              <span class="task-owner">Co-Owner: Senior AdOps + Product &middot; Exit: Active View &ge;68%</span>
            </div>
            <div class="task-item" data-stream="growth">
              <strong>QA &amp; Content Support for <code>advertising.karangkraf.com</code></strong>
              Deliver 2027 reach benchmarks, broken-asset QA list, and updated seeNI references so B2B Sales &amp; Web can relaunch quickly.
              <span class="task-owner">Co-Owner: B2B Sales + Web Team &middot; Exit: 0 broken portal assets</span>
            </div>
            <div class="task-item" data-stream="data">
              <strong>Assist Karangkraf ID &amp; PPID Field Mapping</strong>
              Work with Engineering to map Google One Tap, Netcore Smartech, and Sinar Premium IDs into hashed GAM PPID specs.
              <span class="task-owner">Co-Owner: Engineering + Data &middot; Exit: 10%+ pilot match rate</span>
            </div>
            <div class="task-item" data-stream="pdpa">
              <strong>Draft <code>/llms.txt</code> &amp; Clean Sitemap Specs</strong>
              Prepare curated <code>/llms.txt</code> and cleaned <code>robots.txt</code> (remove retired grapeshot, add Sitemap) for SEO &amp; IT deployment.
              <span class="task-owner">Co-Owner: SEO + IT Web &middot; Exit: HTTP 200 validated</span>
            </div>
          </div>

          <div class="horizon-card">
            <h3>Days 61&ndash;90: Scale Dashboards &amp; Commerce ROI</h3>
            <div class="task-item" data-stream="adops">
              <strong>Assist Commercial 1P PMP Packaging</strong>
              Deliver audience sizing, delivery pacing, and post-campaign wrap reports for the 6 vertical PMP segments.
              <span class="task-owner">Support: Commercial Sales + AdOps &middot; Exit: First 5 agency PMP bookings</span>
            </div>
            <div class="task-item" data-stream="growth">
              <strong>Reconcile BookTok, Shopee &amp; Mall ROAS</strong>
              Adapt <code>PRJ-05</code>/<code>PRJ-06</code> zero-variance settlement templates to track Karangkraf Mall &amp; Grup Buku editorial UTMs.
              <span class="task-owner">Owner: Mohd Faiz + Grup Buku &middot; Exit: Weekly net-cash ROAS log</span>
            </div>
            <div class="task-item" data-stream="data">
              <strong>Support seeNI Clean-Room &amp; Yield Alerts</strong>
              Assist overlap modeling with Astro's seeNI verticals (Mingguan Wanita, Pa&amp;Ma, Nona) and automate discrepancy alerts.
              <span class="task-owner">Co-Owner: Data + seeNI Lead &middot; Exit: Joint Q3 media insights</span>
            </div>
            <div class="task-item" data-stream="growth">
              <strong>Model Karangkraf Plus &amp; Document SOPs</strong>
              Build sensitivity analysis for Sinar Premium + Mall bundle pricing and leave documented AdOps &amp; QA SOPs for the team.
              <span class="task-owner">Support: Subscription Lead + Management &middot; Exit: Approved Q3 pricing spec</span>
            </div>
          </div>
        </div>

        <div class="split-2">
          <div class="panel">
            <h3 style="font-size:19px; margin-bottom:8px;">Live Forensic Endpoints (8 Dec 2026)</h3>
            <ul class="clean-list">
              <li><code>karangkraf.com</code> (WordPress 7.1.5, GA4 <code>G-1GZ4RC9CZ1</code>, Netcore Smartech/Hansel, Meta Pixel <code>1659452824068016</code>, Innity, Comscore) &amp; <code>advertising.karangkraf.com</code> (GA4 <code>G-4XQVP7W437</code>).</li>
              <li><code>sinarharian.com.my</code> (7 homepage / 17 article GPT slots, AnyMind Prebid, Pubstack, Sparteo, Vidoomy, GliaCloud, ID5, Newsroom BI, Clarity, iZooto, TikTok Pixel), <code>karangkrafmall.com</code>, <code>sinardaily.my</code>, <code>mingguanwanita.my</code>, <code>rasa.my</code>.</li>
              <li>10-domain <code>ads.txt</code> parser &amp; <code>robots.txt</code> / <code>llms.txt</code> status checks across MY, SG, and ID peers.</li>
            </ul>
          </div>
          <div class="panel">
            <h3 style="font-size:19px; margin-bottom:8px;">Industry, Regulatory &amp; OSS Sources</h3>
            <ul class="clean-list">
              <li>MDA / MSA / MAA Q1 2026 &amp; 2025 Quarterly Digital Adex (+28.6% YoY to RM442M reported / ~RM736.5M market view).</li>
              <li>Similarweb public metrics (<code>sinarharian.com.my</code> 7M&ndash;8.7M visits), Karangkraf 2025 brand rejuvenation under Firdaus &amp; Farah Hussamuddin, Astro/Karangkraf JV rebrand to <strong>seeNI</strong> (Oct 2026), Sinar Premium pricing (RM7.90/mo &ndash; RM205.90/yr).</li>
              <li>Malaysia PDPA (Amendment) Act 2024 (2025&ndash;2026 phased rollout: RM1M penalty cap, DPO mandate, 72h breach rule).</li>
            </ul>
          </div>
        </div>

        <div class="closing-card">
          <h3>Closing Commitment from Mohd Faiz bin Md Nordin</h3>
          <p>Thank you to <strong>Puan Saila</strong> and the <strong>Sinar Karangkraf Hiring Team</strong> for your time since our 12 November 2026 interview in Shah Alam. Even if the hiring window has progressed, I hope these live diagnostics help protect Sinar Premium conversions and programmatic yield; if an opportunity remains open, I am ready to shadow rigorously, learn fast, and deliver measurable value from Week 1.</p>
          <div class="closing-links">
            <a class="cta-primary" href="./index.html">Interactive Slide Deck</a>
            <a href="./Karangkraf-2027-Easy-Read-Executive-Brief.pdf" download="Karangkraf-2027-Easy-Read-Executive-Brief.pdf">Easy-Read PDF (Landscape)</a>
            <a href="./Karangkraf-2027-Regional-No1-Strategy-Report.pdf" download="Karangkraf-2027-Regional-No1-Strategy-Report.pdf">Full Boardroom PDF</a>
            <a href="https://faiz-martech-portfolio.pages.dev" target="_blank" rel="noopener noreferrer">MarTech Portfolio (PRJ-01 to PRJ-06)</a>
            <a href="mailto:mfaiz.mdnordin@gmail.com">mfaiz.mdnordin@gmail.com</a>
            <a href="tel:+60183904690">018-3904690</a>
            <a href="https://www.linkedin.com/in/mohd-faiz-md-nordin-896205283" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/faizrobiah4690-design" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </section>
    </main>
  </div>

  <footer class="site-footer">
    <div class="footer-inner">
      <span>Prepared by <strong>Mohd Faiz bin Md Nordin</strong> for Puan Saila &amp; the Sinar Karangkraf Hiring Team (Follow-Up to 12 Nov 2026 Interview)</span>
      <span class="candidate-links">
        <a href="./index.html">Slide Deck</a>
        <a href="https://faiz-martech-portfolio.pages.dev" target="_blank" rel="noopener noreferrer">Portfolio</a>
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

fs.writeFileSync(path.join(root, 'study.html'), html, 'utf8');
console.log('Built study.html (' + Buffer.byteLength(html, 'utf8') + ' bytes)');
