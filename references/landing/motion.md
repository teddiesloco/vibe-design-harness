# Landing Page Motion & Interaction Restraint

## Guiding Principle
Motion on marketing and landing pages exists to confirm interactive state and clarify spatial transitions — never to slow down reading or trap the visitor in theatrical delays.

## Allowed Motion Primitives
- **Micro-Interaction Transitions:** Explicitly list GPU-composited properties (`transform`, `opacity`, `background-color`, `border-color`) — NEVER use `transition: all` or Tailwind `transition-all`.
- **Natural Deceleration Curve:** `cubic-bezier(0.16, 1, 0.3, 1)` at `150ms–240ms` for controls and `320ms–480ms` for subtle section reveals. Never use elastic bounce (`animate-bounce`) or sluggish >700ms fades on primary content.
- **Button Feedback (House Rule #5):** Buttons step cleanly on hover (`hover:opacity-90` or subtle surface shift) and compress slightly on press (`active:scale-[0.98]`).
- **Above-the-Fold Visibility:** `<h1>`, hero subheadline, primary CTA, and primary hero visual must render at `opacity: 1` immediately on first paint so LCP stays fast and nothing stalls if JS is slow.

## Forbidden Landing Motion Anti-Patterns
- **No Auto-Advancing Carousels or Timed Tabs:** Pulling copy or testimonials away mid-read breaks visitor trust (House Rule #5).
- **No Perpetual Ambient Float/Pulse Loops:** Zero `animate-pulse` dots, orbiting rings, or bobbing arrows competing with headlines.
- **No Hover-Scale Card Jumps (`hover:scale-105`):** Use subtle elevation (`hover:shadow-md`), border contrast shift, or a `-2px` translate (`hover:-translate-y-0.5`).
- **Mandatory Reduced-Motion Contract:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```
- When building a dedicated scrollytelling experience (Surface Mode: `experience`), switch from quiet landing motion to the 60fps VibeScroll engine (`references/scroll-choreography/`).
