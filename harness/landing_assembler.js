/**
 * VibeDesign-Harness — Landing Page Assembler, 4 Empirical Archetypes & Multi-Page SITE.md Generator (v4.0.0)
 * 100% Pure JavaScript (Zero External Runtime Dependencies)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getTheme } from './ags_design_engine.js';
import { getComponent } from './components.js';
import { checkFile } from './ui_linter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const LANDING_REFS_DIR = path.join(REPO_ROOT, 'references', 'landing');

// ============================================================================
// 1. FOUR EMPIRICAL LANDING ARCHETYPES
// ============================================================================

export const LANDING_ARCHETYPES = {
    blueprint: {
        id: 'blueprint',
        name: 'Blueprint Technical Grid',
        surface_mode: 'persuade',
        default_theme: 'modern_clean',
        best_for: 'Developer tools, CLIs, APIs, infrastructure platforms, SDKs, and B2B engineering software.',
        visual_dna: 'Crisp drafting canvas with 1px hairline rails, neo-grotesque display + JetBrains Mono telemetry, copyable install bar, and zero hype.',
        signature_blocks: [
            'Direct technical value hero + live CLI/code specimen',
            'Best For / Not For radical scope honesty block',
            'Numbered 01 -> 04 architectural mechanism walkthrough',
            'Verifiable benchmark ledger with tabular-nums'
        ],
        reference_file: 'blueprint.md'
    },
    dark_glow: {
        id: 'dark_glow',
        name: 'Dark Glow Product Stage',
        surface_mode: 'persuade',
        default_theme: 'linear',
        best_for: 'Flagship SaaS platforms, AI workbenches, creative tools, hardware launches, and precision desktop software.',
        visual_dna: 'Near-black tinted canvas (#08090a/#09090b), directional top-edge sheen, crisp 1px top-lit borders, and real product-in-motion UI stage.',
        signature_blocks: [
            'High-contrast editorial hero over subtle directional top lighting',
            'Real product-in-motion interactive viewport reveal',
            'Asymmetric 12-column opaque feature bento (zero card backdrop-blur)',
            'Minimalist pricing tiers with tabular-nums'
        ],
        reference_file: 'dark-glow.md'
    },
    smb_saas: {
        id: 'smb_saas',
        name: 'Warm SMB & Local SaaS',
        surface_mode: 'persuade',
        default_theme: 'ags_editorial',
        best_for: 'Spa/clinic booking, F&B POS, retail inventory, Vietnamese & regional SMB tools, HR/accounting platforms.',
        visual_dna: 'Warm cream/daylight canvas (#f4f4ef), soft tinted hero band, Be Vietnam Pro typography, real local photos & ecosystem badges (Zalo OA, VietQR, SePay).',
        signature_blocks: [
            'Approachable daylight hero with clear local business outcome',
            'Authentic local UI preview with VND/USD tabular figures',
            'Verified local ecosystem integration strip (Zalo, VietQR, POS)',
            'Transparent monthly plans + zero-friction demo booking'
        ],
        reference_file: 'smb-saas.md'
    },
    landing_lead: {
        id: 'landing_lead',
        name: 'Long-Form Founder Sales Letter',
        surface_mode: 'read',
        default_theme: 'zen_japanese',
        best_for: 'Founder workshops, flagship training cohorts, consulting offers, advisory retainers, and direct-response lead pages.',
        visual_dna: 'Single calm 700-820px editorial reading column, 18px/1.6 body typography, 10-chapter persuasive arc, single repeated CTA to final form, [need: ...] honest placeholders.',
        signature_blocks: [
            'Situation-specific headline naming the exact reader & friction',
            '10-chapter founder narrative arc with horizontal chapter dividers',
            'Honest proof cards using real figures or [need: verified proof]',
            'Single repeated CTA scrolling cleanly to one final #apply form'
        ],
        reference_file: 'lead.md'
    }
};

/**
 * Recommend the optimal empirical Landing Archetype from a plain-language brief
 */
