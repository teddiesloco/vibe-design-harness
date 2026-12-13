# Standing Project UI Chart (`.vibe-design/chart.md`)

The Project UI Chart is a concise, single-page standing memory stored in `.vibe-design/chart.md` so every future review, scan, or treatment respects intentional brand decisions and off-limits areas.

## When to Read & Refresh
- Read `.vibe-design/chart.md` at the start of every `review`, `scan`, `treat`, `style`, or `follow-up`.
- Never re-flag Reflex/Advisory rules explicitly documented under `## Accepted`.
- Floor rules cannot be waived even if listed in `## Accepted`.
- Run `npx vibe-design-harness chart --write` to initialize or refresh the chart from detected manifests.

## Canonical Format
```markdown
# Project UI Chart

Stack: <framework and version>
Platforms: <iOS, Android, Web Desktop, Web Mobile>
Visits: on

## Top tasks
1. <Primary user task and entry screen>

## Users and context
<Where and how real users operate the interface>

## Brand
- Color: <primary hex and semantic token>
- Type: <display and body font families>
- Keep: <brand elements that intentionally win over generic rules>
- Style: <material_you | ios_native | monochrome | editorial | none>

## Accepted
- `rule-id`: <Concrete product reason, decision owner, date>

## Off limits
- <Screen, control, or workflow owned externally that must not be modified>
```

## Visit Records
When `Visits: on`, diagnostic runs save timestamped Markdown reports to `.vibe-design/visits/<YYYY-MM-DD-HHmmss>-<scope>.md` so `follow-up` can measure true before/after progress.
