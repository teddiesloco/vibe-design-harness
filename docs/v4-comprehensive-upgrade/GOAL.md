# GOAL — VibeDesign-Harness v4.0.0 Comprehensive Upgrade

## Objective
Upgrade `vibe-design-harness` from `v3.2.0` to `v4.0.0` as an industrial-grade, 100% pure-JavaScript, cleanroom UI/UX engineering harness covering Web Apps, Dashboards, Landing Pages, Scrollytelling, and Native Mobile Apps (iOS SwiftUI/UIKit, Android Jetpack Compose/XML, Flutter, React Native).

## Concrete Deliverables
1. **105+ Tiered Deterministic Offline Gates + Multi-Stack Lexical Scanner** (`harness/ui_linter.js`, `harness/multistack_detector.js`): comment/CSS-var/error-constructor aware scanner across Web & Native Mobile stacks; Floor vs. Reflex vs. Advisory tiers; `.vibe-design/waivers.json` support rejecting Floor waivers; fixed `em-dash-overuse` false positive.
2. **Treatment, Project Chart, Visit Follow-Up & 4 Style Systems** (`harness/treatment_engine.js`, `references/anti-slop/`): 5-axis diagnostic scoring, Heavy/Light/Healthy triage, 5-line Direction lock, `.vibe-design/chart.md`, `.vibe-design/visits/` comparison, and 4 brand-preserving styles (`material_you`, `ios_native`, `monochrome`, `editorial`).
3. **24 Unified Design Commands + 4 Surface Modes + Pre-Emit Critique + 9 House Rules** (`harness/design_commands.js`).
4. **4 Landing Archetypes (`blueprint`, `dark_glow`, `smb_saas`, `landing_lead`) + `SITE.md` Generator** (`harness/landing_assembler.js`, `harness/ags_design_engine.js`, `references/landing/`).
5. **Upgraded Reverse Extractor, DTCG Compiler, Interactive Truth Verifier & Reference Linter** (`harness/design_extractor.js`, `scripts/verify-interactive.mjs`, `scripts/lint-skill.mjs`).
6. **Updated CLI, 27-Tool MCP Server, SKILL.md, README.md, and Automated Zero-Leak Cleanroom & Playwright Verification Suites** (`bin/cli.js`, `bin/mcp-server.js`, `index.js`, `tests/test.js`).

## Non-Goals
- No image/video generation modules (strict 1-repo-1-task pure UI/UX boundary).
- No Python runtime dependencies or third-party brand strings.
- No breaking changes to existing v3.2.0 exported JS functions, CLI commands, or MCP tool names.
