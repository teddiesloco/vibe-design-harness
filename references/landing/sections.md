# Landing Page Section Anatomy & Structural Economy

## Screen One Discipline (House Rule #3)
- The hero owns the entire initial viewport (`min-h-dvh` or balanced `pt-24 pb-20` framing).
- Never let the heading of section 2 peek awkwardly into the bottom 40px of a 1440×900 desktop viewport.
- Never place a decorative pulsing dot pill above the `<h1>`; let the headline and authentic proof carry authority.

## Optical Alignment & Grid Discipline (House Rule #4)
- Maintain identical left and right outer content edges (`max-w-7xl mx-auto px-6` or `max-w-[760px]` for letters) across every section on the page.
- Sibling `<h2>` section titles within the same layout rhythm must align cleanly on the same x-axis.
- Sibling cards inside a grid row must share equal top edges and stretched heights (`items-stretch`), with action buttons aligned to the bottom edge.

## Core Section Patterns (Choose Only What Serves the Offer)
1. **Header Navigation:** Sticky functional chrome (`h-16`), maximum 4–5 nav links, 1 primary CTA. No mega-menus on single-product landings.
2. **Hero:** Sharp headline + concrete 1–2 sentence subcopy + single primary CTA (optional quiet secondary CTA) + authentic product preview or real photograph.
3. **Mechanism / How It Works:** Asymmetric 2-column or numbered sequence (`01`–`03`) demonstrating real input -> output, never 3 generic icon cards.
4. **Proof / Scope Fit:** Real customer outcomes, verifiable live telemetry, or a "Best For / Not For" honesty matrix.
5. **Pricing Matrix (when public pricing applies):** 2–3 clear tiers, `tabular-nums`, one subtle recommended accent border (never garish scaling or rainbow glows).
6. **Direct FAQ:** Plain collapsible `<details>` disclosures answering real buyer hesitations without JS bloat.
7. **Quiet Footer:** Single balanced row or structured 3-column link map; place image/font credits in one quiet footer line (House Rule #1).

## Responsive Breakpoint Contract
- Verify cleanly at `1440px`, `1024px`, `768px`, and `390px` with zero horizontal overflow (even after lifting root `overflow: hidden`).
- Stack multi-column hero and pricing grids cleanly below `768px` with `>= 44px` tap height on every CTA and link.
