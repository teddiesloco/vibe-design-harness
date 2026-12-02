# Brand-Preserving Style Systems (`material_you`, `ios_native`, `monochrome`, `editorial`)

A style system sets the structural token grammar and component proportions around an existing brand. It never erases the product's brand color, logo, or real domain content.

| Style | Aliases | Target Platforms | Reference |
|---|---|---|---|
| `material_you` | `material-you`, `m3`, `material` | Android, Flutter, RN, Web | `styles/material-you.md` |
| `ios_native` | `ios-native`, `ios`, `hig`, `cupertino` | iOS, RN, Flutter | `styles/ios-native.md` |
| `monochrome` | `mono`, `black-and-white` | Web, iOS, Android, Flutter, RN | `styles/monochrome.md` |
| `editorial` | `serif`, `magazine`, `reading` | Web, iOS, Android, Flutter | `styles/editorial.md` |

## Brand Preservation Law
1. Keep the user's brand primary color as the style seed or single purposeful accent.
2. Keep the user's logo mark and established display typeface.
3. If the brand color fails WCAG 4.5:1 contrast on a surface role, preserve its hue and adjust lightness for that role only.
4. Never apply an iOS style onto an Android-only app (or Material 3 onto an iOS-only app) unless the user explicitly asks.
5. Always apply edits in source-first order: **Tokens -> Shared Components -> Scoped Screens**, then record the style in `.vibe-design/chart.md`.
