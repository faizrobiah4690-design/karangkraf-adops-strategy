# Karangkraf 2027 Strategic Audit, Digital AdOps Blueprint & Regional #1 Plan

**Prepared By:** Mohd Faiz bin Md Nordin (`mfaiz.mdnordin@gmail.com` | `018-3904690`)  
**Prepared For:** Puan Saila & Hiring Team, Sinar Karangkraf Sdn. Bhd. (Follow-Up to 12 November 2026 Interview in Shah Alam & 20 November 2026 Portfolio Submission)  
**Role:** Executive (Data Analyst & Digital Ad Operations)  
**Live Interactive Research Portal (`study.html`):** `https://faizrobiah4690-design.github.io/karangkraf-adops-strategy/study.html`  
**Live Interactive Strategy Deck & Simulator:** `https://faizrobiah4690-design.github.io/karangkraf-adops-strategy/`  
**Easy-Read Executive Brief PDF (9-Spread A4 Landscape):** `https://faizrobiah4690-design.github.io/karangkraf-adops-strategy/Karangkraf-2027-Easy-Read-Executive-Brief.pdf`  
**Full Boardroom A4 PDF Report:** `https://faizrobiah4690-design.github.io/karangkraf-adops-strategy/Karangkraf-2027-Regional-No1-Strategy-Report.pdf`  
**MarTech Portfolio:** `https://faiz-martech-portfolio.pages.dev` (`PRJ-01`–`PRJ-06`)  
**Audit Date:** 8 December 2026  
**Scope:** Kumpulan Karangkraf / Sinar Karangkraf (`karangkraf.com`, `advertising.karangkraf.com`, `sinarharian.com.my`, `sinardaily.my`, `sinarplus.sinarharian.com.my`, `karangkrafmall.com`, and 49%-owned JV `seeNI` via `mingguanwanita.my` / `rasa.my`)

---

## 1. Executive Thesis

Karangkraf possesses one of Malaysia's strongest Malay-language content, trust, and book-commerce moats—anchored by *Sinar Harian* (7M–8.7M monthly visits via Similarweb, ~466K YouTube subscribers), *Grup Buku Karangkraf* (+15% book sales growth across Alaf 21, Buku Prima, and Karya Bestari), *World #QuranHour*, and a 49% stake in newly rebranded *seeNI* (Oct 2026). Leadership's 2025 corporate rebrand (*"Meremajakan Karangkraf"* under Firdaus Hussamuddin and Farah Hussamuddin) sets the brand mandate.

However, a live forensic audit on **8 December 2026** reveals severe technical, AdOps, and data-unification leaks suppressing programmatic yields, driving away B2B media buyers, and actively hijacking *Sinar Premium* subscription conversions. Fixing these pipes requires **almost zero new software licensing**—only disciplined AdOps hygiene, unified first-party identity (`Karangkraf ID` + GAM `PPID`), PDPA 2024/2026 compliance, and BigQuery/dbt revenue telemetry.

---

## 2. Live Forensic Audit Findings (Verified 8 December 2026)

### 2.1 Ad Quality & Subscription Funnel Hijack (`sinarharian.com.my`) — Grade: D
- Clicking from a free *Sinar Harian* article toward a *Sinar Premium* story spawned **two unsolicited popup tabs** redirecting to `shopee.com.my/verify/traffic/error` carrying affiliate parameters (`utm_medium=affiliates`, `utm_source=an_12480240000`, `utm_content=ADX-v2_13843_56805_...`).
- Homepage executes **7 GPT slots (72 iframes)**; article pages load **17 GPT slots**, a sticky bottom anchor, a floating `> baca lgi` video unit, and two floating side tabs (`Download Apps Kami`, `NEW News Hub`).
- **Action:** Immediately block pop-under/redirect affiliate line items in GAM/AnyMind; consolidate article templates to 8 lazy-loaded, high-viewability slots targeting `>=70%` Active View.

### 2.2 Programmatic SPO (`ads.txt`) & Wrapper Telemetry — Grade: D+

| Domain | Group | Total Lines | Exact Dupes | Direct | Reseller % | Unique SSPs |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| `sinardaily.my` | Karangkraf | 9,877 | 2,802 (28.4%) | 1,400 | 79.7% | 595 |
| `sinarplus.sinarharian.com.my` | Karangkraf | 9,548 | 2,906 (30.4%) | 1,375 | 79.3% | 576 |
| `sinarharian.com.my` | Karangkraf | 7,854 | 1,340 (17.1%) | 792 | 82.7% | 564 |
| `mingguanwanita.my` | seeNI (49% JV) | 4,893 | 0 | 1,039 | 78.8% | 524 |
| `thestar.com.my` | Star Media Group | 3,588 | 0 | 912 | 74.3% | 373 |
| `bharian.com.my` | Media Prima / REV | 3,047 | 956 | 483 | 83.9% | 278 |
| `hmetro.com.my` | Media Prima / REV | 2,328 | 548 | 480 | 78.9% | 248 |
| `says.com` | REV Media Group | 1,555 | 296 | 264 | 82.0% | 210 |
| `kompas.com` | KG Media (ID) | 11,520 | 6,300 | 2,063 | 81.5% | 507 |
| `straitstimes.com` | SPH Media (SG) | 182 | 0 | 65 | 64.3% | 67 |

