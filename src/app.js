(function () {
  'use strict';

  var SPO_DATA = [
    { domain: 'sinardaily.my', group: 'Karangkraf', cohort: 'karangkraf', total: 9877, dupes: 2802, direct: 1400, resellerPct: 79.7, ssps: 595 },
    { domain: 'sinarplus.sinarharian.com.my', group: 'Karangkraf', cohort: 'karangkraf', total: 9548, dupes: 2906, direct: 1375, resellerPct: 79.3, ssps: 576 },
    { domain: 'sinarharian.com.my', group: 'Karangkraf', cohort: 'karangkraf', total: 7854, dupes: 1340, direct: 792, resellerPct: 82.7, ssps: 564 },
    { domain: 'mingguanwanita.my', group: 'Karangkraf / seeNI JV', cohort: 'karangkraf', total: 4893, dupes: 0, direct: 1039, resellerPct: 78.8, ssps: 524 },
    { domain: 'thestar.com.my', group: 'Star Media Group', cohort: 'malaysia', total: 3588, dupes: 0, direct: 912, resellerPct: 74.3, ssps: 373 },
    { domain: 'bharian.com.my', group: 'Media Prima / REV', cohort: 'malaysia', total: 3047, dupes: 956, direct: 483, resellerPct: 83.9, ssps: 278 },
    { domain: 'hmetro.com.my', group: 'Media Prima / REV', cohort: 'malaysia', total: 2328, dupes: 548, direct: 480, resellerPct: 78.9, ssps: 248 },
    { domain: 'says.com', group: 'REV Media Group', cohort: 'malaysia', total: 1555, dupes: 296, direct: 264, resellerPct: 82.0, ssps: 210 },
    { domain: 'kompas.com', group: 'KG Media (ID)', cohort: 'regional', total: 11520, dupes: 6300, direct: 2063, resellerPct: 81.5, ssps: 507 },
    { domain: 'straitstimes.com', group: 'SPH Media (SG)', cohort: 'regional', total: 182, dupes: 0, direct: 65, resellerPct: 64.3, ssps: 67 }
  ];

  var COMPETITORS = {
    rev: {
      name: 'REV Media Group (Media Prima)',
      model: 'High-reach digital conglomerate spanning SAYS, OhBulan, Vocket, Berita Harian, and Harian Metro (~80%+ digital reach claim).',
      weapon: 'REV ID single sign-on stitched across 30+ sites, Wowshop, Jom Heboh, and Big Tree DOOH, paired with REV Ad Manager (RAM) AI self-serve for SMEs.',
      adopt: 'Build a unified SSO identity graph (Karangkraf ID) and phase-2 Halal SME self-serve ad manager that captures direct SME ringgits.',
      wedge: 'REV relies on viral/tabloid volume and fragmented reseller pipes (says.com 82% reseller). Karangkraf owns higher editorial trust, Islamic authority, and owned D2C book/Quran commerce.'
    },
    astro: {
      name: 'Astro Malaysia & seeNI JV',
      model: 'Pay-TV, Sooka/Astro Go streaming, Astro Awani, vernacular radio, plus 51% controlling stake in seeNI (rebranded from Nu Ideaktiv in Oct 2026).',
      weapon: 'Household-level login telemetry enabling Addressable CTV, dynamic audio insertion, and lifestyle reach across Mingguan Wanita, Pa&Ma, Nona, and Remaja.',
      adopt: 'Treat our 49% seeNI stake as a strategic data clean-room partner rather than a siloed subsidiary.',
      wedge: 'Karangkraf controls the Malay daily news frequency (Sinar Harian) and physical/D2C book retail funnel (Karangkraf Mall + PBAKL) that Astro lacks.'
    },
    star: {
      name: 'Star Media Group',
      model: 'Malaysia\'s premier English-language daily (The Star) focusing on corporate, StarBiz, and affluent urban segments.',
      weapon: 'Clean 0-duplicate ads.txt (3,588 lines), aggressive Private Marketplace (PMP) floor discipline, and deterministic contextual taxonomy.',
      adopt: 'Enforce strict PMP floor discipline, zero duplicate SPO lines, and contextual category packages for Tier-1 enterprise buyers.',
      wedge: 'The Star skews urban English; Karangkraf dominates mass Bahasa Malaysia + semi-urban/heartland + English Sinar Daily bilingual reach.'
    },
    kg: {
      name: 'KG Media / Kompas Gramedia (Indonesia)',
      model: 'Indonesia\'s largest multi-platform media, book publishing (Gramedia), research, and events conglomerate.',
      weapon: 'Successful paid journalism paywall (Kompas.id) alongside 100+ web property SSO first-party data.',
      adopt: 'Mirror KG Media\'s dual engine: link book publishing + editorial journalism + events into one authenticated subscription and 1P data fly-wheel.',
      wedge: 'KG Media carries heavy legacy ads.txt bloat (11,520 lines, 6,300 duplicates). Karangkraf can leapfrog on AdOps cleanliness and Malaysia-Brunei-Singapore Islamic verticalization.'
    },
    sph: {
      name: 'SPH Media (Singapore)',
      model: 'Public-trust restructured media publisher operating The Straits Times, Lianhe Zaobao, and Berita Harian (SG).',
      weapon: 'Regional gold-standard SPO hygiene: straitstimes.com runs just 182 ads.txt lines, 0 duplicates, 67 SSPs, and 64.3% reseller share, protecting premium CPMs.',
      adopt: 'Use SPH Media\'s 182-line ads.txt discipline as Karangkraf\'s target north star for Project CleanPipe.',
      wedge: 'SPH operates inside a mature city-state ceiling; Karangkraf has high-growth Malaysian youth, Halal SME, and cross-border Nusantara expansion headroom.'
    }
  };

  var ARCH_DETAILS = {
    touchpoints: {
      title: 'Layer 1: Audience Touchpoints',
      existing: 'Sinar Harian, Sinar Daily, SinarPlus, Sinar Bestari, Karangkraf Mall, SinarLife App, and 49%-owned seeNI portals.',
      added: 'Standardized UTM governance, single cross-domain GA4 measurement plan, and contextual commerce embeds on lifestyle/education pages.',
      owner: 'Owner: Editorial Product + Web Engineering · SLA: 99.9% tag parity'
    },
    identity: {
      title: 'Layer 2: PDPA Consent & Karangkraf ID Graph',
      existing: 'Netcore Smartech + Hansel CDP, Google One Tap GSI, ID5 telemetry, Sinar Premium & Karangkraf Mall logins.',
      added: 'PDPA Amendment 2024/2026 Consent Management Platform (CMP), deterministic hashed Karangkraf ID, GAM PPID transmission, and seeNI clean-room overlap.',
      owner: 'Owner: Data Analyst + DPO / Legal · SLA: 100% consent-gated activation'
    },
    yield: {
      title: 'Layer 3: Programmatic Yield & Ad Quality',
      existing: 'Google Ad Manager (GAM), AnyMind Prebid wrapper, Pubstack telemetry, Sparteo, Vidoomy, FreeWheel.',
      added: 'Clean <400-line ads.txt, zero pop-under/redirect affiliate demand, 8-slot lazy-loaded layout, <=800ms timeout cap, geo-tiered Unified Pricing Rules.',
      owner: 'Owner: Digital Ad Operations · SLA: Active View >=70%, Discrepancy <5%'
    },
    warehouse: {
      title: 'Layer 4: BigQuery + dbt Revenue Warehouse',
      existing: 'Newsroom BI events, Microsoft Clarity behavior data, raw GAM & SSP CSV/API exports.',
      added: 'Automated daily BigQuery ingestion modeled with dbt-core SQL tests joining AdX/Prebid revenue, GA4 sessions, Premium subs, and Mall orders.',
      owner: 'Owner: Data Analyst · SLA: Daily 08:30 MYT Slack/Email health digest'
    },
    activation: {
      title: 'Layer 5: Commercial & Executive Activation',
      existing: 'Direct sales team (advertising@sinarharian.com.my), Sinar Premium tiers (RM7.90–RM205.90), Shopee/TikTok Shop.',
      added: 'Rebuilt advertising.karangkraf.com portal, 6 vertical 1P PMPs, Karangkraf Plus bundle, Looker Studio executive KPI suite, and /llms.txt AEO monitor.',
      owner: 'Owner: AdOps + Commercial Sales + Management · SLA: Weekly yield & ROAS review'
    }
  };

  var SQL_PLAYBOOK = {
    discrepancy: {
      title: 'Daily GAM vs. SSP Revenue & Impression Discrepancy Guard',
      desc: 'Flags any SSP partner or domain where impression discrepancy or net revenue variance exceeds 5% day-over-day.',
      sql: "WITH gam AS (\n  SELECT date, site_domain, ssp_partner, SUM(impressions) AS gam_imps, SUM(net_rev_myr) AS gam_myr\n  FROM `karangkraf_dw.mart_gam_daily`\n  WHERE date >= DATE_SUB(CURRENT_DATE('Asia/Kuala_Lumpur'), INTERVAL 7 DAY)\n  GROUP BY 1, 2, 3\n),\nssp AS (\n  SELECT date, site_domain, ssp_partner, SUM(impressions) AS ssp_imps, SUM(net_rev_myr) AS ssp_myr\n  FROM `karangkraf_dw.stg_ssp_exports`\n  WHERE date >= DATE_SUB(CURRENT_DATE('Asia/Kuala_Lumpur'), INTERVAL 7 DAY)\n  GROUP BY 1, 2, 3\n)\nSELECT\n  g.date, g.site_domain, g.ssp_partner,\n  g.gam_imps, s.ssp_imps,\n  SAFE_DIVIDE(g.gam_imps - s.ssp_imps, g.gam_imps) AS imp_disc_pct,\n  ROUND(g.gam_myr - s.ssp_myr, 2) AS rev_gap_myr\nFROM gam g\nJOIN ssp s USING (date, site_domain, ssp_partner)\nWHERE ABS(SAFE_DIVIDE(g.gam_imps - s.ssp_imps, g.gam_imps)) > 0.05\n   OR ABS(SAFE_DIVIDE(g.gam_myr - s.ssp_myr, NULLIF(g.gam_myr, 0))) > 0.05\nORDER BY g.date DESC, ABS(rev_gap_myr) DESC;"
    },
    latency: {
      title: 'Prebid Header Bidding Timeout & Bidder Efficiency Monitor',
      desc: 'Identifies high-latency bidders breaching the 800ms mobile threshold with low win rates so AdOps can prune dead weight.',
      sql: "SELECT\n  bidder_code,\n  device_category,\n  COUNT(*) AS bid_requests,\n  ROUND(AVG(response_time_ms), 0) AS avg_latency_ms,\n  ROUND(APPROX_QUANTILES(response_time_ms, 100)[OFFSET(95)], 0) AS p95_latency_ms,\n  ROUND(SAFE_DIVIDE(COUNTIF(is_timeout), COUNT(*)) * 100, 2) AS timeout_rate_pct,\n  ROUND(SAFE_DIVIDE(COUNTIF(is_win), COUNT(*)) * 100, 2) AS win_rate_pct,\n  ROUND(SUM(winning_cpm_myr) / 1000, 2) AS won_revenue_myr\nFROM `karangkraf_dw.fct_pubstack_auctions`\nWHERE event_date = DATE_SUB(CURRENT_DATE('Asia/Kuala_Lumpur'), INTERVAL 1 DAY)\nGROUP BY 1, 2\nHAVING avg_latency_ms > 800 OR (timeout_rate_pct > 15.0 AND win_rate_pct < 1.5)\nORDER BY timeout_rate_pct DESC, bid_requests DESC;"
    },
    floors: {
      title: 'Geo-Tiered Floor Price Elasticity (Klang Valley vs. States vs. Nusantara)',
      desc: 'Measures fill rate vs. eCPM lift across Malaysia regions and diaspora markets to tune GAM Unified Pricing Rules weekly.',
      sql: "SELECT\n  CASE\n    WHEN geo_region IN ('Selangor', 'Kuala Lumpur', 'Putrajaya') THEN 'Tier-1 Klang Valley'\n    WHEN country_code IN ('SG', 'BN') THEN 'Tier-1 SG/Brunei Diaspora'\n    WHEN country_code = 'MY' THEN 'Tier-2 Malaysia States'\n    ELSE 'Rest of Nusantara / RoW'\n  END AS geo_tier,\n  ad_unit_group,\n  SUM(ad_requests) AS requests,\n  ROUND(SAFE_DIVIDE(SUM(impressions), SUM(ad_requests)) * 100, 2) AS fill_rate_pct,\n  ROUND(SAFE_DIVIDE(SUM(active_view_viewable), SUM(active_view_measurable)) * 100, 2) AS viewability_pct,\n  ROUND(SAFE_DIVIDE(SUM(net_rev_myr) * 1000, SUM(impressions)), 2) AS effective_ecpm_myr\nFROM `karangkraf_dw.mart_gam_geo_daily`\nWHERE date >= DATE_SUB(CURRENT_DATE('Asia/Kuala_Lumpur'), INTERVAL 14 DAY)\nGROUP BY 1, 2\nORDER BY geo_tier, effective_ecpm_myr DESC;"
    },
    paywall: {
      title: 'Sinar Premium Conversion & Affiliate Redirect Leak Guard',
      desc: 'Tracks paywall drop-offs and abnormal outbound tab exits to catch rogue pop-under scripts within an hour of deployment.',
      sql: "SELECT\n  DATE_TRUNC(event_timestamp, HOUR) AS hour_myt,\n  COUNTIF(event_name = 'premium_article_view') AS premium_views,\n  COUNTIF(event_name = 'paywall_cta_click') AS cta_clicks,\n  COUNTIF(event_name = 'unsolicited_tab_blur' OR outbound_domain LIKE '%shopee%') AS suspect_exits,\n  COUNTIF(event_name = 'subscription_purchase') AS paid_conversions,\n  ROUND(SAFE_DIVIDE(COUNTIF(event_name = 'subscription_purchase'), NULLIF(COUNTIF(event_name = 'premium_article_view'), 0)) * 100, 2) AS cvr_pct\nFROM `karangkraf_dw.fct_ga4_funnel_events`\nWHERE event_timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 48 HOUR)\nGROUP BY 1\nHAVING suspect_exits > 20 OR cvr_pct < 0.35\nORDER BY hour_myt DESC;"
    }
  };

  /* 1. Scroll progress & Jump selector */
  var progressFill = document.getElementById('reading-progress');
  var jumpSelect = document.getElementById('jump-select');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide-section'));

  function updateScrollProgress() {
    if (document.body.classList.contains('deck-mode')) {
      var activeIdx = slides.findIndex(function (s) { return s.classList.contains('is-active-slide'); });
      var pct = slides.length ? ((activeIdx + 1) / slides.length) * 100 : 0;
      progressFill.style.width = pct.toFixed(1) + '%';
      return;
    }
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var pctScroll = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    progressFill.style.width = pctScroll.toFixed(1) + '%';
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  if (jumpSelect) {
    jumpSelect.addEventListener('change', function () {
      var id = jumpSelect.value;
      var targetIdx = slides.findIndex(function (s) { return s.id === id; });
      if (targetIdx === -1) return;
      if (document.body.classList.contains('deck-mode')) {
        setActiveSlide(targetIdx);
      } else {
        slides[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* 2. Deck Mode & Presenter Notes */
  var currentSlideIdx = 0;
  var deckToggleBtn = document.getElementById('deck-mode-toggle');
  var deckPrevBtn = document.getElementById('deck-prev');
  var deckNextBtn = document.getElementById('deck-next');
  var deckExitBtn = document.getElementById('deck-exit');
  var deckNotesToggle = document.getElementById('deck-notes-toggle');
  var deckCounter = document.getElementById('deck-counter');
  var deckTitle = document.getElementById('deck-slide-title');
  var notesText = document.getElementById('presenter-notes-text');

  function setActiveSlide(idx) {
    currentSlideIdx = Math.max(0, Math.min(slides.length - 1, idx));
    slides.forEach(function (s, i) {
      s.classList.toggle('is-active-slide', i === currentSlideIdx);
    });
    var activeSlide = slides[currentSlideIdx];
    if (deckCounter) deckCounter.textContent = 'Slide ' + (currentSlideIdx + 1) + ' / ' + slides.length;
    if (deckTitle) deckTitle.textContent = activeSlide.getAttribute('data-slide-title') || '';
    if (notesText) notesText.textContent = activeSlide.getAttribute('data-notes') || '';
    if (jumpSelect) jumpSelect.value = activeSlide.id;
    if (deckPrevBtn) deckPrevBtn.disabled = currentSlideIdx === 0;
    if (deckNextBtn) deckNextBtn.disabled = currentSlideIdx === slides.length - 1;
    updateScrollProgress();
    window.scrollTo({ top: 0 });
  }

  function toggleDeckMode(forceState) {
    var enable = typeof forceState === 'boolean' ? forceState : !document.body.classList.contains('deck-mode');
    document.body.classList.toggle('deck-mode', enable);
    if (deckToggleBtn) {
      deckToggleBtn.setAttribute('aria-pressed', enable ? 'true' : 'false');
      deckToggleBtn.textContent = enable ? 'Exit Deck Mode' : 'Presentation Deck Mode';
    }
    if (enable) {
      setActiveSlide(currentSlideIdx);
    } else {
      document.body.classList.remove('notes-open');
      if (deckNotesToggle) deckNotesToggle.setAttribute('aria-pressed', 'false');
      updateScrollProgress();
    }
  }

  if (deckToggleBtn) deckToggleBtn.addEventListener('click', function () { toggleDeckMode(); });
  if (deckExitBtn) deckExitBtn.addEventListener('click', function () { toggleDeckMode(false); });
  if (deckPrevBtn) deckPrevBtn.addEventListener('click', function () { setActiveSlide(currentSlideIdx - 1); });
  if (deckNextBtn) deckNextBtn.addEventListener('click', function () { setActiveSlide(currentSlideIdx + 1); });
  if (deckNotesToggle) {
    deckNotesToggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('notes-open');
      deckNotesToggle.setAttribute('aria-pressed', open ? 'true' : 'false');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!document.body.classList.contains('deck-mode')) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || (e.key === ' ' && tag !== 'BUTTON')) {
      e.preventDefault();
      setActiveSlide(currentSlideIdx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveSlide(currentSlideIdx - 1);
    } else if (e.key === 'Escape') {
      toggleDeckMode(false);
    }
  });

  var printBtn = document.getElementById('export-pdf-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      var wasDeck = document.body.classList.contains('deck-mode');
      if (wasDeck) toggleDeckMode(false);
      window.print();
    });
  }

  /* 3. Audit Scorecard Filters & Accordions */
  var auditFilterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-audit-filter]'));
  var auditCards = Array.prototype.slice.call(document.querySelectorAll('.audit-card'));

  auditFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-audit-filter');
      auditFilterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      auditCards.forEach(function (card) {
        var sev = card.getAttribute('data-severity');
        card.hidden = !(f === 'all' || sev === f);
      });
    });
  });

  Array.prototype.slice.call(document.querySelectorAll('.audit-toggle')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.nextElementSibling;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      btn.textContent = expanded ? 'Inspect Forensic Evidence' : 'Hide Forensic Evidence';
      panel.hidden = expanded;
    });
  });

  /* 4. Live ads.txt Benchmark SVG + Sortable Table */
  var spoMetric = 'total';
  var spoCohort = 'all';
  var spoSortKey = 'total';
  var spoSortAsc = false;

  var spoSvg = document.getElementById('spo-chart-svg');
  var spoTbody = document.getElementById('spo-table-body');

  function formatMetricVal(val, metric) {
    if (metric === 'resellerPct') return val.toFixed(1) + '%';
    return val.toLocaleString('en-US');
  }

  function renderSpo() {
    var rows = SPO_DATA.filter(function (r) {
      return spoCohort === 'all' || r.cohort === spoCohort;
    }).slice();

    rows.sort(function (a, b) {
      var va = a[spoSortKey];
      var vb = b[spoSortKey];
      if (typeof va === 'string') return spoSortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
      return spoSortAsc ? va - vb : vb - va;
    });

    if (spoTbody) {
      spoTbody.innerHTML = rows.map(function (r) {
        var cls = r.cohort === 'karangkraf' ? 'row-karangkraf' : (r.domain === 'straitstimes.com' ? 'row-gold' : '');
        return '<tr class="' + cls + '">' +
          '<td><code>' + r.domain + '</code></td>' +
          '<td>' + r.group + '</td>' +
          '<td class="tabular-nums">' + r.total.toLocaleString('en-US') + '</td>' +
          '<td class="tabular-nums">' + r.dupes.toLocaleString('en-US') + '</td>' +
          '<td class="tabular-nums">' + r.direct.toLocaleString('en-US') + '</td>' +
          '<td class="tabular-nums">' + r.resellerPct.toFixed(1) + '%</td>' +
          '<td class="tabular-nums">' + r.ssps.toLocaleString('en-US') + '</td>' +
          '</tr>';
      }).join('');
    }

    if (spoSvg) {
      var chartRows = rows.slice().sort(function (a, b) { return b[spoMetric] - a[spoMetric]; });
      var maxVal = Math.max.apply(null, chartRows.map(function (r) { return r[spoMetric]; }).concat([1]));
      if (spoMetric === 'resellerPct') maxVal = 100;

      var topPad = 24;
      var rowH = 34;
      var leftX = 245;
      var barMaxW = 575;
      var totalH = topPad + chartRows.length * rowH + 22;
      spoSvg.setAttribute('viewBox', '0 0 920 ' + totalH);

      var svgParts = ['<title id="spo-svg-title">Competitive ads.txt Supply Path Optimization Chart</title>'];
      chartRows.forEach(function (r, idx) {
        var y = topPad + idx * rowH;
        var val = r[spoMetric];
        var w = Math.max(4, (val / maxVal) * barMaxW);
        var fill = r.cohort === 'karangkraf' ? 'var(--brand-crimson)' : (r.domain === 'straitstimes.com' ? 'var(--signal-emerald)' : 'var(--ink-secondary)');
        svgParts.push(
          '<text x="' + (leftX - 12) + '" y="' + (y + 16) + '" text-anchor="end" font-size="13" font-weight="' + (r.cohort === 'karangkraf' ? '700' : '500') + '" fill="var(--ink-primary)">' + r.domain + '</text>' +
          '<rect x="' + leftX + '" y="' + (y + 3) + '" width="' + barMaxW + '" height="18" rx="3" fill="var(--bg-surface)" />' +
          '<rect x="' + leftX + '" y="' + (y + 3) + '" width="' + w.toFixed(1) + '" height="18" rx="3" fill="' + fill + '" />' +
          '<text x="' + (leftX + w + 8) + '" y="' + (y + 16) + '" font-size="13" font-weight="700" fill="var(--ink-primary)">' + formatMetricVal(val, spoMetric) + '</text>'
        );
      });
      spoSvg.innerHTML = svgParts.join('');
    }
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-spo-metric]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      spoMetric = btn.getAttribute('data-spo-metric');
      spoSortKey = spoMetric;
      spoSortAsc = false;
      document.querySelectorAll('[data-spo-metric]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      renderSpo();
    });
  });

  Array.prototype.slice.call(document.querySelectorAll('[data-spo-cohort]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      spoCohort = btn.getAttribute('data-spo-cohort');
      document.querySelectorAll('[data-spo-cohort]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      renderSpo();
    });
  });

  Array.prototype.slice.call(document.querySelectorAll('[data-sort-key]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-sort-key');
      if (spoSortKey === key) spoSortAsc = !spoSortAsc;
      else { spoSortKey = key; spoSortAsc = key === 'domain'; }
      renderSpo();
    });
  });

  /* 5. Competitor Tabs */
  var compBody = document.getElementById('comp-panel-body');
  function renderCompetitor(key) {
    var c = COMPETITORS[key];
    if (!c || !compBody) return;
    compBody.innerHTML =
      '<h3 style="font-size:22px; margin-bottom:12px;">' + c.name + '</h3>' +
      '<div class="split-2">' +
        '<div><p><strong>Operating Model:</strong> ' + c.model + '</p>' +
        '<p><strong>Signature AdOps / Data Weapon:</strong> ' + c.weapon + '</p></div>' +
        '<div><p><strong>Playbook to Adopt:</strong> ' + c.adopt + '</p>' +
        '<p style="color:var(--brand-crimson);"><strong>Karangkraf Asymmetric Wedge:</strong> ' + c.wedge + '</p></div>' +
      '</div>';
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-comp-tab]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-comp-tab]').forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      renderCompetitor(btn.getAttribute('data-comp-tab'));
    });
  });

  /* 6. Interactive Revenue & Yield Simulator */
  var SIM_PRESETS = {
    conservative: { pv: 18, ecpm: 3.5, lift: 15, auth: 10, subs: 10000, comm: 1.2 },
    base: { pv: 22, ecpm: 4.2, lift: 24, auth: 18, subs: 20000, comm: 2.4 },
    stretch: { pv: 32, ecpm: 5.0, lift: 32, auth: 28, subs: 45000, comm: 5.5 }
  };

  var elPv = document.getElementById('sim-pv');
  var elEcpm = document.getElementById('sim-ecpm');
  var elLift = document.getElementById('sim-lift');
  var elAuth = document.getElementById('sim-auth');
  var elSubs = document.getElementById('sim-subs');
  var elComm = document.getElementById('sim-comm');

  function fmtRm(val) {
    if (val >= 1e6) return 'RM ' + (val / 1e6).toFixed(2) + 'M';
    if (val >= 1e3) return 'RM ' + (val / 1e3).toFixed(1) + 'K';
    return 'RM ' + val.toFixed(0);
  }

  function updateSimulator() {
    if (!elPv) return;
    var pv = parseFloat(elPv.value);
    var ecpm = parseFloat(elEcpm.value);
    var liftPct = parseFloat(elLift.value) / 100;
    var authPct = parseFloat(elAuth.value) / 100;
    var subs = parseFloat(elSubs.value);
    var commM = parseFloat(elComm.value);

    document.getElementById('val-pv').textContent = pv.toFixed(1) + 'M';
    document.getElementById('val-ecpm').textContent = 'RM ' + ecpm.toFixed(2);
    document.getElementById('val-lift').textContent = '+' + Math.round(liftPct * 100) + '%';
    document.getElementById('val-auth').textContent = Math.round(authPct * 100) + '%';
    document.getElementById('val-subs').textContent = subs.toLocaleString('en-US');
    document.getElementById('val-comm').textContent = 'RM ' + commM.toFixed(2) + 'M';

    var slotsPerPv = 3.0;
    var impsInThousandsMo = pv * 1000 * slotsPerPv;
    var baseProgMo = impsInThousandsMo * ecpm;
    var spoUpliftMo = baseProgMo * liftPct;
    var idUpliftMo = (baseProgMo + spoUpliftMo) * authPct * 0.38;
    var progUpliftMo = spoUpliftMo + idUpliftMo;

    var spoYr = spoUpliftMo * 12;
    var idYr = idUpliftMo * 12;
    var subsYr = subs * 71.90;
    var commYr = commM * 1e6;
    var totalYr = spoYr + idYr + subsYr + commYr;

    var baseRpm = ecpm * slotsPerPv;
    var newRpm = ((baseProgMo + progUpliftMo) / (pv * 1000));

    document.getElementById('sim-total-yr').textContent = fmtRm(totalYr);
    document.getElementById('hero-uplift-readout').textContent = fmtRm(totalYr);
    document.getElementById('sim-rpm-shift').textContent = 'RM ' + baseRpm.toFixed(2) + ' \u2192 RM ' + newRpm.toFixed(2);
    document.getElementById('sim-prog-mo').textContent = fmtRm(progUpliftMo);
    document.getElementById('sim-nonad-yr').textContent = fmtRm(subsYr + commYr);

    var printSummary = document.getElementById('sim-print-summary');
    if (printSummary) {
      printSummary.innerHTML = '<strong>Active Scenario Inputs:</strong> ' + pv.toFixed(1) + 'M monthly pageviews &middot; RM ' +
        ecpm.toFixed(2) + ' base eCPM &middot; +' + Math.round(liftPct * 100) + '% SPO/Viewability lift &middot; ' +
        Math.round(authPct * 100) + '% Karangkraf ID auth share &middot; ' + subs.toLocaleString('en-US') +
        ' incremental subs &middot; RM ' + commM.toFixed(2) + 'M Mall uplift.';
    }

    var bridgeSvg = document.getElementById('sim-bridge-svg');
    if (bridgeSvg) {
      var bars = [
        { label: 'SPO & Viewability Lift', val: spoYr, color: 'var(--ink-secondary)' },
        { label: 'Karangkraf ID 1P PMP', val: idYr, color: 'var(--brand-crimson)' },
        { label: 'Karangkraf Plus Subs', val: subsYr, color: 'var(--signal-amber)' },
        { label: 'Mall & Retail Media', val: commYr, color: 'var(--signal-emerald)' },
        { label: 'Total Annual Uplift', val: totalYr, color: 'var(--bg-ink)' }
      ];
      var maxB = Math.max(totalYr, 1);
      var parts = ['<title id="sim-svg-title">Modeled Annual Incremental Revenue Breakdown</title>'];
      bars.forEach(function (b, i) {
        var y = 20 + i * 48;
        var w = Math.max(6, (b.val / maxB) * 410);
        parts.push(
          '<text x="200" y="' + (y + 18) + '" text-anchor="end" font-size="13.5" font-weight="' + (i === 4 ? '700' : '600') + '" fill="var(--ink-primary)">' + b.label + '</text>' +
          '<rect x="214" y="' + (y + 3) + '" width="410" height="22" rx="3" fill="var(--bg-surface)" />' +
          '<rect x="214" y="' + (y + 3) + '" width="' + w.toFixed(1) + '" height="22" rx="3" fill="' + b.color + '" />' +
          '<text x="' + (224 + w) + '" y="' + (y + 19) + '" font-size="13.5" font-weight="700" fill="var(--ink-primary)">' + fmtRm(b.val) + '</text>'
        );
      });
      bridgeSvg.innerHTML = parts.join('');
    }
  }

  [elPv, elEcpm, elLift, elAuth, elSubs, elComm].forEach(function (el) {
    if (el) el.addEventListener('input', updateSimulator);
  });

  Array.prototype.slice.call(document.querySelectorAll('[data-sim-preset]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var p = SIM_PRESETS[btn.getAttribute('data-sim-preset')];
      if (!p) return;
      document.querySelectorAll('[data-sim-preset]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      elPv.value = p.pv;
      elEcpm.value = p.ecpm;
      elLift.value = p.lift;
      elAuth.value = p.auth;
      elSubs.value = p.subs;
      elComm.value = p.comm;
      updateSimulator();
    });
  });

  /* 7. Architecture Node Inspector */
  var archInspector = document.getElementById('arch-inspector');
  function renderArchNode(key) {
    var d = ARCH_DETAILS[key];
    if (!d || !archInspector) return;
    archInspector.innerHTML =
      '<p class="section-kicker" style="margin-bottom:4px;">Architecture Specification</p>' +
      '<h3 style="font-size:21px; margin-bottom:12px;">' + d.title + '</h3>' +
      '<p><strong>Existing Karangkraf Tools Retained:</strong> ' + d.existing + '</p>' +
      '<p><strong>New Integration Layer Added:</strong> ' + d.added + '</p>' +
      '<p style="margin-bottom:0; color:var(--brand-crimson); font-weight:600;">' + d.owner + '</p>';
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-arch-node]')).forEach(function (node) {
    node.addEventListener('click', function () { renderArchNode(node.getAttribute('data-arch-node')); });
    node.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        renderArchNode(node.getAttribute('data-arch-node'));
      }
    });
  });

  /* 8. SQL Playbook Tabs & Copy */
  var sqlTitle = document.getElementById('sql-title');
  var sqlDesc = document.getElementById('sql-desc');
  var sqlCode = document.getElementById('sql-code-block');
  var copySqlBtn = document.getElementById('copy-sql-btn');

  function renderSql(key) {
    var s = SQL_PLAYBOOK[key];
    if (!s || !sqlCode) return;
    sqlTitle.textContent = s.title;
    sqlDesc.textContent = s.desc;
    sqlCode.textContent = s.sql;
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-sql-tab]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-sql-tab]').forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      renderSql(btn.getAttribute('data-sql-tab'));
    });
  });

  if (copySqlBtn) {
    copySqlBtn.addEventListener('click', function () {
      var text = sqlCode ? sqlCode.textContent : '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copySqlBtn.textContent = 'Copied';
          setTimeout(function () { copySqlBtn.textContent = 'Copy SQL'; }, 1600);
        });
      }
    });
  }

  /* 9. 90-Day Plan Workstream Filter */
  var planBtns = Array.prototype.slice.call(document.querySelectorAll('[data-plan-filter]'));
  var taskItems = Array.prototype.slice.call(document.querySelectorAll('.task-item'));

  planBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var stream = btn.getAttribute('data-plan-filter');
      planBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      taskItems.forEach(function (item) {
        item.hidden = !(stream === 'all' || item.getAttribute('data-stream') === stream);
      });
    });
  });

  /* Initial Render */
  renderSpo();
  renderCompetitor('rev');
  updateSimulator();
  renderArchNode('identity');
  renderSql('discrepancy');
  updateScrollProgress();
})();
