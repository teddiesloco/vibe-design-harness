# Structured UI Treatment & Remediation Playbook

Read before editing any UI file. Diagnosis explains what is broken; treatment fixes defects at their root without creating a new template mess.

## 1. Call the Triage Case Honestly
- **Heavy:** Floor violations >= 2, `task_path <= 2` or `truthfulness <= 2`, or AI tells spanning >= 4 scopes. Execute full treatment: lock the 5-line Direction first, then run every source pass in order.
- **Light:** Interface has real product character with a handful of isolated defects. Fix only the concrete findings. Preserve incumbent palette, typography, layout structure, and brand identity.
- **Healthy:** All 5 axes >= 4 and 0 Floor violations. Say so plainly. Never change a healthy screen just to make it look different; offer at most 2-3 optional micro-refinements with exact numeric values.

## 2. The 5-Line Direction Lock (Heavy Cases & Style Passes)
Before touching tokens or components, write five plain lines rooted in the actual product:
1. **Product:** What it does and for whom in one concrete sentence.
2. **Use:** Where and how people use it (one-handed on a commute, at a desk 8 hours/day, in a bright kitchen, once a month at checkout). This dictates density, tap sizes, and contrast.
3. **Character:** Two or three concrete adjectives (e.g., "exact, calm, dry" or "warm, tactile, direct"). Ban empty words like "clean, modern, sleek, minimal, premium".
4. **Bright Spot:** The one or two places where color and craft carry focal weight.
5. **Signature:** One real product detail that could belong to no other application.

## 3. Source-First Remediation Pass Order
Never patch symptoms screen-by-screen while leaving broken root tokens intact:
- **Pass 1 — Floor Fixes (Friction & Truth):** Repair broken images, keyboard/focus traps, unvirtualized lists, unsafe destructive buttons, missing safe areas, and fabricated claims.
- **Pass 2 — Design Tokens:** Consolidate colors, light/dark/AMOLED polarity, typography scale, border radii, and spacing rhythm in `tokens.css` / DTCG / platform theme files.
- **Pass 3 — Shared Components:** Fix reusable buttons, inputs, cards, tabs, sheets, and loading/empty/error states once at the source.
- **Pass 4 — Scoped Screens:** Remove nested wrappers, align sibling headings, fix optical spacing, and ensure every control differentiates all 5 states (default, hover, focus-visible, active, disabled).
- **Pass 5 — Verification & Fresh-Context Review:** Re-run `scan`, inspect light/dark + mobile/desktop + enlarged font size, tap/tab through controls, and review screenshots with fresh eyes asking: "Could this screen belong to a totally different product?"

## 4. Non-Negotiable Boundaries
- Never move, remove, or redefine a frequently used control, URL, or gesture without explicit approval.
- Never alter business logic, payment/data flow, or analytics during a visual treatment pass.
- Never swap one generic template for another.
- Never report a check as passed unless you actually executed it.