export function recommendLandingArchetype(briefInput = '') {
    const raw = typeof briefInput === 'object' && briefInput !== null
        ? [briefInput.brief, briefInput.audience, briefInput.productType, briefInput.industry].filter(Boolean).join(' ')
        : String(briefInput || '');
    const q = raw.toLowerCase();

    let chosenKey = 'blueprint';
    let rationale = 'Defaulted to Blueprint Technical Grid for clear mechanism-first positioning and radical scope honesty.';

    if (/(founder\s+letter|sales\s+letter|workshop|cohort|masterclass|bootcamp|consulting|coaching|advisory|webinar|course|training|lead\s+magnet|khóa\s+học|khoa\s+hoc|hội\s+thảo|hoi\s+thao|tư\s+vấn|tu\s+van)/.test(q)) {
        chosenKey = 'landing_lead';
        rationale = 'Long-form founder sales letter (700-820px column, 10-chapter arc, single repeated CTA) maximizes trust for workshops, cohorts, and high-ticket advisory offers.';
    } else if (/(spa|clinic|salon|dental|bakery|cafe|coffee|restaurant|f&b|pos|retail|shop|local|smb|booking|homestay|hotel|zalo|vietqr|sepay|accounting|payroll|hr|nha\s+hang|phong\s+kham|ke\s+toan|tiem|ban\s+hang)/.test(q)) {
        chosenKey = 'smb_saas';
        rationale = 'Warm SMB & Local SaaS (daylight cream ground, Vietnamese-safe Be Vietnam Pro, local proof & Zalo/VietQR integrations) fits approachable business & local service software.';
    } else if (/(cli|api|sdk|devtool|developer|dev\s+saas|infra|infrastructure|open[- ]source|compiler|database|linter|harness|github|protocol|backend|devops|kubernetes|framework)/.test(q)) {
        chosenKey = 'blueprint';
        rationale = 'Blueprint Technical Grid (hairline grid, live code/CLI proof, Best For / Not For block) earns trust with skeptical engineering and developer audiences.';
    } else if (/(ai|studio|flagship|creative|hardware|product\s+stage|dark|obsidian|analytics|video|audio|design\s+tool|spatial|3d|saas|platform)/.test(q)) {
        chosenKey = 'dark_glow';
        rationale = 'Dark Glow Product Stage (near-black tinted canvas, directional lighting, product-in-motion reveal) spotlights high-precision software and AI workbenches.';
    }

    const archetype = LANDING_ARCHETYPES[chosenKey];
    return {
        brief: raw || 'general landing page',
        archetype,
        recommendedTheme: archetype.default_theme,
        surfaceMode: archetype.surface_mode,
        rationale,
        referenceFile: `references/landing/${archetype.reference_file}`,
        allArchetypes: Object.keys(LANDING_ARCHETYPES)
    };
}

/**
 * Read or list the 6 Cleanroom Landing Page reference specifications
 */
export function getLandingReference(topic = 'list') {
    if (!fs.existsSync(LANDING_REFS_DIR)) {
        return { found: false, count: 0, files: [] };
    }

    const files = fs.readdirSync(LANDING_REFS_DIR)
        .filter(f => f.endsWith('.md'))
        .sort();

    const norm = String(topic || 'list').trim().replace(/\.md$/i, '');
    if (!norm || norm === 'list') {
        return {
            found: true,
            count: files.length,
            files
        };
    }

    const aliasMap = {
        dark_glow: 'dark-glow',
        smb_saas: 'smb-saas',
        landing_lead: 'lead'
    };
    const lookup = (aliasMap[norm.toLowerCase()] || norm.toLowerCase()) + '.md';
    const match = files.find(f => f.toLowerCase() === lookup);

    if (!match) {
        return {
            found: false,
            topic: norm,
            available: files
        };
    }

    return {
        found: true,
        topic: match,
        content: fs.readFileSync(path.join(LANDING_REFS_DIR, match), 'utf-8')
    };
}

