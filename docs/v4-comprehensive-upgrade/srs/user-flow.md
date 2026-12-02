---
type: user-flow
feature: "v4-comprehensive-upgrade"
status: approved
version: 4.0.0
owner: "@ags-ba"
updated: 2026-12-02
links:
  - "./spec.md"
  - "../ascii-screen/_index.md"
changelog:
  - "2026-12-02 | v4.0.0 | Complete CLI, MCP, and Remediation user flows for VibeDesign-Harness v4.0.0"
---

# User Flows — VibeDesign-Harness v4.0.0

## 1. End-to-End Multi-Stack Audit, Triage, Treatment & Verification Flow

```mermaid
flowchart TD
    Start([Agent or Developer invokes CLI or MCP]) --> LoadChart[Step 1: Read .vibe-design/chart.md and waivers.json]
    LoadChart --> DetectStack[Step 2: Auto-detect stacks Web + iOS + Android + Flutter + RN]
    DetectStack --> Scan[Step 3: Run 105+ Tiered Gates via scanProjectUI / lintUI]
    Scan --> WaiverCheck{Waiver on Floor Rule?}
    WaiverCheck -->|Yes| RejectWaiver[Reject waiver E-v4-comprehensive-upgrade-002 and keep FAIL]
    WaiverCheck -->|No| Triage[Step 4: Compute 5-Axis Rubric and Heavy/Light/Healthy Triage]
    RejectWaiver --> Triage
    Triage -->|Healthy| HealthyOut[Report healthy + up to 3 optional refinements]
    Triage -->|Light| LightFix[Apply targeted fixes via fixUI / source edits]
    Triage -->|Heavy| Direction[Lock 5-Line Direction + optional Style System]
    Direction --> SourcePass[Execute source-first pass: Tokens -> Shared Components -> Screens]
    LightFix --> Verify[Step 5: Run verify-interactive + Alignment Lens + probe.mjs]
    SourcePass --> Verify
    Verify -->|Browser Required & Missing| BrowserFail[Fail explicitly E-v4-comprehensive-upgrade-006]
    Verify -->|Pass| RecordVisit[Step 6: Save report to .vibe-design/visits/ and compare follow-up]
    HealthyOut --> RecordVisit
    RecordVisit --> End([Done: Verified Studio-Grade UI])
    BrowserFail --> End
```

## 2. Landing & Architecture Selection Flow

| Step ID | Actor | Action | System Output / Error Ref |
|---|---|---|---|
| `FLW-v4-comprehensive-upgrade-001` | Coding Agent | Runs `landing-archetype` or `dashboard` / `mobile` / `scroll` with brief | Classifies Surface Mode (`persuade`/`experience`/`operate`/`read`), Business Kind, and recommends exact archetype/face + tokens |
| `FLW-v4-comprehensive-upgrade-002` | Coding Agent | Runs `pre-emit` 6-axis critique before emitting code | Blocks emission if any axis < 3; otherwise stamps passing critique |
| `FLW-v4-comprehensive-upgrade-003` | Coding Agent | Runs `extract-design` on brownfield repo | Scans web + native + Tailwind `.cjs/.mjs/.cts/.mts` files; preserves existing `DESIGN.md` when requested (`E-v4-comprehensive-upgrade-001` on invalid path) |
| `FLW-v4-comprehensive-upgrade-004` | CI / Verifier | Runs `npm test && npm run lint-refs` | Validates all 14 suites, 105+ rules, Playwright interactive truth, and cleanroom zero-leak gate (`E-v4-comprehensive-upgrade-007`) |