- Managed by `MANAGERDOMAIN=anymanager.io` with AnyMind Prebid (`prebid_2026_10_12_11_17_34.js`), Pubstack PBS (`prebid-server.pbstck.com`), Sparteo, Vidoomy, GliaCloud, and ID5.
- Live console errors observed: deprecated `document.browsingTopics()` and Sharethrough DNS `ERR_NAME_NOT_RESOLVED`.

### 2.3 Broken B2B Ad Sales Portal (`advertising.karangkraf.com`) — Grade: F
- Displays *"Belanjawan 2021"* hero creative, 2015–2018 YouTube case studies (*Sinar Turbo 2015*, *Iklan Raya 2018*, plus a 404 thumbnail), and legacy *Ideaktiv* navigation despite the October 2026 rebrand to **seeNI**.
- `Our Solutions` and `Contact Us` nav items point to dead `#` anchors; Azure Blob masthead fails (`ERR_NAME_NOT_RESOLVED`); legacy footer image returns `HTTP 522`.
- Corporate site `karangkraf.com` also has dead `#` footer social links, events capped at `23/10/2025`, and no top-nav link to `karangkrafmall.com`.

### 2.4 MarTech Fragmentation & PDPA 2024/2026 Readiness — Grade: C-
- Karangkraf already deploys **Netcore Smartech + Hansel CDP**, **Newsroom BI**, **Pubstack**, **ID5**, **Microsoft Clarity**, **iZooto**, **Google One Tap**, **Meta Pixel**, **TikTok Pixel**, and **Comscore**, yet runs separate GA4 IDs (`G-1GZ4RC9CZ1` vs. `G-4XQVP7W437`) without a unified **Karangkraf ID / GAM PPID**.
- Under Malaysia's **PDPA Amendment Act 2024** (phased 2025–2026), statutory fines rise to **RM1 million / 3 years**, **data processors** (ad-tech/CDP vendors) carry direct liability, **DPO appointment** and **72-hour breach reporting** are mandatory, and targeted advertising requires granular affirmative consent.

### 2.5 AI Search (GEO/AEO) & Technical SEO — Grade: D+
- Both `sinarharian.com.my/llms.txt` and `karangkraf.com/llms.txt` return **HTTP 404**.
- `sinarharian.com.my/robots.txt` omits `Sitemap:`, leaves `Google-Extended` ungoverned, retains retired `User-agent: grapeshot` (shut down Sept 2024), and error templates emit `http://` Open Graph tags.

---

## 3. Five-Pillar Strategy to Reach Regional #1 (2027–2028)

1. **Pillar 1 — Project CleanPipe (Days 1–45):** Kill affiliate pop-unders, trim `ads.txt` to `<400` direct-first records, move to 8 lazy-loaded high-viewability slots (`<=800ms` Prebid timeout), and enforce geo-tiered GAM Unified Pricing Rules.
2. **Pillar 2 — `Karangkraf ID` & PDPA-First Data Graph (Months 2–5):** Unify Netcore + Google One Tap + ID5 + Sinar Premium + Karangkraf Mall logins into GAM `PPID` behind a PDPA CMP, build a clean-room bridge with 49%-owned `seeNI`, and launch 6 high-CPM 1P PMPs (Islamic Finance, Halal F&B, Parenting, Auto/Telco, Travel/Umrah, Govt/GLC).
3. **Pillar 3 — `Karangkraf Ads` Portal & Halal SME Self-Serve (Months 2–8):** Relaunch `advertising.karangkraf.com` in 45 days with live reach + estimator tools; deploy a Phase-2 Halal SME self-serve ad manager modeled on REV Ad Manager.
4. **Pillar 4 — `Karangkraf Plus` Media-to-Commerce Flywheel (Months 4–10):** Bundle Sinar Premium (RM71.90/yr base) with Karangkraf Mall perks, PBAKL fast-track, and *My #QuranTime*; place contextual book/Al-Quran cards inside editorial; unify BookTok/Shopee attribution into BigQuery.
5. **Pillar 5 — Nusantara Regional Scale & AEO Leadership (Months 6–12):** Deploy `/llms.txt` + structured schema, capture Bahasa Malaysia & English AI Search citations, and commercialize *World #QuranHour* and *Sinar Daily* ASEAN sponsorships across Malaysia, Brunei, Singapore, and Indonesia.

