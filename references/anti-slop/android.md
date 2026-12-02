# Native Android Craft Guide (Jetpack Compose & XML)

An Android app should respect Material 3 ergonomics, edge-to-edge insets, predictive back navigation, and user font scaling.

## 1. Platform Floor Rules
- **Scalable Font Units (`android-compose-dp-font`, `fixed-text-size`):** Always use `.sp` for text sizes in Compose and Android XML — never `.dp` or fixed scaling overrides that ignore system accessibility font size.
- **Virtualized Lists (`unvirtualized-list`):** Use `LazyColumn` / `LazyRow` / `RecyclerView`, never `Column(Modifier.verticalScroll(...))` iterating unbounded lists.
- **Predictive Back & System Navigation (`back-gesture-broken`):** Preserve native system back gestures and avoid swallowing `BackHandler` silently without confirmation or state dismissal.
- **Edge-to-Edge Insets & Keyboard (`safe-area-off`, `keyboard-cover-risk`):** Apply `WindowInsets.safeDrawing` / `Modifier.imePadding()` / `adjustResize` so the status bar, gesture bar, and soft keyboard never cover buttons or inputs.

## 2. Native Android Patterns
- Use Material 3 `NavigationBar` (3-5 destinations) on phones and `NavigationRail` on tablets/foldables instead of hamburger drawers (`drawer-nav-mobile`).
- Use tonal surface elevation (`surfaceContainerLowest` -> `surfaceContainerHighest`) rather than muddy drop shadows or raw purple defaults.
- Keep touch targets >= 48x48dp and honor Material 3 dynamic/tonal color roles derived from the product brand color.
