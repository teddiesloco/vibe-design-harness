/**
 * VibeDesign-Harness — Multi-Stack Remediation, 5-Line Direction Gate, Project Chart, Visit Tracking & 4 Style Systems Engine (v4.5.0)
 * 100% Pure JavaScript (Zero External Runtime Dependencies)
 *
 * Implements:
 *  1. 5-Axis Empirical UI Diagnosis & Heavy/Light/Healthy Triage (`diagnoseUIProject`)
 *  2. 5-Line Direction Gate (`Product / Character / World / Palette / Single Focus`) before Heavy treatment
 *  3. Standing Project Chart Management (`.vibe-design/chart.md`)
 *  4. Visit Recording & Before/After Follow-Up Delta Comparison (`.vibe-design/visits/`)
 *  5. 4 Ready-Made Brand-Preserving Style Systems (`material_you`, `ios_native`, `monochrome`, `editorial`)
 *  6. 14 Cleanroom Multi-Stack & Remediation Reference Guides (`references/anti-slop/`)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { scanProjectUI, detectProjectStacks } from './multistack_detector.js';
import { getContrastRatio } from './design_extractor.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const ANTISLOP_REFS_DIR = path.join(REPO_ROOT, 'references', 'anti-slop');

// ============================================================================
// 1. FOUR READY-MADE BRAND-PRESERVING STYLE SYSTEMS
// ============================================================================

export const STYLE_SYSTEMS = {
    material_you: {
        id: 'material_you',
        name: 'Material You (M3 Tonal)',
        aliases: ['material-you', 'materialyou', 'material', 'm3', 'material 3'],
        platforms: ['android', 'flutter', 'react-native', 'web'],
        best_for: 'Android and cross-platform consumer apps needing M3 tonal color roles seeded from brand primary, adaptive shapes, and native Material 3 components.',
        character: 'Tactile, tonal, adaptable, platform-true Android',
        token_overrides: {
            surface_strategy: '5-level tonal surface containers derived from brand seed hue (surfaceContainerLowest -> Highest)',
            typography: 'M3 type scale (Display / Headline / Title / Body / Label) using .sp scaling; never disable user font scaling',
            shape_scale: 'ExtraSmall 4dp / Small 8dp / Medium 12dp / Large 16dp / ExtraLarge 28dp',
            elevation: 'Tonal surface shifts first; reserve drop shadows for floating FABs and sheets',
            navigation: 'NavigationBar (3-5 destinations, pill active indicator) on phone; NavigationRail on tablet/foldable'
        },
        brand_rule: 'Brand primary color acts as the M3 tonal seed; logo and display typeface remain untouched.',
        reference_file: 'styles/material-you.md'
    },
    ios_native: {
        id: 'ios_native',
        name: 'iOS Native (HIG Semantic)',
        aliases: ['ios-native', 'ios', 'hig', 'cupertino', 'apple'],
        platforms: ['ios', 'react-native', 'flutter'],
        best_for: 'iPhone and iPad apps requiring native Apple Human Interface Guidelines: SF Pro / Dynamic Type, semantic system backgrounds, inset grouped lists, and native edge-swipe navigation.',
        character: 'Fluid, restrained, tactile, unmistakably iOS',
        token_overrides: {
            surface_strategy: 'Semantic systemBackground / secondarySystemGroupedBackground with automatic Dark & Elevated Dark adaptation',
            typography: 'SF Pro / Dynamic Type semantic styles (.largeTitle, .headline, .body, .footnote); SF Symbols for chrome icons',
            shape_scale: 'Continuous squircle corners (10pt-16pt cards, 12pt controls, concentric nested radii)',
            elevation: 'Materials (.regularMaterial / .ultraThinMaterial) strictly on Functional Chrome (tab bars, sheets); 100% opaque Content Layer',
            navigation: 'Native TabView (<=5 tabs), large navigation titles collapsing on scroll, native swipe-back gesture preserved'
        },
        brand_rule: 'Brand primary color becomes the single app accent tint; logo and display moments stay intact.',
        reference_file: 'styles/ios-native.md'
    },
    monochrome: {
        id: 'monochrome',
        name: 'Monochrome Precision',
        aliases: ['mono', 'black and white', 'black-and-white', 'precision-mono'],
        platforms: ['web', 'ios', 'android', 'flutter', 'react-native'],
        best_for: 'High-frequency tools people keep open all day: developer tools, ops consoles, writing/productivity apps, and dense data workspaces.',
        character: 'Exact, calm, crisp, quietly authoritative',
        token_overrides: {
            surface_strategy: 'Stepped neutral canvas (#fafafa / #ffffff light; #09090b / #121215 dark) separated by 1px hairlines instead of heavy card shadows',
            typography: 'Geometric or neo-grotesque sans (Inter / Geist / Be Vietnam Pro) + tabular-nums monospace for IDs and figures',
            shape_scale: 'Tight restrained radii (6px controls, 8px-10px containers)',
            elevation: 'Hairline borders (1px) and subtle background contrast; zero decorative glow shadows',
            navigation: 'Single purposeful brand accent reserved exclusively for active state and primary confirmation CTA'
        },
        brand_rule: 'Brand primary color is preserved as the single functional accent; if contrast fails on light/dark neutral, only lightness is adjusted while preserving hue.',
        reference_file: 'styles/monochrome.md'
    },
    editorial: {
        id: 'editorial',
        name: 'Editorial Reading & Craft',
        aliases: ['serif', 'magazine', 'reading', 'editorial-craft'],
        platforms: ['web', 'ios', 'android', 'flutter'],
        best_for: 'Reading apps, long-form publications, founder letters, knowledge platforms, and content-led brand sites.',
        character: 'Warm, literate, unhurried, print-proportioned',
        token_overrides: {
            surface_strategy: 'Warm paper ground (#f8f7f4 light / #111110 dark) with near-zero card chrome and crisp horizontal rules',
            typography: 'Authoritative serif headline (Playfair Display / Newsreader / Lora) paired with clean body sans (17-18px, line-height 1.6-1.7, 60-68ch measure)',
            shape_scale: 'Sharp or minimal radii (0px-4px frames, square photography without heavy drop shadows)',
            elevation: 'Typographic scale and generous negative space replace card wrappers',
            navigation: 'Quiet masthead header with clear reading progress and distraction-free article column'
        },
        brand_rule: 'Brand color stays for links, pull-quote accents, and primary action; brand display typeface takes precedence if already established.',
        reference_file: 'styles/editorial.md'
    }
};

/**
 * List all 4 ready-made cleanroom style systems
 */