### 3.1 Illustrative Modeled Yield Scenarios (Aligned Across All Deliverables)
*Disclosure: Figures below are illustrative modeled scenarios calibrated to Karangkraf's 22M monthly network pageview baseline (`3.0` viewability-weighted slots/pageview), not internal Karangkraf financials.*
- **Conservative Scenario:** **RM 2.36M** annual incremental uplift.
- **Base Case Scenario:** **RM 4.92M** annual incremental uplift (**RM 90.0K/mo** programmatic + 1P PMP uplift shifting effective page RPM from **RM 12.60 -> RM 16.69**, plus **RM 3.84M/yr** across 20,000 *Karangkraf Plus* subscribers and *Karangkraf Mall* retail media).
- **Regional #1 Stretch Scenario:** **RM 11.39M** annual incremental uplift.

---

## 4. 30-60-90 Day Role Ramp Contract (Executive: Data Analyst & Digital Ad Operations)

- **Days 1–30 (Shadow, Audit & Zero-Risk Hygiene):** Shadow Senior AdOps to log & escalate Shopee pop-under repro with AnyMind AM; prepare deduplicated `<400`-line `ads.txt` diff sheet for AdOps/IT sign-off; adapt `PRJ-02` HTTP 404/522 link monitor & daily Looker Studio / BigQuery revenue baseline; compile PDPA 2024/2026 pixel register with Legal/DPO.
- **Days 31–60 (Co-Execute Yield Tests & Portal Refresh):** Support A/B reporting for 8-slot lazy-load (`Active View >=68%`), Prebid latency (`<=800ms`), and geo-tiered UPR floors; prepare updated 2027 reach pack & broken-asset QA list to support B2B Sales on `advertising.karangkraf.com`; assist Engineering on GA4/Netcore/One Tap `Karangkraf ID` mapping; draft `/llms.txt` & `robots.txt` fix for SEO/IT review.
- **Days 61–90 (Scale Dashboards & Commerce Reconciliation):** Assist Commercial Sales with sizing and pacing wraps for 6 vertical 1P PMP packages; adapt `PRJ-05`/`PRJ-06` settlement reconciliation templates for Karangkraf Mall, BookTok & Shopee UTMs; support `seeNI` clean-room overlap reporting; build `Karangkraf Plus` pricing sensitivity analysis and document team SOPs.

---

## 5. Candidate Capability Fit & Honest Ramp Commitment

### Proven & Transferable Strengths (Day 1)
- **Audit-Grade Data Accuracy & SOP Rigor:** Background as a Clinical Research Nurse (Illingworth Research Group: strict protocol compliance, audit-ready reporting, zero-falsification data governance) and HSEQ Executive (Swift & MISC Integrated Logistics, Kaneka Malaysia: SOP design, compliance auditing, SLA governance). Directly aligned with Malaysia PDPA 2024/2026 compliance and discrepancy-free revenue tracking.
- **Certified Marketing Analytics & Working MarTech Systems:** JPK Sijil Kemahiran Malaysia (SKM) Tahap 3 Operasi Pemasaran Digital (*Terampil*, Oct 2026), 6 Google–Coursera Digital Marketing & E-Commerce certificates (93.23%–99.37%, including **99.37%** in *Assess for Success: Marketing Analytics & Measurement*), plus 6 live MarTech automation systems (`PRJ-01`–`PRJ-06` at `faiz-martech-portfolio.pages.dev`) built on Google Sheets, Apps Script, Looker Studio, SQL/PostgreSQL, Meta CAPI, and Cloudflare/Vercel.
- **Malay-Market Short-Form Content & Commerce Fluency:** Active TikTok affiliate short-form creator (`@pesanpesan_exhort`: 10s/15s/30s BM conversion formats) and hands-on local SME digital marketing since October 2021.

### Candid Learning Curve & Adaptation Commitment
- While newer to formal corporate media publishing (and without claiming prior solo tenure running enterprise GAM 360 or high-traffic Prebid wrappers), Mohd Faiz brings structured audit discipline, fast technical self-study, and working automation templates.
- **Shadow-First Protocol:** Weeks 1–2 prioritize shadowing Senior AdOps, Editorial, IT, Legal/DPO, and Commercial leads to learn Karangkraf's internal AnyMind, GAM, Netcore, and change-control SOPs before modifying any live production ad tags. Every initial deliverable (`ads.txt` diffs, 404/522 alerts, reconciled Looker Studio sheets, PDPA logs) is non-destructive, reversible, and peer-reviewed.
