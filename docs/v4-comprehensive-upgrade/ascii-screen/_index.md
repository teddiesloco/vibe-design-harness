---
type: ascii-screen-index
feature: "v4-comprehensive-upgrade"
status: approved
version: 4.0.0
owner: "@ags-ba"
updated: 2026-12-02
links:
  - "../srs/spec.md"
  - "./main.md"
  - "../html-design/prototype.html"
changelog:
  - "2026-12-02 | v4.0.0 | Screen and specimen index for VibeDesign-Harness v4.0.0"
---

# Screen & Interactive Specimen Index — VibeDesign-Harness v4.0.0

| Screen ID | Linked Requirement | Surface Description | Verification |
|---|---|---|---|
| `SCR-v4-comprehensive-upgrade-001` | `FR-v4-comprehensive-upgrade-001`, `FR-v4-comprehensive-upgrade-002`, `FR-v4-comprehensive-upgrade-005` | Interactive Visual & Motion Thesis Preview Specimen + Diagnostic Report Surface (1440px Desktop & 390px Mobile; Light/Dark/AMOLED swatches, SVG Bezier Curve, 5-State Control Matrix, 2-Layer Material Toggle, 5-Axis Rubric Readout). | Verified via `lintUI()`, `verify-interactive.mjs` (Playwright live DOM + Alignment Lens), and `probe.mjs --widths 390,1280`; error paths map to `E-v4-comprehensive-upgrade-001`..`E-v4-comprehensive-upgrade-006`. |