export function listStyleSystems() {
    return Object.values(STYLE_SYSTEMS).map(s => ({
        id: s.id,
        name: s.name,
        platforms: s.platforms,
        best_for: s.best_for,
        reference_file: s.reference_file
    }));
}

/**
 * Resolve style system by canonical ID or alias
 */
export function getStyleSystem(name) {
    const norm = String(name || '').toLowerCase().trim().replace(/[\s_]+/g, '-');
    if (!norm) {
        throw new Error(`E-v4-comprehensive-upgrade-003: Style name is required. Available styles: ${Object.keys(STYLE_SYSTEMS).join(', ')}`);
    }
    for (const style of Object.values(STYLE_SYSTEMS)) {
        const canonicalDash = style.id.replace(/_/g, '-');
        if (norm === style.id || norm === canonicalDash || style.aliases.includes(norm)) {
            return style;
        }
    }
    throw new Error(`E-v4-comprehensive-upgrade-003: Unknown style "${name}". Available styles: ${Object.keys(STYLE_SYSTEMS).join(', ')}`);
}

// ============================================================================
// 1B. 5-LINE DIRECTION GATE (Product / Character / World / Palette / Single Focus)
// ============================================================================

export const DIRECTION_FIVE_LINE_KEYS = ['product', 'character', 'world', 'palette', 'singleFocus'];

/**
 * Build a structured 5-Line Direction Gate (`Product / Character / World / Palette / Single Focus`)
 * required before executing Heavy remediation passes.
 */
export function buildFiveLineDirection(options = {}) {
    const product = String(options.product || 'Digital product interface serving real daily customer workflows').trim();
    const character = String(options.character || 'Calm, grounded, legible, and unmistakably domain-true').trim();
    const world = String(options.world || 'Crisp daylight paper surfaces with 1px structural hairlines and zero decorative noise').trim();
    const brandHex = options.brandColor || '#1f6f3d';
    const palette = String(
        options.palette || `Warm neutral ground (#faf8f4) + deep ink (#141413) + single brand accent (${brandHex}); zero generic purple gradients`
    ).trim();
    const singleFocus = String(
        options.singleFocus || options.signature || 'One unmistakable primary action above the fold backed by verifiable proof'
    ).trim();

    const lines = { product, character, world, palette, singleFocus };
    const markdown = [
        '## Cổng Direction 5 Dòng (Khóa Trước Khi Sửa Mạnh)',
        `- **Product:** ${product}`,
        `- **Character:** ${character}`,
        `- **World:** ${world}`,
        `- **Palette:** ${palette}`,
        `- **Single Focus:** ${singleFocus}`
    ].join('\n');

    return {
        ...lines,
        markdown
    };
}

