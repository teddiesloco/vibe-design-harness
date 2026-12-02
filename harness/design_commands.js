/**
 * VibeDesign-Harness Post-Processing, Surface Modes & Design Commands Engine (v4.0.0)
 *
 * Provides:
 *  - 28 Unified Design Commands (12 core v3.2.0 commands + 16 v4.0.0 workflow, architecture & remediation commands)
 *  - 4 Surface Modes (`persuade`, `experience`, `operate`, `read`) scaling ambition vs. precision
 *  - Pre-Emit 6-Axis Critique Gate (`evaluatePreEmitCritique`)
 *  - 9 Taste House Rules & Business Kind Classifier (`classifySurfaceKind`)
 *  - Dual Context Generator: PRODUCT.md + DESIGN.md
 *  - Upgraded Craft Floor verification checklist
 */

export const CRAFT_FLOOR = {
    typography: [
        'Keep body copy comfortably readable at 16px (1rem) minimum and 45-75ch line length.',
        'Maintain clear hierarchy across heading, body, label, and metadata roles (>=1.25x scale step).',
        'Use tabular-nums for financial, pricing, and live metric columns.',
        'On dark surfaces, compensate light text with slightly more line-height (+0.05) and tracking (+0.01em).',
        'For Vietnamese and Thai stacked diacritics, keep body line-height >= 1.5 and headings >= 1.25.'
    ],
    color_contrast: [
        'Body text contrast >= 4.5:1; large text, icons, and focus indicators >= 3:1 (WCAG 2.2 AA/AAA).',
        'Never use pure gray on colored backgrounds — tint neutrals toward the surface hue.',
        'In dark mode, use surface elevation (lighter surface tokens) instead of heavy drop shadows.',
        'Never rely on color alone to convey status; pair with shape, icon, or label.'
    ],
    layout_space: [
        'Apply the Squint Test: primary element, secondary element, and groupings must remain obvious when blurred.',
        'Group related items with tight proximity and separate distinct sections with generous intervals (avoid monotonous spacing).',
        'Keep interactive touch targets >= 44x44px even when visual icons are smaller.',
        'Never nest cards inside cards — use spacing, dividers, or typographic hierarchy instead.'
    ],
    motion_states: [
        'Use natural deceleration (cubic-bezier(0.16, 1, 0.3, 1)) — never bounce or elastic overshoot.',
        'Animate only transform and opacity (never transition-all); always respect prefers-reduced-motion: reduce.',
        'Design all 4 states for data & actions: Loading, Empty, Error, and Success — never show a failed load as an empty state.',
        'Ensure keyboard focus order matches visual reading order with visible :focus-visible rings.'
    ],
    integrity_boundaries: [
        'The brief wins: honor pinned aesthetics, materials, fonts, and brand colors even when they challenge generic warnings.',
        'Refinement preserves incumbent identity, copy, and out-of-scope regions; redesign replaces the visual world cleanly.',
        'Never invent metrics, testimonials, logos, or release claims; mark missing real data as [need: ...].',
        'Keep extremist or militarist emblems out of decorative ornament.'
    ]
};

export const SURFACE_MODES = {
    persuade: {
        id: 'persuade',
        name: 'Persuade',
        best_for: 'Marketing sites, landing pages, product launches, founder sales letters, pricing pages.',
        ambition: 'High visual commitment, unmistakable point of view, bold typographic hierarchy, real product proof.',
        restraint: 'Zero synthetic vanity numbers; one primary conversion action per screen.'
    },
    experience: {
        id: 'experience',
        name: 'Experience',
        best_for: 'Scrollytelling launches, spatial flythroughs, interactive showcases, flagship portfolios.',
        ambition: 'Cinematic 60fps choreography, bespoke signature interaction, atmospheric lighting and depth.',
        restraint: 'Strict 60fps frame budget, clean teardown/reduced-motion fallbacks, never trap core navigation.'
    },
    operate: {
        id: 'operate',
        name: 'Operate',
        best_for: 'SaaS dashboards, admin consoles, CRMs, native mobile apps, forms, settings, operational tools.',
        ambition: 'Precision, speed, optical alignment, effortless keyboard & thumb ergonomics.',
        restraint: 'Zero decorative noise; familiar platform patterns earn their place; opaque Content Layer.'
    },
    read: {
        id: 'read',
        name: 'Read',
        best_for: 'Documentation, long-form articles, executive reports, editorial letters, reading apps.',
        ambition: 'Print-grade typographic proportion, generous breathing room, calm editorial hierarchy.',
        restraint: 'Cap reading measure at 60-72ch; near-zero chrome; zero competing motion.'
    }
};