/**
 * Generate a multi-page SITE.md architecture blueprint keeping routes, surface modes,
 * navigation slots, and DESIGN.md tokens coherent across an entire site.
 */
export function generateSiteArchitectureMD(options = {}) {
    const siteName = options.siteName || options.name || 'AgentSea Platform';
    const domain = options.domain || 'example.com';
    const brief = options.brief || '';
    const rec = options.archetype && LANDING_ARCHETYPES[options.archetype]
        ? { archetype: LANDING_ARCHETYPES[options.archetype], recommendedTheme: LANDING_ARCHETYPES[options.archetype].default_theme }
        : recommendLandingArchetype(brief || siteName);
    const themeKey = options.theme || rec.recommendedTheme;

    const routes = Array.isArray(options.routes) && options.routes.length > 0
        ? options.routes
        : [
            { path: '/', title: 'Home', mode: rec.archetype.surface_mode, primaryJob: 'Communicate core value proposition and route visitors to primary conversion action.' },
            { path: '/pricing', title: 'Pricing', mode: 'persuade', primaryJob: 'Compare plans cleanly with tabular-nums and transparent scope boundaries.' },
            { path: '/docs', title: 'Documentation', mode: 'read', primaryJob: 'Structured 65ch reading column with instant copyable commands and search.' },
            { path: '/app', title: 'Workspace Dashboard', mode: 'operate', primaryJob: 'Daily operational workspace using an opaque 10-Face dashboard layout.' },
            { path: '/contact', title: 'Contact / Apply', mode: 'persuade', primaryJob: 'Single low-friction inquiry or booking form with accessible autocomplete.' }
        ];

    const routeRows = routes.map(r => `| \`${r.path}\` | ${r.title} | \`${r.mode || 'persuade'}\` | ${r.primaryJob || r.purpose || 'Core user flow'} |`).join('\n');

    return `# SITE.md — Multi-Page Architecture Blueprint (${siteName})

> **Generated by VibeDesign-Harness v4.0.0**
> **Primary Domain:** \`${domain}\` | **Landing Archetype:** \`${rec.archetype.id}\` (${rec.archetype.name}) | **Theme Token Lock:** \`${themeKey}\`

---

## 1. Paired Context Anchors
- **Visual System:** \`DESIGN.md\` (locked color polarity, typography scale, spacing rhythm, and radii)
- **Product Strategy:** \`PRODUCT.md\` (audience, primary outcome, voice guardrails, non-goals)
- **Standing Remediation Chart:** \`.vibe-design/chart.md\` (stack inventory, accepted waivers, off-limits regions)

## 2. Sitemap & Surface Mode Contract

| Route | Page Title | Surface Mode | Primary User Job |
| :--- | :--- | :--- | :--- |
${routeRows}

## 3. Shared Chrome & Optical Alignment Lock
- **Header Chrome:** Single sticky bar (\`h-16\`), maximum 4-5 top-level navigation links, 1 primary CTA. Functional Layer translucency allowed only on header/dialogs with \`prefers-reduced-transparency\` opaque fallback.
- **Outer Edge Alignment:** Every marketing route shares identical outer content rails (\`max-w-7xl mx-auto px-6\`, or \`max-w-[760px]\` for long-form letter routes) so navigation never jumps horizontally between pages.
- **Footer Chrome:** Quiet single-tier or 3-column link map with credits placed on one unobtrusive line.
- **Honest Placeholder Contract:** Never fabricate metrics, customer quotes, phone numbers, or VAT IDs — mark pending real content explicitly as \`[need: ...]\`.

## 4. Pre-Ship Verification Gates
1. \`npx vibe-design-harness scan .\` — 0 Floor findings, 0 unwaived Reflex findings.
2. \`npx vibe-design-harness verify-interactive ./dist --require-browser\` — 0 Token-by-Intent, Alignment Lens, or Root Overflow-Clip Lift failures.
3. \`npx vibe-design-harness probe <url> --quick\` — Verified across 1440px, 1024px, 768px, and 390px viewports.
`;
}