/**
 * Validate a 5-Line Direction object before allowing Heavy treatment execution.
 */
export function validateFiveLineDirection(direction = {}) {
    const input = direction && typeof direction === 'object' ? direction : {};
    const missing = [];
    const tooShort = [];
    const normalized = {};

    for (const key of DIRECTION_FIVE_LINE_KEYS) {
        const val = typeof input[key] === 'string' ? input[key].trim() : '';
        normalized[key] = val;
        if (!val) {
            missing.push(key);
        } else if (val.length < 8) {
            tooShort.push(key);
        }
    }

    const passed = missing.length === 0 && tooShort.length === 0;
    return {
        passed,
        missing,
        tooShort,
        direction: normalized,
        guidance: passed
            ? 'Direction 5-line gate approved. Proceed in strict pass order: Tokens -> Shared Components -> Screens -> Verification.'
            : `Direction 5-line gate incomplete. Provide concrete >=8-char entries for: ${[...missing, ...tooShort].join(', ')}.`
    };
}

/**
 * Build a complete Brand-Preserving Style Direction Plan (Step 9 + Step 10 order)
 */
export function applyStyleDirection(styleName, options = {}) {
    const style = getStyleSystem(styleName);
    const brandColor = options.brandColor || null;
    const brandFont = options.brandFont || null;
    const productSummary = options.product || 'Digital product interface';
    const usageContext = options.use || 'Daily desktop and mobile sessions';
    const platform = (options.platform || 'web').toLowerCase();

    const contrastOnLight = brandColor ? getContrastRatio(brandColor, '#ffffff') : null;
    const contrastOnDark = brandColor ? getContrastRatio(brandColor, '#09090b') : null;
    const platformMismatch = !style.platforms.includes(platform) && platform !== 'all';

    const directionFiveLines = buildFiveLineDirection({
        product: productSummary,
        character: style.character,
        world: options.world || style.token_overrides.surface_strategy,
        brandColor: brandColor || 'brand primary',
        palette: options.palette || `${style.name} neutral surfaces + single preserved brand accent (${brandColor || 'brand primary'})`,
        singleFocus: options.singleFocus || options.signature || `Primary action framed with ${style.name} proportion and zero decorative clutter.`
    });

    return {
        style: style.id,
        styleName: style.name,
        platform,
        platformWarning: platformMismatch
            ? `Style "${style.name}" is primarily tuned for [${style.platforms.join(', ')}], not "${platform}". Confirm platform intent before applying.`
            : null,
        brandPreservation: {
            brandColor: brandColor || 'UNSPECIFIED — ask user before inventing a brand color',
            brandFont: brandFont || 'Preserve incumbent display typeface',
            contrastOnLight,
            contrastOnDark,
            contrastNote: brandColor && contrastOnLight < 4.5
                ? `Brand color ${brandColor} has ${contrastOnLight}:1 contrast on white (<4.5:1). Preserve hue and darken lightness for text/CTA roles only.`
                : 'Brand color passes contrast floor on light surface.'
        },
        fiveLineDirection: {
            product: directionFiveLines.product,
            character: directionFiveLines.character,
            world: directionFiveLines.world,
            palette: directionFiveLines.palette,
            singleFocus: directionFiveLines.singleFocus,
            use: usageContext,
            brightSpot: `Single brand accent (${brandColor || 'brand primary'}) reserved for primary CTA and active confirmation state.`,
            signature: directionFiveLines.singleFocus
        },
        directionMarkdown: directionFiveLines.markdown,
        executionOrder: [
            'Pass 1 — Design Tokens: Update color roles, type scale, spacing rhythm, and radii at the token layer first.',
            'Pass 2 — Shared Components: Refactor buttons, inputs, cards, navigation bars, and state components (loading/empty/error).',
            'Pass 3 — Scoped Screens: Apply layout hierarchy, fix friction/truthfulness findings first, then align optical details.',
            'Pass 4 — Verification: Re-run multi-stack scan, verify light/dark + largest text size + mobile/desktop, and run fresh-context review.'
        ],
        tokenOverrides: style.token_overrides,
        referenceFile: `references/anti-slop/${style.reference_file}`
    };
}

