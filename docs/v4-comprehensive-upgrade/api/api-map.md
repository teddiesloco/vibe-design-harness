---
type: api-map
feature: "v4-comprehensive-upgrade"
status: approved
version: 4.0.0
owner: "@ags-ba"
updated: 2026-12-02
links:
  - "../srs/spec.md"
  - "../userstories/us-001.md"
changelog:
  - "2026-12-02 | v4.0.0 | Complete CLI, ESM API, and MCP Tool Contract Map"
---

# API, CLI & MCP Tool Contract Map — VibeDesign-Harness v4.0.0

## 1. Local MCP & HTTP/CLI Invocation Contract Mapping

| Contract ID | Method & Endpoint / MCP Tool | Backing Artifact / State Mapping | Linked FR | Error Codes |
|---|---|---|---|---|
| `AMP-v4-comprehensive-upgrade-001` | `POST /api/v4/mcp/scan_multistack_ui` (MCP `scan_multistack_ui` / CLI `scan`) | `vibe_scan.findings`, `vibe_waivers.entries` (`.vibe-design/waivers.json`) | `FR-v4-comprehensive-upgrade-001` | `E-v4-comprehensive-upgrade-001`, `E-v4-comprehensive-upgrade-002` |
| `AMP-v4-comprehensive-upgrade-002` | `POST /api/v4/mcp/diagnose_and_triage_ui` (MCP `diagnose_and_triage_ui` / CLI `review`, `treat`, `follow-up`) | `vibe_visits.scores`, `vibe_visits.triage` (`.vibe-design/visits/*.md`) | `FR-v4-comprehensive-upgrade-002` | `E-v4-comprehensive-upgrade-001`, `E-v4-comprehensive-upgrade-004` |
| `AMP-v4-comprehensive-upgrade-003` | `GET /api/v4/mcp/get_style_system` (MCP `get_style_system` / CLI `style`) | `vibe_styles.tokens`, `vibe_chart.brand_keep` (`.vibe-design/chart.md`) | `FR-v4-comprehensive-upgrade-002` | `E-v4-comprehensive-upgrade-003` |
| `AMP-v4-comprehensive-upgrade-004` | `POST /api/v4/mcp/manage_project_chart` (MCP `manage_project_chart` / CLI `chart`) | `vibe_chart.platforms`, `vibe_chart.accepted_waivers` (`.vibe-design/chart.md`) | `FR-v4-comprehensive-upgrade-002` | `E-v4-comprehensive-upgrade-001` |
| `AMP-v4-comprehensive-upgrade-005` | `POST /api/v4/mcp/evaluate_pre_emit_critique` (MCP `evaluate_pre_emit_critique` / CLI `pre-emit`, `command`) | `vibe_commands.playbooks`, `vibe_critique.axes` | `FR-v4-comprehensive-upgrade-003` | `E-v4-comprehensive-upgrade-005` |
| `AMP-v4-comprehensive-upgrade-006` | `POST /api/v4/mcp/recommend_landing_archetype` (MCP `recommend_landing_archetype` / CLI `landing-archetype`) | `vibe_landing.archetypes`, `vibe_site.routes` (`SITE.md`) | `FR-v4-comprehensive-upgrade-004` | `E-v4-comprehensive-upgrade-001` |
| `AMP-v4-comprehensive-upgrade-007` | `GET /api/v4/mcp/get_antislop_reference` (MCP `get_antislop_reference` / CLI `anti-slop-ref`, `landing-ref`) | `vibe_references.catalog` (`references/anti-slop/*`, `references/landing/*`) | `FR-v4-comprehensive-upgrade-002`, `FR-v4-comprehensive-upgrade-004` | `E-v4-comprehensive-upgrade-001` |
| `AMP-v4-comprehensive-upgrade-008` | `POST /api/v4/cli/verify-interactive` (CLI `verify-interactive`, `npm run lint-refs`) | `vibe_verify.alignment_lens`, `vibe_verify.overflow_lift` | `FR-v4-comprehensive-upgrade-005`, `FR-v4-comprehensive-upgrade-006` | `E-v4-comprehensive-upgrade-006`, `E-v4-comprehensive-upgrade-007` |

## 2. Backward Compatibility Guarantee
All 20 existing v3.2.0 MCP tools and all existing ESM exports in `index.js` preserve exact parameter signatures and return schemas.
