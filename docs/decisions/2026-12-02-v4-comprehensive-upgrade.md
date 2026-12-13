# ADR-2026-12-02: VibeDesign-Harness v4.0.0 Comprehensive Cleanroom Upgrade

## Context
VibeDesign-Harness v3.2.0 covers 40+ regex linter gates, 10 Web Dashboard Faces, 9 Mobile App Faces, 60fps Scroll Choreography, Reverse DESIGN.md extraction, W3C DTCG tokens, and 12 post-processing commands. However:
1. Static detection is limited to ~40 web regex rules and lacks lexical awareness for native mobile stacks (SwiftUI, UIKit, Jetpack Compose, Android XML, Flutter, React Native) and modern web frameworks (Vue, Svelte, Astro, Angular).
2. A real false-positive bug exists in `em-dash-overuse` counting `--` in CSS custom properties and HTML comments.
3. No standing project context chart (`.vibe-design/chart.md`), visit score tracking (`.vibe-design/visits/`), tiered Floor/Reflex waivers, or ordered Heavy/Light/Healthy treatment workflow exists.
4. Command vocabulary has 12 commands (missing `colorize`, `shape`, `layout`, `typeset`, `onboard`, `optimize`, `review`, `treat`, `style`, `scan`, `chart`, `follow-up`) and lacks 4 Surface Modes (`persuade`, `experience`, `operate`, `read`).
5. Landing page architecture lacks explicit archetypes (`blueprint`, `dark_glow`, `smb_saas`, `landing_lead`) and `SITE.md` generation.
6. `scripts/lint-skill.mjs` points to an outdated path (`skills/ui-ux`) instead of `references/app-ui-ux`.

## Decision
Upgrade to **v4.0.0** as a single-purpose, 100% pure-JS, zero-leak cleanroom UI/UX engineering harness:
- Expand deterministic zero-token offline gates from 40 to **105+ tiered gates** (`floor` / `reflex` / `advisory`) across 14 scopes + multi-stack lexical scanner (`harness/multistack_detector.js`).
- Add full remediation, chart, visit follow-up, and 4 cross-platform style systems (`harness/treatment_engine.js` + `references/anti-slop/`).
- Upgrade design commands to **24 commands + 4 Surface Modes + Pre-Emit 6-Axis Critique + 9 Taste House Rules**.
- Add **4 Landing Archetypes + `SITE.md` generator** (`references/landing/`).
- Harden Reverse Extractor, DTCG compiler (AMOLED + Heritage material), `scripts/verify-interactive.mjs` (directory scan, root overflow-clip lift, `--require-browser`, Alignment Lens, WCAG 2.2), and fix `scripts/lint-skill.mjs`.
- Expand CLI and MCP server from 20 to **27 tools** while maintaining 100% backward compatibility with all v3.2.0 exports and CLI flags.

## Why
Delivers the most comprehensive single-purpose UI/UX harness covering Web + Native Mobile + Dashboards + Scrollytelling + Landing Pages with sub-5ms offline verification and zero third-party branding leaks.

## Rollback
Feature branch `feat/v4-comprehensive-upgrade` is isolated; reverting the single merge commit restores v3.2.0 cleanly.
