---
type: srs
feature: "v4-comprehensive-upgrade"
status: approved
version: 4.0.0
owner: "@ags-ba"
updated: 2026-12-02
links:
  - "../GOAL.md"
  - "./user-flow.md"
  - "../api/api-map.md"
  - "../userstories/us-001.md"
changelog:
  - "2026-12-02 | v4.0.0 | Complete SRS specification for VibeDesign-Harness v4.0.0 comprehensive upgrade"
---

# Software Requirements Specification (SRS) — VibeDesign-Harness v4.0.0 Comprehensive Upgrade

## 1. System Overview & Feature Scope

| ID | Source Ref | Specification / Rule | Boundary & Error Constraints | Priority |
|---|---|---|---|---|
| `FR-v4-comprehensive-upgrade-001` | `GOAL.md` | Expand deterministic zero-token UI linter (`harness/ui_linter.js`) and lexical multi-stack scanner (`harness/multistack_detector.js`) to >= 105 tiered rules (`floor`, `reflex`, `advisory`) spanning 14 scopes (`color`, `layout`, `type`, `motion`, `copy`, `truth`, `slop`, `a11y`, `native`, `mobile`, `dashboard`, `material`, `design-system`, `landing`) across Web and Native Mobile files (`.html`, `.tsx`, `.jsx`, `.vue`, `.svelte`, `.astro`, `.css`, `.scss`, `.swift`, `.kt`, `.kts`, `.dart`, `.xml`). | Must execute in <50ms on typical project folders; invalid target path raises `E-v4-comprehensive-upgrade-001`; waiving a `floor` rule raises `E-v4-comprehensive-upgrade-002`. | `P0` |

## 2. Detailed Functional Requirements

| ID | Source Ref | Specification / Rule | Boundary & Error Constraints | Priority |
|---|---|---|---|---|
| `FR-v4-comprehensive-upgrade-002` | `GOAL.md` | Implement Treatment, Project Chart, Visit Tracking & 4 Brand-Preserving Style Systems (`harness/treatment_engine.js` + 14 reference files under `references/anti-slop/`): 5-axis diagnostic rubric (`task_path`, `truthfulness`, `platform_fit`, `visual_craft`, `motion_states`), Heavy/Light/Healthy triage, 5-line Direction lock, `.vibe-design/chart.md` persistence, `.vibe-design/visits/` before/after follow-up comparison, and 4 styles (`material_you`, `ios_native`, `monochrome`, `editorial`). | Unknown style name returns full style table and raises `E-v4-comprehensive-upgrade-003`; missing prior visit returns clear `E-v4-comprehensive-upgrade-004`. | `P0` |
| `FR-v4-comprehensive-upgrade-003` | `GOAL.md` | Upgrade `harness/design_commands.js` to 24 design commands (preserving all 12 v3.2.0 commands and adding `colorize`, `shape`, `layout`, `typeset`, `onboard`, `optimize`, `init`, `document`, `extract`, `visualize`, `review`, `treat`, `style`, `scan`, `chart`, `follow-up`), 4 Surface Modes (`persuade`, `experience`, `operate`, `read`), Pre-Emit 6-Axis Critique gate (`evaluatePreEmitCritique()`), and 9 Taste House Rules + Business Kind classifier. | Unknown command raises `E-v4-comprehensive-upgrade-005`; any Pre-Emit axis < 3 marks gate `passed: false`. | `P0` |
| `FR-v4-comprehensive-upgrade-004` | `GOAL.md` | Add 4 Landing Archetypes (`blueprint`, `dark_glow`, `smb_saas`, `landing_lead`) with cleanroom references (`references/landing/`), `recommendLandingArchetype()`, `generateSiteArchitectureMD()`, AMOLED true-black theme preset, and zero-slop React/HTML scaffolds free of content-layer `backdrop-blur` and `transition: all`. | Every scaffolded landing/dashboard/thesis HTML must pass `lintUI()` with 0 errors. | `P0` |
| `FR-v4-comprehensive-upgrade-005` | `GOAL.md` | Upgrade `harness/design_extractor.js` (Tailwind `.cjs`/`.mjs`/`.cts`/`.mts` + native mobile tokens + `preserveExisting` guard + Heritage material spec + AMOLED DTCG preset), `scripts/verify-interactive.mjs` (directory scan across `.tsx`/`.jsx`/`.vue`/`.svelte`/`.css`, root overflow-clip lift, `--require-browser`, Alignment Lens, WCAG 2.2 + Vietnamese diacritics line-height), and fix `scripts/lint-skill.mjs` to audit `references/app-ui-ux` against `package.json`. | `--require-browser` with unavailable Playwright/Chromium must fail with `E-v4-comprehensive-upgrade-006`, never silently pass. | `P0` |
| `FR-v4-comprehensive-upgrade-006` | `GOAL.md` | Expose all v4.0.0 capabilities through `index.js`, `bin/cli.js`, and `bin/mcp-server.js` (27 MCP tools), update `SKILL.md`, `README.md`, and `package.json` (`4.0.0`), and enforce automated zero-leak cleanroom test suite. | Zero third-party repo/author brand leaks; leak detection fails CI with `E-v4-comprehensive-upgrade-007`. | `P0` |

