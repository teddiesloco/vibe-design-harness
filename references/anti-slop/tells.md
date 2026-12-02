# Multi-Stack UI Anti-Slop Tells Catalog

Users do not abandon products over a subtle gradient. They leave over a slow list, a moved control, an unexpected modal interrupting a core flow, a layout that jumps during loading, or a screen that says "Oops! Something went wrong."

Audit in strict priority order: **User Friction -> Truthfulness -> Platform Fit -> Visual & Typographic Craft -> Motion & States**.

## 1. User Friction (Highest Priority)
- Frequently used controls moved, buried in settings, or replaced with an AI sparkle icon [`sparkle-icon`].
- Familiar platform gestures (iOS edge swipe back, Android back, browser Back button) hijacked or broken [`back-gesture-broken`].
- Promotional popups, cookie walls, or modals interrupting a task mid-flow.
- Destructive action buttons placed directly beside primary confirmations or wearing primary/positive fills (`solid-red-destructive-button`, `token-by-intent`).
- Touch targets under 44x44px or key actions clipped/unreached on narrow 360-390px viewports [`mobile-small-touch-target`].
- Active, selected, read, and disabled states hard to tell apart, especially in dark mode.

## 2. Truthfulness (Floor — Non-Waivable)
- Failed API/network loads disguised as empty states ("No orders yet" when the request failed) [`failed-load-as-empty-copy`].
- Invented round-number vanity stats ("10,000+ Happy Users") or synthetic social proof ("Trusted by 10,000+ teams", "10x faster") [`invented-stat`, `unverified-claim`].
- Fabricated heritage stamps ("ESTD. 2019", "SYSTEM // 2025") [`fabricated-estd-badge`, `fabricated-slash-year-label`].
- Generic foreign stock avatars paired next to Vietnamese or local customer names [`foreign-avatar-with-vn-name`].
- Generic "Oops! Something went wrong" copy instead of plain cause + retry control [`oops-error`].

## 3. Native Mobile Tells ("Website in a Phone")
- Hamburger drawer menu used where 3-5 bottom tabs belong [`drawer-nav-mobile`].
- Unvirtualized lists rendering `.map()` / `ForEach` directly inside a `ScrollView` or `Column` [`unvirtualized-list`].
- Disabled Dynamic Type / text scaling (`allowFontScaling={false}`, `TextScaler.noScaling`, `.dp` fonts in Compose) [`fixed-text-size`, `android-compose-dp-font`].
- Ignored Safe Area insets causing notch or home-indicator overlap [`safe-area-off`].
- Soft keyboard covering form fields (`resizeToAvoidBottomInset: false`, `adjustNothing`) [`keyboard-cover-risk`].
- Hover-only actions (`opacity-0 group-hover:opacity-100`) unreachable on touch screens [`hover-only-touch`].
- Marketing website footers or newsletter forms inside native mobile screens [`webview-in-phone-footer`].

## 4. Web Craft Tells ("App That Breaks the Web")
- Clickable `<div>`/`<span>` instead of `<button>`/`<a>` [`clickable-div`].
- Focus rings stripped (`outline-none`) with no `:focus-visible` ring [`focus-removed`].
- Pinch-to-zoom disabled (`user-scalable=no`, `maximum-scale=1`) [`zoom-disabled`].
- Missing `alt` attributes or broken/placeholder `<img>` tags [`img-no-alt`, `broken-image`].
- Placeholder-only form fields without persistent visible labels [`placeholder-label`].
- `min-h-screen` / `h-screen` causing iOS Safari dynamic toolbar jumps [`viewport-h-screen-ios-trap`].
- `backdrop-blur` misused on Content Layer tables, cards, or `<main>` [`liquid-glass-on-content-card`].

## 5. Generated Aesthetic Tells (Old & New)
- **Classic AI Look:** Purple-to-blue gradients, pink-to-orange creator gradients, glowing neon shadows, sparkle icons, emoji badges, bounce animations, buzzword copy (`unleash`, `supercharge`, `seamless platform`).
- **Tasteful Generated Default:** White card inside white card [`nested-cards`], thick colored side-tab border on rounded card [`border-accent-on-rounded`, `side-tab`], icon inside a tinted square above every heading [`icon-tile-stack`], tracked-uppercase eyebrow above every section [`kicker-above-heading`, `tracked-caps-label`], pulsing status dots [`pulsing-dot`], and `transition-all` everywhere [`transition-all`].
