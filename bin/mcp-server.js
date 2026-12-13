#!/usr/bin/env node
/**
 * VibeDesign-Harness — Unified Multi-Stack UI/UX Design System, Unslop-VN Copy Guard,
 * ShipCheck AEO, Local Design Ledger, Treatment Engine, App/Mobile Architecture & Scroll Choreography
 * MCP Server (v4.5.0 — 33 Tools)
 */
import readline from 'readline';
import {
    lintUI,
    fixUI,
    scanProjectUI,
    listStyleSystems,
    applyStyleDirection,
    generateProjectChart,
    readProjectChart,
    saveProjectChart,
    diagnoseUIProject,
    recordVisitReport,
    compareVisits,
    getAntiSlopReference,
    checkVietnameseFontSupport,
    generateDesignMD,
    generateProductMD,
    listDesignCommands,
    getDesignCommand,
    recommendSurfaceMode,
    classifySurfaceKind,
    evaluatePreEmitCritique,
    recommendLandingArchetype,
    getLandingReference,
    generateSiteArchitectureMD,
    scaffoldLandingPage,
    fetchRemoteRules,
    recommendDashboardSystem,
    recommendMobileSystem,
    generateAppTokensCSS,
    getAppUIReference,
    runLiveUIProbe,
    scaffoldDashboardApp,
    scaffoldMobileApp,
    recommendScrollChoreography,
    verifyScrollFingerprint,
    getScrollChoreographyReference,
    scaffoldScrollStoryPage,
    TWO_LAYER_MATERIAL_SPEC,
    DEFAULT_DTCG_TOKENS,
    extractDesignSystemFromRepo,
    compileDTCGTokens,
    generateDesignPreviewHTML,
    analyzeVietnameseCopy,
    getThreeRedZonesTemplate,
    listVnPresets,
    getVnPreset,
    runShipCheck,
    listUiTemplates,
    getUiTemplate,
    ensureProject,
    recordAuditEntry,
    recordStoryFrame,
    getLedgerHistory,
    getLedgerTrend
} from '../index.js';
import fs from 'fs';
import path from 'path';

const SERVER_INFO = {
    name: 'vibe-design-harness-mcp',
    version: '4.5.0',
};