// ============================================================================
// 2. STANDING PROJECT CHART (.vibe-design/chart.md)
// ============================================================================

export function generateProjectChart(options = {}) {
    const stack = options.stack || 'Web (HTML / Tailwind / TypeScript)';
    const platforms = options.platforms || 'Web (Desktop 1440px, Mobile 390px)';
    const visits = options.visits === false ? 'off' : 'on';
    const topTasks = Array.isArray(options.topTasks) && options.topTasks.length
        ? options.topTasks
        : ['Primary user task on entry screen'];
    const usersContext = options.usersContext || 'Busy practitioners scanning quickly on desktop and mobile.';
    const brandColor = options.brandColor || '#4f46e5 (primary token)';
    const brandType = options.brandType || 'Plus Jakarta Sans / Be Vietnam Pro';
    const brandKeep = options.brandKeep || 'Existing logo mark and verified brand color tokens';
    const style = options.style || 'none';
    const rawAccepted = Array.isArray(options.accepted) ? options.accepted : [];
    const accepted = [];
    for (const a of rawAccepted) {
        if (!a || typeof a !== 'object') continue;
        const ruleStr = typeof a.rule === 'string' ? a.rule.trim() : '';
        const reasonStr = typeof a.reason === 'string' ? a.reason.trim() : '';
        if (!ruleStr || reasonStr.length < 12) {
            throw new Error(`E-v4-comprehensive-upgrade-002: Accepted waiver in chart.md requires a string rule and string reason (>= 12 chars); got rule="${ruleStr}".`);
        }
        accepted.push({ rule: ruleStr, reason: reasonStr });
    }
    const offLimits = Array.isArray(options.offLimits) ? options.offLimits : [];

    return `# Project UI Chart

Stack: ${stack}
Platforms: ${platforms}
Visits: ${visits}

## Top tasks
${topTasks.map((t, i) => `${i + 1}. ${t}`).join('\n')}

## Users and context
${usersContext}

## Brand
- Color: ${brandColor}
- Type: ${brandType}
- Keep: ${brandKeep}
- Style: ${style}

## Accepted
${accepted.length ? accepted.map(a => `- \`${a.rule}\`: ${a.reason}`).join('\n') : '- (none recorded yet)'}

