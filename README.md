# VibeDesign-Harness (v4.5.0 · Unslop-VN + ShipCheck AEO Edition)

[![Version](https://img.shields.io/badge/version-4.5.0-10b981.svg)](#)
[![License](https://img.shields.io/badge/license-MIT-1f6f3d.svg)](LICENSE)
[![Gates](https://img.shields.io/badge/Multi--Stack_Gates-130%2B_Tiered_Rules_(Web_%2B_Mobile)-4f46e5.svg)](#)
[![UnslopVN](https://img.shields.io/badge/Unslop--VN-44_VN_Copy_Rules_%2B_12_Presets-c2410c.svg)](#)
[![ShipCheck](https://img.shields.io/badge/ShipCheck-AEO_%2B_MXH_VN_%2B_Security-0e6ba8.svg)](#)
[![MCP](https://img.shields.io/badge/MCP_Server-33_UI%2FUX_Tools-f59e0b.svg)](#)
[![Templates](https://img.shields.io/badge/UI_Templates-22_Curated_MIT-15803d.svg)](references/templates.md)

## Quick Start Tiếng Việt — Dùng Gọn Trong 6 AI Host + CLI Trực Tiếp

Clone hoặc cài gói một lần, rồi chọn đúng 1 dòng theo môi trường bạn đang dùng (thêm `--dry-run` để xem trước kế hoạch cài & snippet MCP mà không ghi file):

| Môi trường | Manifest tích hợp sẵn trong repo | Lệnh cài / dùng nhanh (1 dòng) |
| :--- | :--- | :--- |
| **Claude Code** | `.claude-plugin/` + `.mcp.json` | `node bin/cli.js install-hosts --host claude` |
| **Codex** | `.codex-plugin/plugin.json` + `agents/openai.yaml` | `node bin/cli.js install-hosts --host codex` |
| **Google Antigravity (`agy`)** | `gemini-extension.json` + `SKILL.md` | `node bin/cli.js install-hosts --host antigravity` |
| **Cursor** | `.cursor/mcp.json` + `.cursor/rules/vibe-design-harness.mdc` | `node bin/cli.js install-hosts --host cursor` |
| **OpenCode** | `opencode.json` (`mcp.vibe-design-harness`) | `node bin/cli.js install-hosts --host opencode` |
| **VS Code (Copilot / MCP)** | `.vscode/mcp.json` (`servers.vibe-design-harness`) | `node bin/cli.js install-hosts --host vscode` |
| **CLI trực tiếp (macOS / Linux / Windows)** | `bin/cli.js` (`npx` / `node`) | `npx vibe-design-harness shipcheck ./examples-vn/spa-slop.html` |

> **Cài một phát cả 6 host** (xem trước không ghi file): `npm run install-hosts -- --host all --dry-run` → bỏ `--dry-run` để ghi an toàn (chỉ merge đúng khóa `vibe-design-harness`, không làm mất cấu hình sẵn có).
> **Kiểm tra máy & tự cài công cụ thiếu (macOS / Windows / Linux):** `npx vibe-design-harness doctor` (hoặc `--json`) kiểm tra `node`, `node:sqlite`, `playwright`, `ffmpeg`, giải thích rõ từng mục dùng để làm gì và kèm sẵn lệnh cài chuẩn cho từng hệ điều hành.
> **Giao Thức AI Co-Pilot Tự Cài & Hỏi-Giải Thích Từng Bước** (nhúng sẵn trong `SKILL.md` và `.cursor/rules/vibe-design-harness.mdc`):
> 1. **Chặng 1 (Bước 0):** Agent tự chạy `doctor` — thiếu thư viện nào sẽ giải thích tiếng Việt (dùng để làm gì, nặng khoảng bao nhiêu, miễn phí 100%), xin phép 1 câu rồi tự tải/cài và kiểm tra lại tới khi XANH.
> 2. **Chặng 2:** Quét `scan` / `shipcheck` / `check-copy-vn` và giải thích từng vấn đề bằng tiếng Việt dễ hiểu.
> 3. **Chặng 3:** Chốt phương án & Cổng 5 Dòng (`Product / Character / World / Palette / Single Focus`) cùng người dùng trước khi sửa lớn (khóa cứng `3 Vùng Đỏ`: Tiền/Giá · Dữ liệu Production · Bí mật).
> 4. **Chặng 4:** Sửa tới đâu giải thích chi tiết từng thay đổi tới đó.
> 5. **Chặng 5:** Chạy lại kiểm định + lưu `ledger` / `story-export` Trước-Sau và hỏi tinh chỉnh thêm cho tới khi đúng 100% ý.
>
> **Thử nhanh CLI trên 4 trang mẫu `examples-vn/` & thư viện 22 UI Templates (MIT):** `npx vibe-design-harness shipcheck ./examples-vn/spa-slop.html` · `npx vibe-design-harness check-copy-vn ./examples-vn/spa-slop.html --prompt` · `npx vibe-design-harness vn-presets spa-tham-my --out DESIGN.md` · `npx vibe-design-harness templates list` · `npx vibe-design-harness templates get landing-atmospheric-dark` · `npx vibe-design-harness templates copy landing-atmospheric-dark ./my-landing`.

---

> **Single-Purpose, Industrial-Grade Multi-Stack UI/UX Engineering, Unslop-VN & ShipCheck AEO Harness for AI Agents (v4.5.0):**
> 1. **130+ Tiered Multi-Stack Anti-Slop & Architecture Gates** (`floor` / `reflex` / `advisory` across 14 scopes scanning Web React/Next/Vue/Svelte/Astro/Angular/HTML/CSS + Native iOS SwiftUI/UIKit, Android Compose/XML, Flutter & React Native, with Floor waiver protection and zero-noise lexical parsing).
> 2. **Unslop-VN Copy Guard, 3 Red Zones, 12 Vietnam `DESIGN.md` Presets & 4 Sandbox Examples** (`harness/vn_copy_guard.js`, 44 Vietnamese AI-slop phrase rules, >45-word mobile paragraph & bro-poetry cadence checks, `presets/vn-design-md/`, `examples-vn/`).
> 3. **ShipCheck AEO + Social VN + Security Scorer & Local Design Ledger** (`harness/shipcheck.js` 0–100 across 5 axes, `harness/design_ledger.js` storing `projects`, `audits`, `story_frames` in `.vibe-design/ledger.db` via built-in `node:sqlite` with zero-deps `.jsonl` fallback).
> 4. **5-Line Direction Gate, Treatment Engine, URL Snapshot & Interactive Before/After Story Exporter** (`Product / Character / World / Palette / Single Focus`, `scripts/url-snapshot.mjs`, `scripts/story-export.mjs` offline slider + optional `--mp4`, 4 brand-preserving styles, `.vibe-design/chart.md` & `visits/`).
> 5. **28 Unified Design Commands, 4 Surface Modes, 4 Landing Archetypes, 17 Themes (`amoled_obsidian`), 10 Web + 9 Mobile App Faces (`97+` Specs) & 60fps Scroll Choreography (`VibeScroll`)**.
> 6. **Reverse `DESIGN.md` Extractor, W3C DTCG + AMOLED Compiler, Heritage Tactile Material & Alignment Lens Interactive Truth Verifier**.

---

## 🏛️ Unified Architecture (v4.5.0)

```
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                          VIBE-DESIGN-HARNESS v4.5.0 (UNSLOP-VN + SHIPCHECK AEO · MIT ENGINE)                          │
├───────────────────┬───────────────────┬───────────────────┬───────────────────┬───────────────────┬───────────────────┤
│ 1. 130+ Tiered    │ 2. Unslop-VN &    │ 3. ShipCheck AEO  │ 4. Treatment &    │ 5. Web/Mobile App │ 6. Extractor,     │
│    Multi-Stack    │    12 VN Presets  │    & Local Ledger │    4 Archetypes   │    & 60fps Scroll │    Story & Truth  │
├───────────────────┼───────────────────┼───────────────────┼───────────────────┼───────────────────┼───────────────────┤
│ • 20 Floor Rules  │ • 44 VN AI Rules  │ • llms.txt / AEO  │ • Direction 5-Line│ • 10 Web Faces    │ • Reverse DESIGN  │
│ • 59 Reflex Rules │ • 3 Red Zones     │ • FB/Zalo OG Tags │ • Heavy/Light/OK  │ • 9 Mobile Faces  │ • W3C DTCG + OLED │
│ • 51 Advisory     │ • 12 VN DESIGN.md │ • VN Font Guard   │ • 28 Commands     │ • 12 Layouts      │ • URL Snapshot    │
│ • Web+iOS+Android │ • 4 Slop Examples │ • Vibe Security   │ • 4 Style Systems │ • 97 App Specs    │ • Before/After UI │
│   +Flutter+RN     │ • Mobile <=45w    │ • ledger.db/jsonl │ • 17 Themes       │ • VibeScroll JS   │ • Alignment Lens  │
└───────────────────┴───────────────────┴───────────────────┴───────────────────┴───────────────────┴───────────────────┘
```

---

## 🚀 Key Capabilities (v4.5.0)

| Pillar | Core Functions | Output / Guarantee |
| :--- | :--- | :--- |
| **1. Multi-Stack Tiered Linter** | `scanProjectUI()`, `detectProjectStacks()`, `scanFileMultiStack()`, `lintUI()`, `fixUI()`, `listLintRules()`, `loadWaivers()`, `countProseEmDashes()` | 130 deterministic offline rules across 14 scopes (`floor` non-waivable, `reflex` waivable with >=12-char reason, `advisory` filterable). Zero false positives on CSS `--vars`, comments, Kotlin/JS `throw`, or Angular `[routerLink]`. |
| **2. Unslop-VN Copy Guard & 12 VN Presets** | `analyzeVietnameseCopy()`, `getThreeRedZonesTemplate()`, `listVnPresets()`, `getVnPreset()` | 44 Vietnamese AI-slop patterns, mobile >45-word paragraph & bro-poetry cadence detection, 3 Red Zones money/production/secret guard, 12 Vietnam industry `DESIGN.md` presets, and 4 `examples-vn/` sandbox pages. |
| **3. ShipCheck AEO & Local Design Ledger** | `runShipCheck()`, `ensureProject()`, `recordAuditEntry()`, `recordStoryFrame()`, `getLedgerHistory()`, `getLedgerTrend()` | Scores 0–100 across 5 launch axes (AEO `llms.txt`/`robots.txt`/JSON-LD, MXH VN OG tags, VN font/lang, Vibe-Code security, UI slop) and persists trend history in `.vibe-design/ledger.db` (`node:sqlite`) or `.jsonl` fallback. |
| **4. Treatment, 5-Line Direction Gate & 4 Styles** | `diagnoseUIProject()`, `buildFiveLineDirection()`, `validateFiveLineDirection()`, `saveProjectChart()`, `recordVisitReport()`, `compareVisits()`, `applyStyleDirection()` | 5-axis empirical scoring, mandatory 5-Line Direction Gate (`Product / Character / World / Palette / Single Focus`) before Heavy treatment, standing `.vibe-design/chart.md`, visit deltas, and 4 brand-preserving style systems. |
| **5. Viral DX, App/Mobile Faces & VibeScroll** | `captureUrlSnapshot()`, `exportBeforeAfterStory()`, `recommendDashboardSystem()`, `scaffoldMobileApp()`, `recommendScrollChoreography()`, `verifyScrollFingerprint()` | Captures live URLs or local HTML, generates offline Interactive Before/After Slider HTML (+ optional `--mp4`), 10 Web + 9 Mobile Faces (`97+` specs), 22 curated MIT templates, and 60fps VibeScroll engine. |
| **6. Extractor, DTCG & Interactive Truth** | `extractDesignSystemFromRepo()`, `compileDTCGTokens()`, `generateDesignPreviewHTML()`, `TWO_LAYER_MATERIAL_SPEC`, `runInteractiveTruthAudit()`, `runLiveUIProbe()` | Extracts tokens from Web + Tailwind + Native Mobile with `preserveExisting` protection; compiles W3C DTCG + AMOLED `#000000`; verifies directory static AST, `--require-browser`, Root Overflow-Clip Lift, and Alignment Lens. |

---

## ⚡ CLI Reference

```bash
# 0. Unslop-VN, ShipCheck AEO, Local Design Ledger & Before/After Story (v4.5.0)
npx vibe-design-harness shipcheck ./examples-vn/spa-slop.html --record
npx vibe-design-harness check-copy-vn ./examples-vn/spa-slop.html --prompt
npx vibe-design-harness vn-presets spa-tham-my --out DESIGN.md
npx vibe-design-harness ledger .
npx vibe-design-harness url-snapshot https://example.com --out snapshot.html
npx vibe-design-harness story-export --before examples-vn/spa-slop.html --after fixed.html --out story.html

# 1. Multi-Stack Anti-Slop Scan, Diagnosis, Treatment, Chart & 4 Style Systems
npx vibe-design-harness scan ./src
npx vibe-design-harness review ./src --scope checkout
npx vibe-design-harness treat ./src --style monochrome --brand "#1f6f3d"
npx vibe-design-harness style monochrome --brand "#1f6f3d"
npx vibe-design-harness chart save . --brand "#1f6f3d" --style monochrome
npx vibe-design-harness follow-up .
npx vibe-design-harness anti-slop-ref tells

# 2. 28 Design Commands, 4 Surface Modes & Pre-Emit Critique
npx vibe-design-harness command list
npx vibe-design-harness command treat
npx vibe-design-harness surface-mode "B2B invoice dashboard"
npx vibe-design-harness pre-emit --p 4 --h 4 --e 4 --s 4 --r 4 --v 4
npx vibe-design-harness rules --stack ios --no-advisory

# 3. 4 Landing Archetypes, SITE.md & 17 Brand Themes (AMOLED)
npx vibe-design-harness landing-archetype "local spa booking with Zalo"
npx vibe-design-harness landing-ref smb-saas
npx vibe-design-harness site-md SITE.md --name "AgentSea" --archetype blueprint
npx vibe-design-harness scaffold amoled_obsidian Landing.tsx --framework react
npx vibe-design-harness design-system amoled_obsidian

# 4. App Dashboard, Mobile App Prototypes & 60fps Scroll Choreography
npx vibe-design-harness dashboard "ketoan" --job "bang du lieu" --industry "tai chinh"
npx vibe-design-harness mobile "khach dat ca phe" --job "order do uong" --industry "f&b"
npx vibe-design-harness scaffold-mobile photo MobileCafe.html --title "AgentSea Cafe" --accent orange
npx vibe-design-harness tokens-css soft violet tokens.css
npx vibe-design-harness scroll "luxury architectural resort spatial flythrough"

# 5. Reverse Extractor, W3C DTCG + AMOLED, Thesis Preview & Interactive Truth
npx vibe-design-harness extract-design ./src --preserve-existing
npx vibe-design-harness compile-dtcg --amoled --out dtcg-tokens.css
npx vibe-design-harness preview-thesis thesis-preview.html --brand "AgentSea" --primary "#4f46e5"
npx vibe-design-harness verify-interactive ./dist --require-browser
npx vibe-design-harness probe http://localhost:3000 --quick --stress
```

---

## 🔌 Model Context Protocol (MCP Server — 33 UI/UX Tools)

Add **VibeDesign-Harness MCP** to Claude Code, Cursor, Codex, or Hermes Agent:

```json
{
  "mcpServers": {
    "vibe-design-harness": {
      "command": "npx",
      "args": ["-y", "vibe-design-harness-mcp"]
    }
  }
}
```

### Exposed MCP Tools (33 Focused UI/UX Tools)
**Unslop-VN, ShipCheck AEO, Local Ledger & Template Library Tools (v4.5.0):**
1. `shipcheck` — Scores any local directory, HTML file, or live URL (0–100) across AI Search/AEO, MXH VN OG tags, Vietnamese language/font safety, Vibe-Code security, and UI slop.
2. `check_copy_vn` — Audits Vietnamese copy (text/Markdown/HTML) against 44 AI-slop phrases, >45-word mobile paragraphs, bro-poetry runs, and optionally emits the 3 Red Zones safety guard.
3. `list_vn_presets` — Lists or returns any of the 12 Vietnam industry `DESIGN.md` presets (`presets/vn-design-md/`).
4. `design_ledger` — Persists and queries quality score progression (`projects`, `audits`, `story_frames`) in `.vibe-design/ledger.db` (or `.jsonl` fallback).
5. `list_ui_templates` — Lists and filters the 22 curated MIT UI templates (landing, web-app, mobile-app, mobile-component, design-system, pricing) by category, stack, query, or `multiFile`.
6. `get_ui_template` — Returns full metadata, config file list, directory file tree, and optional entry source code for any of the 22 curated MIT templates by slug.

**Multi-Stack Remediation, Strategy & Landing Tools (v4.0.0):**
7. `scan_multistack_ui` — Scans Web + iOS + Android + Flutter + React Native projects with 130+ tiered gates & Floor waiver protection.
8. `diagnose_and_triage_ui` — 5-axis UI diagnosis, Heavy/Light/Healthy triage, visit recording & before/after comparison.
9. `get_style_system` — Lists or applies the 4 brand-preserving style systems (`material_you`, `ios_native`, `monochrome`, `editorial`).
10. `manage_project_chart` — Reads, generates, or persists `.vibe-design/chart.md`.
11. `recommend_landing_archetype` — Recommends from 4 Landing Archetypes (`blueprint`, `dark_glow`, `smb_saas`, `landing_lead`), generates `SITE.md`, or loads landing references.
12. `get_antislop_reference` — Reads or lists the 14 Cleanroom anti-slop references (or 6 landing references).
13. `evaluate_pre_emit_critique` — Evaluates the 6-axis Pre-Emit Critique Gate + Surface Mode & Business Kind classification.

**Core Architecture, Token, Scroll & Verification Tools (v3.x Backward-Compatible):**
14. `lint_ui_aesthetic` — 130+ tiered gate single-file/code linter + 17 auto-fixes.
15. `generate_design_system` — Paired `DESIGN.md` + `PRODUCT.md` across 17 themes.
16. `scaffold_landing_page` — Zero-slop HTML or React TSX landing scaffolds.
17. `recommend_dashboard_system` — 10 Web Dashboard Faces × 12 Content Layouts × 12 Industry Palettes.
18. `scaffold_dashboard_app` — Zero-slop App Dashboard HTML/TSX scaffold.
19. `recommend_mobile_system` — 9 Mobile App Faces × 6 Tab Bar Styles × J1–J19 rules.
20. `scaffold_mobile_app` — Multi-screen clickable `390×844` Mobile App Prototype + Desktop Flow Board.
21. `generate_app_tokens_css` — Production Tailwind v4 `tokens.css`.
22. `get_app_ui_reference` — 97 Cleanroom App, Dashboard & Mobile specifications.
23. `recommend_scroll_choreography` — 5 Scroll Grammars × 8 Visual Worlds × 16 `data-sc-*` Devices.
24. `scaffold_scroll_story` — 60fps VibeScroll HTML scaffold.
25. `get_scroll_choreography_reference` — 14 Cleanroom Scroll Choreography specs & runtime.
26. `verify_scroll_fingerprint` — 6-Dimension Uniqueness Fingerprint Gate (`>= 4/6` differences).
27. `extract_design_system_from_repo` — Reverse `DESIGN.md` extractor (Web + Tailwind + Native Mobile + `preserveExisting`).
28. `compile_dtcg_tokens` — W3C DTCG 3-tier token compiler (Light + Dark + optional AMOLED `#000000`).
29. `generate_design_preview_html` — Interactive Visual & Motion Thesis Preview HTML (Light/Dark/AMOLED).
30. `get_two_layer_material_spec` — Functional Liquid Glass, Opaque Content Layer & Heritage Tactile Craft.
31. `run_live_ui_probe` — Playwright multi-viewport DOM, WCAG & `--mobile` probe runner.
32. `run_design_command` — All 28 design & remediation playbooks.
33. `check_vietnamese_font` — Vietnamese Unicode diacritics support verifier (`U+0102–U+1EF9`).

---

## 📂 Repository Structure

```
vibe-design-harness/
├── .claude-plugin/
│   ├── marketplace.json              # Claude Code Marketplace manifest (MIT)
│   └── plugin.json                   # Claude Code Plugin descriptor (v4.5.0)
├── .codex-plugin/
│   └── plugin.json                   # OpenAI Codex Plugin manifest
├── .cursor/
│   ├── mcp.json                      # Cursor MCP server manifest
│   └── rules/
│       └── vibe-design-harness.mdc   # Cursor contextual UI/UX & Unslop-VN rule
├── .vscode/
│   └── mcp.json                      # VS Code (Copilot / MCP) stdio server config
├── agents/
│   └── openai.yaml                   # OpenAI Codex / Agent capability descriptor
├── .mcp.json                         # Shared project MCP server manifest
├── gemini-extension.json             # Google Antigravity (agy) extension manifest
├── opencode.json                     # OpenCode local MCP & instructions manifest
├── bin/
│   ├── cli.js                        # Unified v4.5.0 UI/UX CLI (40 commands)
│   └── mcp-server.js                 # 33-Tool Model Context Protocol (MCP) stdio server
├── examples-vn/                      # 4 Vietnamese AI-Slop Sandbox Pages (60s Quick Start)
├── presets/
│   └── vn-design-md/                 # 12 Vietnam Industry DESIGN.md Presets (Zero Purple Slop)
├── harness/
│   ├── vn_copy_guard.js              # 44 VN AI-Slop Phrase Rules, Mobile Cadence & 3 Red Zones (MIT)
│   ├── shipcheck.js                  # 5-Axis AEO / Social VN / Lang-Font / Security / UI Slop Scorer
│   ├── design_ledger.js              # Local .vibe-design/ledger.db (node:sqlite) + .jsonl Fallback
│   ├── ui_linter.js                  # 130 Tiered Offline Gates (Floor/Reflex/Advisory) & 17 Auto-Fixes
│   ├── multistack_detector.js        # Multi-Stack Auto-Detection & Project Scanner (Web + iOS/Android/Flutter/RN)
│   ├── treatment_engine.js           # 5-Axis Diagnosis, 5-Line Direction Gate, Chart, Visits & 4 Styles
│   ├── design_commands.js            # 28 Design Commands, 4 Surface Modes, Pre-Emit 6-Axis Critique & 9 House Rules
│   ├── landing_assembler.js          # 4 Landing Archetypes, SITE.md Blueprint & Zero-Slop HTML/TSX Scaffolder
│   ├── ags_design_engine.js          # 17 Brand Themes (incl. AMOLED Obsidian), DESIGN.md & Vietnamese Font Guard
│   ├── design_extractor.js           # Reverse DESIGN.md Extractor, W3C DTCG + AMOLED, Heritage Material & Thesis Preview
│   ├── app_ui_system.js              # 10 Web Faces, 9 Mobile Faces, 6 Tab Bars, 12 Layouts, 12 Industry Palettes
│   ├── scroll_choreography.js        # 60fps Scroll Choreography Engine (5 Grammars, 16 Devices, 8 Worlds)
│   ├── components.js                 # Curated Zero-Slop Pro UI Component Blocks
│   ├── templates/                    # 22 Curated Zero-Slop MIT Reference Templates (SHA-256 Manifest)
│   └── remote_rules.json             # Syncable Anti-Slop Ban Rules
├── references/
│   ├── anti-slop/                    # 14 Cleanroom Multi-Stack Anti-Slop, Treatment & 4 Style System Guides
│   ├── landing/                      # 6 Cleanroom Landing Page Archetype, Section & Motion Guides
│   ├── app-ui-ux/                    # 97 Cleanroom Web, Dashboard & Mobile App UI/UX Specifications
│   ├── scroll-choreography/          # 14 Cleanroom Scrollytelling Specs & VibeScroll Runtime
│   └── templates.md                  # Curated Template Index
├── scripts/
│   ├── url-snapshot.mjs              # Live URL / Local HTML Standalone Snapshot Utility
│   ├── story-export.mjs              # Offline Interactive Before/After Slider HTML (+ Optional MP4)
│   ├── verify-interactive.mjs        # Dual-Mode Directory AST + Playwright Overflow-Clip Lift & Alignment Lens Verifier
│   ├── probe.mjs                     # Live Playwright Multi-Viewport Web & Mobile DOM, Contrast & Stress Probe
│   ├── lint-skill.mjs                # Reference Specification Prose, Size & Version Linter (`npm run lint-refs`)
│   ├── scroll-shoot.mjs              # Playwright Scroll Contact-Sheet Harness
│   └── worldflight-assert.mjs        # Continuous Camera Worldflight Assertions
├── tests/
│   └── test.js                       # 21-Suite Automated Quality & Cleanroom Zero-Leak Gate
├── index.js                          # ESM Public API Entry Point (v4.5.0)
├── LICENSE                           # MIT License (AgentSea / teddiesloco)
├── SKILL.md                          # Agent Skill Specification
└── package.json                      # Package Manifest (v4.5.0)
```

---

## 📄 License
MIT © 2026 AgentSea / teddiesloco — see [LICENSE](LICENSE).