const listToolsHandler = async () => {
    return {
        tools: [
            // --- EXISTING 20 CORE v3.2.0 TOOLS (100% BACKWARD COMPATIBLE) ---
            {
                name: 'lint_ui_aesthetic',
                description: 'Deterministic zero-token 130+ tiered gate UI/UX, Dashboard & Native Mobile anti-slop linter for HTML/JSX/CSS/Swift/Kotlin/Dart.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        filePathOrContent: {
                            type: 'string',
                            description: 'Path to the UI source file OR raw code string to audit.',
                        },
                        scope: {
                            type: 'string',
                            description: 'Optional detector scope: all, color, layout, type, motion, copy, truth, slop, a11y, native, mobile, dashboard, material, design-system, landing.',
                            default: 'all',
                        },
                        stack: {
                            type: 'string',
                            description: 'Optional target stack filter: all, web, ios, android, flutter, react-native.',
                        },
                        includeAdvisory: {
                            type: 'boolean',
                            description: 'Include advisory polish warnings (default true).',
                            default: true,
                        },
                        autoFix: {
                            type: 'boolean',
                            description: 'Whether to also return auto-remediated code for fixable patterns.',
                            default: false,
                        },
                        useRemoteRules: {
                            type: 'boolean',
                            description: 'Whether to fetch and apply latest remote anti-slop rules.',
                            default: false,
                        },
                    },
                    required: ['filePathOrContent'],
                },
            },
            {
                name: 'generate_design_system',
                description: 'Generates paired DESIGN.md and PRODUCT.md token specifications for AI coding agents across 17 themes (including amoled_obsidian).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        theme: { type: 'string', default: 'ags_editorial' },
                        brandName: { type: 'string', default: 'AgentSea' },
                        customAccent: { type: 'string' },
                    },
                },
            },
            {
                name: 'scaffold_landing_page',
                description: 'Assembles a complete, high-converting, zero-slop landing page in HTML or React TSX.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        theme: {
                            type: 'string',
                            description: 'Design theme: ags_editorial, amoled_obsidian, minimalism, luxury_editorial, luxury_gold, apple_luxury, modern_clean, linear, stripe, vercel, airbnb, neo_brutalism, nordic_clean, zen_japanese, glassmorphism_dark, cyberpunk.',
                            default: 'ags_editorial',
                        },
                        archetype: {
                            type: 'string',
                            description: 'Optional landing archetype: blueprint, dark_glow, smb_saas, landing_lead.',
                        },
                        framework: {
                            type: 'string',
                            description: 'Output format: html or react (TSX)',
                            default: 'html',
                        },
                        title: { type: 'string', description: 'Web page title' },
                        brand: { type: 'string', description: 'Brand name' },
                        heroTitle: { type: 'string', description: 'Hero main headline' },
                        heroSubtitle: { type: 'string', description: 'Hero sub-headline' },
                        customAccent: { type: 'string', description: 'Custom hex accent color override' },
                    },
                },
            },
            {
                name: 'recommend_dashboard_system',
                description: 'Recommends the optimal App Dashboard Face (from 10 Named Faces across 5 Axes), Screen Content Layout (12 job-driven layouts), and WCAG-verified Industry Accent Palette.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        userRole: { type: 'string', description: 'Who uses the app (e.g. accountant, spa owner, NOC shift operator, B2B sales).' },
                        primaryJob: { type: 'string', description: 'Main job on this screen (e.g. overview, data table, ticket queue, kanban, calendar, analytics, settings form).' },
                        industry: { type: 'string', description: 'Industry vertical (e.g. finance, clinic, food, spa, retail, education, real estate, logistics, hr, crm, travel).' },
                        navCount: { type: 'number', description: 'Number of top-level navigation items (default 5).', default: 5 },
                        allowExperimental: { type: 'boolean', description: 'Whether to include experimental faces (Inset, Paper, Float, Rail, Topbar, Editorial).', default: false },
                    },
                },
            },
            {
                name: 'scaffold_dashboard_app',
                description: 'Assembles a zero-slop App Dashboard screen (HTML or React TSX) adhering to the 10-Face Architecture, unified metric strip, asymmetric widget grid, and 19 Locked Rules.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        face: { type: 'string', description: 'Dashboard face: clean, dark_sidebar, soft, midnight, inset, paper, float, rail, topbar, editorial.', default: 'clean' },
                        framework: { type: 'string', description: 'Output format: html or react (TSX).', default: 'html' },
                        brand: { type: 'string', description: 'Workspace / Brand name.', default: 'AgentSea Workspace' },
                        title: { type: 'string', description: 'Page title (`text-xl`).', default: 'Tổng quan vận hành' },
                        accent: { type: 'string', description: 'Brand accent key: blue, indigo, violet, fuchsia, teal, green, orange, neutral.', default: 'indigo' },
                    },
                },
            },
            {
                name: 'recommend_mobile_system',
                description: 'Recommends the optimal Mobile App Face (9 Named Faces), Mobile Tab Bar Style (6 styles), Industry Accent Palette, and HTML Prototype Template (J1-J19).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        userRole: { type: 'string', description: 'Target mobile user (e.g. consumer ordering coffee, language learner, meditation listener).' },
                        primaryJob: { type: 'string', description: 'Main job in the mobile app (e.g. log expense, order food, book homestay, daily quiz).' },
                        industry: { type: 'string', description: 'Industry vertical (e.g. finance, food, travel, education, wellness, logistics).' },
                        platform: { type: 'string', description: 'Target platform viewport: ios (390x844) or android (412x915).', default: 'ios' },
                        showcaseMode: { type: 'boolean', description: 'Whether to enable showcase presentation mode (J18).', default: false },
                    },
                },
            },
            {
                name: 'scaffold_mobile_app',
                description: 'Scaffolds a multi-screen interactive Mobile App HTML Prototype inside a 390x844 phone frame + Desktop Flow Board (>=900px) using cleanroom mobile prototype templates.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        face: { type: 'string', description: 'Mobile face: clean, photo, playful, immersive, brand, tinted, glow, mono, editorial.', default: 'clean' },
                        title: { type: 'string', description: 'Optional HTML document title override.' },
                        accent: { type: 'string', description: 'Optional brand accent key (blue, indigo, violet, fuchsia, teal, green, orange) or hex.' },
                    },
                },
            },
            {
                name: 'generate_app_tokens_css',
                description: 'Generates the complete Tailwind v4 `tokens.css` stylesheet (:root, .dark, .force-light/.force-dark, @theme inline, semantic danger/error/warning/success tokens, and 4px autohide scrollbar).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        face: { type: 'string', description: 'Dashboard face (clean, dark_sidebar, soft, midnight, etc.).', default: 'clean' },
                        accent: { type: 'string', description: 'Accent color key (neutral, blue, indigo, violet, fuchsia, teal, green, orange) or hex.', default: 'neutral' },
                    },
                },
            },
            {
                name: 'get_app_ui_reference',
                description: 'Reads or lists the 97 Cleanroom App, Dashboard & Mobile UI/UX reference specifications.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        topic: { type: 'string', description: 'Reference key or "list" to browse all 97 cleanroom reference files.', default: 'list' },
                    },
                },
            },
            {
                name: 'recommend_scroll_choreography',
                description: 'Recommends a 60fps Scroll Choreography Blueprint: selects from 5 Scroll Grammars, 8 Visual Worlds, and 16 Choreography Devices (`data-sc-*`).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        brief: { type: 'string', description: 'Project or brand brief.' },
                        grammar: { type: 'string', description: 'Optional grammar override.' },
                        world: { type: 'string', description: 'Optional visual world override.' },
                    },
                },
            },
            {
                name: 'scaffold_scroll_story',
                description: 'Scaffolds a complete 60fps Scrollytelling HTML page powered by the zero-dependency VibeScroll runtime (`vibe-scroll.js` + `vibe-scroll.css`).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        brandName: { type: 'string', default: 'AETHER' },
                        headline: { type: 'string', default: 'Precision engineered for the next frontier.' },
                        subheadline: { type: 'string', default: 'Scroll-linked choreography, tactile surfaces, and zero-jank 60fps motion.' },
                        ctaLabel: { type: 'string', default: 'Request Early Access' },
                        grammar: { type: 'string', default: 'filmic_six_act' },
                        world: { type: 'string', default: 'low_key_cinematic' },
                        inlineRuntime: { type: 'boolean', default: false },
                    },
                },
            },
            {
                name: 'get_scroll_choreography_reference',
                description: 'Reads or lists the 14 Cleanroom Scroll Choreography specifications & runtime files.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        topic: { type: 'string', description: 'Reference topic or "list".', default: 'list' },
                    },
                },
            },
            {
                name: 'verify_scroll_fingerprint',
                description: 'Validates a planned scrollytelling build against prior builds on the 6 Uniqueness Fingerprint dimensions (>= 4/6 differences required).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        candidate: { type: 'object', description: 'Candidate build dimensions object.' },
                        existingRows: { type: 'array', items: { type: 'object' }, description: 'Array of prior fingerprint objects.' },
                    },
                    required: ['candidate'],
                },
            },
            {
                name: 'run_live_ui_probe',
                description: 'Runs or returns the CLI command for the Playwright multi-viewport live DOM & WCAG inspector (`scripts/probe.mjs`).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        url: { type: 'string', description: 'Live URL to inspect (leave empty or set dryRun=true to get CLI command & flags).' },
                        quick: { type: 'boolean', default: true },
                        mobile: { type: 'boolean', default: false },
                        stress: { type: 'boolean', default: false },
                        dark: { type: 'boolean', default: false },
                        dryRun: { type: 'boolean', default: false },
                    },
                },
            },
            {
                name: 'run_design_command',
                description: 'Executes one of the 28 unified UI/UX design & remediation commands (audit, critique, review, scan, follow-up, init, shape, chart, layout, document, extract, treat, style, colorize, typeset, distill, bolder, quieter, clarify, polish, animate, delight, overdrive, harden, adapt, onboard, optimize, visualize).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        command: {
                            type: 'string',
                            description: 'Command name (or "list" to return all 28 commands).',
                        },
                    },
                    required: ['command'],
                },
            },
            {
                name: 'check_vietnamese_font',
                description: 'Validates whether a font family supports the full Vietnamese Unicode range (U+0102–U+1EF9, 134 stacked diacritics) and returns a safe UI replacement if blacklisted.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        fontName: { type: 'string', description: 'Font family name or CSS font stack.' },
                    },
                    required: ['fontName'],
                },
            },
            {
                name: 'extract_design_system_from_repo',
                description: 'Reverse-engineers a complete DESIGN.md specification, color luminance roles, CSS custom properties, Tailwind configs (.cjs/.mjs/.cts/.mts), and native SwiftUI/Compose/Flutter tokens with optional preserveExisting protection.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        targetPath: { type: 'string', description: 'Directory or file path to scan.' },
                        projectName: { type: 'string', description: 'Optional project name for the DESIGN.md header.' },
                        preserveExisting: { type: 'boolean', description: 'Detect existing DESIGN.md and return merge guidance instead of overwriting.', default: true },
                    },
                    required: ['targetPath'],
                },
            },
            {
                name: 'compile_dtcg_tokens',
                description: 'Compiles a W3C DTCG 3-tier token tree (Primitive -> Semantic -> Component + Dark + optional AMOLED True-Black) into deterministic CSS variables.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        tokenTree: { type: 'object', description: 'Optional custom W3C DTCG JSON object.' },
                        amoled: { type: 'boolean', description: 'Emit .amoled true-black (#000000) overrides.', default: false },
                    },
                },
            },
            {
                name: 'generate_design_preview_html',
                description: 'Generates a self-contained HTML Interactive Visual & Motion Thesis Preview page (SVG Cubic-Bezier plot, live motion replay, Light/Dark/AMOLED WCAG swatches, and 5-state button matrix).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        brandName: { type: 'string', default: 'AgentSea Studio' },
                        thesis: { type: 'string' },
                        primaryHex: { type: 'string', default: '#4f46e5' },
                        durationMs: { type: 'number', default: 320 },
                    },
                },
            },
            {
                name: 'get_two_layer_material_spec',
                description: 'Returns the 2-Layer Spatial Material Discipline (Functional Liquid Glass, Opaque Content Layer, Heritage Tactile Craft) and cross-platform adapters.',
                inputSchema: {
                    type: 'object',
                    properties: {},
                },
            },

            // --- 7 NEW v4.0.0 TOOLS (TOTAL = 27 TOOLS) ---
            {
                name: 'scan_multistack_ui',
                description: 'Scans an entire Web (React/Next/Vue/Svelte/Astro/Angular/HTML/CSS) and Native Mobile (iOS SwiftUI/UIKit, Android Compose/XML, Flutter, React Native) project using 130+ tiered Floor/Reflex/Advisory gates and waiver validation.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        targetPath: { type: 'string', description: 'Project directory or UI source file to scan.' },
                        stack: { type: 'string', description: 'Optional stack filter: web, ios, android, flutter, react-native.' },
                        includeAdvisory: { type: 'boolean', default: true },
                        strictAdvisory: { type: 'boolean', default: false },
                        maxFiles: { type: 'number', default: 250 },
                    },
                    required: ['targetPath'],
                },
            },
            {
                name: 'diagnose_and_triage_ui',
                description: 'Runs 5-axis UI diagnosis (Task path, Truthfulness, Platform fit, Visual craft, Motion & states), classifies Heavy/Light/Healthy triage, optionally saves a visit report to .vibe-design/visits/, and compares against the prior visit.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        targetPath: { type: 'string', description: 'Directory or file to diagnose.' },
                        recordVisit: { type: 'boolean', description: 'Save visit report into .vibe-design/visits/.', default: false },
                        scopeLabel: { type: 'string', description: 'Slug label for the visit filename.', default: 'project' },
                        comparePrevious: { type: 'boolean', description: 'Compare latest vs. previous visit scores.', default: false },
                    },
                    required: ['targetPath'],
                },
            },
            {
                name: 'get_style_system',
                description: 'Lists or builds a Brand-Preserving Style Direction Plan for one of the 4 style systems (material_you, ios_native, monochrome, editorial) without replacing brand color or logo.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        style: { type: 'string', description: 'Style ID/alias (material_you, ios_native, monochrome, editorial) or "list".', default: 'list' },
                        brandColor: { type: 'string', description: 'User brand primary hex color to preserve.' },
                        brandFont: { type: 'string', description: 'User brand display typeface to preserve.' },
                        platform: { type: 'string', description: 'Target platform (web, ios, android, flutter, react-native).', default: 'web' },
                        product: { type: 'string', description: 'Short product description for the 5-line Direction.' },
                        use: { type: 'string', description: 'Primary usage context for the 5-line Direction.' },
                    },
                },
            },
            {
                name: 'manage_project_chart',
                description: 'Reads, generates, or saves the standing .vibe-design/chart.md project context (stacks, top tasks, brand lock, style, accepted waivers, off-limits regions).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        action: { type: 'string', enum: ['read', 'save', 'generate'], default: 'read' },
                        projectRoot: { type: 'string', description: 'Project root directory.' },
                        brandColor: { type: 'string' },
                        brandType: { type: 'string' },
                        style: { type: 'string' },
                        topTasks: { type: 'array', items: { type: 'string' } },
                        usersContext: { type: 'string' },
                        accepted: { type: 'array', items: { type: 'object' } },
                        offLimits: { type: 'array', items: { type: 'string' } },
                    },
                },
            },
            {
                name: 'recommend_landing_archetype',
                description: 'Recommends the optimal Landing Page Archetype (blueprint, dark_glow, smb_saas, landing_lead), optionally generates a multi-page SITE.md blueprint, or fetches one of the 6 landing references.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        brief: { type: 'string', description: 'Product or business brief (e.g. "local spa booking", "developer CLI", "founder workshop letter").' },
                        generateSiteMD: { type: 'boolean', description: 'Include generated SITE.md multi-page architecture.', default: false },
                        siteName: { type: 'string', description: 'Site name for SITE.md.' },
                        domain: { type: 'string', description: 'Primary domain for SITE.md.' },
                        landingRefTopic: { type: 'string', description: 'Optional landing reference topic (list, blueprint, dark-glow, smb-saas, lead, sections, motion).' },
                    },
                },
            },
            {
                name: 'get_antislop_reference',
                description: 'Reads or lists the 14 Cleanroom Multi-Stack Anti-Slop & Treatment reference guides (references/anti-slop/*) or 6 Landing reference guides (collection: "landing").',
                inputSchema: {
                    type: 'object',
                    properties: {
                        topic: { type: 'string', description: 'Topic name or "list".', default: 'list' },
                        collection: { type: 'string', enum: ['anti-slop', 'landing'], default: 'anti-slop' },
                    },
                },
            },
            {
                name: 'evaluate_pre_emit_critique',
                description: 'Evaluates the 6-Axis Pre-Emit Critique Gate (Philosophy, Hierarchy, Execution, Specificity, Restraint, Variety — all axes must score >= 3) and optionally recommends Surface Mode & Business Kind from a brief.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        scores: {
                            type: 'object',
                            description: 'Scores 1-5 for philosophy, hierarchy, execution, specificity, restraint, variety.',
                        },
                        brief: { type: 'string', description: 'Optional brief to classify Surface Mode and Business Kind.' },
                        fixTaken: { type: 'string', description: 'Optional note describing revision applied.' },
                    },
                    required: ['scores'],
                },
            },

            // --- 4 NEW v4.5.0 TOOLS (TOTAL = 31 TOOLS) ---
            {
                name: 'shipcheck',
                description: 'Audits a local web directory, HTML file, or live HTTP(S) URL and scores 0–100 across 5 axes: AI Search/AEO (llms.txt, robots.txt, JSON-LD), Vietnam Social Share (OG tags), Vietnamese Language & Font Guard, Vibe-Code Security, and Composite UI Slop.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        target: { type: 'string', description: 'Local directory path, HTML file path, or live HTTP(S) URL.' },
                        staticOnly: { type: 'boolean', description: 'Use static HTTP fetch without Playwright for URLs.', default: true },
                        recordToLedger: { type: 'boolean', description: 'Persist audit score into .vibe-design/ledger.db (or .jsonl fallback).', default: false },
                    },
                    required: ['target'],
                },
            },
            {
                name: 'check_copy_vn',
                description: 'Scans Vietnamese copy (raw text, Markdown, or HTML file/string) against 44 AI-slop phrase patterns, >45-word mobile paragraphs, and bro-poetry runs; returns a 0–100 naturalness score, fix prompt, and optional 3 Red Zones safety template.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        textOrFilePath: { type: 'string', description: 'Vietnamese text, HTML string, or path to a local file.' },
                        includeRedZonesTemplate: { type: 'boolean', description: 'Include the 3 Red Zones safety guard template (Money, Production Data, Secrets/Publish).', default: false },
                        maxWordsPerParagraph: { type: 'number', description: 'Mobile paragraph word budget (default 45).', default: 45 },
                    },
                    required: ['textOrFilePath'],
                },
            },
            {
                name: 'list_vn_presets',
                description: 'Lists all 12 Vietnam industry DESIGN.md presets (presets/vn-design-md/*.md) or returns the full DESIGN.md specification for a requested industry slug (e.g. spa-tham-my, nha-khoa, fnb-nha-hang, saas-b2b).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        slug: { type: 'string', description: 'Optional industry preset slug (omit or pass "list" to return all 12 presets).', default: 'list' },
                    },
                },
            },
            {
                name: 'design_ledger',
                description: 'Reads quality score progression, records a new audit or story frame, or registers project Direction 5 Lines in local .vibe-design/ledger.db (node:sqlite) with automatic .vibe-design/ledger.jsonl fallback.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        action: { type: 'string', enum: ['trend', 'history', 'record_audit', 'record_frame', 'upsert_project'], default: 'trend' },
                        projectRoot: { type: 'string', description: 'Project root directory containing .vibe-design/.' },
                        storage: { type: 'string', enum: ['sqlite', 'jsonl'], description: 'Optional storage backend override.' },
                        limit: { type: 'number', description: 'Maximum audits to return (default 20).', default: 20 },
                        audit: { type: 'object', description: 'Audit payload when action="record_audit".' },
                        frame: { type: 'object', description: 'Story frame payload when action="record_frame".' },
                        project: { type: 'object', description: 'Project payload when action="upsert_project".' },
                    },
                },
            },
            {
                name: 'list_ui_templates',
                description: 'Lists all 22 curated anti-slop MIT UI templates (landing, web-app, mobile-app, mobile-component, design-system, pricing) with optional category, stack, multiFile, or search query filter.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        category: { type: 'string', description: 'Optional category filter (landing, web-app, mobile-app, mobile-component, design-system, pricing).' },
                        stack: { type: 'string', description: 'Optional stack filter (e.g. html-css-js, html-tailwind-v4, css-oklch).' },
                        query: { type: 'string', description: 'Optional keyword search across slug, title, and description.' },
                        multiFile: { type: 'boolean', description: 'Filter multi-file interactive packs (true) or single-file templates (false).' },
                    },
                },
            },
            {
                name: 'get_ui_template',
                description: 'Returns full metadata, config file list, directory file tree, and optional entry source code for a curated MIT UI template by slug (e.g. landing-atmospheric-dark, app-kanban-board, pricing-saas-3col).',
                inputSchema: {
                    type: 'object',
                    properties: {
                        slug: { type: 'string', description: 'Template slug from list_ui_templates.' },
                        includeContent: { type: 'boolean', description: 'Include entry HTML/CSS source code (default true).', default: true },
                    },
                    required: ['slug'],
                },
            },
        ],
    };
};

