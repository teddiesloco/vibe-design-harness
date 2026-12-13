# Style System: Monochrome Precision (`monochrome`)

## Purpose & Fit
Built for high-frequency operational tools, developer consoles, writing apps, and daily productivity workspaces where clarity, density, and low visual fatigue beat decorative flair.

## Token Grammar
- **Surfaces:** Crisp stepped neutral planes (`#fafafa` canvas + `#ffffff` surface + `#e4e4e7` hairlines in Light; `#09090b` canvas + `#121215` surface + `#27272a` hairlines in Dark; optional `#000000` AMOLED mode).
- **Single Purposeful Accent:** Keep the product's brand color strictly for primary confirmation actions, active tabs, and keyboard focus rings (`>= 4.5:1` contrast).
- **Typography:** Clean sans (`Inter`, `Geist`, `Be Vietnam Pro`) paired with `tabular-nums` monospace for IDs, timestamps, and numeric metrics.
- **Structure:** Replace heavy card shadows with 1px structural borders, clean spacing intervals, and unified `divide-x` metric strips.

## Guardrails
- Zero decorative gradients, zero icon-tile stacks, zero pulsing status dots.
- Ensure active/selected states remain unmistakable in both Light and Dark modes without relying on faint opacity alone.
