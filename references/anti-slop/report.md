# Diagnostic Report Rubric & Scoring Standard

## 1. Five Empirical Scoring Axes (1 to 5)
1. **Task Path (1-5):** Can the user complete top tasks quickly without buried controls, focus traps, dead clicks, or modal interruptions?
2. **Truthfulness (1-5):** Are metrics, states, error messages, and visual proofs honest (no invented vanity claims, no failed loads disguised as empty states, no fake "Oops" copy)?
3. **Platform Fit (1-5):** Does a mobile app feel genuinely native (virtualized lists, Dynamic Type, safe areas, native back gesture, bottom tabs), and does a web app honor web fundamentals (semantic buttons/links, zoom, focus rings, URL state)?
4. **Visual Craft (1-5):** Does hierarchy survive the squint test? Are tokens disciplined, Content Layer surfaces opaque, and generic template clichés absent?
5. **Motion & States (1-5):** Are loading, empty, error, and success states complete? Are animations GPU-only (`transform`/`opacity`) with `prefers-reduced-motion`?

## 2. Severity Tiers & Waiver Policy
- **FLOOR (Non-Waivable):** Accessibility blockers, broken media, synthetic claims, native runtime/scaling breakage, unsafe destructive controls, Content Layer glass misuse. Attempts to waive a Floor finding are rejected (`E-v4-comprehensive-upgrade-002`).
- **REFLEX (Waivable on Record):** Recurring AI aesthetic defaults. May be waived in `.vibe-design/waivers.json` or `.vibe-design/chart.md` (`## Accepted`) with a concrete reason >= 12 characters tied to the specific product. Exceeding 5 active waivers triggers `too-many-waivers`.
- **ADVISORY (Craft Polish):** High-craft refinements surfaced as warnings (`--no-advisory` hides them during focused Floor/Reflex sweeps).

## 3. Evidence Bar & Honesty Rules
- Cite exact file paths and rule IDs for every static finding.
- State explicitly when runtime checks were not executed (e.g., *"Static code audit only — runtime scroll FPS was not profiled"*).
- When comparing before/after visits (`follow-up`), display exact numeric deltas across all 5 axes and Floor/Reflex counts.