const callToolHandler = async (request) => {
    const { name, arguments: args = {} } = request.params || {};

    if (name === 'check_vietnamese_font') {
        const res = checkVietnameseFontSupport(args.fontName);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'scaffold_landing_page') {
        const res = scaffoldLandingPage({
            theme: args.theme || 'ags_editorial',
            archetype: args.archetype,
            framework: args.framework || 'html',
            title: args.title,
            brand: args.brand,
            heroTitle: args.heroTitle,
            heroSubtitle: args.heroSubtitle,
            customAccent: args.customAccent
        });
        return { content: [{ type: 'text', text: typeof res === 'string' ? res : JSON.stringify(res, null, 2) }] };
    }

    if (name === 'recommend_dashboard_system') {
        const res = recommendDashboardSystem(args);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'scaffold_dashboard_app') {
        const res = scaffoldDashboardApp(args);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'recommend_mobile_system') {
        const res = recommendMobileSystem(args);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'scaffold_mobile_app') {
        const res = scaffoldMobileApp(args);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'generate_app_tokens_css') {
        const res = generateAppTokensCSS(args);
        return { content: [{ type: 'text', text: res.css }] };
    }

    if (name === 'get_app_ui_reference') {
        const res = getAppUIReference(args.topic || 'list');
        return { content: [{ type: 'text', text: res.content ? res.content : JSON.stringify(res, null, 2) }] };
    }

    if (name === 'recommend_scroll_choreography') {
        const res = recommendScrollChoreography(args);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'scaffold_scroll_story') {
        const res = scaffoldScrollStoryPage(args);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'get_scroll_choreography_reference') {
        const res = getScrollChoreographyReference(args.topic || 'list');
        return { content: [{ type: 'text', text: res.content ? res.content : JSON.stringify(res, null, 2) }] };
    }

    if (name === 'verify_scroll_fingerprint') {
        const res = verifyScrollFingerprint(args.candidate || {}, args.existingRows || []);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'run_live_ui_probe') {
        const res = runLiveUIProbe(args);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'lint_ui_aesthetic') {
        const options = {
            scope: args.scope || 'all',
            stack: args.stack || null,
            includeAdvisory: args.includeAdvisory !== false
        };
        if (args.useRemoteRules) {
            const remote = await fetchRemoteRules();
            if (remote && remote.banned_classes) options.banned_patterns = remote.banned_classes;
        }
        const report = lintUI(args.filePathOrContent, options);
        if (args.autoFix) {
            report.auto_fix = fixUI(args.filePathOrContent);
        }
        return { content: [{ type: 'text', text: JSON.stringify(report, null, 2) }] };
    }

    if (name === 'run_design_command') {
        if (!args.command || args.command === 'list') {
            return { content: [{ type: 'text', text: JSON.stringify({ available: listDesignCommands() }, null, 2) }] };
        }
        const cmd = getDesignCommand(args.command);
        return { content: [{ type: 'text', text: JSON.stringify(cmd, null, 2) }] };
    }

    if (name === 'generate_design_system') {
        const designMd = generateDesignMD(args.theme || 'ags_editorial', { customAccent: args.customAccent });
        const productMd = generateProductMD({ name: args.brandName || 'AgentSea', theme: args.theme || 'ags_editorial' });
        return { content: [{ type: 'text', text: JSON.stringify({ DESIGN_MD: designMd, PRODUCT_MD: productMd }, null, 2) }] };
    }

    if (name === 'extract_design_system_from_repo') {
        const res = extractDesignSystemFromRepo(args.targetPath || process.cwd(), {
            projectName: args.projectName,
            preserveExisting: args.preserveExisting !== false
        });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'compile_dtcg_tokens') {
        const res = compileDTCGTokens(args.tokenTree || DEFAULT_DTCG_TOKENS, { amoled: Boolean(args.amoled) });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'generate_design_preview_html') {
        const html = generateDesignPreviewHTML(args);
        return { content: [{ type: 'text', text: html }] };
    }

    if (name === 'get_two_layer_material_spec') {
        return { content: [{ type: 'text', text: JSON.stringify(TWO_LAYER_MATERIAL_SPEC, null, 2) }] };
    }

    // --- 7 NEW v4.0.0 MCP HANDLERS ---
    if (name === 'scan_multistack_ui') {
        const res = scanProjectUI(args.targetPath || process.cwd(), {
            stack: args.stack || null,
            includeAdvisory: args.includeAdvisory !== false,
            strictAdvisory: Boolean(args.strictAdvisory),
            maxFiles: args.maxFiles || 250
        });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'diagnose_and_triage_ui') {
        const diagnosis = diagnoseUIProject(args.targetPath || process.cwd());
        const rootDir = fs.statSync(diagnosis.target).isDirectory() ? diagnosis.target : path.dirname(diagnosis.target);
        const visit = args.recordVisit ? recordVisitReport(rootDir, diagnosis, { scope: args.scopeLabel || 'project' }) : null;
        const comparison = args.comparePrevious ? compareVisits(rootDir) : null;
        return { content: [{ type: 'text', text: JSON.stringify({ diagnosis, visit, comparison }, null, 2) }] };
    }

    if (name === 'get_style_system') {
        if (!args.style || args.style === 'list') {
            return { content: [{ type: 'text', text: JSON.stringify({ styles: listStyleSystems() }, null, 2) }] };
        }
        const plan = applyStyleDirection(args.style, {
            brandColor: args.brandColor,
            brandFont: args.brandFont,
            platform: args.platform || 'web',
            product: args.product,
            use: args.use
        });
        return { content: [{ type: 'text', text: JSON.stringify(plan, null, 2) }] };
    }

    if (name === 'manage_project_chart') {
        const action = args.action || 'read';
        const root = args.projectRoot || process.cwd();
        if (action === 'save') {
            const res = saveProjectChart(root, args);
            return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
        }
        if (action === 'generate') {
            const md = generateProjectChart(args);
            return { content: [{ type: 'text', text: md }] };
        }
        const res = readProjectChart(root);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'recommend_landing_archetype') {
        if (args.landingRefTopic) {
            const ref = getLandingReference(args.landingRefTopic);
            return { content: [{ type: 'text', text: ref.content ? ref.content : JSON.stringify(ref, null, 2) }] };
        }
        const rec = recommendLandingArchetype(args.brief || '');
        const payload = { recommendation: rec };
        if (args.generateSiteMD) {
            payload.SITE_MD = generateSiteArchitectureMD({
                siteName: args.siteName || 'Project Site',
                domain: args.domain || 'example.com',
                archetype: rec.archetype.id,
                brief: args.brief || ''
            });
        }
        return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] };
    }

    if (name === 'get_antislop_reference') {
        const res = args.collection === 'landing'
            ? getLandingReference(args.topic || 'list')
            : getAntiSlopReference(args.topic || 'list');
        return { content: [{ type: 'text', text: res.content ? res.content : JSON.stringify(res, null, 2) }] };
    }

    if (name === 'evaluate_pre_emit_critique') {
        const critique = evaluatePreEmitCritique(args.scores || {}, { fixTaken: args.fixTaken });
        const payload = { critique };
        if (args.brief) {
            payload.surfaceMode = recommendSurfaceMode(args.brief);
            payload.businessKind = classifySurfaceKind(args.brief);
        }
        return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] };
    }

    // --- 4 NEW v4.5.0 MCP HANDLERS ---
    if (name === 'shipcheck') {
        const result = await runShipCheck(args.target || process.cwd(), {
            staticOnly: args.staticOnly !== false
        });
        let ledger = null;
        if (args.recordToLedger) {
            const rootDir = result.mode === 'directory'
                ? result.target
                : (result.mode === 'file' ? path.dirname(result.target) : process.cwd());
            ledger = recordAuditEntry(rootDir, {
                target_url_or_path: result.target,
                ui_slop_score: result.summary.uiSlopScore,
                vn_copy_score: result.summary.vnCopyScore,
                shipcheck_aeo_score: result.totalScore,
                floor_fails: result.summary.floorFails,
                reflex_fails: result.summary.reflexFails
            });
        }
        return { content: [{ type: 'text', text: JSON.stringify(ledger ? { ...result, ledger } : result, null, 2) }] };
    }

    if (name === 'check_copy_vn') {
        const report = analyzeVietnameseCopy(args.textOrFilePath || '', {
            maxWordsPerParagraph: args.maxWordsPerParagraph
        });
        const payload = args.includeRedZonesTemplate
            ? { ...report, threeRedZonesTemplate: getThreeRedZonesTemplate() }
            : report;
        return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] };
    }

    if (name === 'list_vn_presets') {
        const slug = args.slug || 'list';
        const res = slug === 'list'
            ? { count: listVnPresets().length, presets: listVnPresets() }
            : getVnPreset(slug);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'design_ledger') {
        const action = args.action || 'trend';
        const root = args.projectRoot || process.cwd();
        const opts = { storage: args.storage, limit: args.limit };
        let res;
        if (action === 'upsert_project') {
            res = ensureProject(root, args.project || {}, opts);
        } else if (action === 'record_audit') {
            res = recordAuditEntry(root, args.audit || {}, opts);
        } else if (action === 'record_frame') {
            res = recordStoryFrame(root, args.frame || {}, opts);
        } else if (action === 'history') {
            res = getLedgerHistory(root, opts);
        } else {
            res = getLedgerTrend(root, opts);
        }
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'list_ui_templates') {
        const res = listUiTemplates({
            category: args.category,
            stack: args.stack,
            query: args.query,
            multiFile: args.multiFile
        });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    if (name === 'get_ui_template') {
        const res = getUiTemplate(args.slug || '', {
            includeContent: args.includeContent !== false
        });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    }

    throw new Error(`Unknown MCP tool: ${name}`);
};