export const TASTE_HOUSE_RULES = [
    '1. No verbose caption or description under marketing images/renders; place license credits in one quiet footer line.',
    '2. Every visual must render cleanly (never an empty ground or broken image) at 1440, 1024, 768, and 390.',
    '3. One section per screen on landing pages: hero owns screen one; avoid a second section heading peeking into the fold.',
    '4. Equal left and right content edges across sibling sections and grids.',
    '5. Quiet purposeful hover micro-interactions: buttons step on hover and press on click; no forced carousels or timed tabs.',
    '6. Real photography and authentic product UI beat abstract blobs or generic mockups.',
    '7. Use authentic brand/product icons for integrations; keep diagrams clean and legible.',
    '8. Reserve shaders and WebGL scenes strictly for technical/software/gaming domains — use real photographs for local cafes, shops, clinics, and hospitality.',
    '9. Never fabricate real-looking VAT numbers, street coordinates, or fake phone numbers; use realistic district labels and .example contacts.'
];

export function recommendSurfaceMode(brief = '') {
    const q = String(brief || '').toLowerCase();
    if (/scroll|story|cinematic|3d|flythrough|showcase|interactive demo|launch film/.test(q)) {
        return SURFACE_MODES.experience;
    }
    if (/dashboard|admin|crm|erp|table|form|settings|mobile app|ios|android|flutter|pos|workspace|inventory|kanban/.test(q)) {
        return SURFACE_MODES.operate;
    }
    if (/docs|documentation|blog|article|editorial|report|letter|knowledge|reading/.test(q)) {
        return SURFACE_MODES.read;
    }
    return SURFACE_MODES.persuade;
}

export function classifySurfaceKind(brief = '') {
    const q = String(brief || '').toLowerCase();
    if (/game|gaming|esports|steam|studio launch/.test(q)) {
        return { pageType: 'software', siteKind: 'gaming', kind: 'gaming', allowShaders: true };
    }
    if (/hardware|drone|robot|keyboard|device|iot|wearable|sensor/.test(q)) {
        return { pageType: 'product', siteKind: 'tech', kind: 'tech', allowShaders: true };
    }
    if (/saas|software|app|ai |developer|cli|api|fintech|bank|crm|platform|tool/.test(q)) {
        return { pageType: 'software', siteKind: 'software', kind: 'software', allowShaders: true };
    }
    if (/cafe|coffee|bakery|restaurant|hotel|homestay|guesthouse|shop|florist|gym|salon|spa|clinic|tiem|quan/.test(q)) {
        return { pageType: 'place', siteKind: 'other', kind: 'place', allowShaders: false };
    }
    if (/agency|law firm|consult|studio|service|architect|dental|medical|dich vu|tu van/.test(q)) {
        return { pageType: 'service', siteKind: 'other', kind: 'service', allowShaders: false };
    }
    return { pageType: 'product', siteKind: 'other', kind: 'product', allowShaders: false };
}

/**
 * Pre-Emit 6-Axis Critique Gate (Philosophy, Hierarchy, Execution, Specificity, Restraint, Variety)
 * Every axis is scored 1..5; any score < 3 fails the gate and demands revision before emitting code.
 */