// ============================================================================
// 2. ZERO-SLOP LANDING PAGE SCAFFOLDER (HTML & REACT TSX)
// ============================================================================

export function scaffoldLandingPage(options = {}) {
    const archetypeObj = options.archetype && LANDING_ARCHETYPES[options.archetype]
        ? LANDING_ARCHETYPES[options.archetype]
        : null;
    const themeKey = options.theme || (archetypeObj ? archetypeObj.default_theme : 'linear');
    const baseTheme = getTheme(themeKey);
    const customAccent = options.customAccent || null;
    const theme = customAccent ? { ...baseTheme, accent: customAccent } : baseTheme;
    const title = options.title || `${theme.name} • Design System`;
    const brand = options.brand || 'VIBE';
    const heroTitle = options.heroTitle || 'Autonomous Software Without Design Slop';
    const heroSubtitle = options.heroSubtitle || 'Deterministic quality harness enforcing 130+ tiered gates across web, dashboard, and native mobile interfaces in milliseconds.';
    const framework = (options.framework || 'html').toLowerCase();

    if (framework === 'react' || framework === 'tsx') {
        const isDark = theme.color_mode === 'dark';
        const tsxCode = `'use client';

import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Layers } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-dvh ${isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-900'} antialiased font-sans selection:bg-zinc-800 selection:text-white">
      {/* 1. Header Navigation (Functional Layer Glass) */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b ${isDark ? 'border-zinc-800/80 bg-zinc-950/80' : 'border-zinc-200/80 bg-white/80'}">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg ${isDark ? 'bg-white text-zinc-950' : 'bg-zinc-950 text-white'} flex items-center justify-center font-bold text-sm tracking-wider shadow-sm">
              ${brand.slice(0, 2).toUpperCase()}
            </div>
            <span className="font-bold tracking-tight text-lg">${brand}</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-600'}">
            <a href="#features" className="${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors duration-200">Harness</a>
            <a href="#themes" className="${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors duration-200">Design Systems</a>
            <a href="#pricing" className="${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors duration-200">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <button type="button" className="px-4 py-2 text-sm font-medium ${isDark ? 'text-zinc-300 hover:text-white' : 'text-zinc-700 hover:text-zinc-950'} transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">Sign In</button>
            <button type="button" className="px-4 py-2 text-sm rounded-lg ${isDark ? 'bg-white text-zinc-950 hover:bg-zinc-200' : 'bg-zinc-950 text-white hover:bg-zinc-800'} transition-colors duration-200 shadow-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <main>
        <section className="relative pt-24 pb-20 px-6 max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            ${heroTitle}
          </h1>
          <p className="text-lg md:text-xl ${isDark ? 'text-zinc-400' : 'text-zinc-600'} max-w-3xl mx-auto mb-10 font-normal leading-relaxed">
            ${heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button type="button" className="w-full sm:w-auto px-8 py-3.5 rounded-xl ${isDark ? 'bg-white text-zinc-950 hover:bg-zinc-200' : 'bg-zinc-950 text-white hover:bg-zinc-800'} font-bold transition-[transform,opacity,background-color] duration-200 active:scale-[0.98] shadow-sm flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
              <span>Explore Playground</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" className="w-full sm:w-auto px-8 py-3.5 rounded-xl border ${isDark ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800' : 'border-zinc-300 bg-zinc-50 text-zinc-900 hover:bg-zinc-100'} font-medium transition-[transform,opacity,background-color] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
              View Design Tokens
            </button>
          </div>
        </section>

        {/* 3. Core Capabilities Grid (100% Opaque Content Layer) */}
        <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Engineered for Studio Craft</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <div className="p-8 rounded-2xl border ${isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}">
              <ShieldCheck className="w-8 h-8 ${isDark ? 'text-zinc-200' : 'text-zinc-800'} mb-4" />
              <h3 className="text-xl font-bold mb-2">130+ Tiered Gates</h3>
              <p className="text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'} leading-relaxed">Deterministic Floor, Reflex, and Advisory rules scanning Web, iOS, Android, Flutter, and React Native in milliseconds.</p>
            </div>
            <div className="p-8 rounded-2xl border ${isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}">
              <Layers className="w-8 h-8 ${isDark ? 'text-zinc-200' : 'text-zinc-800'} mb-4" />
              <h3 className="text-xl font-bold mb-2">16 Design Systems</h3>
              <p className="text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'} leading-relaxed">Editorial Signal, AMOLED Obsidian, Swiss Minimalism, Quiet Luxury, Nordic Clean, and 4 brand-preserving style systems.</p>
            </div>
            <div className="p-8 rounded-2xl border ${isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}">
              <Zap className="w-8 h-8 ${isDark ? 'text-zinc-200' : 'text-zinc-800'} mb-4" />
              <h3 className="text-xl font-bold mb-2">28 Design Commands</h3>
              <p className="text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'} leading-relaxed">Structured review, triage, treatment, chart persistence, and 4 Surface Modes exposed via CLI and 27 MCP tools.</p>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Footer */}
      <footer className="border-t ${isDark ? 'border-zinc-800/80 text-zinc-500' : 'border-zinc-200 text-zinc-600'} py-12 px-6 text-center text-xs">
        <p>© 2026 ${brand}. Built with VibeDesign-Harness v4.0.0.</p>
      </footer>
    </div>
  );
}
`;
        const lintResult = checkFile(tsxCode);
        return {
            theme: theme.name,
            theme_key: themeKey,
            archetype: archetypeObj ? archetypeObj.id : null,
            framework: 'react',
            lint_passed: lintResult.passed,
            lint_violations: lintResult.errors,
            lint_warnings: lintResult.warnings,
            code: tsxCode,
            html: tsxCode
        };
    }

    // Default HTML assembler
    const navbarHtml = getComponent('navbar_minimal', theme, { brand });
    const heroHtml = getComponent('hero_spotlight', theme, { title: heroTitle, subtitle: heroSubtitle });
    const bentoHtml = getComponent('bento_grid', theme, {});
    const pricingHtml = getComponent('pricing_matrix', theme, {});
    const footerHtml = getComponent('footer_minimal', theme, { brand });

    const fullHtml = `<!DOCTYPE html>
<html lang="en" class="${theme.color_mode === 'dark' ? 'dark' : ''}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,800;1,600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, sans-serif;
            background-color: ${theme.bg || (theme.color_mode === 'dark' ? '#08090a' : '#ffffff')};
            color: ${theme.textMain || (theme.color_mode === 'dark' ? '#f4f4f5' : '#09090b')};
        }
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                transition-duration: 0.01ms !important;
            }
        }
        @media (prefers-reduced-transparency: reduce) {
            header {
                backdrop-filter: none !important;
                background-color: ${theme.bg || '#08090a'} !important;
            }
        }
    </style>
</head>
<body class="${theme.color_mode === 'dark' ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-900'} antialiased selection:bg-zinc-800 selection:text-white">
    ${navbarHtml}
    <main>
      ${heroHtml}
      ${bentoHtml}
      ${pricingHtml}
    </main>
    ${footerHtml}
</body>
</html>`;

    const lintResult = checkFile(fullHtml);

    return {
        theme: theme.name,
        theme_key: themeKey,
        archetype: archetypeObj ? archetypeObj.id : null,
        framework: 'html',
        lint_passed: lintResult.passed,
        lint_violations: lintResult.errors,
        lint_warnings: lintResult.warnings,
        html: fullHtml,
        code: fullHtml
    };
}

export default {
    LANDING_ARCHETYPES,
    recommendLandingArchetype,
    getLandingReference,
    generateSiteArchitectureMD,
    scaffoldLandingPage
};