function startZeroDepStdioServer() {
    const writeMsg = (payload) => {
        process.stdout.write(`${JSON.stringify(payload)}\n`);
    };
    const handleMessage = async (msg) => {
        if (!msg || typeof msg !== 'object') return;
        const { id, method, params } = msg;
        if (method === 'notifications/initialized' || id === undefined) return;
        try {
            if (method === 'initialize') {
                writeMsg({
                    jsonrpc: '2.0',
                    id,
                    result: {
                        protocolVersion: (params && params.protocolVersion) || '2024-11-05',
                        capabilities: { tools: {} },
                        serverInfo: SERVER_INFO,
                    },
                });
                return;
            }
            if (method === 'ping') {
                writeMsg({ jsonrpc: '2.0', id, result: {} });
                return;
            }
            if (method === 'tools/list') {
                const res = await listToolsHandler();
                writeMsg({ jsonrpc: '2.0', id, result: res });
                return;
            }
            if (method === 'tools/call') {
                const res = await callToolHandler({ params: params || {} });
                writeMsg({ jsonrpc: '2.0', id, result: res });
                return;
            }
            writeMsg({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
        } catch (err) {
            writeMsg({ jsonrpc: '2.0', id, error: { code: -32000, message: err?.message || String(err) } });
        }
    };

    const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
    rl.on('line', (line) => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('Content-Length:')) return;
        try {
            const parsed = JSON.parse(trimmed);
            handleMessage(parsed);
        } catch {
            // Ignore partial non-JSON header lines
        }
    });
}

async function run() {
    if (process.env.VDH_MCP_ZERO_DEP !== '1') {
        try {
            const [{ Server }, { StdioServerTransport }, { CallToolRequestSchema, ListToolsRequestSchema }] = await Promise.all([
                import('@modelcontextprotocol/sdk/server/index.js'),
                import('@modelcontextprotocol/sdk/server/stdio.js'),
                import('@modelcontextprotocol/sdk/types.js'),
            ]);
            const server = new Server(SERVER_INFO, { capabilities: { tools: {} } });
            server.setRequestHandler(ListToolsRequestSchema, listToolsHandler);
            server.setRequestHandler(CallToolRequestSchema, callToolHandler);
            const transport = new StdioServerTransport();
            await server.connect(transport);
            return;
        } catch (err) {
            if (err?.code !== 'ERR_MODULE_NOT_FOUND') throw err;
        }
    }
    startZeroDepStdioServer();
}

run().catch((err) => {
    console.error('VibeDesign-Harness MCP Server Error:', err);
    process.exit(1);
});