## Off limits
${offLimits.length ? offLimits.map(o => `- ${o}`).join('\n') : '- (none recorded yet)'}
`;
}

export function readProjectChart(projectRoot = process.cwd()) {
    const chartPath = path.resolve(projectRoot, '.vibe-design', 'chart.md');
    if (!fs.existsSync(chartPath)) {
        return { exists: false, path: chartPath, content: null };
    }
    const content = fs.readFileSync(chartPath, 'utf-8');
    return { exists: true, path: chartPath, content };
}

export function saveProjectChart(projectRoot = process.cwd(), options = {}) {
    const resolvedRoot = path.resolve(projectRoot);
    if (!fs.existsSync(resolvedRoot)) {
        throw new Error(`E-v4-comprehensive-upgrade-001: Project root does not exist: ${resolvedRoot}`);
    }
    let stack = options.stack;
    let platforms = options.platforms;
    if (!stack || !platforms) {
        const det = detectProjectStacks(resolvedRoot);
        stack = stack || `${det.frameworks.join(', ') || det.stacks.join(', ')} (${det.projectKind})`;
        platforms = platforms || det.stacks.join(', ');
    }
    const md = generateProjectChart({ ...options, stack, platforms });
    const vibeDir = path.join(resolvedRoot, '.vibe-design');
    fs.mkdirSync(vibeDir, { recursive: true });
    const chartPath = path.join(vibeDir, 'chart.md');
    fs.writeFileSync(chartPath, md, 'utf-8');
    return { saved: true, path: chartPath, content: md };
}

// ============================================================================
// 3. 5-AXIS EMPIRICAL DIAGNOSIS, TRIAGE & REMEDIATION PLAN
// ============================================================================

/**
 * Diagnose a project directory or file using 130+ multi-stack gates,
 * score 5 user-impact axes (1-5), and classify triage (heavy | light | healthy).
 */
export function diagnoseUIProject(targetPath = process.cwd(), options = {}) {
    const scan = scanProjectUI(targetPath, options);
    const findings = scan.findings || [];

    const countByTierAndScope = (scopes, tier) => findings.filter(f => f.tier === tier && scopes.includes(f.scope)).length;

    const scoreAxis = (scopes) => {
        const floorHits = countByTierAndScope(scopes, 'floor');
        const reflexHits = countByTierAndScope(scopes, 'reflex');
        const advisoryHits = countByTierAndScope(scopes, 'advisory');
        const penalty = floorHits * 2 + reflexHits * 1 + Math.floor(advisoryHits / 2);
        return Math.max(1, Math.min(5, 5 - penalty));
    };

    const scores = {
        task_path: scoreAxis(['a11y', 'dashboard']),
        truthfulness: scoreAxis(['truth', 'copy']),
        platform_fit: scoreAxis(['native', 'mobile']),
        visual_craft: scoreAxis(['color', 'layout', 'type', 'slop', 'material', 'landing', 'design-system']),
        motion_states: scoreAxis(['motion'])
    };

    const averageScore = Number((Object.values(scores).reduce((a, b) => a + b, 0) / 5).toFixed(2));
    const distinctSlopScopes = new Set(findings.filter(f => f.tier !== 'advisory').map(f => f.scope)).size;
    const allAxesHealthy = Object.values(scores).every(s => s >= 4);

    let triage = 'healthy';
    if (allAxesHealthy && scan.summary.floor === 0) {
        // BR-v4-comprehensive-upgrade-003: all 5 axes >= 4 and 0 floor findings MUST return healthy
        triage = 'healthy';
    } else if (
        scores.task_path <= 2 ||
        scores.truthfulness <= 2 ||
        scan.summary.floor >= 2 ||
        distinctSlopScopes >= 4 ||
        scan.summary.blocking >= 6
    ) {
        triage = 'heavy';
    } else {
        triage = 'light';
    }

    const triageGuidance = {
        heavy: 'Run full treatment: lock a 5-line Direction first, fix tokens -> shared components -> screens in pass order, then verify in light/dark + mobile/desktop + fresh-context review.',
        light: 'Screen is mostly sound with targeted defects. Fix only the reported findings while preserving existing palette, typography, and layout structure.',
        healthy: 'Interface is healthy. Do NOT redesign just to make it look different; offer at most 2-3 optional micro-refinements with exact values.'
    }[triage];

    const prioritizedFindings = [...findings].sort((a, b) => {
        const order = { floor: 0, reflex: 1, advisory: 2 };
        return (order[a.tier] ?? 2) - (order[b.tier] ?? 2);
    });

    const chart = readProjectChart(options.projectRoot || (fs.statSync(scan.target).isDirectory() ? scan.target : path.dirname(scan.target)));

    const directionDraft = buildFiveLineDirection({
        product: options.product || `Interface at ${path.basename(scan.target)} (${scan.projectKind})`,
        character: options.character,
        world: options.world,
        brandColor: options.brandColor,
        palette: options.palette,
        singleFocus: options.singleFocus
    });
    const suppliedDirectionValidation = options.direction ? validateFiveLineDirection(options.direction) : null;
    const directionGate = {
        required: triage === 'heavy',
        approved: suppliedDirectionValidation ? suppliedDirectionValidation.passed : false,
        status: triage !== 'heavy'
            ? 'OPTIONAL'
            : (suppliedDirectionValidation && suppliedDirectionValidation.passed ? 'APPROVED' : 'AWAITING_APPROVAL'),
        fields: DIRECTION_FIVE_LINE_KEYS,
        draft: directionDraft,
        validation: suppliedDirectionValidation
    };

    return {
        target: scan.target,
        projectKind: scan.projectKind,
        detectedStacks: scan.detectedStacks,
        frameworks: scan.frameworks,
        filesScanned: scan.filesScanned,
        hasProjectChart: chart.exists,
        performanceNote: 'Static code audit only — runtime frame-rate and list scrolling were NOT profiled.',
        scores,
        averageScore,
        triage,
        triageGuidance,
        directionGate,
        summary: scan.summary,
        findings: prioritizedFindings,
        waivedFindings: scan.waivedFindings,
        rejectedWaivers: scan.rejectedWaivers,
        remediationOrder: triage === 'healthy'
            ? ['Keep incumbent design intact; optionally verify live rendered states with Playwright probe.']
            : [
                '0. 5-Line Direction Gate (Product / Character / World / Palette / Single Focus): Lock direction with user before touching heavy layout.',
                '1. User Friction & Truthfulness (Floor): Fix broken links/images, a11y blockers, invented claims, and destructive button intent.',
                '2. Platform Fit (Native/Web): Fix unvirtualized lists, Dynamic Type scaling, safe areas, keyboard avoidance, and semantic web controls.',
                '3. Token & Material Layer: Consolidate CSS/DTCG tokens, enforce opaque Content Layer vs. Functional Glass.',
                '4. Visual & Copy Craft: Purge generic gradients, AI buzzwords, nested cards, and align optical rhythm.',
                '5. Verification & Fresh-Context Review: Re-run scan + Playwright probe + fresh-eyes review on after screenshots.'
            ]
    };
}

// ============================================================================
// 4. VISIT HISTORY & BEFORE/AFTER FOLLOW-UP COMPARISON
// ============================================================================

export function formatVisitMarkdown(diagnosis, scopeLabel = 'project') {
    const s = diagnosis.scores;
    const lines = [
        `# UI Diagnostic Visit Report — ${scopeLabel}`,
        '',
        `- **Date:** ${new Date().toISOString()}`,
        `- **Target:** \`${diagnosis.target}\``,
        `- **Project Kind:** ${diagnosis.projectKind} (${diagnosis.detectedStacks.join(', ')})`,
        `- **Triage:** **${diagnosis.triage.toUpperCase()}**`,
        `- **Average Score:** ${diagnosis.averageScore} / 5.0`,
        '',
        '## Scores',
        `- Task path: ${s.task_path}/5`,
        `- Truthfulness: ${s.truthfulness}/5`,
        `- Platform fit: ${s.platform_fit}/5`,
        `- Visual craft: ${s.visual_craft}/5`,
        `- Motion & states: ${s.motion_states}/5`,
        '',
        '## Findings Summary',
        `- Floor (non-waivable): ${diagnosis.summary.floor}`,
        `- Reflex (waivable): ${diagnosis.summary.reflex}`,
        `- Advisory: ${diagnosis.summary.advisory}`,
        `- Waived: ${diagnosis.summary.waived}`,
        `- Rejected Waivers: ${diagnosis.summary.rejectedWaivers}`,
        '',
        '## Notes',
        `- ${diagnosis.performanceNote}`,
        `- ${diagnosis.triageGuidance}`
    ];

    if (diagnosis.findings.length > 0) {
        lines.push('', '## Top Findings');
        for (const f of diagnosis.findings.slice(0, 25)) {
            lines.push(`- [${f.tier.toUpperCase()}] \`${f.id}\` (${f.file}): ${f.message}`);
        }
    }

    return lines.join('\n') + '\n';
}

