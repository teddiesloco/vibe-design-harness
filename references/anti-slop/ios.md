# Native iOS Craft Guide (SwiftUI & UIKit)

An iOS app should feel native to iPhone and iPad from the first swipe, never like a wrapped web page.

## 1. Platform Floor Rules
- **Dynamic Type Scaling (`fixed-text-size`):** Use semantic styles (`.largeTitle`, `.headline`, `.body`, `.subheadline`, `.footnote`) or `@ScaledMetric`. Never cap Dynamic Type below accessibility ranges or hardcode rigid containers that clip enlarged text.
- **Native Navigation & Back Swipe (`back-gesture-broken`):** Keep `NavigationStack` / `UINavigationController` interactive edge-swipe back enabled. Avoid `.navigationBarBackButtonHidden(true)` with hand-rolled back buttons that break swipe gestures.
- **Virtualized Lists (`unvirtualized-list`):** Use `List` or `LazyVStack` / `LazyHStack` (or `UICollectionView` / `UITableView`), never `ForEach` over unbounded datasets inside a plain `ScrollView` + `VStack`.
- **Safe Area Respect (`safe-area-off`):** Keep `.ignoresSafeArea()` strictly on full-bleed backgrounds/maps — never let interactive controls or text collide with the Dynamic Island, status bar, or home indicator.

## 2. Native iOS Patterns & Ergonomics
- Use `TabView` (3-5 top-level destinations) instead of hamburger drawer menus.
- Prefer `.sheet` with detents (`.medium`, `.large`) or pushed detail views over centered web-style modal boxes.
- Use SF Symbols paired with system semantic colors (`Color(.systemBackground)`, `Color(.secondarySystemGroupedBackground)`, `Color(.label)`).
- Keep Functional Glass (`.regularMaterial` / `.ultraThinMaterial`) strictly on toolbars, floating bars, and sheets; keep grouped content cells 100% opaque.
- Maintain >= 44x44pt hit targets and support Dark Mode + Reduce Transparency + Reduce Motion natively.
