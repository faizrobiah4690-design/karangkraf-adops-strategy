# DESIGN.md — Karangkraf 2027 Strategic Audit & Growth Plan

## Aesthetic Direction
**Editorial Financial-Journalism & Boardroom Data Dossier.** Built to feel like an authoritative, print-ready strategic publication from an independent media intelligence desk rather than a generic SaaS template.

## Palette Tokens (`:root` Single Source of Truth)
All colors are routed strictly through CSS custom properties in `:root` (zero raw hex downstream):

| Token | Value | Role | Contrast / WCAG |
| :--- | :--- | :--- | :--- |
| `--bg-paper` | `#FAF8F4` | Archival warm newsprint canvas | Base canvas |
| `--bg-surface` | `#F2EFE9` | Warm stone secondary panels & table headers | Subtle surface lift |
| `--bg-elevated` | `#FFFFFF` | Crisp data cards, tables, simulator container | Elevated paper |
| `--ink-primary` | `#111315` | Deep editorial ink (headings, body, data values) | >16:1 on `--bg-paper` |
| `--ink-secondary` | `#434952` | Secondary narrative, sub-descriptions | >7.5:1 on `--bg-paper` |
| `--ink-muted` | `#5F6670` | Captions, axis labels, table footnotes | >4.9:1 on `--bg-paper` & `#FFFFFF` |
| `--brand-crimson` | `#B91C1C` | Karangkraf editorial crimson accent & active states | >5.7:1 on `#FFFFFF` |
| `--brand-crimson-soft` | `#FEF2F2` | Subtle crimson callout wash | Paired with `--ink-primary` / `--brand-crimson` |
| `--signal-emerald` | `#0F766E` | Positive yield lift, compliant SPO benchmarks | >5.1:1 on `#FFFFFF` |
| `--signal-amber` | `#B45309` | High-priority audit warning, discrepancy flag | >4.7:1 on `#FFFFFF` |
| `--border-hairline` | `rgba(17, 19, 21, 0.12)` | Clean hairline rules between editorial blocks | Structural |
| `--border-strong` | `rgba(17, 19, 21, 0.24)` | Active borders, focus boundaries, table dividers | Structural |

## Typography System (`<= 2` Font Families)
- **Display & Section Headings:** `'Newsreader', Georgia, 'Times New Roman', serif`
- **UI, Tables, Controls & Body Copy:** `'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif`
- **Numeric Discipline:** `font-variant-numeric: tabular-nums` on all KPIs, tables, SVG labels, and simulator readouts.
- **Line Measure & Size:** Body copy constrained to `65ch–72ch` where narrative; zero `<13px` text above the fold.

## Layout & Anti-Slop Floor
- `html, body { overflow-x: clip }` (never `hidden` or `100vw`).
- All multi-column grids use `minmax(0, 1fr)`; display headings enforce `min-width: 0; overflow-wrap: break-word; text-wrap: balance`.
- Zero decorative pills/badges/eyebrow chips, zero `01/02/03` numbering prefixes, zero em-dashes (`—`) inside headings, zero purple/blue gradients, zero `card-in-card` nesting, zero emoji replacing inline SVGs, zero `transition: all` (animate `transform` and `opacity` only), instant `:focus-visible` ring, and full `prefers-reduced-motion: reduce` support.
- Full offline `file://` self-containment: zero external JS runtime or `fetch()` calls, graceful serif/sans system fallback if Google Fonts is unreachable, and full `@media print` A4 portrait stylesheet.