export function evaluatePreEmitCritique(scores = {}, notes = {}) {
    const axes = ['philosophy', 'hierarchy', 'execution', 'specificity', 'restraint', 'variety'];
    const normalized = {};
    const failingAxes = [];

    for (const axis of axes) {
        const raw = scores[axis];
        const val = raw === undefined || raw === null || raw === '' ? NaN : Number(raw);
        const clamped = Number.isFinite(val) ? Math.max(0, Math.min(5, val)) : 0;
        normalized[axis] = clamped;
        if (clamped < 3) failingAxes.push(axis);
    }

    const sorted = axes.slice().sort((a, b) => normalized[a] - normalized[b]);
    const weakestAxis = sorted[0];
    const average = Number((axes.reduce((s, a) => s + normalized[a], 0) / axes.length).toFixed(2));
    const passed = failingAxes.length === 0;
    const fmt = (n) => Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));

    return {
        passed,
        average,
        scores: normalized,
        weakestAxis,
        weakestScore: normalized[weakestAxis],
        failingAxes,
        fixTaken: notes.fixTaken || (passed ? 'All 6 axes meet >=3 threshold.' : `Revise ${failingAxes.join(', ')} before writing UI code.`),
        stamp: `/* VibeDesign pre-emit critique: P${fmt(normalized.philosophy)} H${fmt(normalized.hierarchy)} E${fmt(normalized.execution)} S${fmt(normalized.specificity)} R${fmt(normalized.restraint)} V${fmt(normalized.variety)} | weakest: ${weakestAxis} */`
    };
}

// ============================================================================
// 28 UNIFIED DESIGN COMMANDS
// ============================================================================

