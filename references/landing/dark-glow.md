# Landing Archetype 2: Dark Glow Product Stage

## When to Choose
Use **Dark Glow** for flagship SaaS platforms, AI workbenches, creative tools, hardware launches, and high-precision software where the interface itself is the visual centerpiece.

## Visual & Structural DNA
- **Canvas:** Near-black tinted ground (`#08090a` / `#09090b`, or `#000000` only when AMOLED mode is explicitly requested) — never flat `bg-gray-800` or pure `#000` + `#fff` harsh contrast by default.
- **Directional Lighting:** A single subtle top-edge radial sheen (`rgba` at 6–12% opacity) framing the product canvas so depth comes from luminance steps (`#08090a -> #111318 -> #181b22`) and crisp `1px` top-lit borders (`rgba(255,255,255,0.08)`).
- **Product-in-Motion Reveal:**
  - Real interactive UI preview, live DOM viewport, or short scrubbed product loop immediately visible in the lower fold of screen one.
  - Zero abstract blobs or placeholder wireframes.
- **Typography & Contrast:**
  - Tight display headline (`tracking-tight`, `leading-[1.06]`) in `#f7f8f8`; muted supporting prose in `#a1a1aa` (`>= 4.5:1` contrast on canvas).
  - Slightly increased line-height (`+0.05`) and tracking (`+0.01em`) for body text on dark surfaces.
- **Material Discipline:**
  - Functional glass (`backdrop-blur-md`) allowed only on the sticky top bar or floating command popover; product showcase panels and feature bento cards stay 100% opaque.

## Anti-Patterns to Block
- No neon cyan/magenta glow blurs (`shadow-purple-500/50`) or pulsing status dots.
- No stacked glass-on-glass panels.
- No `opacity: 0` above-the-fold hero headings waiting for JavaScript scroll listeners.
