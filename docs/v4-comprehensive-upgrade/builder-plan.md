# Builder plan — v4-comprehensive-upgrade

BA audit: PASS

## Phase 1 — Architecture & Plan Lock

Agents: planner, ags-advisor, advisor
Skills: ags-plan, ags-advise, ags-fable-thinking, ags-vibe, ags-context-engineering

- [ ] Lock scope from docs/v4-comprehensive-upgrade/srs/spec.md: 4 BR, 7 error codes
- [ ] Confirm 1 screen(s), 8 endpoint(s), 1 user story file(s) before coding

## Phase 2 — Frontend UX/UI

Agents: ui-ux-designer
Skills: ags-frontend-design, vibe-design-harness, ags-ui-styling, ags-frontend-development, ags-page-builder, ags-react-best-practices, ags-tanstack, ags-preview

- [ ] Build screen main (docs/v4-comprehensive-upgrade/ascii-screen/main.md) with Loading/Empty/Error/Populated states

## Phase 3 — Backend API & DB

Agents: fullstack-developer
Skills: ags-backend-development, ags-databases, ags-mcp-builder, ags-devops, ags-deploy, ags-security

- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-001` `POST /api/v4/mcp/scan_multistack_ui` (MCP `scan_multistack_ui` / CLI `scan`) `vibe_scan.findings`, `vibe_waivers.entries` (`.vibe-design/waivers.json`) `FR-v4-comprehensive-upgrade-001` `E-v4-comprehensive-upgrade-001`, `E-v4-comprehensive-upgrade-002`
- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-002` `POST /api/v4/mcp/diagnose_and_triage_ui` (MCP `diagnose_and_triage_ui` / CLI `review`, `treat`, `follow-up`) `vibe_visits.scores`, `vibe_visits.triage` (`.vibe-design/visits/*.md`) `FR-v4-comprehensive-upgrade-002` `E-v4-comprehensive-upgrade-001`, `E-v4-comprehensive-upgrade-004`
- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-003` `GET /api/v4/mcp/get_style_system` (MCP `get_style_system` / CLI `style`) `vibe_styles.tokens`, `vibe_chart.brand_keep` (`.vibe-design/chart.md`) `FR-v4-comprehensive-upgrade-002` `E-v4-comprehensive-upgrade-003`
- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-004` `POST /api/v4/mcp/manage_project_chart` (MCP `manage_project_chart` / CLI `chart`) `vibe_chart.platforms`, `vibe_chart.accepted_waivers` (`.vibe-design/chart.md`) `FR-v4-comprehensive-upgrade-002` `E-v4-comprehensive-upgrade-001`
- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-005` `POST /api/v4/mcp/evaluate_pre_emit_critique` (MCP `evaluate_pre_emit_critique` / CLI `pre-emit`, `command`) `vibe_commands.playbooks`, `vibe_critique.axes` `FR-v4-comprehensive-upgrade-003` `E-v4-comprehensive-upgrade-005`
- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-006` `POST /api/v4/mcp/recommend_landing_archetype` (MCP `recommend_landing_archetype` / CLI `landing-archetype`) `vibe_landing.archetypes`, `vibe_site.routes` (`SITE.md`) `FR-v4-comprehensive-upgrade-004` `E-v4-comprehensive-upgrade-001`
- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-007` `GET /api/v4/mcp/get_antislop_reference` (MCP `get_antislop_reference` / CLI `anti-slop-ref`, `landing-ref`) `vibe_references.catalog` (`references/anti-slop/*`, `references/landing/*`) `FR-v4-comprehensive-upgrade-002`, `FR-v4-comprehensive-upgrade-004` `E-v4-comprehensive-upgrade-001`
- [ ] Implement endpoint: `AMP-v4-comprehensive-upgrade-008` `POST /api/v4/cli/verify-interactive` (CLI `verify-interactive`, `npm run lint-refs`) `vibe_verify.alignment_lens`, `vibe_verify.overflow_lift` `FR-v4-comprehensive-upgrade-005`, `FR-v4-comprehensive-upgrade-006` `E-v4-comprehensive-upgrade-006`, `E-v4-comprehensive-upgrade-007`
- [ ] Enforce business rules: BR-v4-comprehensive-upgrade-001, BR-v4-comprehensive-upgrade-002, BR-v4-comprehensive-upgrade-003, BR-v4-comprehensive-upgrade-004
- [ ] Return error codes: E-v4-comprehensive-upgrade-001, E-v4-comprehensive-upgrade-002, E-v4-comprehensive-upgrade-003, E-v4-comprehensive-upgrade-004, E-v4-comprehensive-upgrade-005, E-v4-comprehensive-upgrade-006, E-v4-comprehensive-upgrade-007

## Phase 4 — BDD Verification & Review

Agents: tester, code-reviewer, code-simplifier
Skills: ags-test, ags-web-testing, ags-agent-browser, ags-code-review, ags-review-pr, ags-skill-creator, ags-ship

- [ ] Automate docs/v4-comprehensive-upgrade/userstories/us-001.md: 5 Given/When/Then scenario(s) via E2E
- [ ] Review diff against srs/spec.md, api-map.md and the prototype before merge

## Generated from

- docs/v4-comprehensive-upgrade/GOAL.md
- docs/v4-comprehensive-upgrade/api/api-map.md
- docs/v4-comprehensive-upgrade/ascii-screen/_index.md
- docs/v4-comprehensive-upgrade/ascii-screen/main.md
- docs/v4-comprehensive-upgrade/html-design/prototype.html
- docs/v4-comprehensive-upgrade/srs/spec.md
- docs/v4-comprehensive-upgrade/srs/user-flow.md
- docs/v4-comprehensive-upgrade/userstories/us-001.md