export const DESIGN_COMMANDS = {
    // --- INSPECT & DIAGNOSE (5) ---
    audit: {
        name: 'audit',
        category: 'inspect',
        summary: 'Comprehensive 5-dimension technical & aesthetic quality audit (Accessibility, Performance, Theming, Responsive, Anti-Slop).',
        checklist: [
            'Run deterministic 130-gate UI Linter (`vibe-design-harness scan <path>` / `lint <file>`)',
            'Check WCAG 2.2 AA/AAA contrast ratios (4.5:1 body, 3:1 large text/UI controls)',
            'Verify DOM heading hierarchy (no skipped h1 -> h3 levels) and landmark roles',
            'Inspect responsive behavior at 320px, 390px, 768px, 1024px, and 1440px (zero horizontal overflow)',
            'Calculate Health Score (0-100) prioritized by Floor -> Reflex -> Advisory'
        ],
        directive: 'Do not fix files during audit. Produce a structured diagnostic report with file:line citations, Floor vs. Reflex breakdown, and prioritized remediation steps.'
    },
    critique: {
        name: 'critique',
        category: 'inspect',
        summary: 'Holistic Design Director UX/UI critique evaluating hierarchy, focal point, emotional resonance, and AI-slop tells.',
        checklist: [
            'First Impression & Squint Test: What grabs attention in the first 50ms? Is there a clear focal point?',
            'AI Slop Detection: Check for icon-tile stacks, hero eyebrow pills, 3-equal-card rows, and startup buzzwords.',
            'Visual Direction & World Fit: Does this look designed for a real human audience or generated from a template?',
            'Cognitive Load & Friction: Where does the visitor hesitate? What container or text can be removed?',
            'Persona Perspective: Evaluate through 3 user lenses (Impatient Scanner, Cautious Buyer, Mobile Commuter).'
        ],
        directive: 'Deliver direct, constructive Art Director feedback: What Works -> Priority Issues (What/Why/How to fix) -> Quick Wins.'
    },
    review: {
        name: 'review',
        category: 'inspect',
        summary: 'Full 5-axis multi-stack diagnosis (Task path, Truthfulness, Platform fit, Visual craft, Motion & states) with Heavy/Light/Healthy triage and saved visit report.',
        checklist: [
            'Read standing .vibe-design/chart.md and waivers before scanning',
            'Auto-detect Web and Native Mobile stacks (SwiftUI, UIKit, Compose, Flutter, RN, Web)',
            'Run 130+ tiered rules prioritizing User Friction & Truthfulness above cosmetic polish',
            'Score 5 axes (1-5) and call triage honestly (Heavy / Light / Healthy)',
            'Record visit report to .vibe-design/visits/ without editing code'
        ],
        directive: 'Stop after delivering the scored diagnosis and visit path. Never call runtime performance healthy without profiling.'
    },
    scan: {
        name: 'scan',
        category: 'inspect',
        summary: 'Fast code-only multi-stack static detector triage across Web and Native Mobile repositories.',
        checklist: [
            'Detect project stacks and load .vibe-design/waivers.json + chart.md Accepted rules',
            'Execute 130+ offline rules across all UI source files in milliseconds',
            'Reject any attempt to waive Floor rules (E-v4-comprehensive-upgrade-002)',
            'Group findings by Floor -> Reflex -> Advisory with file paths'
        ],
        directive: 'Code-only fast triage. No screenshots, no edits, no saved visit file.'
    },
    'follow-up': {
        name: 'follow-up',
        category: 'inspect',
        summary: 'Re-audit scoped screens and compare before/after 5-axis scores and finding counts against the last recorded visit.',
        checklist: [
            'Load the prior visit from .vibe-design/visits/',
            'Run a fresh diagnosis on the exact same scope',
            'Compute per-axis score deltas and Floor/Reflex finding reductions',
            'Flag any regressions immediately as REGRESSED'
        ],
        directive: 'Report side-by-side before/after scores clearly. Never claim improvement without measured delta.'
    },

    // --- PLAN & ARCHITECTURE (5) ---
    init: {
        name: 'init',
        category: 'plan',
        summary: 'Initialize paired PRODUCT.md, DESIGN.md, and .vibe-design/chart.md context files for a project.',
        checklist: [
            'Determine Surface Mode (Persuade, Experience, Operate, or Read) and Business Kind',
            'Record authentic brand color, typography, top user tasks, and non-goals',
            'Write PRODUCT.md, DESIGN.md, and .vibe-design/chart.md without inventing fake data'
        ],
        directive: 'Establish clear product and visual truth once so every subsequent pass stays coherent.'
    },
    shape: {
        name: 'shape',
        category: 'plan',
        summary: 'Structured discovery and task shaping before visual design or code begins.',
        checklist: [
            'Clarify the primary user job, audience context (desk, phone, one-handed, shift work), and surface mode',
            'Choose the concrete layout/face/archetype that fits the job',
            'Run Pre-Emit 6-Axis Critique (Philosophy, Hierarchy, Execution, Specificity, Restraint, Variety >= 3)'
        ],
        directive: 'Own task discovery and architectural decisions before touching a single line of CSS or markup.'
    },
    chart: {
        name: 'chart',
        category: 'plan',
        summary: 'Write or refresh .vibe-design/chart.md recording stack, platforms, top tasks, brand keeps, accepted waivers, and off-limits areas.',
        checklist: [
            'Detect project stacks and platforms from manifests and source files',
            'Document Brand Color, Brand Type, Keep rules, and active Style System',
            'Record intentional Accepted waivers (Reflex/Advisory only) and Off-limits controls'
        ],
        directive: 'Keep chart.md under one page; update only lines that drifted when refreshing an existing chart.'
    },
    document: {
        name: 'document',
        category: 'plan',
        summary: 'Document existing visual tokens, component states, and architectural rules into DESIGN.md without clobbering manual notes.',
        checklist: [
            'Check for existing DESIGN.md before overwriting (preserve intentional rules)',
            'Inventory CSS custom properties, surface polarity, radii, typography, and spacing rhythm',
            'Document the 2-Layer Material boundary (Functional Glass vs. Opaque Content)'
        ],
        directive: 'Record what the codebase actually ships, not aspirational boilerplate.'
    },
    extract: {
        name: 'extract',
        category: 'plan',
        summary: 'Reverse-engineer DESIGN.md and W3C DTCG 3-tier tokens from an existing brownfield repository.',
        checklist: [
            'Scan CSS, Tailwind configs (.js/.ts/.cjs/.mjs/.cts/.mts), TSX/Vue/Svelte, and native mobile files',
            'Classify extracted colors by WCAG luminance into light surfaces, dark surfaces, and accents',
            'Compile 3-tier DTCG tokens (Primitive -> Semantic -> Component + Dark/AMOLED)'
        ],
        directive: 'Never guess tokens on a brownfield project — extract first, then build on top of incumbent truth.'
    },

    // --- REFINE & REMEDIATE (7) ---
    polish: {
        name: 'polish',
        category: 'refine',
        summary: 'Final pre-ship quality pass fixing optical alignment, micro-spacing, state completeness, and edge imperfections.',
        checklist: [
            'Optical vs Mathematical Alignment: Adjust icons, asymmetric padding, and text baseline alignment.',
            'Micro-Spacing & Rhythm: Eliminate unintended spacing drift and sibling H2 axis misalignment.',
            'Interactive States: Verify hover, active, focus-visible, disabled, and loading transitions on every control.',
            'Content Edge Cases: Test long Vietnamese/English strings, multi-line wrapping, and missing image fallbacks.',
            'Zero Unexplained Floor/Reflex Findings: Run final deterministic scan.'
        ],
        directive: 'Preserve the established visual direction. Elevate execution from functional to studio-crafted through high-precision fixes.'
    },
    distill: {
        name: 'distill',
        category: 'refine',
        summary: 'Strip away unnecessary containers, decorative clutter, and redundant copy to reveal pure structural essence.',
        checklist: [
            'Flatten Nested Containers: Remove outer card wrappers where whitespace or a single 1px divider suffices.',
            'Purge Decorative Noise: Delete floating glow blobs, fake pulsing dots, and redundant status badges.',
            'Tighten Copy by 30-50%: Cut throat-clearing intros, filler adverbs, and repeated explanations.',
            'Simplify Palette & Type: Reduce arbitrary font sizes and one-off hex swatches back to core tokens.'
        ],
        directive: 'Simplicity is subtraction, not emptiness. Every remaining border, shadow, and word must earn its place.'
    },
    clarify: {
        name: 'clarify',
        category: 'refine',
        summary: 'Sharpen UX copywriting, action labels, error messages, and information scent so users never have to guess.',
        checklist: [
            'Action-Specific CTAs: Replace vague "Learn More" / "Submit" / "Click here" with concrete outcomes.',
            'Purge AI Slop & Oops Copy: Eliminate "unleash/supercharge", "Not X. Just Y.", and "Oops! Something went wrong".',
            'Front-Load Key Value: Put the concrete number, mechanism, or status in the first 4 words.',
            'Actionable Error Copy: State clearly what happened, why, and the exact button/step to recover.'
        ],
        directive: 'Clear writing is clear interface design. Cut jargon and write like a knowledgeable human colleague.'
    },
    treat: {
        name: 'treat',
        category: 'refine',
        summary: 'End-to-end structured remediation: diagnose, triage (Heavy/Light/Healthy), lock 5-line Direction, fix source-first (tokens -> components -> screens), and verify.',
        checklist: [
            'Diagnose and call triage honestly (never alter a Healthy screen just to make it different)',
            'For Heavy cases: lock 5-line Direction (Product, Use, Character, Bright Spot, Signature) before editing',
            'Fix User Friction & Truthfulness Floor defects before cosmetic styling',
            'Apply edits in strict source order: Tokens -> Shared Components -> Scoped Screens',
            'Re-scan, inspect light/dark + mobile/desktop, and run fresh-context review'
        ],
        directive: 'Treat at the root token and component layer so fixes hold consistently across every screen.'
    },
    style: {
        name: 'style',
        category: 'refine',
        summary: 'Apply one of 4 ready-made brand-preserving style systems (`material_you`, `ios_native`, `monochrome`, `editorial`) in source-first pass order.',
        checklist: [
            'Verify style-platform compatibility before editing',
            'Preserve user brand color and display typeface (adjust lightness only for WCAG contrast)',
            'Update tokens first, then shared components, then scoped screens',
            'Record chosen style and any intentional waivers in .vibe-design/chart.md'
        ],
        directive: 'A style sets the system around the brand; it never erases the product brand or hides broken task paths.'
    },
    layout: {
        name: 'layout',
        category: 'refine',
        summary: 'Fix spatial rhythm, visual hierarchy, column alignment, and container balance across viewports.',
        checklist: [
            'Verify equal left/right edges and shared H2 left axis across sections',
            'Break monotonous equal-card rows with purposeful asymmetric spans (e.g., col-span-2 primary widget)',
            'Verify column bottom alignment and generous section intervals',
            'Eliminate clipped overflow containers and flush scroll-edge cards'
        ],
        directive: 'Structure directs attention before a single color or shadow is added.'
    },
    typeset: {
        name: 'typeset',
        category: 'refine',
        summary: 'Upgrade typographic scale, font pairing, measure, leading, and Vietnamese/multilingual glyph safety.',
        checklist: [
            'Replace overused AI fonts with domain-matched studio fonts verified for Vietnamese diacritics',
            'Enforce >=1.25x scale steps across Display, Heading, Body (>=16px), and Micro-label (>=11px)',
            'Set tabular-nums on metrics/tables, text-wrap: balance on long headings, and 45-75ch body measure',
            'Ensure leading >= 1.5 on body text with stacked diacritics (Vietnamese/Thai)'
        ],
        directive: 'Typography carries 80% of perceived craft — fix hierarchy and proportion before adding ornament.'
    },

    // --- MODULATE & ENHANCE (6) ---
    bolder: {
        name: 'bolder',
        category: 'modulate',
        summary: 'Amplify safe, timid, or generic designs with decisive typographic contrast, dramatic scale, and unmistakable presence.',
        checklist: [
            'Escalate Typographic Scale: Push hero headlines to clamp(3rem, 6vw, 5.5rem) with tight tracking (-0.035em).',
            'Break Monotonous Symmetry: Replace uniform 3-column grids with asymmetric focal spans (7/5 or 8/4).',
            'Commit to Atmospheric Color: Let the primary brand surface or accent own a full band instead of tiny 1px badges.',
            'Introduce Signature Detail: Add one unforgettable bespoke interaction, blueprint grid, or monumental metric.'
        ],
        directive: 'Stop hedging. Pick one dominant visual idea and execute it with total conviction while keeping body copy legible.'
    },
    quieter: {
        name: 'quieter',
        category: 'modulate',
        summary: 'Tone down visually aggressive, over-stimulated interfaces into calm, sophisticated Quiet Luxury.',
        checklist: [
            'Desaturate & Soften Contrast: Replace screaming neon accents and pitch-black #000 with warm stone, zinc, or ivory.',
            'Replace Shadows with Hairlines: Swap heavy shadow-2xl elevation for crisp 1px borders and subtle tonal shifts.',
            'Increase Breathing Room: Expand section padding by 25-40% and cap reading widths at 60ch.',
            'Calm Motion: Remove continuous animations, marquees, and aggressive hover scaling.'
        ],
        directive: 'Whisper instead of shouting. Let material quality, negative space, and typographic proportion carry authority.'
    },
    colorize: {
        name: 'colorize',
        category: 'enhance',
        summary: 'Introduce strategic, WCAG-verified brand color and tonal warmth into flat monochromatic interfaces.',
        checklist: [
            'Select one WCAG-verified primary brand accent (>=4.5:1 text contrast; reserve red/rose for destructive I4)',
            'Tint neutral surfaces slightly toward brand temperature instead of raw uncalibrated grays',
            'Allocate color by semantic job: primary action, active indicator, subtle tonal hero band',
            'Verify dual-polarity Light/Dark/AMOLED token contrast ratios'
        ],
        directive: 'Use color as signal and atmosphere, never as confetti.'
    },
    delight: {
        name: 'delight',
        category: 'enhance',
        summary: 'Add moments of craft, tactile micro-interactions, and human warmth that make the product memorable.',
        checklist: [
            'Tactile Feedback: Add subtle active press states (active:scale-[0.98]) and crisp hover transitions.',
            'Empty & Success State Personality: Turn dry zero-data or confirmation screens into helpful moments.',
            'Specific Microcopy: Replace robotic labels with warm, concise human guidance.',
            'Restraint Check: Ensure delight never slows down high-frequency operational workflows.'
        ],
        directive: 'Delight comes from unexpected care in small details — never from gimmicky confetti or slow blocking animations.'
    },
    animate: {
        name: 'animate',
        category: 'enhance',
        summary: 'Choreograph purposeful, GPU-accelerated motion that clarifies spatial relationships and state transitions.',
        checklist: [
            'Use Exponential Out Easing: Default to cubic-bezier(0.16, 1, 0.3, 1) and 120-260ms durations.',
            'GPU-Only Properties: Animate only transform and opacity; never transition-all or height/width/margin.',
            'Staggered Entry with Cap: Keep stagger delays <= 50ms per item and total sequence under 400ms.',
            'Mandatory Reduced-Motion Guard: Wrap non-essential motion in motion-safe: or prefers-reduced-motion checks.'
        ],
        directive: 'Every animation must explain where an element came from or show what the product does — never animate for decoration alone.'
    },
    overdrive: {
        name: 'overdrive',
        category: 'enhance',
        summary: 'Push technical UI craft to flagship levels (60fps scrollytelling, fluid view transitions, shaders on tech sites only).',
        checklist: [
            'Evaluate Domain Fit First: Shaders/WebGL only on tech/software/gaming domains (House Rule #8).',
            '60fps Performance Budget: Clean up requestAnimationFrame/listeners and pause off-screen effects.',
            'Graceful Fallback: Provide clean static/CSS fallback for low-power devices and prefers-reduced-motion.',
            'Restraint Around Core Tasks: Keep checkout, forms, and reading areas calm while flagship showcase shines.'
        ],
        directive: 'Propose 2-3 high-impact technical showcase options before implementing; execute with rock-solid 60fps discipline.'
    },

    // --- PRODUCTION & HARDENING (5) ---
    harden: {
        name: 'harden',
        category: 'production',
        summary: 'Stress-test and bulletproof the interface against long text, i18n expansion, slow networks, and edge-case inputs.',
        checklist: [
            'Text Overflow & Wrapping: Add min-w-0, break-words, or line-clamp where user-generated or Vietnamese text can overflow.',
            'Responsive Extremes: Verify layout integrity at 320px/390px narrow mobile and 200% browser zoom.',
            'Complete Async States: Provide skeleton/loading, retryable error boundaries, and double-submit protection.',
            'Accessibility & Reduced Motion: Full keyboard operability, accessible auth autocomplete, and reduced-motion fallbacks.'
        ],
        directive: 'Assume real data will be 3x longer, network requests will fail, and users will navigate by keyboard or one thumb.'
    },
    adapt: {
        name: 'adapt',
        category: 'production',
        summary: 'Adapt layouts structurally across mobile, tablet, desktop, and native mobile platforms with native ergonomics.',
        checklist: [
            'Structural Reflow: Collapse multi-column tables/grids into scannable mobile cards or progressive disclosures.',
            'Thumb-Zone Ergonomics: Keep primary mobile CTAs reachable and ensure >=44x44px tap targets with >=8px separation.',
            'Fluid Typography & Native Scaling: Use clamp() on web, Dynamic Type on iOS, and .sp on Android.',
            'Safe Area & Viewport Units: Use min-h-dvh instead of 100vh and respect safe-area insets.'
        ],
        directive: 'Each device class should feel natively composed for that platform rather than squeezed from desktop.'
    },
    onboard: {
        name: 'onboard',
        category: 'production',
        summary: 'Design frictionless first-run onboarding, empty states, and progressive setup flows that reach first value quickly.',
        checklist: [
            'Lead with immediate value before asking for account walls or optional configuration',
            'Turn empty states into guided one-click starters with realistic preview structure',
            'Keep onboarding steps <= 3 screens with visible skip/escape path and zero blocking modals mid-task'
        ],
        directive: 'Get the user to their first real outcome in under 60 seconds without tour-tooltip overload.'
    },
    optimize: {
        name: 'optimize',
        category: 'production',
        summary: 'Diagnose and eliminate UI rendering bottlenecks: unvirtualized lists, CLS layout jumps, main-thread animation jank, and heavy glass.',
        checklist: [
            'Replace ScrollView + .map / ForEach with virtualized lists (FlatList, LazyVStack, LazyColumn, ListView.builder)',
            'Reserve explicit image/skeleton aspect ratios to keep CLS near 0 and LCP fast (never opacity-0 H1)',
            'Eliminate transition-all, glass-on-glass stacking, and unpaused off-screen requestAnimationFrame loops',
            'Profile in a real browser/device before declaring runtime performance healthy'
        ],
        directive: 'Users leave over slow lists and jumping layouts far faster than over color palettes. Measure, fix, re-measure.'
    },
    visualize: {
        name: 'visualize',
        category: 'production',
        summary: 'Design clear, honest data visualizations, KPI strips, and comparison charts without chart-junk.',
        checklist: [
            'Choose chart geometry by data semantics (bar for discrete periods, line for continuous time series)',
            'Use tabular-nums, direct labels, dashed incomplete-period indicators, and muted gridlines',
            'Maintain colorblind-safe contrast and 70% dark-mode chart fill opacity (Rule M32)'
        ],
        directive: 'Maximize data-to-ink clarity; never distort axes or fabricate smooth placeholder curves.'
    }
};

