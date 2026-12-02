---
name: vibe-design-harness
description: "Use when designing, auditing, or remediating UI/UX across Web (React/Next/Vue/Svelte/Astro/Angular/HTML/CSS) and Native Mobile (iOS SwiftUI/UIKit, Android Compose/XML, Flutter, React Native). Enforces 130+ tiered Floor/Reflex/Advisory anti-slop gates, 5-axis Treatment/Chart/Visits & 4 Brand-Preserving Style Systems, 28 Design Commands + 4 Surface Modes + Pre-Emit Critique, 4 Landing Archetypes + 17 Themes (AMOLED), 10 Web + 9 Mobile App Faces (117+ Cleanroom Specs), 60fps Scroll Choreography, Reverse DESIGN.md & W3C DTCG Compiler, Alignment Lens Interactive Truth & 27 MCP Tools."
---

# VibeDesign-Harness (v4.0.0) — Pure Multi-Stack UI/UX Engineering System

> **Single-Purpose 6-Pillar UI/UX Engine:** Unifies **130+ Tiered Multi-Stack Anti-Slop Gates** (`floor` / `reflex` / `advisory` across 14 scopes covering Web + iOS + Android + Flutter + React Native), **5-Axis Remediation, Project Chart, Visit Tracking & 4 Brand-Preserving Style Systems** (`material_you`, `ios_native`, `monochrome`, `editorial`), **28 Design Commands + 4 Surface Modes + Pre-Emit 6-Axis Critique**, **4 Landing Archetypes + 17 Themes (`amoled_obsidian`) + `SITE.md`**, **10 Web + 9 Mobile App Faces (`97+` Specs)**, **60fps Scroll Choreography (`VibeScroll`)**, and **Reverse `DESIGN.md` Extractor, W3C DTCG Compiler, Heritage Tactile & 2-Layer Material Spec + Alignment Lens Interactive Truth Verifier**.

## Pillar 1 — 130+ Tiered Multi-Stack Anti-Slop & Architecture Gates

1. **Multi-Stack Scan (`scanProjectUI` / CLI `scan` / MCP `scan_multistack_ui`)**:
   - Auto-detects Web (`.html`, `.tsx`, `.jsx`, `.vue`, `.svelte`, `.astro`, `.css`, `.scss`), iOS (`.swift`), Android (`.kt`, `.kts`, `.xml`), Flutter (`.dart`), and React Native / Expo.
   - **Floor vs. Reflex Waiver Law (`BR-001`)**: `floor` rules (a11y, truthfulness, native breakage, 2-layer material, destructive safety) are NEVER waivable (`E-v4-comprehensive-upgrade-002`). `.vibe-design/waivers.json`, `.vibe-design/chart.md` `## Accepted`, or inline `<!-- vibe-disable ... -->` may only waive `reflex` or `advisory` rules with a reason `>= 12` characters.
   - **Zero-Noise Lexical Accuracy (`BR-002`)**: Ignores CSS custom properties (`--var`), HTML/JS/CSS comments, developer `throw`/`Timber`/`console` logs, and Angular `[routerLink]` anchors.
   - **17 Deterministic Auto-Fixes (`fixUI` / CLI `lint --fix`)**: Remediates `min-h-screen -> min-h-dvh`, `transition-all`, solid red destructive buttons, bare `outline-none`, viewport pinch-zoom locks, weak gray backdrops, and slop fonts.

## Pillar 2 — Treatment Engine, Project Chart, Visit Follow-Up & 4 Style Systems

1. **5-Axis Empirical Diagnosis & Honest Triage (`diagnoseUIProject` / CLI `review` / MCP `diagnose_and_triage_ui`)**:
   - Scores 5 user-impact axes (`task_path`, `truthfulness`, `platform_fit`, `visual_craft`, `motion_states` from `1–5`) and calls `heavy`, `light`, or `healthy` triage honestly. Healthy screens forbid gratuitous redesign (`BR-003`).
2. **Standing Project Chart (`.vibe-design/chart.md`) & Visit History (`.vibe-design/visits/`)**:
   - Persist stacks, top tasks, brand lock, style, accepted waivers, and off-limits regions via `saveProjectChart` / `readProjectChart` (CLI `chart` / MCP `manage_project_chart`).
   - Record dated visit reports via `recordVisitReport` and measure before/after score deltas via `compareVisits` (CLI `follow-up`).
3. **4 Brand-Preserving Style Systems (`applyStyleDirection` / CLI `style` / MCP `get_style_system`)**:
   - `material_you` (M3 Tonal), `ios_native` (HIG Semantic), `monochrome` (Monochrome Precision), `editorial` (Editorial Reading & Craft). Always preserves user brand primary color and display typeface unless overridden.
4. **14 Cleanroom Multi-Stack & Remediation References (`getAntiSlopReference` / CLI `anti-slop-ref` / MCP `get_antislop_reference`)**:
   - `tells`, `treatment`, `chart`, `report`, `stacks`, `web`, `ios`, `android`, `performance`, `styles`, and `styles/*`.

## Pillar 3 — 28 Design Commands, 4 Surface Modes & Pre-Emit Critique