export function recordVisitReport(projectRoot, diagnosis, options = {}) {
    const resolvedRoot = path.resolve(projectRoot);
    const visitsDir = path.join(resolvedRoot, '.vibe-design', 'visits');
    fs.mkdirSync(visitsDir, { recursive: true });

    const now = options.timestamp ? new Date(options.timestamp) : new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())}-${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;
    const scopeSlug = String(options.scope || 'project').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || 'project';

    let fileName = `${stamp}-${scopeSlug}.md`;
    let fullPath = path.join(visitsDir, fileName);
    let counter = 2;
    while (fs.existsSync(fullPath)) {
        fileName = `${stamp}-${scopeSlug}-${counter}.md`;
        fullPath = path.join(visitsDir, fileName);
        counter++;
    }

    const md = formatVisitMarkdown(diagnosis, scopeSlug);
    fs.writeFileSync(fullPath, md, 'utf-8');
    return { saved: true, path: fullPath, fileName, content: md };
}

function parseVisitScores(content) {
    const getScore = (label) => {
        const m = content.match(new RegExp(`-\\s*${label}:\\s*(\\d)/5`, 'i'));
        return m ? Number(m[1]) : null;
    };
    const getCount = (label) => {
        const m = content.match(new RegExp(`-\\s*${label}[^:]*:\\s*(\\d+)`, 'i'));
        return m ? Number(m[1]) : 0;
    };
    return {
        scores: {
            task_path: getScore('Task path'),
            truthfulness: getScore('Truthfulness'),
            platform_fit: getScore('Platform fit'),
            visual_craft: getScore('Visual craft'),
            motion_states: getScore('Motion & states')
        },
        floor: getCount('Floor'),
        reflex: getCount('Reflex'),
        advisory: getCount('Advisory')
    };
}