/**
 * List all available post-processing & workflow design commands (28 commands across 5 categories)
 */
export function listDesignCommands(category = null) {
    let list = Object.values(DESIGN_COMMANDS).map(cmd => ({
        name: cmd.name,
        category: cmd.category,
        summary: cmd.summary
    }));
    if (category && category !== 'all') {
        list = list.filter(c => c.category === category);
    }
    return list;
}

/**
 * Get structured playbook & agent directive for a specific design command
 */
export function getDesignCommand(commandName) {
    const key = (commandName || '').toLowerCase().trim();
    const cmd = DESIGN_COMMANDS[key];
    if (!cmd) {
        throw new Error(`E-v4-comprehensive-upgrade-005: Unknown design command "${commandName}". Available: ${Object.keys(DESIGN_COMMANDS).join(', ')}`);
    }
    return {
        ...cmd,
        craft_floor: CRAFT_FLOOR
    };
}

/**
 * Generate PRODUCT.md context file (paired with DESIGN.md)
 */
export function generateProductMD(spec = {}) {
    const name = spec.name || 'Project';
    const summary = spec.summary || 'High-trust digital product experience.';
    const audience = spec.audience || 'Decision-makers and daily practitioners who value speed, clarity, and reliability.';
    const mode = spec.surfaceMode && SURFACE_MODES[spec.surfaceMode]
        ? SURFACE_MODES[spec.surfaceMode]
        : recommendSurfaceMode(summary);
    const visitorMode = spec.visitorMode || `${mode.name} (${mode.ambition})`;
    const primaryAction = spec.primaryAction || 'Complete primary onboarding or conversion flow with zero friction';
    const voice = spec.voice || 'Direct, specific, warm, and authoritative — zero AI buzzwords or startup fluff';
    const nonGoals = spec.nonGoals || 'Decorative bloat, nested card matrices, fake urgency widgets, or unverified claims';

    return `# PRODUCT.md — ${name} Context & Strategy

> **Paired with \`DESIGN.md\` and \`.vibe-design/chart.md\` — Read before designing or modifying any UI surface.**

---

## 1. Product Purpose & Core Outcome
- **Product Name:** ${name}
- **What It Does:** ${summary}
- **Primary User Outcome:** ${primaryAction}
- **Surface Mode:** ${visitorMode}

## 2. Target Audience & Context of Use
- **Who Uses This:** ${audience}
- **Mindset & Constraints:** Scanning quickly on mobile and desktop; low tolerance for vague marketing claims, jumping layouts, or complex navigation.

## 3. Brand Voice & Copywriting Guardrails
- **Tone of Voice:** ${voice}
- **Copy Rules:**
  - Lead with concrete numbers, mechanisms, and verifiable outcomes.
  - Never use AI-slop verbs (\`unleash\`, \`supercharge\`, \`revolutionize\`, \`empower\`, \`seamless\`).
  - Never use manufactured-contrast aphorisms (\`"Not a X. A Y."\`) or cutesy error copy (\`"Oops! Something went wrong"\`).
  - Mark any missing real stats or testimonials explicitly as \`[need: ...]\` instead of inventing numbers.

## 4. Explicit Non-Goals (Anti-Bloat Boundary)
- ${nonGoals}
`;
}

export default {
    CRAFT_FLOOR,
    SURFACE_MODES,
    TASTE_HOUSE_RULES,
    DESIGN_COMMANDS,
    recommendSurfaceMode,
    classifySurfaceKind,
    evaluatePreEmitCritique,
    listDesignCommands,
    getDesignCommand,
    generateProductMD
};
