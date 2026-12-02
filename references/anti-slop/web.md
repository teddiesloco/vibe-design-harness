# Web Apps & Websites Craft Guide

A great web interface honors the browser platform instead of fighting it.

## 1. Non-Negotiable Web Floor
- **Real Interactive Semantics (`clickable-div`):** Use `<button type="button">` for actions and `<a href>` (or framework router links like Angular `[routerLink]`) for navigation. Never attach click handlers to bare `<div>`/`<span>` without keyboard handling and semantic roles.
- **Visible Keyboard Focus (`focus-removed`):** Never remove `:focus-visible` outlines unless replaced by an equally high-contrast ring (`>= 3:1`).
- **Pinch-to-Zoom Preserved (`zoom-disabled`):** Never set `user-scalable=no` or `maximum-scale=1` in `<meta name="viewport">`.
- **Viewport Height Safety (`viewport-h-screen-ios-trap`):** Use `min-h-dvh` / `h-dvh` instead of `min-h-screen` / `100vh` so mobile browser bars do not clip bottom CTAs.
- **Accessible Forms (`placeholder-label`, `missing-inputmode-numeric`, `login-form-missing-autocomplete`):** Pair every input with a visible `<label>`, declare `inputmode="numeric"` / `type="tel"` on numeric/phone fields, and include `autocomplete` on authentication inputs (WCAG 2.2 3.3.8).
- **2-Layer Material Discipline (`liquid-glass-on-content-card`):** Functional chrome (sticky header, command palette, dialog) may use frosted glass with `@media (prefers-reduced-transparency: reduce)` fallback; Content Layer (`<main>`, `<section>`, `<article>`, `<table>`) stays 100% opaque.

## 2. Web Anti-Slop Checklist
- Equal left and right content margins; shared H2 left axis across sibling sections.
- No nested card wrappers; prefer hairline borders (`1px`), spacing, and subtle tonal steps.
- Avoid `text-justify` without `hyphens-auto`; cap body reading measure to `45-75ch`.
- Vietnamese & Southeast Asian typography: maintain `>= 1.5` body line-height and `>= 1.25` heading line-height so stacked diacritics never clip.
- Verify real rendered DOM at `390px`, `768px`, `1280px`, and `1440px` using `scripts/probe.mjs` and `scripts/verify-interactive.mjs`.