1. **28 Unified Commands (`listDesignCommands` / `getDesignCommand` / CLI `command` / MCP `run_design_command`)**:
   - **Inspect (5):** `audit`, `critique`, `review`, `scan`, `follow-up`
   - **Plan (6):** `init`, `shape`, `chart`, `layout`, `document`, `extract`
   - **Refine (8):** `treat`, `style`, `colorize`, `typeset`, `distill`, `bolder`, `quieter`, `clarify`
   - **Polish (4):** `polish`, `animate`, `delight`, `overdrive`
   - **Production (5):** `harden`, `adapt`, `onboard`, `optimize`, `visualize`
2. **4 Surface Modes (`SURFACE_MODES` / `recommendSurfaceMode` / CLI `surface-mode`)**:
   - `persuade` (landings, launches), `experience` (60fps scrollytelling), `operate` (dashboards, CRMs, mobile apps), `read` (docs, articles, founder letters).
3. **Pre-Emit 6-Axis Critique Gate (`evaluatePreEmitCritique` / CLI `pre-emit` / MCP `evaluate_pre_emit_critique`)**:
   - Scores `philosophy`, `hierarchy`, `execution`, `specificity`, `restraint`, `variety` (`1–5`). Any axis `< 3` fails the gate before emitting code. Paired with **9 Taste House Rules** and **Business Kind Classifier** (`classifySurfaceKind`).

## Pillar 4 — 4 Landing Archetypes, 17 Themes (AMOLED) & Multi-Page `SITE.md`

1. **4 Empirical Landing Archetypes (`LANDING_ARCHETYPES` / `recommendLandingArchetype` / CLI `landing-archetype` / MCP `recommend_landing_archetype`)**:
   - `blueprint` (dev grid + "Best For / Not For" scope honesty + numbered walkthrough), `dark_glow` (near-black tinted canvas + directional sheen + product-in-motion reveal), `smb_saas` (warm daylight + pastel hero + local/Vietnamese proof & Zalo/VietQR integrations), `landing_lead` (700–820px founder letter, 18px/1.6 body, 10-chapter arc, single repeated CTA, `[need: ...]` honest placeholders).
2. **6 Cleanroom Landing References (`getLandingReference` / CLI `landing-ref`)** + **`SITE.md` Multi-Page Blueprint (`generateSiteArchitectureMD` / CLI `site-md`)**.
3. **17 Brand Themes (`THEMES`, including `ags_editorial` & `amoled_obsidian`) + Zero-Slop HTML/TSX Scaffolds (`scaffoldLandingPage`) + Vietnamese Diacritics Guard (`checkVietnameseFontSupport`)**.

## Pillar 5 — App Dashboard, Mobile Prototype Architecture & 60fps Scroll Choreography

1. **App & Mobile Systems**: 10 Web Dashboard Faces × 12 Content Layouts × 12 Industry Palettes + 9 Mobile App Faces × 6 Tab Bar Styles + 19 Locked Rules + Tailwind v4 `tokens.css` + 97 Cleanroom Specs (`references/app-ui-ux/`).
2. **60fps Scroll Choreography**: 5 Scroll Grammars (`filmic_six_act`, `worldflight`, `editorial_dossier`, `kinetic_cutlist`, `specimen_workbench`) × 8 Visual Worlds × 16 `data-sc-*` Devices × 6-Dimension Uniqueness Fingerprint Gate + `vibe-scroll.js`/`.css`.

## Pillar 6 — Reverse Extractor, W3C DTCG + AMOLED, Heritage Material & Interactive Truth

1. **Reverse `DESIGN.md` Extractor (`extractDesignSystemFromRepo`)**: Scans Web (`.css`, `.scss`, `.tsx`, `.vue`, `.svelte`, `.astro`, Tailwind `.cjs`/`.mjs`/`.cts`/`.mts`) and Native Mobile (`.swift`, `.kt`, `.kts`, `.dart`) with `preserveExisting` merge protection.
2. **W3C DTCG Compiler (`compileDTCGTokens`)**: 3-tier `Primitive -> Semantic -> Component` + `.dark` + optional `amoled: true` (`.amoled` true-black `#000000`).
3. **Material Spec (`TWO_LAYER_MATERIAL_SPEC`)**: Functional Liquid Glass Layer, 100% Opaque Content Layer, and `heritage_tactile` retro physical craft.
4. **Interactive Truth, Root Overflow-Clip Lift & Alignment Lens (`scripts/verify-interactive.mjs`)**:
   - Directory static AST audit (`.html`/`.tsx`/`.jsx`/`.vue`/`.svelte`/`.css`/`.scss`), WCAG 2.2 login `autocomplete`, Vietnamese/Thai diacritic line-height safety.
   - `--require-browser` fails explicitly (`E-v4-comprehensive-upgrade-006`) if Playwright/Chromium is unavailable; live mode verifies Token-by-Intent hues, 2-Layer Material, Root Overflow-Clip Lift, and Alignment Lens (`h2` left-edge & card row top-edge alignment).

## Quick Verification Commands

```bash
npx vibe-design-harness scan ./src
npx vibe-design-harness review ./src --scope checkout
npx vibe-design-harness verify-interactive ./dist --require-browser
npx vibe-design-harness probe http://localhost:3000 --quick --stress
npm run lint-refs
```
