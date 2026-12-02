---
type: ascii-screen
feature: "v4-comprehensive-upgrade"
screen_id: "SCR-v4-comprehensive-upgrade-001"
status: approved
version: 4.0.0
owner: "@ags-ba"
updated: 2026-12-02
links:
  - "./_index.md"
  - "../html-design/prototype.html"
changelog:
  - "2026-12-02 | v4.0.0 | Wireframe for Thesis Preview & Multi-Stack Diagnostic Specimen with all 4 states and breakpoints"
---

# SCR-v4-comprehensive-upgrade-001 — Visual Thesis & Diagnostic Specimen

## 1. Responsive Breakpoints (1280px · 768px · 390px)

### Desktop (1280px / 1440px)
```
+----------------------------------------------------------------------------------+
| [Sticky Functional Glass Header]                                                 |
| VibeDesign v4.0 Specimen    [Populated|Loading|Empty|Error] [Opaque] [AMOLED]    |
+----------------------------------------------------------------------------------+
| [Opaque Content Section: Validated Interaction & Visual Thesis + Surface Mode]   |
| Mode: OPERATE | Triage: HEALTHY | Floor: 0 | Reflex Waived: 0 | Advisory: 0      |
+----------------------------------------+-----------------------------------------+
| 1. Motion Physics & Cubic-Bezier Plot  | 2. Dual-Polarity & AMOLED WCAG Swatches |
|  [200x200 SVG Curve]  Duration: 320ms  |  [Light Card 19.6:1] [Dark Card 17.4:1] |
|  [Replay Motion] [=====o===========]   |  [AMOLED True Black #000000 21.0:1]     |
+----------------------------------------+-----------------------------------------+
| 3. Five-State Interactive Control Matrix (5 columns)                             |
|  [Default]   [Hover]   [Focus-Visible]   [Active/Pressed]   [Disabled]           |
+----------------------------------------------------------------------------------+
```

### Tablet (768px)
```
+-------------------------------------------------------------+
| VibeDesign v4.0 Specimen   [States] [Opaque] [AMOLED]       |
+-------------------------------------------------------------+
| Mode: OPERATE | Triage: HEALTHY | Floor: 0                  |
+-------------------------------------------------------------+
| 1. Motion Physics & Curve (full width)                      |
+-------------------------------------------------------------+
| 2. Light / Dark / AMOLED Swatches (2-column grid)           |
+-------------------------------------------------------------+
| 3. 5-State Control Matrix (3-col wrap)                      |
+-------------------------------------------------------------+
```

### Mobile (390px)
```
+-------------------------------------+
| VibeDesign v4.0 Specimen            |
| [States] [Opaque] [AMOLED]          |
+-------------------------------------+
| Mode: OPERATE | Floor: 0            |
+-------------------------------------+
| 1. Motion Curve + Replay            |
+-------------------------------------+
| 2. Light / Dark / AMOLED Swatches   |
+-------------------------------------+
| 3. 5-State Control Matrix (2-col)   |
+-------------------------------------+
```

## 2. UI States Matrix (Populated · Loading · Empty · Error)

- **Populated:** Renders live 5-axis diagnostic summary, 105+ gate totals, SVG Bezier curve, WCAG swatches, and 5-state button matrix.
- **Loading:** Renders structured skeleton placeholders matching exact card dimensions to prevent CLS layout jump.
- **Empty:** Renders actionable onboarding prompt guiding user to run `npx vibe-design-harness scan .` or `chart --write` without pretending a failed load is empty.
- **Error:** Renders explicit error banner (`E-v4-comprehensive-upgrade-001`..`E-v4-comprehensive-upgrade-007`) with actionable recovery command, never generic "Oops" wording.

## 3. Component Inventory

| # | Thành phần | Kiểu | Hành vi & Liên kết |
|---|---|---|---|
| 1 | `specimen-header` | Sticky Functional Glass Bar | Displays title, Surface Mode badge, and toggle controls (`backdrop-filter` turns opaque under reduced-transparency). |
| 2 | `state-switcher` | Segmented Button Group | Switches live preview between `Populated`, `Loading`, `Empty`, and `Error` states. |
| 3 | `toggle-opaque` | Toggle Button (`aria-pressed`) | Simulates `@media (prefers-reduced-transparency: reduce)` opaque fallback. |
| 4 | `toggle-amoled` | Toggle Button (`aria-pressed`) | Switches canvas to `#000000` AMOLED true-black polarity tokens. |
| 5 | `diagnostic-grid` | Opaque Content Cards | Displays 105+ gate findings, 5-axis scores, and 4 style systems (`0` backdrop-blur on Content Layer). |
