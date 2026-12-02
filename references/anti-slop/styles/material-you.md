# Style System: Material You (`material_you`)

## Purpose & Fit
Built for Android and cross-platform mobile apps following Material 3 tonal hierarchy, adaptive corner radii, and native M3 ergonomics.

## Token Grammar
- **Color Roles:** Seed the M3 tonal palette directly from the brand primary hex. Use 5 tonal surface containers (`surfaceContainerLowest` through `surfaceContainerHighest`) to communicate depth instead of heavy drop shadows.
- **Typography:** M3 scale (`displayLarge`, `headlineMedium`, `titleMedium`, `bodyLarge`, `labelLarge`) expressed in `.sp` (Compose) or responsive rem (Web). Never disable font scaling.
- **Shapes:** `4dp` chips/small controls, `12dp` buttons/inputs, `16dp` cards, `28dp` bottom sheets & dialogs.
- **Navigation:** M3 `NavigationBar` with pill active indicator (3-5 top destinations on phone; `NavigationRail` on >=600dp tablets).

## Guardrails
- Replace default starter `Colors.deepPurple` with the real brand seed.
- Honor edge-to-edge `WindowInsets.safeDrawing` and `Modifier.imePadding()`.
- Maintain >= 48x48dp touch targets on all interactive items.
