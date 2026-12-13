---
name: vibe-design-harness
description: "Use when designing, auditing, or remediating UI/UX across Web (React/Next/Vue/Svelte/Astro/Angular/HTML/CSS) and Native Mobile (iOS SwiftUI/UIKit, Android Compose/XML, Flutter, React Native). Enforces 130+ tiered Floor/Reflex/Advisory anti-slop gates, Vietnamese AI copy guard (44 rules + 3 Red Zones), 12 Vietnam industry DESIGN.md presets, 22 curated MIT UI templates, ShipCheck AEO/Social/Security scorer, local design ledger, 5-Line Direction Gate, interactive Before/After story export, 10 Web + 9 Mobile Faces, 60fps Scroll Choreography & 33 MCP Tools."
---

# VibeDesign-Harness (v4.5.0 · Unslop-VN + ShipCheck AEO · MIT)

> **Single-Purpose Multi-Stack UI/UX, Unslop-VN & ShipCheck AEO Engine:** Unifies **130+ Tiered Multi-Stack Anti-Slop Gates**, **Vietnamese Copy Guard (44 AI-slop rules + 3 Red Zones) & 12 Vietnam `DESIGN.md` Presets**, **ShipCheck AEO / Social VN / Security Scorer**, **Local Design Ledger (`.vibe-design/ledger.db` via `node:sqlite` + `.jsonl` fallback)**, **5-Line Direction Gate (`Product / Character / World / Palette / Single Focus`)**, **URL Snapshot & Interactive Before/After Story Exporter**, **28 Design Commands + 4 Surface Modes**, **10 Web + 9 Mobile Faces**, and **60fps Scroll Choreography**.

## Giao Thức AI Co-Pilot — Tự Cài Thư Viện Thiếu & Hỏi-Giải Thích Từng Bước (BẮT BUỘC)

Mọi AI Coding Agent (Claude Code, Codex, Antigravity, Cursor, OpenCode, VS Code) khi vận hành `vibe-design-harness` phải tuân thủ quy trình 5 chặng rõ ràng, nói tiếng Việt dễ hiểu, tuyệt đối không im lặng tự sửa hàng loạt:

1. **Bước 0 / Chặng 1 — Tự kiểm tra máy & Tự cài thư viện thiếu (`doctor`):**
   - Trước khi chạy tác vụ chính, chạy `node bin/cli.js doctor --json` (hoặc `npx vibe-design-harness doctor --json`).
   - Nếu máy thiếu công cụ cần cho tác vụ (ví dụ `playwright` cho `url-snapshot`/`probe`/`story-export`, `ffmpeg` cho `--mp4`, hoặc nâng cấp `node` cho `node:sqlite`), giải thích ngắn gọn bằng tiếng Việt đời thường: **thiếu gì · dùng để làm gì · nặng khoảng bao nhiêu · miễn phí 100%**, rồi **xin phép đúng 1 câu** trước khi chạy lệnh cài chuẩn cho đúng hệ điều hành (`macOS` / `Windows` / `Linux`).
   - Sau khi người dùng đồng ý, **agent tự tải/cài luôn trên máy**, rồi chạy lại `doctor --json` xác nhận XANH mới đi tiếp.
2. **Chặng 2 — Phân tích & giải thích từng vấn đề / ý tưởng:**
   - Chạy `scan`, `shipcheck`, `check-copy-vn` và trình bày rõ bằng tiếng Việt lỗi nào là lỗi nền tảng (`floor`), lỗi nào là văn AI sáo rỗng, điểm mạnh đang có là gì để người dùng hiểu tường tận nguyên nhân.
3. **Chặng 3 — Chốt phương án & Cổng 5 Dòng trước khi sửa lớn:**
   - Trình bày 2–3 lựa chọn gọn (bảng màu ngành hàng Việt từ `vn-presets`, mức độ sửa `light`/`heavy`, 5 dòng `Product / Character / World / Palette / Single Focus`) và hỏi xác nhận của người dùng trước khi sửa mã nguồn. Khóa cứng **3 Vùng Đỏ** (Tiền/Giá · Dữ liệu Production · Bí mật).
