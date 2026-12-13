# UI Performance & Responsiveness Audit Guide

Never declare runtime performance healthy from static code inspection alone. A static review can catch known structural hazards, while true performance requires live browser/device profiling.

## 1. Static Hazards Caught Offline
- **Unvirtualized Lists (`unvirtualized-list`):** Rendering dynamic arrays via `.map()` inside `<ScrollView>`, `ForEach` inside SwiftUI `ScrollView`, or `Column` + `verticalScroll` in Compose causes frame drops and OOM crashes. Replace with `FlatList`/`FlashList`, `LazyVStack`, `LazyColumn`, or `ListView.builder`.
- **Layout-Thrashing Transitions (`transition-all`):** Animating all properties triggers layout recalculations on width, height, and padding. Animate only compositor-friendly `transform` and `opacity` (plus `background-color`/`color` on small controls).
- **Excessive Blur Compositing (`glass-everywhere`, `glass-on-glass-stack`):** Multiple simultaneous `backdrop-filter: blur()` layers drop mobile GPUs below 60fps. Keep glass strictly on 1 Functional Layer chrome surface.
- **Unbounded Ambient Loops (`infinite-ambient-no-toggle`):** Pause off-screen `requestAnimationFrame` / canvas / WebGL loops with `IntersectionObserver` and honor `prefers-reduced-motion: reduce`.
- **Hidden LCP Hero (`content-hidden-at-rest`):** Never start the above-the-fold `<h1>` at `opacity: 0` waiting for JS hydration.

## 2. Live Browser & Device Checks Required Before Claiming Pass
- **CLS (< 0.05):** Reserve explicit `width`/`height` or `aspect-ratio` on images, videos, and loading skeletons; use metric-matched font fallbacks (`size-adjust`) so webfont swap never shifts headlines.
- **INP / Interaction Latency (< 100ms):** Verify tab switches, filter toggles, and form typing respond on the next frame with 0 long tasks > 50ms.
- **Scroll 60fps:** Test long feeds and scrollytelling acts on real/throttled mobile hardware.