export function compareVisits(projectRoot = process.cwd()) {
    const visitsDir = path.resolve(projectRoot, '.vibe-design', 'visits');
    if (!fs.existsSync(visitsDir)) {
        return {
            compared: false,
            code: 'E-v4-comprehensive-upgrade-004',
            reason: 'No visit history found in .vibe-design/visits/. Run `review` first to record a baseline visit.'
        };
    }

    const files = fs.readdirSync(visitsDir)
        .filter(f => f.endsWith('.md'))
        .sort();

    if (files.length < 2) {
        return {
            compared: false,
            code: 'E-v4-comprehensive-upgrade-004',
            visitCount: files.length,
            reason: 'At least 2 recorded visits are required to compare before/after scores.'
        };
    }

    const prevFile = files[files.length - 2];
    const currFile = files[files.length - 1];
    const prevData = parseVisitScores(fs.readFileSync(path.join(visitsDir, prevFile), 'utf-8'));
    const currData = parseVisitScores(fs.readFileSync(path.join(visitsDir, currFile), 'utf-8'));

    const deltas = {};
    for (const key of Object.keys(currData.scores)) {
        const before = prevData.scores[key] ?? 0;
        const after = currData.scores[key] ?? 0;
        deltas[key] = { before, after, delta: after - before };
    }

    const improved = Object.values(deltas).some(d => d.delta > 0) ||
        (currData.floor < prevData.floor) ||
        (currData.reflex < prevData.reflex);
    const regressed = Object.values(deltas).some(d => d.delta < 0) ||
        (currData.floor > prevData.floor);

    return {
        compared: true,
        previousVisit: prevFile,
        latestVisit: currFile,
        deltas,
        findingsDelta: {
            floor: { before: prevData.floor, after: currData.floor, delta: currData.floor - prevData.floor },
            reflex: { before: prevData.reflex, after: currData.reflex, delta: currData.reflex - prevData.reflex },
            advisory: { before: prevData.advisory, after: currData.advisory, delta: currData.advisory - prevData.advisory }
        },
        verdict: regressed ? 'REGRESSED' : (improved ? 'IMPROVED' : 'UNCHANGED')
    };
}

// ============================================================================
// 5. CLEANROOM ANTI-SLOP & MULTI-STACK REFERENCE RESOLVER
// ============================================================================

export function getAntiSlopReference(topic = 'list') {
    if (!fs.existsSync(ANTISLOP_REFS_DIR)) {
        return { found: false, count: 0, files: [] };
    }

    const allFiles = [];
    function walk(dir, rel = '') {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) walk(full, nextRel);
            else if (entry.name.endsWith('.md')) allFiles.push(nextRel);
        }
    }
    walk(ANTISLOP_REFS_DIR);
    allFiles.sort();

    const norm = String(topic || 'list').trim().replace(/\.md$/i, '');
    if (!norm || norm === 'list') {
        return {
            found: true,
            count: allFiles.length,
            files: allFiles
        };
    }

    const match = allFiles.find(f =>
        f.toLowerCase() === `${norm.toLowerCase()}.md` ||
        f.toLowerCase().endsWith(`/${norm.toLowerCase()}.md`)
    );
    if (!match) {
        return {
            found: false,
            topic: norm,
            available: allFiles
        };
    }

    return {
        found: true,
        topic: match,
        content: fs.readFileSync(path.join(ANTISLOP_REFS_DIR, match), 'utf-8')
    };
}

export default {
    STYLE_SYSTEMS,
    DIRECTION_FIVE_LINE_KEYS,
    listStyleSystems,
    getStyleSystem,
    buildFiveLineDirection,
    validateFiveLineDirection,
    applyStyleDirection,
    generateProjectChart,
    readProjectChart,
    saveProjectChart,
    diagnoseUIProject,
    formatVisitMarkdown,
    recordVisitReport,
    compareVisits,
    getAntiSlopReference
};
