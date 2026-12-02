# Style System: iOS Native (`ios_native`)

## Purpose & Fit
Built for iPhone and iPad interfaces adhering to Apple Human Interface Guidelines: calm semantic surfaces, fluid edge gestures, SF Pro / Dynamic Type, and restrained single-tint emphasis.

## Token Grammar
- **Color Roles:** Semantic system surfaces (`systemBackground`, `secondarySystemGroupedBackground`, `tertiarySystemFill`) paired with one brand accent tint for interactive actions.
- **Typography:** Semantic Dynamic Type styles (`.largeTitle`, `.title2`, `.headline`, `.body`, `.subheadline`, `.footnote`); tabular numerals for metrics and currency.
- **Icons & Materials:** SF Symbols aligned to text weight; `.regularMaterial` / `.ultraThinMaterial` reserved strictly for Functional Chrome (tab bars, sticky toolbars, modal sheets) while grouped lists and content cards stay 100% opaque.
- **Navigation:** Native `TabView` (<=5 tabs), collapsing large titles, `.sheet` detents for secondary flows, and uninterrupted interactive swipe-back gestures.

## Guardrails
- Never wrap grouped content cells in decorative double borders or neon drop shadows.
- Preserve Dynamic Type scaling and `@media (prefers-reduced-transparency: reduce)` opaque fallbacks.