4. **Chặng 4 — Thực thi & giải thích từng thay đổi:**
   - Làm tới đâu giải thích rõ tới đó: vừa sửa thành phần nào, vì sao sửa như vậy, ảnh hưởng gì tới trải nghiệm người dùng trên điện thoại và máy tính.
5. **Chặng 5 — Kiểm định kết quả & hỏi tinh chỉnh thêm:**
   - Chạy lại `scan` / `shipcheck` / `check-copy-vn` + lưu `ledger` (và `story-export` Trước/Sau nếu cần), báo số liệu đối chiếu thật và hỏi người dùng muốn tinh chỉnh thêm điểm nào cho tới khi đúng 100% ý.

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

## Pillar 7 — Unslop-VN, ShipCheck AEO, Local Design Ledger & Before/After Story (v4.5.0)

1. **Vietnamese Copy Guard & 3 Red Zones (`analyzeVietnameseCopy` / CLI `check-copy-vn` / MCP `check_copy_vn`)**:
   - Filters 44 Vietnamese AI-slop phrase patterns, flags >45-word mobile paragraphs and bro-poetry runs, extracts readable text directly from HTML, and emits the 3 Red Zones safety guard (`Đỏ 1` Money/Pricing, `Đỏ 2` Real Data/Production, `Đỏ 3` Secrets/Public Publish).
2. **12 Vietnam Industry `DESIGN.md` Presets (`listVnPresets`, `getVnPreset` / CLI `vn-presets` / MCP `list_vn_presets`)**:
   - Curated `presets/vn-design-md/*.md` specifications avoiding generic purple slop and using Vietnamese-safe typography (`Be Vietnam Pro`, `Bricolage Grotesque`, `Fraunces`). Includes 4 sandbox pages in `examples-vn/`.
3. **ShipCheck AEO & Launch Readiness (`runShipCheck` / CLI `shipcheck` / MCP `shipcheck`)**:
   - Scores 0–100 across 5 axes: AI Search/AEO (`llms.txt`, `robots.txt` for AI crawlers, JSON-LD), Vietnam Social Share (FB/Zalo OG tags), Vietnamese Language & Font Guard, Vibe-Code Security (hardcoded secrets, XSS sinks, unsafe forms), and UI Slop.
4. **Local Design Ledger (`recordAuditEntry`, `getLedgerTrend` / CLI `ledger` / MCP `design_ledger`)**:
   - Tracks `projects`, `audits`, and `story_frames` in `.vibe-design/ledger.db` (`node:sqlite` built-in, zero deps) with automatic `.vibe-design/ledger.jsonl` fallback.
5. **5-Line Direction Gate, URL Snapshot & Before/After Story (`buildFiveLineDirection`, `captureUrlSnapshot`, `exportBeforeAfterStory`)**:
   - Locks `Product / Character / World / Palette / Single Focus` before Heavy treatment and exports an offline Interactive Before/After Slider HTML (+ optional `--mp4` when Playwright + FFmpeg are available).
6. **22 Curated MIT UI Templates Library (`listUiTemplates`, `getUiTemplate`, `copyUiTemplate` / CLI `templates` / MCP `list_ui_templates`, `get_ui_template`)**:
   - `22` curated anti-slop MIT templates (`landing`, `mobile-app`, `web-app`, `design-system`, `mobile-component`, `pricing`) stored in `harness/templates/` with `manifest.json` SHA-256 verification and catalog in `references/templates.md`.

## Quick Verification Commands

```bash
npx vibe-design-harness shipcheck ./examples-vn/spa-slop.html
npx vibe-design-harness check-copy-vn ./examples-vn/spa-slop.html --prompt
npx vibe-design-harness vn-presets list
npx vibe-design-harness templates list
npx vibe-design-harness templates get landing-atmospheric-dark
npx vibe-design-harness templates copy landing-atmospheric-dark ./my-landing
npx vibe-design-harness ledger . --record
npx vibe-design-harness scan ./src
npx vibe-design-harness review ./src --scope checkout
npx vibe-design-harness verify-interactive ./dist --require-browser
npm run lint-refs
```