## 3. Business Rules & Deterministic Algorithms

| ID | Source Ref | Business Rule | Verification Condition | Priority |
|---|---|---|---|---|
| `BR-v4-comprehensive-upgrade-001` | `FR-v4-comprehensive-upgrade-001` | **Floor vs. Reflex Waiver Law:** Rules tagged `tier: "floor"` are non-waivable; `.vibe-design/waivers.json` or inline `vibe-disable` may only waive `reflex` or `advisory` rules with a reason >= 12 characters. More than 5 active waivers triggers a `too-many-waivers` warning. | Verified by unit test rejecting floor waiver and accepting valid reflex waiver (`US-v4-comprehensive-upgrade-001`). | `P0` |
| `BR-v4-comprehensive-upgrade-002` | `FR-v4-comprehensive-upgrade-001` | **Zero-Noise Lexical Accuracy:** Copy, em-dash, and click detectors must ignore CSS custom properties (`--var`), HTML/JS/CSS comments, error constructors (`throw new Error(...)`), and Angular `[routerLink]` anchors. | Verified by unit tests with CSS custom properties (`--space-1`), comments, and Kotlin/JS throw statements producing 0 false positives (`US-v4-comprehensive-upgrade-001`). | `P0` |
| `BR-v4-comprehensive-upgrade-003` | `FR-v4-comprehensive-upgrade-002` | **Brand Preservation & Honest Triage:** Style application (`material_you`, `ios_native`, `monochrome`, `editorial`) never replaces the user brand color or display font unless explicitly overridden; healthy screens with all 5 axes >= 4 and 0 floor findings return `triage: "healthy"` and forbid gratuitous redesign. | Verified by `diagnoseUIProject()` and `applyStyleDirection()` unit tests (`US-v4-comprehensive-upgrade-001`). | `P0` |
| `BR-v4-comprehensive-upgrade-004` | `FR-v4-comprehensive-upgrade-006` | **Cleanroom Zero-Leak Public Hygiene:** Zero occurrences of external third-party skill repository names, author handles, or proprietary tool names may appear anywhere in tracked source, scripts, docs, or references. | Verified by automated repository-wide cleanroom scan in `tests/test.js` (`US-v4-comprehensive-upgrade-001`). | `P0` |

## 4. Non-Functional Requirements

| ID | Source Ref | Requirement | Target / Constraint | Priority |
|---|---|---|---|---|
| `NFR-v4-comprehensive-upgrade-001` | `GOAL.md` | Pure Node.js ESM (>=18.x, tested on 22.x), zero new npm runtime dependencies beyond `@modelcontextprotocol/sdk`, zero Python dependencies, deterministic execution (<100ms for full test suite excluding browser launch). | SC-1..SC-6 N/A (local stateless CLI/MCP library with zero backend database; local markdown chart/visit files <50KB). | `P0` |
| `NFR-v4-comprehensive-upgrade-002` | `GOAL.md` | 100% backward compatibility with all v3.2.0 ESM named/default exports, CLI subcommands, and 20 existing MCP tool contracts. | All 8 baseline v3.2.0 test suites pass alongside new v4.0.0 suites (14 suites total). | `P0` |

## 5. Error Code Matrix

| ID | Trigger | Output / Behavior | Severity |
|---|---|---|---|
| `E-v4-comprehensive-upgrade-001` | Non-existent target file or directory passed to `scanProjectUI` / `extractDesignSystemFromRepo` | Throws structured error with resolved path and exits CLI code 1 | `Blocking` |
| `E-v4-comprehensive-upgrade-002` | Attempt to waive a `floor` tier rule in `.vibe-design/waivers.json` or inline `vibe-disable` | Rejects waiver, keeps violation active, and appends explicit `rejectedWaivers` entry | `Blocking` |
| `E-v4-comprehensive-upgrade-003` | Unknown style name passed to `getStyleSystem` / CLI `style` | Returns available 4-style table and throws descriptive error | `Major` |
| `E-v4-comprehensive-upgrade-004` | `follow-up` invoked when fewer than 2 visit files exist in `.vibe-design/visits/` | Returns structured `{ compared: false, reason }` guidance without crashing | `Info` |
| `E-v4-comprehensive-upgrade-005` | Unknown design command name passed to `getDesignCommand` | Throws error listing all 24 valid command names | `Major` |
| `E-v4-comprehensive-upgrade-006` | `verify-interactive --require-browser` invoked without available Playwright/Chromium | Fails explicitly with non-zero exit code; never silently passes as static mode | `Blocking` |
| `E-v4-comprehensive-upgrade-007` | Cleanroom zero-leak test detects forbidden third-party identifier | Fails automated test suite with exact file:line match | `Blocking` |

## 6. Assumptions, Dependencies & Resolved Decisions

- All technical architecture decisions are recorded in `docs/decisions/2026-12-02-v4-comprehensive-upgrade.md`.
- Zero blocking open questions remain.
