import assert from 'assert';
import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';
import {
    lintUI,
    fixUI,
    scanProjectUI,
    detectProjectStacks,
    scanFileMultiStack,
    SUPPORTED_STACKS,
    loadWaivers,
    countProseEmDashes,
    STYLE_SYSTEMS,
    listStyleSystems,
    getStyleSystem,
    applyStyleDirection,
    generateProjectChart,
    readProjectChart,
    saveProjectChart,
    diagnoseUIProject,
    recordVisitReport,
    compareVisits,
    getAntiSlopReference,
    SURFACE_MODES,
    TASTE_HOUSE_RULES,
    recommendSurfaceMode,
    classifySurfaceKind,
    evaluatePreEmitCritique,
    LANDING_ARCHETYPES,
    recommendLandingArchetype,
    getLandingReference,
    generateSiteArchitectureMD,
    checkVietnameseFontSupport,
    VIETNAMESE_SAFE_FONTS,
    generateDesignMD,
    generateProductMD,
    getTheme,
    listThemes,
    listLintRules,
    listDesignCommands,
    getDesignCommand,
    scaffoldLandingPage,
    DASHBOARD_FACES,
    MOBILE_APP_FACES,
    MOBILE_TABBAR_STYLES,
    SCREEN_CONTENT_LAYOUTS,
    INDUSTRY_ACCENT_PALETTES,
    LOCKED_ARCHITECTURAL_RULES,
    recommendDashboardSystem,
    recommendMobileSystem,
    generateAppTokensCSS,
    getAppUIReference,
    runLiveUIProbe,
    scaffoldDashboardApp,
    scaffoldMobileApp,
    SCROLL_GRAMMARS,
    CHOREOGRAPHY_DEVICES,
    VISUAL_WORLDS,
    recommendScrollChoreography,
    verifyScrollFingerprint,
    getScrollChoreographyReference,
    scaffoldScrollStoryPage,
    TWO_LAYER_MATERIAL_SPEC,
    DEFAULT_DTCG_TOKENS,
    getContrastRatio,
    extractDesignSystemFromRepo,
    compileDTCGTokens,
    generateDesignPreviewHTML,
    VERSION,
    DIRECTION_FIVE_LINE_KEYS,
    buildFiveLineDirection,
    validateFiveLineDirection,
    VN_AI_SLOP_RULES,
    VN_PRESET_SLUGS,
    THREE_RED_ZONES_GUARD,
    getThreeRedZonesTemplate,
    analyzeVietnameseCopy,
    listVnPresets,
    getVnPreset,
    isBuiltinSqliteAvailable,
    ensureProject,
    recordAuditEntry,
    recordStoryFrame,
    getLedgerHistory,
    getLedgerTrend,
    runShipCheck,
    loadTemplateManifest,
    listUiTemplates,
    getUiTemplate,
    copyUiTemplate,
    captureUrlSnapshot,
    exportBeforeAfterStory
} from '../index.js';
import { runStaticInteractiveAudit, runInteractiveTruthAudit } from '../scripts/verify-interactive.mjs';

console.log('🧪 Starting VibeDesign-Harness v4.5.0 Unified 21-Suite Test Runner...\n');

// ============================================================================
// Suite 1: Design Engine & 16 Built-in Themes (incl. AMOLED Obsidian)
// ============================================================================
console.log('Suite 1: Verifying 16 Built-in Themes, AMOLED Obsidian, Safe VN Display Fonts & DESIGN.md Hygiene...');
const themes = listThemes();
assert(themes.length >= 16, `Must have at least 16 themes, got ${themes.length}`);
const luxury = getTheme('luxury_editorial');
assert.strictEqual(luxury.color_mode, 'dark');
assert(luxury.fonts.headline.includes('Playfair'), 'Luxury theme must have Playfair font');
const appleLuxury = getTheme('apple_luxury');
assert.strictEqual(appleLuxury.color_mode, 'light');
const amoled = getTheme('amoled_obsidian');
assert.strictEqual(amoled.bg, '#000000', 'AMOLED Obsidian theme must use true-black #000000 canvas');
assert.strictEqual(amoled.surface, '#0a0a0a');
assert.strictEqual(amoled.accent, '#22c55e');
for (const bannedDisplay of ['Syne', 'Space Grotesk', 'Outfit']) {
    assert(!VIETNAMESE_SAFE_FONTS.display.includes(bannedDisplay), `Banned display font "${bannedDisplay}" must not be in VIETNAMESE_SAFE_FONTS.display`);
}
const generatedLinearDesign = generateDesignMD('linear');
assert(!generatedLinearDesign.includes('transition: all'), 'Generated DESIGN.md must never emit transition: all');
console.log(`✅ Suite 1 Passed: ${themes.length} Themes (incl. AMOLED Obsidian) & clean DESIGN.md verified.`);

// ============================================================================
// Suite 2: 130+ Gate Deterministic Tiered UI Linter
// ============================================================================
console.log('\nSuite 2: Verifying 130+ Tiered Deterministic UI Linter AI-Slop Detection...');
const rules = listLintRules();
assert(rules.length >= 130, `Must have at least 130 deterministic rules, got ${rules.length}`);
const noAdvisoryRules = listLintRules('all', { includeAdvisory: false });
assert(noAdvisoryRules.length < rules.length && noAdvisoryRules.every(r => r.tier !== 'advisory'), '--no-advisory filter must exclude advisory tier');

const slopHtml = '<div class="from-purple-600 to-blue-600 bg-gray-800"><button>Click me</button></div>';
const lintResult = lintUI(slopHtml);
assert.strictEqual(lintResult.passed, false, 'Slop HTML must fail lint check');
assert(lintResult.violation_count >= 2, 'Must detect at least 2 violations');

const fontPillSlop = '<div class="font-[Syne]"><button class="rounded-full px-12 py-3">Pill</button></div>';
const fontPillLint = lintUI(fontPillSlop);
assert.strictEqual(fontPillLint.passed, false, 'Font/Pill slop must fail lint check');
assert(fontPillLint.violation_count >= 2, 'Must detect overused display font and pill button');

const agsTasteSlop = `
<div class="animate-bounce rounded-xl border-l-4">
  <span class="w-2 h-2 rounded-full animate-pulse"></span>
  <h1 class="font-serif italic bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-orange-500">Unleash your potential</h1>
  <p class="text-justify">Not a tool. A platform. Stop security theater.</p>
</div>`;
const it2cLint = lintUI(agsTasteSlop);
assert.strictEqual(it2cLint.passed, false, 'Taste slop must fail lint check');
assert(it2cLint.violation_count >= 7, `Must detect >=7 violations, got ${it2cLint.violation_count}`);

const copyOnlyLint = lintUI(agsTasteSlop, { scope: 'copy' });
assert.strictEqual(copyOnlyLint.passed, false);
assert(copyOnlyLint.violation_count >= 2, 'Copy scope must catch buzzword + theater/aphorism');

const ignoredHtml = '<!-- vibe-disable generic-purple-gradient, weak-gray-backdrop, harsh-multi-gradient : Approved campaign showcase banner locked by brief --><div class="from-purple-600 to-blue-600 bg-gray-800 font-sans">Clean</div>';
const ignoredLint = lintUI(ignoredHtml);
assert.strictEqual(ignoredLint.passed, true, 'Inline vibe-disable with >=12-char reason must suppress reflex rules');
console.log(`✅ Suite 2 Passed: ${rules.length} Tiered Rules, Scoped Detection, and Inline Reflex Ignores verified.`);

// ============================================================================
// Suite 3: 17-Rule Deterministic Auto-Fixer
// ============================================================================
console.log('\nSuite 3: Verifying Deterministic Auto-Fixer Remediation...');
const fixRes = fixUI(slopHtml);
assert.strictEqual(fixRes.changed, true, 'Fixer must remediate code');
assert(!fixRes.fixedContent.includes('bg-gray-800'), 'Fixed content must not have bg-gray-800');
assert(fixRes.fixedContent.includes('bg-zinc-950'), 'Fixed content must have bg-zinc-950');

const multiFixSource = '<meta name="viewport" content="width=device-width, user-scalable=no, maximum-scale=1"><button class="transition-all outline-none min-h-screen">Go</button>';
const multiFixed = fixUI(multiFixSource);
assert(!multiFixed.fixedContent.includes('user-scalable=no'), 'Auto-fixer must restore pinch-to-zoom');
assert(!multiFixed.fixedContent.includes('transition-all'), 'Auto-fixer must replace transition-all');
assert(multiFixed.fixedContent.includes('min-h-dvh'), 'Auto-fixer must upgrade min-h-screen to min-h-dvh');
assert(multiFixed.fixedContent.includes('focus-visible:ring-2'), 'Auto-fixer must restore focus-visible ring');
console.log('✅ Suite 3 Passed: Auto-fixer remediated visual, motion, viewport & a11y defects.');

// ============================================================================
// Suite 4: HTML & React TSX Scaffold Zero-Slop Self-Verification
// ============================================================================
console.log('\nSuite 4: Verifying HTML & React TSX Scaffolds Pass 130+ Lint Gates (0 Errors & 0 Warnings)...');
const htmlScaffold = scaffoldLandingPage({ theme: 'luxury_editorial', framework: 'html' });
assert.strictEqual(htmlScaffold.lint_passed, true, `HTML scaffold failed lint: ${JSON.stringify(htmlScaffold.lint_violations)}`);
assert.strictEqual(htmlScaffold.lint_warnings.length, 0, `HTML scaffold emitted warnings: ${JSON.stringify(htmlScaffold.lint_warnings)}`);

const reactScaffold = scaffoldLandingPage({ theme: 'apple_luxury', framework: 'react' });
assert.strictEqual(reactScaffold.framework, 'react');
assert.strictEqual(reactScaffold.lint_passed, true, `React scaffold failed lint: ${JSON.stringify(reactScaffold.lint_violations)}`);
assert.strictEqual(reactScaffold.lint_warnings.length, 0, `React scaffold emitted warnings: ${JSON.stringify(reactScaffold.lint_warnings)}`);
assert(reactScaffold.code.includes("'use client'"), 'React scaffold must include use client directive');
assert(reactScaffold.code.includes('export default function LandingPage()'), 'React scaffold must export component');
assert(!reactScaffold.code.includes('bg-emerald-400'), 'React scaffold must not include pulsing/dot hero eyebrow pill');
console.log('✅ Suite 4 Passed: Both HTML & React TSX scaffolds pass with 0 errors and 0 warnings.');

// ============================================================================
// Suite 5: 28 Design Commands, Paired PRODUCT.md/DESIGN.md & Vietnamese Font Guard
// ============================================================================
console.log('\nSuite 5: Verifying 28 Design Commands, Paired PRODUCT.md/DESIGN.md & Vietnamese Font Guard...');
const cmds = listDesignCommands();
assert(cmds.length >= 24, `Must expose at least 24 design commands, got ${cmds.length}`);
assert.strictEqual(cmds.length, 28, `Expected 28 unified design commands, got ${cmds.length}`);
const polishCmd = getDesignCommand('polish');
assert.strictEqual(polishCmd.name, 'polish');
assert(Array.isArray(polishCmd.checklist) && polishCmd.checklist.length >= 4);
const productMd = generateProductMD({ name: 'AgentSeaCloud' });
assert(productMd.includes('# PRODUCT.md — AgentSeaCloud'), 'Must generate valid PRODUCT.md');
const designMd = generateDesignMD('apple_luxury');
assert(designMd.includes('Precision Quiet Luxury Light'), 'Must generate valid DESIGN.md');

const badFont = checkVietnameseFontSupport('Impact', 'Hệ thống quản trị doanh nghiệp');
assert.strictEqual(badFont.supported, false, 'Impact must be flagged as unsupported for Vietnamese diacritics');
const goodFont = checkVietnameseFontSupport('Be Vietnam Pro', 'Hệ thống quản trị doanh nghiệp');
assert.strictEqual(goodFont.supported, true, 'Be Vietnam Pro must pass Vietnamese glyph verification');
console.log(`✅ Suite 5 Passed: ${cmds.length} Design Commands, PRODUCT.md/DESIGN.md & Vietnamese Font Guard verified.`);

// ============================================================================
// Suite 6: Cleanroom 10 Web Faces + 9 Mobile Faces Architecture Engine
// ============================================================================
console.log('\nSuite 6: Verifying Cleanroom 10 Web + 9 Mobile Faces Engine & 97 Reference Specs...');
assert.strictEqual(Object.keys(DASHBOARD_FACES).length, 10);
assert.strictEqual(Object.keys(MOBILE_APP_FACES).length, 9);
assert.strictEqual(Object.keys(MOBILE_TABBAR_STYLES).length, 6);
assert.strictEqual(Object.keys(SCREEN_CONTENT_LAYOUTS).length, 12);
assert.strictEqual(Object.keys(INDUSTRY_ACCENT_PALETTES).length, 12);
assert.strictEqual(LOCKED_ARCHITECTURAL_RULES.length, 19);

const rec = recommendDashboardSystem({
    userRole: 'Nhân viên vận hành CRM mở cả ngày',
    primaryJob: 'Dò bảng khách hàng',
    industry: 'CRM B2B SaaS'
});
assert.strictEqual(rec.recommended_face.id, 'dark_sidebar');
assert.strictEqual(rec.recommended_layout.id, 'table_first');
assert.strictEqual(rec.industry_palette.default_accent, 'indigo');

const tokensOut = generateAppTokensCSS({ face: 'soft', accent: 'violet' });
assert(tokensOut.css.includes('@theme inline'));
assert(tokensOut.css.includes('#7c3aed'));
assert(tokensOut.css.includes('--scrollbar-thumb: transparent'));

const refList = getAppUIReference('list');
assert(refList.total_files >= 97, `Must have >=97 cleanroom app-ui-ux specs, got ${refList.total_files}`);
assert(refList.categories.mobile.length >= 11);
const appLayoutRef = getAppUIReference('layouts/app');
assert.strictEqual(appLayoutRef.found, true);
const mobileFacesRef = getAppUIReference('mobile/faces');
assert.strictEqual(mobileFacesRef.found, true);

const mobRec = recommendMobileSystem({
    userRole: 'Khách đặt cà phê',
    primaryJob: 'Order đồ uống và thanh toán',
    industry: 'F&B'
});
assert.strictEqual(mobRec.recommended_face.id, 'photo');
assert.strictEqual(mobRec.industry_palette.default_accent, 'orange');

const mobProto = scaffoldMobileApp({ face: 'clean', title: 'AgentSea Chi Tiêu', accent: 'teal' });
assert.strictEqual(mobProto.face, 'Clean');
assert(mobProto.screens.length >= 4);
assert(mobProto.code.includes('<title>AgentSea Chi Tiêu</title>'));
assert(mobProto.code.includes('--primary: #0f766e;'));

const dashHtml = scaffoldDashboardApp({ face: 'clean', framework: 'html', accent: 'indigo' });
const dashLint = lintUI(dashHtml.code);
assert.strictEqual(dashLint.passed, true, `Dashboard HTML failed lint: ${JSON.stringify(dashLint.errors)}`);

const dashSlop = '<div class="bg-[#f4f4f6] font-sans"><nav class="gap-0.5"></nav><button class="bg-rose-600 text-white">Xoá</button></div>';
const dashSlopLint = lintUI(dashSlop, { scope: 'dashboard' });
assert.strictEqual(dashSlopLint.passed, false);
assert(dashSlopLint.violation_count >= 2);
const dashFixed = fixUI(dashSlop);
assert(dashFixed.fixedContent.includes('bg-rose-500/10'));

const probeDry = runLiveUIProbe({ url: 'http://localhost:3000', mobile: true, quick: true, stress: true, dryRun: true });
assert(probeDry.cli_command.includes('probe.mjs') && probeDry.cli_command.includes('--mobile'));
console.log('✅ Suite 6 Passed: 10 Web + 9 Mobile Faces, 97 Specs, Mobile Prototypes & Probe Runner verified.');

// ============================================================================
// Suite 7: 60fps Scroll Choreography & Uniqueness Fingerprint Gate
// ============================================================================
console.log('\nSuite 7: Verifying 60fps Scroll Choreography Engine & Fingerprint Gate...');
assert.strictEqual(Object.keys(SCROLL_GRAMMARS).length, 5);
assert.strictEqual(Object.keys(CHOREOGRAPHY_DEVICES).length, 16);
assert.strictEqual(Object.keys(VISUAL_WORLDS).length, 8);
const wfRec = recommendScrollChoreography({ brief: 'Luxury architectural resort spatial flythrough experience' });
assert.strictEqual(wfRec.grammar.id, 'worldflight');
const scrollRefs = getScrollChoreographyReference('list');
assert(scrollRefs.count >= 13);
const jsRuntime = getScrollChoreographyReference('engine/vibe-scroll.js');
assert.strictEqual(jsRuntime.found, true);
assert(jsRuntime.content.includes('VibeScroll'));

const fpPass = verifyScrollFingerprint(
    { grammar: 'worldflight', navTreatment: 'hud-waypoint', heroDevice: 'continuous-camera-leg', actSequence: '4-legs-seam-0.12', closePattern: 'docked-ledger', signatureMove: 'svg-elevation-trace' },
    [{ project: 'Prior Build 1', grammar: 'filmic_six_act', navTreatment: 'floating-quiet-bar', heroDevice: 'pinned-scrub', actSequence: 'scrub-pin-flow-scrub-pan-pin', closePattern: 'pinned-spotlight', signatureMove: 'cursor-waveform' }]
);
assert.strictEqual(fpPass.passed, true);
const fpFail = verifyScrollFingerprint(
    { grammar: 'filmic_six_act', navTreatment: 'floating-quiet-bar', heroDevice: 'pinned-scrub', actSequence: 'scrub-pin-flow-scrub-pan-pin', closePattern: 'pinned-spotlight', signatureMove: 'new-move-only' },
    [{ project: 'Prior Build 1', grammar: 'filmic_six_act', navTreatment: 'floating-quiet-bar', heroDevice: 'pinned-scrub', actSequence: 'scrub-pin-flow-scrub-pan-pin', closePattern: 'pinned-spotlight', signatureMove: 'cursor-waveform' }]
);
assert.strictEqual(fpFail.passed, false);

const storyPage = scaffoldScrollStoryPage({ brandName: 'AETHER', inlineRuntime: true });
assert(storyPage.html.includes('data-sc-act="pin"'));
assert(storyPage.html.includes('window.VibeScroll.mount'));
console.log('✅ Suite 7 Passed: Scroll Choreography Engine, VibeScroll Runtime & Fingerprint Gate verified.');

// ============================================================================
// Suite 8: Reverse Extractor (Multi-Stack + preserveExisting), W3C DTCG + AMOLED, Heritage Material & Thesis Preview
// ============================================================================
console.log('\nSuite 8: Verifying Upgraded Extractor, W3C DTCG + AMOLED, Heritage Material & Thesis Preview...');
const tmpExtDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-ext-'));
try {
    fs.writeFileSync(path.join(tmpExtDir, 'DESIGN.md'), '# Existing Manual Design Lock\n', 'utf-8');
    fs.writeFileSync(path.join(tmpExtDir, 'tailwind.config.cjs'), 'module.exports = { theme: { extend: { colors: { brand: "#1f6f3d" } } } };\n', 'utf-8');
    fs.writeFileSync(path.join(tmpExtDir, 'Theme.kt'), 'val BrandGreen = Color(0xFF1F6F3D)\n', 'utf-8');
    fs.writeFileSync(path.join(tmpExtDir, 'tokens.css'), ':root { --brand: #1f6f3d; font-family: "Be Vietnam Pro", sans-serif; }\n', 'utf-8');
    const extRes = extractDesignSystemFromRepo(tmpExtDir, { projectName: 'HybridApp', preserveExisting: true });
    assert.strictEqual(extRes.existingDesignMDDetected, true, 'Must detect existing DESIGN.md');
    assert(extRes.mergeGuidance && extRes.mergeGuidance.includes('Preserve'), 'Must provide mergeGuidance when DESIGN.md exists');
    assert(extRes.tailwindConfigsDetected.includes('tailwind.config.cjs'), 'Must detect .cjs Tailwind config');
    assert(extRes.nativeStacksDetected.includes('android'), 'Must detect Kotlin native tokens');
    assert(extRes.designMD.includes('# DESIGN.md — Reverse-Engineered Design System (HybridApp)'));
} finally {
    fs.rmSync(tmpExtDir, { recursive: true, force: true });
}

const dtcgOut = compileDTCGTokens(DEFAULT_DTCG_TOKENS, { amoled: true });
assert.strictEqual(dtcgOut.valid, true, `Unresolved DTCG aliases: ${JSON.stringify(dtcgOut.unresolved)}`);
assert(dtcgOut.css.includes('--card-bg: #ffffff;'));
assert(dtcgOut.css.includes('--card-bg: #18181b;'));
assert(dtcgOut.css.includes('.amoled, :root[data-theme="amoled"]'), 'DTCG compiler must emit AMOLED selector when amoled: true');
assert(dtcgOut.css.includes('--bg-canvas: #000000;'));

assert(TWO_LAYER_MATERIAL_SPEC.functional_layer.locked_rules.length >= 4);
assert(TWO_LAYER_MATERIAL_SPEC.heritage_tactile && TWO_LAYER_MATERIAL_SPEC.heritage_tactile.css_recipe, 'Must expose heritage_tactile material spec');
assert.strictEqual(getContrastRatio('#000000', '#ffffff'), 21, 'Black/white WCAG contrast ratio must be exactly 21:1');
assert(getContrastRatio('#09090b', '#ffffff') >= 18);

const previewHtml = generateDesignPreviewHTML({ brandName: 'AgentSea Studio', primaryHex: '#4f46e5' });
const previewLint = lintUI(previewHtml);
assert.strictEqual(previewLint.passed, true, `Thesis Preview failed lint: ${JSON.stringify(previewLint.errors)}`);
assert.strictEqual(previewLint.warnings.length, 0, `Thesis Preview emitted warnings: ${JSON.stringify(previewLint.warnings)}`);
assert(previewHtml.includes('toggleAmoledBtn') && previewHtml.includes('AMOLED Obsidian'), 'Thesis Preview must include AMOLED toggle & swatch');
console.log('✅ Suite 8 Passed: Reverse Extractor (preserveExisting + .cjs/.kt), W3C DTCG + AMOLED, Heritage Material & Thesis Preview verified.');

// ============================================================================
// Suite 9: Tiered Floor vs. Reflex Waivers & Zero-Noise Lexical Accuracy
// ============================================================================
console.log('\nSuite 9: Verifying Floor Waiver Rejection (E-002), Reflex Waiver Acceptance & Zero-Noise Lexical Accuracy...');
const floorAndReflexHtml = '<div class="bg-zinc-950 font-sans transition-all" onClick="run()">Bad click</div>';
const waiverAttempt = lintUI(floorAndReflexHtml, {
    waivers: [
        { rule: 'clickable-div', reason: 'Trying to illegally waive a floor accessibility rule' },
        { rule: 'transition-all', reason: 'Legacy animation wrapper scheduled for sprint 4 cleanup' }
    ]
});
assert.strictEqual(waiverAttempt.passed, false, 'Floor violation must remain active even when waived');
assert(waiverAttempt.rejectedWaivers.some(w => w.rule === 'clickable-div' && w.code === 'E-v4-comprehensive-upgrade-002'), 'Floor waiver must be rejected with E-v4-comprehensive-upgrade-002');
assert(waiverAttempt.waived.some(w => w.id === 'transition-all'), 'Valid Reflex waiver (>=12 chars) must be accepted');

const wildcardFloorAttempt = lintUI('<!-- vibe-disable * : Attempting wildcard floor override --><img src="photo.jpg">', { allowFloorOverride: true });
assert.strictEqual(wildcardFloorAttempt.passed, false, 'Wildcard vibe-disable * must never bypass a floor finding even if allowFloorOverride is passed');
assert(wildcardFloorAttempt.rejectedWaivers.some(w => w.rule === 'img-no-alt' && w.code === 'E-v4-comprehensive-upgrade-002'), 'Wildcard floor bypass must be rejected with E-v4-comprehensive-upgrade-002');

const inlineNoReasonAttempt = lintUI('<!-- vibe-disable transition-all --><div class="bg-zinc-950 font-sans transition-all">Box</div>');
assert.strictEqual(inlineNoReasonAttempt.passed, false, 'Inline vibe-disable without >=12-char reason must be rejected');
assert(inlineNoReasonAttempt.rejectedWaivers.some(w => w.rule === 'transition-all' && w.code === 'E-v4-comprehensive-upgrade-002'));

const nonStringReasonAttempt = lintUI('<div class="bg-zinc-950 font-sans transition-all">Box</div>', {
    waivers: [{ rule: 'transition-all', reason: {} }]
});
assert.strictEqual(nonStringReasonAttempt.passed, false, 'Non-string waiver reason ({}) must be rejected instead of coercing to [object Object]');
assert(nonStringReasonAttempt.rejectedWaivers.some(w => w.code === 'E-v4-comprehensive-upgrade-002'));

const shortWaiverAttempt = lintUI('<div class="bg-zinc-950 font-sans transition-all">Box</div>', {
    waivers: [{ rule: 'transition-all', reason: 'too short' }]
});
assert.strictEqual(shortWaiverAttempt.passed, false, 'Short waiver reason (<12 chars) must be rejected');
assert(shortWaiverAttempt.rejectedWaivers.some(w => w.code === 'E-v4-comprehensive-upgrade-002'));

// >5 waivers warning (both explicit and wildcard)
const manySlopHtml = `
<div class="bg-gray-800 from-purple-600 to-blue-600 animate-bounce transition-all font-[Syne] rounded-xl border-l-4">
  <button class="rounded-full px-12 py-3">Unleash</button>
</div>`;
const manyWaivers = lintUI(manySlopHtml, {
    waivers: [
        { rule: 'weak-gray-backdrop', reason: 'Intentional dark-slate retro panel aesthetic choice' },
        { rule: 'generic-purple-gradient', reason: 'Partner co-branded campaign banner locked by brief' },
        { rule: 'animate-bounce', reason: 'Game physics tutorial showcase requires bounce demo' },
        { rule: 'transition-all', reason: 'Legacy stylesheet migration tracked in ticket #401' },
        { rule: 'ai-slop-fonts', reason: 'Client brand guideline mandates legacy display font' },
        { rule: 'border-accent-on-rounded', reason: 'Editorial callout quote uses vertical rule bar' }
    ]
});
assert(manyWaivers.warnings.some(w => w.includes('too-many-waivers')), 'More than 5 active waivers must emit too-many-waivers warning');

const wildcardManyWaivers = lintUI(`<!-- vibe-disable * : Frozen legacy partner embed awaiting rewrite -->\n${manySlopHtml}`);
assert(wildcardManyWaivers.warnings.some(w => w.includes('too-many-waivers')), 'Wildcard waiving >5 rules must also emit too-many-waivers warning');

// Zero-Noise Lexical Accuracy
const cssVars25 = Array.from({ length: 25 }, (_, i) => `  --space-${i + 1}: ${(i + 1) * 4}px;`).join('\n');
const cleanCssHtml = `<!-- Layout header comment: <div onClick="legacy()">ignored</div> -->\n<style>:root {\n${cssVars25}\n}</style>\n<main class="bg-zinc-950 font-sans"><p>Clean copy with zero em-dashes.</p></main>`;
assert.strictEqual(countProseEmDashes(cleanCssHtml), 0, '25 CSS --vars and HTML comments must count as 0 prose em-dashes');
const cleanCssLint = lintUI(cleanCssHtml);
assert(!cleanCssLint.warnings.some(w => w.includes('em-dash-overuse')), 'CSS custom properties must not trigger em-dash-overuse');
assert(!cleanCssLint.findings.some(f => f.id === 'clickable-div'), 'Commented-out clickable div must produce 0 clickable-div false positives');

const kotlinThrowCode = `
fun validateOrder(id: String) {
    val n = 1; // <div onClick="go()">trailing comment ignored</div>
    Timber.e("Oops! Something went wrong (code 42) parsing order $id")
    if (id.isEmpty()) throw IllegalStateException("Oops! Something went wrong (retry 1) — Unleash Trusted by 10,000+ teams")
}`;
const kotlinThrowLint = lintUI(kotlinThrowCode, { stack: 'android' });
assert(!kotlinThrowLint.findings.some(f => f.id === 'oops-error'), 'Kotlin throw/Timber.e logs with parentheses must produce 0 oops-error false positives');
assert(!kotlinThrowLint.findings.some(f => f.id === 'marketing-buzzword' || f.id === 'unverified-claim'), 'Error-constructor strings with parentheses must produce 0 prose false positives');
assert(!lintUI('const n = 1; // <div onClick="go()">').findings.some(f => f.id === 'clickable-div'), 'Trailing // comment must produce 0 clickable-div false positives');
assert(!lintUI(`throw new Error('<div onClick="go()">')`).findings.some(f => f.id === 'clickable-div'), 'Error constructor strings must produce 0 clickable-div false positives');
assert(lintUI(`const hint = "new Error(";\nexport default <div onClick={go}>Go</div>;`).findings.some(f => f.id === 'clickable-div'), 'Quoted "new Error(" string must never hide a subsequent floor finding');
assert(lintUI(`const a = "/*";\nexport default <div onClick={go}>Go</div>;\nconst b = "*/";`).findings.some(f => f.id === 'clickable-div'), 'Quoted "/*" and "*/" strings must never swallow JSX floor findings between them');
assert(lintUI(`<div>{/* note */ }<div onClick={go}>Go</div>{/* later */}</div>`).findings.some(f => f.id === 'clickable-div'), 'Valid JSX {/* note */ } must not swallow floor findings before a later */}');
assert(lintUI(`<p>A, // B</p><div onClick="go()">Go</div>`).findings.some(f => f.id === 'clickable-div'), 'Double slash inside HTML text (even after punctuation) must not swallow floor findings on the same line');
assert(lintUI(`<p><b>A</b> // B</p><div onClick={go}>Go</div>`).findings.some(f => f.id === 'clickable-div'), 'Double slash after nested inline closing tag inside open HTML element must preserve subsequent floor findings');
assert(lintUI(`<Link>A // B</Link><div onClick={go}>Go</div>`).findings.some(f => f.id === 'clickable-div'), 'Uppercase JSX component <Link> must not be treated as HTML void <link>');
assert(lintUI(`<P><b>A</b> // B</p><div onclick="go()">Go</div>`).findings.some(f => f.id === 'clickable-div'), 'Mixed-case HTML <P>...</p> text node with // must preserve subsequent floor findings');
assert(!lintUI(`<Link>{value // </link><div onClick={go}>Go</div>\n}</Link>`).findings.some(f => f.id === 'clickable-div'), 'JS comment inside JSX expression <Link>{value // </link>...} must be stripped without folding <Link> to </link>');
assert(lintUI(`<><p>{'{' } // B</p><div onClick={go}>Go</div></>`).findings.some(f => f.id === 'clickable-div'), 'Quoted brace inside JSX expression {\'{\'} must not imbalance brace depth before // text');
assert(lintUI(`<><p>{'</p>'} // B</p><div onClick={go}>Go</div></>`).findings.some(f => f.id === 'clickable-div'), 'Quoted closing tag inside JSX expression {\'</p>\'} must not pop outer HTML tag stack');
assert(lintUI(`<section>{ok && <p><b>A</b> // B</p>}<div onClick={go}>Go</div></section>`).findings.some(f => f.id === 'clickable-div'), 'Nested JSX element inside {ok && <p><b>A</b> // B</p>} must preserve subsequent floor findings');
assert(lintUI(`<section>{ok && <p>\n<b>A</b> // B</p>}<div onClick={go}>Go</div></section>`).findings.some(f => f.id === 'clickable-div'), 'Multiline nested JSX element inside expression must carry tag/expr stack across lines');
assert(lintUI(`<section>{ok && <UI.Panel>\n<b>A</b> // B</UI.Panel>}<div onClick={go}>Go</div></section>`).findings.some(f => f.id === 'clickable-div'), 'Multiline JSX member tag (<UI.Panel>) inside expression must carry tag/expr stack across lines');
assert(!lintUI(`const n = 1 // <div onClick="go()">Go</div>`).findings.some(f => f.id === 'clickable-div'), 'JS trailing comment without semicolon must be stripped cleanly');
assert(!lintUI(`const ok = a > b // <div onClick={go}>Go</div>`).findings.some(f => f.id === 'clickable-div'), 'Comparison > before // comment must not be mistaken for HTML tag boundary');
const nextLineScoped = lintUI(`// vibe-disable-next-line transition-all : Temporary animation wrapper on line 2\n<div class="transition-all bg-zinc-950 font-sans">A</div>\n<div class="transition-all">B</div>`);
assert.strictEqual(nextLineScoped.passed, false, 'vibe-disable-next-line must not suppress violations on later lines');

const angularRouterHtml = '<div class="bg-zinc-950 font-sans" [routerLink]="[\'/dashboard\']" (click)="track()">Dashboard</div>';
const angularLint = lintUI(angularRouterHtml, { stack: 'web' });
assert(!angularLint.findings.some(f => f.id === 'clickable-div'), 'Angular [routerLink] must produce 0 clickable-div false positives');
assert(Array.isArray(loadWaivers(os.tmpdir())), 'loadWaivers must safely return array');
console.log('✅ Suite 9 Passed: Floor vs. Reflex Waivers (E-002) & Zero-Noise Lexical Accuracy verified.');

// ============================================================================
// Suite 10: Multi-Stack Scanner across Web + iOS + Android + Flutter + React Native
// ============================================================================
console.log('\nSuite 10: Verifying Multi-Stack Scanner across Web, iOS, Android, Flutter & React Native...');
assert.strictEqual(Object.keys(SUPPORTED_STACKS).length, 5);
let err001Caught = false;
try {
    scanProjectUI(path.join(os.tmpdir(), 'definitely-nonexistent-vdh-path-99999'));
} catch (err) {
    err001Caught = err.message.includes('E-v4-comprehensive-upgrade-001');
}
assert.strictEqual(err001Caught, true, 'Missing scan target must throw E-v4-comprehensive-upgrade-001');

const tmpMultiDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-multi-'));
try {
    fs.writeFileSync(path.join(tmpMultiDir, 'index.html'), `<!DOCTYPE html>
<html><head><meta name="viewport" content="width=device-width, user-scalable=no"></head>
<body class="bg-zinc-950 font-sans">
  <div onClick="openModal()" class="outline-none">Open</div>
  <p>Trusted by 10,000+ teams worldwide</p>
  <p>Oops! Something went wrong</p>
</body></html>`, 'utf-8');

    fs.writeFileSync(path.join(tmpMultiDir, 'FeedView.swift'), `
import SwiftUI
struct FeedView: View {
  var body: some View {
    ScrollView { ForEach(items) { item in Text(item.title) } }
      .navigationBarBackButtonHidden(true)
      .ignoresSafeArea()
      .dynamicTypeSize(...DynamicTypeSize.large)
  }
}`, 'utf-8');

    fs.writeFileSync(path.join(tmpMultiDir, 'HomeScreen.kt'), `
@Composable
fun HomeScreen() {
  ModalNavigationDrawer(drawerContent = {}) {
    Text(text = "Orders", fontSize = 18.dp)
  }
}`, 'utf-8');

    fs.writeFileSync(path.join(tmpMultiDir, 'Catalog.dart'), `
class CatalogPage extends StatelessWidget {
  Widget build(BuildContext context) {
    return Scaffold(
      drawer: Drawer(),
      body: SingleChildScrollView(child: Column(children: items.map((e) => Text(e, textScaler: TextScaler.noScaling)).toList())),
    );
  }
}`, 'utf-8');

    fs.writeFileSync(path.join(tmpMultiDir, 'MobileCard.tsx'), `
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
export function MobileCard({ items }) {
  return (
    <ScrollView>{items.map(i => <Text key={i.id} allowFontScaling={false}>{i.name}</Text>)}</ScrollView>
  );
}
const styles = StyleSheet.create({ box: { backgroundColor: \`#112233\` } });`, 'utf-8');

    const detected = detectProjectStacks(tmpMultiDir);
    assert.strictEqual(detected.projectKind, 'hybrid-multiplatform');
    for (const s of ['web', 'ios', 'android', 'flutter', 'react-native']) {
        assert(detected.stacks.includes(s), `Expected stack "${s}" in ${JSON.stringify(detected.stacks)}`);
    }

    const scanRes = scanProjectUI(tmpMultiDir);
    assert.strictEqual(scanRes.passed, false);
    assert.strictEqual(scanRes.filesScanned, 5);
    const hitIds = new Set(scanRes.findings.map(f => f.id));
    const requiredRules = [
        'unvirtualized-list', 'fixed-text-size', 'back-gesture-broken', 'safe-area-off',
        'drawer-nav-mobile', 'android-compose-dp-font', 'rn-template-literal-color',
        'clickable-div', 'zoom-disabled', 'focus-removed', 'oops-error', 'unverified-claim'
    ];
    for (const rId of requiredRules) {
        assert(hitIds.has(rId), `Multi-stack scan missed expected rule "${rId}". Found: ${[...hitIds].join(', ')}`);
    }

    const singleFile = scanFileMultiStack(path.join(tmpMultiDir, 'FeedView.swift'));
    assert.strictEqual(singleFile.stack, 'ios');
} finally {
    fs.rmSync(tmpMultiDir, { recursive: true, force: true });
}
console.log('✅ Suite 10 Passed: Multi-Stack Scanner caught all 12 Web + iOS + Android + Flutter + RN defects.');

// ============================================================================
// Suite 11: Treatment Engine, Chart, Visits Follow-Up & 4 Brand-Preserving Styles
// ============================================================================
console.log('\nSuite 11: Verifying Treatment Engine, Chart, Visits Delta & 4 Brand-Preserving Styles...');
assert.strictEqual(Object.keys(STYLE_SYSTEMS).length, 4);
assert.strictEqual(listStyleSystems().length, 4);
assert.strictEqual(getStyleSystem('mono').id, 'monochrome');

let err003Caught = false;
try {
    getStyleSystem('nonexistent_style_xyz');
} catch (err) {
    err003Caught = err.message.includes('E-v4-comprehensive-upgrade-003');
}
assert.strictEqual(err003Caught, true, 'Unknown style must throw E-v4-comprehensive-upgrade-003');

const stylePlan = applyStyleDirection('monochrome', { brandColor: '#1f6f3d', brandFont: 'Bricolage Grotesque' });
assert.strictEqual(stylePlan.brandPreservation.brandColor, '#1f6f3d', 'Style application must preserve brand color #1f6f3d');
assert.strictEqual(stylePlan.brandPreservation.brandFont, 'Bricolage Grotesque');

const antiSlopRefs = getAntiSlopReference('list');
assert(antiSlopRefs.count >= 14, `Expected >=14 anti-slop references, got ${antiSlopRefs.count}`);
assert.strictEqual(getAntiSlopReference('treatment').found, true);

const tmpTreatDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-treat-'));
try {
    // 1. Healthy screen (0 findings -> all axes 5, floor 0 => healthy)
    const pagePath = path.join(tmpTreatDir, 'index.html');
    fs.writeFileSync(pagePath, scaffoldLandingPage({ theme: 'linear', framework: 'html' }).html, 'utf-8');
    const healthyDiag = diagnoseUIProject(tmpTreatDir);
    assert.strictEqual(healthyDiag.triage, 'healthy', `Expected healthy triage, got ${healthyDiag.triage}`);

    // 1b. BR-003 check: single minor reflex (all 5 axes >= 4 and 0 floor findings => healthy)
    fs.writeFileSync(pagePath, '<main class="bg-zinc-950 font-sans transition-all"><button type="button" class="px-4 py-2 rounded-lg bg-white text-zinc-950">Save</button></main>', 'utf-8');
    const minorDiag = diagnoseUIProject(tmpTreatDir);
    assert(Object.values(minorDiag.scores).every(s => s >= 4) && minorDiag.summary.floor === 0);
    assert.strictEqual(minorDiag.triage, 'healthy', 'BR-003: screen with all 5 axes >= 4 and 0 floor findings must return healthy');

    // 2. Light screen (2 reflex motion issues -> motion_states = 3, floor = 0 => light)
    fs.writeFileSync(pagePath, '<main class="bg-zinc-950 font-sans transition-all animate-bounce"><button type="button" class="px-4 py-2 rounded-lg bg-white text-zinc-950">Save</button></main>', 'utf-8');
    const lightDiag = diagnoseUIProject(tmpTreatDir);
    assert.strictEqual(lightDiag.scores.motion_states, 3);
    assert.strictEqual(lightDiag.triage, 'light', `Expected light triage, got ${lightDiag.triage}`);

    // 3. Heavy screen (multiple floor defects)
    fs.writeFileSync(pagePath, `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, user-scalable=no"></head>
<body class="bg-gray-800"><main class="backdrop-blur-xl"><div onClick="go()" class="outline-none">Oops! Something went wrong</div><p>Trusted by 10,000+ teams</p></main></body></html>`, 'utf-8');
    const heavyDiag = diagnoseUIProject(tmpTreatDir);
    assert.strictEqual(heavyDiag.triage, 'heavy', `Expected heavy triage, got ${heavyDiag.triage}`);

    // Chart save & read
    const savedChart = saveProjectChart(tmpTreatDir, { brandColor: '#1f6f3d', style: 'monochrome', topTasks: ['Audit PR UI'] });
    assert.strictEqual(savedChart.saved, true);
    const readChart = readProjectChart(tmpTreatDir);
    assert.strictEqual(readChart.exists, true);
    assert(readChart.content.includes('#1f6f3d'));
    assert(generateProjectChart({ brandColor: '#1f6f3d' }).includes('# Project UI Chart'));

    // Single visit -> E-004
    const v1 = recordVisitReport(tmpTreatDir, heavyDiag, { scope: 'home', timestamp: '2026-12-01T10:00:00Z' });
    assert.strictEqual(v1.saved, true);
    const singleCmp = compareVisits(tmpTreatDir);
    assert.strictEqual(singleCmp.compared, false);
    assert.strictEqual(singleCmp.code, 'E-v4-comprehensive-upgrade-004');

    // Second improved visit -> IMPROVED delta
    const v2 = recordVisitReport(tmpTreatDir, healthyDiag, { scope: 'home', timestamp: '2026-12-02T10:00:00Z' });
    assert.strictEqual(v2.saved, true);
    const cmp = compareVisits(tmpTreatDir);
    assert.strictEqual(cmp.compared, true);
    assert.strictEqual(cmp.verdict, 'IMPROVED');
    assert(cmp.findingsDelta.floor.delta < 0, 'Floor findings must decrease after remediation');
} finally {
    fs.rmSync(tmpTreatDir, { recursive: true, force: true });
}
console.log('✅ Suite 11 Passed: Treatment Triage (Heavy/Light/Healthy), Chart, Visit Deltas & 4 Styles verified.');

// ============================================================================
// Suite 12: 28 Commands, 4 Surface Modes, Pre-Emit Critique, 9 House Rules & 4 Landing Archetypes
// ============================================================================
console.log('\nSuite 12: Verifying Surface Modes, Pre-Emit Critique, House Rules, Business Kind & 4 Landing Archetypes...');
assert.strictEqual(Object.keys(SURFACE_MODES).length, 4);
assert.strictEqual(TASTE_HOUSE_RULES.length, 9);
assert.strictEqual(recommendSurfaceMode('B2B SaaS inventory dashboard').id, 'operate');
assert.strictEqual(recommendSurfaceMode('3D spatial scroll flythrough').id, 'experience');
assert.strictEqual(recommendSurfaceMode('technical documentation guide').id, 'read');
assert.strictEqual(recommendSurfaceMode('product launch landing page').id, 'persuade');

assert.strictEqual(classifySurfaceKind('specialty coffee shop & bakery').allowShaders, false);
assert.strictEqual(classifySurfaceKind('developer API platform').allowShaders, true);

const prePass = evaluatePreEmitCritique({ philosophy: 4, hierarchy: 5, execution: 4, specificity: 4, restraint: 4, variety: 4 });
assert.strictEqual(prePass.passed, true);
const preFail = evaluatePreEmitCritique({ philosophy: 4, hierarchy: 2, execution: 4, specificity: 4, restraint: 4, variety: 4 });
assert.strictEqual(preFail.passed, false);
assert(preFail.failingAxes.includes('hierarchy'));
const preDecimalFail = evaluatePreEmitCritique({ philosophy: 2.999, hierarchy: 4, execution: 4, specificity: 4, restraint: 4, variety: 4 });
assert.strictEqual(preDecimalFail.passed, false, 'Decimal axis score below 3 (2.999) must fail without rounding up');
assert(preDecimalFail.failingAxes.includes('philosophy'));

let err005Caught = false;
try {
    getDesignCommand('unknown_cmd_xyz');
} catch (err) {
    err005Caught = err.message.includes('E-v4-comprehensive-upgrade-005');
}
assert.strictEqual(err005Caught, true, 'Unknown design command must throw E-v4-comprehensive-upgrade-005');

assert.strictEqual(Object.keys(LANDING_ARCHETYPES).length, 4);
assert.strictEqual(recommendLandingArchetype('dev SaaS CLI tool').archetype.id, 'blueprint');
assert.strictEqual(recommendLandingArchetype('local spa SaaS booking with Zalo').archetype.id, 'smb_saas');
assert.strictEqual(recommendLandingArchetype('founder workshop letter').archetype.id, 'landing_lead');
assert.strictEqual(recommendLandingArchetype('flagship AI creative studio platform').archetype.id, 'dark_glow');

const siteMd = generateSiteArchitectureMD({ siteName: 'AgentSea', domain: 'example.com', archetype: 'blueprint' });
assert(siteMd.includes('# SITE.md — Multi-Page Architecture Blueprint (AgentSea)'));
const landingRefs = getLandingReference('list');
assert(landingRefs.count >= 6, `Expected >=6 landing references, got ${landingRefs.count}`);
assert.strictEqual(getLandingReference('smb-saas').found, true);
console.log('✅ Suite 12 Passed: Surface Modes, Pre-Emit Critique, House Rules & 4 Landing Archetypes verified.');

// ============================================================================
// Suite 13: Directory Static Interactive Truth, --require-browser (E-006) & Probe Verification
// ============================================================================
console.log('\nSuite 13: Verifying Directory Interactive Truth Audit, --require-browser (E-006) & Probe Checks...');
const tmpVerifyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-verify-'));
try {
    fs.writeFileSync(path.join(tmpVerifyDir, 'Form.tsx'), `
export function AuthForm() {
  return (
    <form>
      <input type="password" name="pwd" />
      <p className="leading-none">Quản lý đơn hàng tiếng Việt</p>
      <button type="button" className="bg-emerald-600 text-white">Delete Workspace</button>
    </form>
  );
}`, 'utf-8');
    fs.writeFileSync(path.join(tmpVerifyDir, 'styles.css'), 'body { line-height: 1.1; }\n', 'utf-8');

    const staticDirRes = runStaticInteractiveAudit(tmpVerifyDir);
    assert.strictEqual(staticDirRes.filesScanned, 2);
    assert.strictEqual(staticDirRes.passed, false, 'Destructive button with emerald fill must fail Token-by-Intent');
    assert(staticDirRes.warnings.some(w => w.includes('[wcag-2.2-auth]')), 'Must warn on missing password autocomplete');
    assert(staticDirRes.warnings.some(w => w.includes('[diacritic-line-height]')), 'Must warn on Vietnamese stacked diacritics with tight line-height');

    // Verify --require-browser throws E-v4-comprehensive-upgrade-006 when Playwright/Chromium unavailable
    const previewFile = path.join(tmpVerifyDir, 'thesis.html');
    fs.writeFileSync(previewFile, previewHtml, 'utf-8');
    let err006Caught = false;
    try {
        await runInteractiveTruthAudit(previewFile, { requireBrowser: true, _simulateMissingBrowser: true });
    } catch (err) {
        err006Caught = err.message.includes('E-v4-comprehensive-upgrade-006');
    }
    assert.strictEqual(err006Caught, true, '--require-browser must throw E-v4-comprehensive-upgrade-006 when browser unavailable');

    // Run standard audit (Playwright live if installed, static AST fallback on CI without Playwright)
    const thesisAudit = await runInteractiveTruthAudit(previewFile);
    assert.strictEqual(thesisAudit.passed, true, `Thesis Preview interactive audit failed: ${JSON.stringify(thesisAudit.failures)}`);
    assert(thesisAudit.testedControls >= 3, `Expected >=3 verified controls (Motion, Glass, AMOLED), got ${thesisAudit.testedControls}`);
    if (thesisAudit.mode === 'playwright-live') {
        assert.strictEqual(thesisAudit.overflowLiftCheck.overflowDetected, false, 'Root Overflow-Clip Lift must report zero hidden overflow');
        assert(thesisAudit.alignmentLens && thesisAudit.alignmentLens.checkedHeadings >= 2, 'Alignment Lens must inspect rendered headings');
    }
} finally {
    fs.rmSync(tmpVerifyDir, { recursive: true, force: true });
}
console.log('✅ Suite 13 Passed: Directory Static Audit, --require-browser (E-006) & Interactive Truth verified.');

// ============================================================================
// Suite 14: Cleanroom Zero-Leak Public Hygiene Gate (E-v4-comprehensive-upgrade-007)
// ============================================================================
console.log('\nSuite 14: Verifying Cleanroom Zero-Leak Public Hygiene Gate across ALL Tracked Files...');
const FORBIDDEN_IDENTIFIERS = [
    ['na', 'teherk'].join(''),
    ['evon', 'dev'].join(''),
    ['impec', 'cable'].join(''),
    ['hall', 'mark'].join(''),
    ['scroll', 'craft'].join(''),
    ['erkam', 'yaman'].join(''),
    ['unslop', '-anything'].join(''),
    ['unslop', 'ovich'].join(''),
    ['taste', 'skill'].join(''),
    ['pba', 'kaus'].join(''),
    ['leon', 'xlnx'].join(''),
    ['nut', 'lope'].join(''),
    ['gen', 'jutsu'].join(''),
    ['dick', 'wu'].join(''),
    ['plugin', '87'].join(''),
    ['hey', 'damir'].join(''),
    ['agno', 'gad'].join(''),
    ['stitch', '-skills'].join(''),
    ['ui-ux', '-pro-max'].join('')
];

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRootBuf = Buffer.from(repoRoot + path.sep);
let trackedEntries = [];
try {
    const rawList = execFileSync('git', ['ls-files', '-z'], { cwd: repoRoot });
    let start = 0;
    for (let i = 0; i < rawList.length; i++) {
        if (rawList[i] === 0) {
            if (i > start) {
                const relBuf = rawList.subarray(start, i);
                trackedEntries.push({ rel: relBuf.toString('utf8'), full: Buffer.concat([repoRootBuf, relBuf]) });
            }
            start = i + 1;
        }
    }
} catch {
    // Fallback walk if executed outside git checkout (e.g. npm tarball)
    const walk = (dir) => {
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
            if (e.name === 'node_modules' || e.name === '.git') continue;
            const full = path.join(dir, e.name);
            if (e.isDirectory()) walk(full);
            else trackedEntries.push({ rel: path.relative(repoRoot, full), full });
        }
    };
    walk(repoRoot);
}

const leakMatches = [];
const binaryExts = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.pdf', '.woff', '.woff2', '.ttf', '.eot', '.zip', '.tar', '.gz', '.mp4', '.webm', '.mov', '.mp3', '.wav', '.ogg', '.m4a']);
let scannedTextFiles = 0;
function decodeTrackedCandidates(rawBuf) {
    const views = [rawBuf.toString('utf8')];
    if (rawBuf.length >= 2) {
        const leSlice = (rawBuf[0] === 0xff && rawBuf[1] === 0xfe) ? rawBuf.subarray(2) : rawBuf;
        views.push(leSlice.toString('utf16le'));
        const beSlice = (rawBuf[0] === 0xfe && rawBuf[1] === 0xff) ? rawBuf.subarray(2) : rawBuf;
        const swapped = Buffer.from(beSlice);
        for (let i = 0; i + 1 < swapped.length; i += 2) {
            const tmp = swapped[i];
            swapped[i] = swapped[i + 1];
            swapped[i + 1] = tmp;
        }
        views.push(swapped.toString('utf16le'));
    }
    return views;
}

for (const entry of trackedEntries) {
    const ext = path.extname(entry.rel).toLowerCase();
    if (binaryExts.has(ext)) continue;
    assert(fs.existsSync(entry.full), `Tracked file missing from working tree: ${entry.rel}`);
    if (fs.statSync(entry.full).isDirectory()) continue;
    const rawBuf = fs.readFileSync(entry.full);
    scannedTextFiles++;
    for (const decoded of decodeTrackedCandidates(rawBuf)) {
        const lines = decoded.split('\n');
        for (let i = 0; i < lines.length; i++) {
            const lowerLine = lines[i].toLowerCase();
            for (const term of FORBIDDEN_IDENTIFIERS) {
                if (lowerLine.includes(term)) {
                    leakMatches.push(`${entry.rel}:${i + 1} matched forbidden token [${term.slice(0, 2)}***${term.slice(-2)}]`);
                }
            }
        }
    }
}
assert.strictEqual(
    leakMatches.length,
    0,
    `E-v4-comprehensive-upgrade-007: Cleanroom leak detected in tracked files:\n${leakMatches.join('\n')}`
);
console.log(`✅ Suite 14 Passed: 0 cleanroom leaks across ${scannedTextFiles}/${trackedEntries.length} tracked text repository files.`);

// ============================================================================
// Suite 15: Vietnamese Copy Guard (44 Rules + Mobile Cadence + 3 Red Zones)
// ============================================================================
console.log('\nSuite 15: Verifying Vietnamese AI Copy Guard (44 Rules, HTML Extraction & 3 Red Zones)...');
assert(VN_AI_SLOP_RULES.length >= 40, `Expected >=40 Vietnamese AI slop rules, got ${VN_AI_SLOP_RULES.length}`);
assert.strictEqual(THREE_RED_ZONES_GUARD.zones.length, 3);

const vnAiSample = [
    'Hầu hết mọi người đều nghĩ dùng AI viết bài là xong ngay. Trong thế giới ngày nay, công cụ này không chỉ viết nhanh mà còn là chìa khóa thành công.',
    'Đây là giải pháp toàn diện mang lại trải nghiệm liền mạch giúp chủ tiệm chăm sóc khách hàng trên mọi kênh bán hàng mỗi ngày mà không bị quá tải nhân sự trực tin nhắn buổi tối hay bỏ sót đơn đặt lịch của khách quen quay lại mua sắm nhiều lần trong tháng.',
    'Làm nhanh. Sửa gọn. Đăng đều. Kết quả rõ.',
    'Đừng bỏ lỡ cơ hội. Hãy bắt đầu hành trình của bạn ngay hôm nay. Còn bạn thì sao?'
].join('\n\n');

const vnAiReport = analyzeVietnameseCopy(vnAiSample);
assert.strictEqual(vnAiReport.passed, false, 'AI slop Vietnamese copy must fail guard');
assert(vnAiReport.score < 50, `Expected AI slop copy score <50, got ${vnAiReport.score}`);
assert(vnAiReport.slopMatches.length >= 7, `Expected >=7 AI slop phrase matches, got ${vnAiReport.slopMatches.length}`);
assert(vnAiReport.longParagraphs.length >= 1, 'Must flag >45-word mobile paragraph');
assert(vnAiReport.broPoetryRuns.length >= 1, 'Must flag bro-poetry run (3+ sentences <=8 words)');
assert(vnAiReport.fixPrompt.includes('--- NỘI DUNG GỐC ---'), 'Must generate actionable Vietnamese fixPrompt');

// Regression P1-VDH-2: Unicode NFD input (macOS decomposed diacritics) must NOT bypass Copy Guard
const vnAiNfdReport = analyzeVietnameseCopy(vnAiSample.normalize('NFD'));
assert.strictEqual(vnAiNfdReport.passed, false, 'Unicode NFD AI slop copy must also fail guard');
assert.strictEqual(vnAiNfdReport.slopMatches.length, vnAiReport.slopMatches.length, 'NFD slop match count must equal NFC');
assert.strictEqual(vnAiNfdReport.totalWords, vnAiReport.totalWords, 'NFD word count must equal NFC');
assert.strictEqual(vnAiNfdReport.score, vnAiReport.score, 'NFD score must equal NFC');

const vnHumanSample = [
    'Tuần trước mình kiểm tra lại 40 đơn đặt lịch spa trên web cũ thì thấy 14 khách rời trang ngay ở bước xem bảng giá.',
    'Nguyên nhân rất rõ: chữ trên điện thoại bị dính dấu và phải nhắn tin hỏi giá từng gói thay vì thấy ngay giá niêm yết.',
    'Sau khi đổi sang font Be Vietnam Pro và đưa bảng giá 3 gói chính lên ngay dưới phần mở đầu, tỷ lệ điền lịch tăng gấp đôi trong 7 ngày.'
].join('\n\n');

const vnHumanReport = analyzeVietnameseCopy(vnHumanSample);
assert.strictEqual(vnHumanReport.passed, true, `Natural Vietnamese copy should pass, got issues: ${JSON.stringify(vnHumanReport.suggestions)}`);
assert(vnHumanReport.score >= 85, `Expected natural Vietnamese copy score >=85, got ${vnHumanReport.score}`);

const redZonesTpl = getThreeRedZonesTemplate({ projectName: 'AgentSea Shop' });
assert(redZonesTpl.includes('Đỏ 1') && redZonesTpl.includes('Đỏ 2') && redZonesTpl.includes('Đỏ 3'), '3 Red Zones template must include all 3 zones');
console.log(`✅ Suite 15 Passed: ${VN_AI_SLOP_RULES.length} VN Copy Guard rules, HTML extractor & 3 Red Zones verified.`);

// ============================================================================
// Suite 16: 12 Vietnam Industry DESIGN.md Presets & 4 Slop Sandbox Examples
// ============================================================================
console.log('\nSuite 16: Verifying 12 Vietnam DESIGN.md Presets & 4 examples-vn Sandbox Pages...');
const vnPresets = listVnPresets();
assert.strictEqual(vnPresets.length, 12, `Expected exactly 12 VN industry DESIGN.md presets, got ${vnPresets.length}`);
for (const slug of VN_PRESET_SLUGS) {
    const preset = getVnPreset(slug);
    assert.strictEqual(preset.found, true, `Missing required VN preset: ${slug}`);
    assert(preset.content.includes('Product:') && preset.content.includes('Single Focus:'), `Preset ${slug} must contain 5-Line Direction`);
    assert(preset.content.includes('Be Vietnam Pro'), `Preset ${slug} must specify Vietnamese-safe font Be Vietnam Pro`);
    assert(!/from-purple-600\s+to-blue-600/i.test(preset.content) || preset.content.includes('Cấm'), `Preset ${slug} must warn against purple slop`);
}
// Regression P2-VDH-4: Path traversal outside presets/vn-design-md must be blocked
assert.strictEqual(getVnPreset('../../references/templates').found, false, 'Path traversal ../../references/templates must return found:false');
assert.strictEqual(getVnPreset('../SKILL').found, false, 'Path traversal ../SKILL must return found:false');

const exampleFiles = ['spa-slop.html', 'saas-slop.html', 'shop-slop.html', 'dashboard-slop.html'];
for (const fileName of exampleFiles) {
    const fullPath = path.join(repoRoot, 'examples-vn', fileName);
    assert(fs.existsSync(fullPath), `Missing sandbox example: examples-vn/${fileName}`);
    const lintRes = lintUI(fullPath);
    assert.strictEqual(lintRes.passed, false, `Sandbox examples-vn/${fileName} must intentionally trigger UI lint violations`);
    const copyRes = analyzeVietnameseCopy(fullPath);
    assert(copyRes.slopMatches.length >= 3, `Sandbox examples-vn/${fileName} must contain >=3 Vietnamese AI slop phrases, got ${copyRes.slopMatches.length}`);
}
console.log('✅ Suite 16 Passed: All 12 VN DESIGN.md presets & 4 examples-vn sandbox pages verified.');

// ============================================================================
// Suite 17: Local Design Quality Ledger (node:sqlite + .jsonl Fallback)
// ============================================================================
console.log('\nSuite 17: Verifying Design Ledger (SQLite + JSONL Fallback, 3 Tables & Trend Deltas)...');
const backendsToTest = isBuiltinSqliteAvailable() ? ['sqlite', 'jsonl'] : ['jsonl'];
for (const backend of backendsToTest) {
    const tmpLedgerDir = fs.mkdtempSync(path.join(os.tmpdir(), `vdh-ledger-${backend}-`));
    try {
        const proj = ensureProject(tmpLedgerDir, {
            name: 'VN Spa Site',
            stack: 'web',
            brand_direction_5lines: 'Product: Spa | Character: Calm | World: Silk Paper | Palette: #2F5D50 | Focus: Zalo Booking',
            locked_theme: 'spa-tham-my'
        }, { storage: backend });
        assert.strictEqual(proj.backend, backend);
        assert(proj.project.id >= 1);

        const a1 = recordAuditEntry(tmpLedgerDir, {
            target_url_or_path: 'examples-vn/spa-slop.html',
            ui_slop_score: 20,
            vn_copy_score: 30,
            shipcheck_aeo_score: 25,
            floor_fails: 4,
            reflex_fails: 6
        }, { storage: backend, timestamp: '2026-12-08T10:00:00Z' });

        const f1 = recordStoryFrame(tmpLedgerDir, {
            audit_id: a1.audit.id,
            pass_index: 0,
            label: 'Before',
            html_path: 'examples-vn/spa-slop.html'
        }, { storage: backend });
        assert.strictEqual(f1.frame.audit_id, a1.audit.id);

        const a2 = recordAuditEntry(tmpLedgerDir, {
            target_url_or_path: 'dist/spa-clean.html',
            ui_slop_score: 95,
            vn_copy_score: 96,
            shipcheck_aeo_score: 94,
            floor_fails: 0,
            reflex_fails: 0
        }, { storage: backend, timestamp: '2026-12-08T11:00:00Z' });

        recordStoryFrame(tmpLedgerDir, {
            audit_id: a2.audit.id,
            pass_index: 1,
            label: 'After',
            html_path: 'dist/spa-clean.html'
        }, { storage: backend });

        const hist = getLedgerHistory(tmpLedgerDir, { storage: backend });
        assert.strictEqual(hist.exists, true);
        assert.strictEqual(hist.projects.length, 1);
        assert.strictEqual(hist.audits.length, 2);
        assert.strictEqual(hist.storyFrames.length, 2);

        const trend = getLedgerTrend(tmpLedgerDir, { storage: backend });
        assert.strictEqual(trend.verdict, 'IMPROVED');
        assert.strictEqual(trend.deltaSincePrevious.ui_slop_score, 75);
        assert.strictEqual(trend.deltaSincePrevious.floor_fails, -4);
        assert(fs.existsSync(trend.ledgerPath), `Expected ledger file on disk at ${trend.ledgerPath}`);
    } finally {
        fs.rmSync(tmpLedgerDir, { recursive: true, force: true });
    }
}
console.log(`✅ Suite 17 Passed: Design Ledger verified across [${backendsToTest.join(', ')}] backends.`);

// ============================================================================
// Suite 18: ShipCheck AEO + MXH VN + Vietnamese Font + Vibe Security + UI Slop
// ============================================================================
console.log('\nSuite 18: Verifying 5-Axis ShipCheck AEO & Launch Readiness Scorer...');
const slopShip = await runShipCheck(path.join(repoRoot, 'examples-vn', 'spa-slop.html'));
assert.strictEqual(slopShip.readyToShip, false, 'Slop spa page must fail ShipCheck');
assert(slopShip.totalScore < 45, `Expected slop spa ShipCheck score <45, got ${slopShip.totalScore}`);
assert.strictEqual(slopShip.axes.aeo.checks.hasLlmsTxt, false);
assert.strictEqual(slopShip.axes.social_vn.checks.hasOgImage, false);
assert.strictEqual(slopShip.axes.vietnamese_guard.checks.hasLangVi, false);
assert(slopShip.axes.vietnamese_guard.checks.badFonts.includes('Impact'), 'ShipCheck must flag Impact font');
assert(slopShip.axes.vibe_security.checks.criticalCount >= 1, 'ShipCheck must detect hardcoded secret');

const cleanSiteDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-clean-ship-'));
const cleanSpaHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>An Mộc Spa — Chăm Sóc Da Khoa Học Tại Quận 3</title>
  <meta name="description" content="Liệu trình soi da và phục hồi hàng rào bảo vệ da bằng dược mỹ phẩm, niêm yết giá rõ ràng và đặt lịch trực tiếp qua Zalo.">
  <meta property="og:title" content="An Mộc Spa — Chăm Sóc Da Khoa Học Tại Quận 3">
  <meta property="og:description" content="Bảng giá niêm yết rõ ràng, chuyên viên có chứng chỉ, đặt lịch giữ chỗ 1 chạm qua Zalo.">
  <meta property="og:image" content="https://example.vn/og-anmoc.jpg">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"HealthAndBeautyBusiness","name":"An Mộc Spa","address":"Quận 3, TP.HCM"}</script>
  <style>
    body { margin: 0; font-family: "Be Vietnam Pro", system-ui, sans-serif; line-height: 1.65; background: #FAF6F0; color: #1F1A17; padding: 32px; }
    main { max-width: 780px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E7DFD3; border-radius: 10px; padding: 28px; }
    .btn { background: #2F5D50; color: #FFFFFF; border: 0; padding: 10px 18px; border-radius: 8px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <main>
    <h1>Liệu trình phục hồi da 60 phút, niêm yết giá rõ ràng tại Quận 3</h1>
    <p>Mỗi khách hàng được soi da miễn phí 10 phút trước khi chọn gói phù hợp, không phát sinh phụ phí ngoài bảng giá.</p>
    <p>Giờ mở cửa từ 09:00 đến 20:30 hằng ngày. Giá gói làm sạch sâu 420.000đ và phục hồi da nhạy cảm 650.000đ.</p>
    <form method="post" action="/dat-lich">
      <label for="phone">Số điện thoại Zalo</label>
      <input id="phone" name="phone" type="tel" autocomplete="tel" required>
      <button type="submit" class="btn">Đặt lịch giữ chỗ</button>
    </form>
  </main>
</body>
</html>`;
try {
    fs.writeFileSync(path.join(cleanSiteDir, 'index.html'), cleanSpaHtml, 'utf-8');
    fs.writeFileSync(path.join(cleanSiteDir, 'llms.txt'), '# An Mộc Spa\n> Spa chăm sóc da tại Quận 3.\n- Giá gói cơ bản: 420.000đ\n', 'utf-8');
    fs.writeFileSync(path.join(cleanSiteDir, 'robots.txt'), 'User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n', 'utf-8');

    const cleanShip = await runShipCheck(cleanSiteDir);
    assert.strictEqual(cleanShip.readyToShip, true, `Clean VN site must be readyToShip, got score=${cleanShip.totalScore} axes=${JSON.stringify(cleanShip.axes)}`);
    assert(cleanShip.totalScore >= 90, `Expected clean VN site score >=90, got ${cleanShip.totalScore}`);

    // Regression P2-VDH-6: .env.local and .env.production in web directory must be scanned and flagged
    fs.writeFileSync(path.join(cleanSiteDir, '.env.local'), 'LOCAL_DB_SECRET=topsecretvalue12345\n', 'utf-8');
    fs.writeFileSync(path.join(cleanSiteDir, '.env.production'), 'PROD_DB_SECRET=prodsecretvalue12345\n', 'utf-8');
    const envLeakShip = await runShipCheck(cleanSiteDir);
    assert.strictEqual(envLeakShip.readyToShip, false, 'Site containing .env.local/.env.production must fail ShipCheck');
    const envFindings = envLeakShip.axes.vibe_security.findings.filter((f) => f.id === 'sec-env-in-webroot');
    assert.strictEqual(envFindings.length, 2, `Expected 2 sec-env-in-webroot findings for .env.local & .env.production, got ${envFindings.length}`);
    fs.unlinkSync(path.join(cleanSiteDir, '.env.local'));
    fs.unlinkSync(path.join(cleanSiteDir, '.env.production'));

    // Mocked live URL ShipCheck
    const mockFetch = async (url) => {
        if (url.endsWith('/llms.txt')) return { ok: true, status: 200, text: async () => '# Mock LLMs\n- Product info' };
        if (url.endsWith('/robots.txt')) return { ok: true, status: 200, text: async () => 'User-agent: *\nAllow: /' };
        return { ok: true, status: 200, text: async () => cleanSpaHtml };
    };
    const urlShip = await runShipCheck('https://anmoc.example.vn/', { staticOnly: true, fetchImpl: mockFetch });
    assert.strictEqual(urlShip.mode, 'url');
    assert(urlShip.totalScore >= 90, `Expected mocked clean URL ShipCheck >=90, got ${urlShip.totalScore}`);
} finally {
    fs.rmSync(cleanSiteDir, { recursive: true, force: true });
}
console.log('✅ Suite 18 Passed: ShipCheck 5-axis audit verified for slop page, clean VN directory, and URL mode.');

// ============================================================================
// Suite 19: URL Snapshot, Interactive Before/After Story Export & 5-Line Direction Gate
// ============================================================================
console.log('\nSuite 19: Verifying url-snapshot, story-export Slider HTML & 5-Line Direction Gate...');
const tmpStoryDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-story-'));
try {
    // 1. Local & mocked URL snapshot
    const snapLocalOut = path.join(tmpStoryDir, 'before-snap.html');
    const localSnap = await captureUrlSnapshot(path.join(repoRoot, 'examples-vn', 'spa-slop.html'), { outPath: snapLocalOut, staticOnly: true });
    assert.strictEqual(localSnap.ok, true);
    assert.strictEqual(localSnap.mode, 'static-local');
    assert(fs.existsSync(snapLocalOut));

    const urlSnap = await captureUrlSnapshot('https://demo.example.vn/landing', {
        staticOnly: true,
        fetchImpl: async () => ({
            ok: true,
            status: 200,
            text: async () => '<html><head><title>Demo</title><script src="https://www.googletagmanager.com/gtag/js"></script></head><body><h1>Xin chào</h1></body></html>'
        })
    });
    assert.strictEqual(urlSnap.mode, 'static-fetch');
    assert(!urlSnap.html.includes('googletagmanager.com'), 'Clean snapshot must strip tracker script');
    assert(urlSnap.html.includes('<base href="https://demo.example.vn/">'), 'URL snapshot must inject <base>');

    // 2. Story export (Before -> Pass 1 -> After)
    const afterFile = path.join(tmpStoryDir, 'after-clean.html');
    fs.writeFileSync(afterFile, cleanSpaHtml, 'utf-8');
    const storyOut = path.join(tmpStoryDir, 'before-after-story.html');
    const storyRes = await exportBeforeAfterStory({
        before: path.join(repoRoot, 'examples-vn', 'spa-slop.html'),
        after: afterFile,
        passes: [afterFile],
        title: 'Lột Xác Trang Spa Việt',
        outPath: storyOut
    });
    assert.strictEqual(storyRes.ok, true);
    assert(fs.existsSync(storyOut));
    assert(storyRes.html.includes('compare-slider') && storyRes.html.includes('btn-autoplay'));
    assert(storyRes.metrics.delta.uiScore > 0, `Expected positive UI score delta, got ${storyRes.metrics.delta.uiScore}`);
    assert(storyRes.metrics.delta.vnCopyScore > 0, `Expected positive VN copy delta, got ${storyRes.metrics.delta.vnCopyScore}`);
    assert(storyRes.metrics.delta.shipScore > 0, `Expected positive ShipCheck delta, got ${storyRes.metrics.delta.shipScore}`);
    const storyLint = lintUI(storyRes.html);
    assert.strictEqual(storyLint.passed, true, `Generated story slider HTML must pass UI lint: ${JSON.stringify(storyLint.errors)}`);

    // 3. 5-Line Direction Gate
    assert.deepStrictEqual(DIRECTION_FIVE_LINE_KEYS, ['product', 'character', 'world', 'palette', 'singleFocus']);
    const dirDraft = buildFiveLineDirection({
        product: 'Trang đặt lịch An Mộc Spa tại Quận 3',
        character: 'Thư thái, sạch sẽ, trung thực',
        world: 'Giấy lụa ấm và bảng giá niêm yết rõ',
        palette: 'Kem #FAF6F0 + Xanh rêu #2F5D50',
        singleFocus: 'Đặt lịch soi da qua Zalo 1 chạm'
    });
    assert.strictEqual(validateFiveLineDirection(dirDraft).passed, true);
    assert.strictEqual(validateFiveLineDirection({ product: 'short' }).passed, false);

    const heavySpaDiag = diagnoseUIProject(path.join(repoRoot, 'examples-vn', 'spa-slop.html'));
    assert.strictEqual(heavySpaDiag.triage, 'heavy');
    assert.strictEqual(heavySpaDiag.directionGate.required, true);
    assert.strictEqual(heavySpaDiag.directionGate.status, 'AWAITING_APPROVAL');
} finally {
    fs.rmSync(tmpStoryDir, { recursive: true, force: true });
}
console.log('✅ Suite 19 Passed: url-snapshot, Interactive Story Slider HTML & 5-Line Direction Gate verified.');

// ============================================================================
// Suite 20: Licensing, Multi-Agent Manifests, CLI/MCP & Full Working-Tree Cleanroom Gate
// ============================================================================
console.log('\nSuite 20: Verifying MIT LICENSE, Multi-Agent Manifests, CLI/MCP Wiring & Working-Tree Cleanroom/No-CJK Gate...');
assert.strictEqual(VERSION, '4.5.0');
const pkgJson = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf-8'));
assert.strictEqual(pkgJson.version, '4.5.0');
assert.strictEqual(pkgJson.license, 'MIT');

const licenseTxt = fs.readFileSync(path.join(repoRoot, 'LICENSE'), 'utf-8');
assert(licenseTxt.includes('MIT License') && licenseTxt.includes('AgentSea'), 'LICENSE must be MIT for AgentSea / teddyloco');

const marketJson = JSON.parse(fs.readFileSync(path.join(repoRoot, '.claude-plugin', 'marketplace.json'), 'utf-8'));
assert.strictEqual(marketJson.metadata.version, '4.5.0');
assert.strictEqual(marketJson.plugins[0].license, 'MIT');

const pluginJson = JSON.parse(fs.readFileSync(path.join(repoRoot, '.claude-plugin', 'plugin.json'), 'utf-8'));
assert.strictEqual(pluginJson.version, '4.5.0');
assert.strictEqual(pluginJson.license, 'MIT');

const openaiYaml = fs.readFileSync(path.join(repoRoot, 'agents', 'openai.yaml'), 'utf-8');
assert(openaiYaml.includes('version: "4.5.0"') && openaiYaml.includes('license: MIT'));

// 6-Host Manifests (.mcp.json, .codex-plugin/plugin.json, gemini-extension.json, .cursor/*, opencode.json, .vscode/mcp.json)
const rootMcpJson = JSON.parse(fs.readFileSync(path.join(repoRoot, '.mcp.json'), 'utf-8'));
assert.strictEqual(rootMcpJson.mcpServers['vibe-design-harness'].command, 'node');
assert.deepStrictEqual(rootMcpJson.mcpServers['vibe-design-harness'].args, ['./bin/mcp-server.js']);

const codexPluginJson = JSON.parse(fs.readFileSync(path.join(repoRoot, '.codex-plugin', 'plugin.json'), 'utf-8'));
assert.strictEqual(codexPluginJson.name, 'vibe-design-harness');
assert.strictEqual(codexPluginJson.version, '4.5.0');
assert.strictEqual(codexPluginJson.license, 'MIT');
assert.strictEqual(codexPluginJson.skills, './SKILL.md');
assert.strictEqual(codexPluginJson.mcpServers, './.mcp.json');

const geminiExtJson = JSON.parse(fs.readFileSync(path.join(repoRoot, 'gemini-extension.json'), 'utf-8'));
assert.strictEqual(geminiExtJson.name, 'vibe-design-harness');
assert.strictEqual(geminiExtJson.version, '4.5.0');
assert.strictEqual(geminiExtJson.contextFileName, 'SKILL.md');
assert.strictEqual(geminiExtJson.mcpServers['vibe-design-harness'].command, 'node');
assert.deepStrictEqual(geminiExtJson.mcpServers['vibe-design-harness'].args, ['./bin/mcp-server.js']);

const cursorMcpJson = JSON.parse(fs.readFileSync(path.join(repoRoot, '.cursor', 'mcp.json'), 'utf-8'));
assert.strictEqual(cursorMcpJson.mcpServers['vibe-design-harness'].command, 'node');
assert.deepStrictEqual(cursorMcpJson.mcpServers['vibe-design-harness'].args, ['./bin/mcp-server.js']);
const cursorRuleTxt = fs.readFileSync(path.join(repoRoot, '.cursor', 'rules', 'vibe-design-harness.mdc'), 'utf-8');
assert(cursorRuleTxt.startsWith('---\n') && cursorRuleTxt.includes('vibe-design-harness'), 'Cursor .mdc rule must have valid frontmatter');

const opencodeJson = JSON.parse(fs.readFileSync(path.join(repoRoot, 'opencode.json'), 'utf-8'));
assert.strictEqual(opencodeJson.mcp['vibe-design-harness'].type, 'local');
assert.deepStrictEqual(opencodeJson.mcp['vibe-design-harness'].command, ['node', './bin/mcp-server.js']);
assert.strictEqual(opencodeJson.mcp['vibe-design-harness'].enabled, true);

const vscodeMcpJson = JSON.parse(fs.readFileSync(path.join(repoRoot, '.vscode', 'mcp.json'), 'utf-8'));
assert.strictEqual(vscodeMcpJson.servers['vibe-design-harness'].type, 'stdio');
assert.strictEqual(vscodeMcpJson.servers['vibe-design-harness'].command, 'node');
assert(
    Array.isArray(vscodeMcpJson.servers['vibe-design-harness'].args) &&
    vscodeMcpJson.servers['vibe-design-harness'].args[0].endsWith('bin/mcp-server.js'),
    '.vscode/mcp.json must point to bin/mcp-server.js'
);

assert.strictEqual(pkgJson.scripts['install-hosts'], 'node scripts/install-hosts.mjs');
assert.strictEqual(pkgJson.scripts.doctor, 'node bin/cli.js doctor');

// Doctor CLI (--json & Vietnamese text) + multi-OS install hints
const doctorJsonRaw = execFileSync(
    process.execPath,
    [path.join(repoRoot, 'bin', 'cli.js'), 'doctor', '--json'],
    { encoding: 'utf-8' }
);
const doctorJson = JSON.parse(doctorJsonRaw);
assert.strictEqual(doctorJson.ok, true);
assert.strictEqual(doctorJson.package, 'vibe-design-harness');
const doctorIds = doctorJson.checks.map((c) => c.id);
assert.deepStrictEqual(doctorIds, ['node', 'node:sqlite', 'playwright', 'ffmpeg']);
for (const chk of doctorJson.checks) {
    assert(typeof chk.purpose_vi === 'string' && chk.purpose_vi.length > 10, `doctor check ${chk.id} missing purpose_vi`);
    assert(chk.install_commands && chk.install_commands.macos && chk.install_commands.windows && chk.install_commands.linux, `doctor check ${chk.id} missing multi-OS install commands`);
}
const doctorText = execFileSync(
    process.execPath,
    [path.join(repoRoot, 'bin', 'cli.js'), 'doctor'],
    { encoding: 'utf-8' }
);
assert(doctorText.includes('Kiểm Tra Môi Trường Máy') && doctorText.includes('Node.js') && doctorText.includes('Playwright') && doctorText.includes('FFmpeg'));

// AI Co-Pilot auto-install & step-by-step Vietnamese explanation protocol in SKILL.md, .cursor/rules & README.md
const skillMdTxt = fs.readFileSync(path.join(repoRoot, 'SKILL.md'), 'utf-8');
assert(skillMdTxt.includes('Giao Thức AI Co-Pilot') && skillMdTxt.includes('Bước 0') && skillMdTxt.includes('Chặng 5') && skillMdTxt.includes('doctor'), 'SKILL.md missing AI Co-Pilot protocol');
assert(cursorRuleTxt.includes('Giao Thức AI Co-Pilot') && cursorRuleTxt.includes('Bước 0') && cursorRuleTxt.includes('Chặng 5') && cursorRuleTxt.includes('doctor'), '.cursor/rules/vibe-design-harness.mdc missing AI Co-Pilot protocol');

const readmeTxt = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf-8');
assert(readmeTxt.includes('v4.5.0') && readmeTxt.includes('Quick Start'));
assert(readmeTxt.includes('docs/README.vi.md') && readmeTxt.includes('doctor'), 'README.md missing Vietnamese link or doctor guide');
const readmeViTxt = fs.readFileSync(path.join(repoRoot, 'docs', 'README.vi.md'), 'utf-8');
assert(readmeViTxt.includes('Quick Start Tiếng Việt') && readmeViTxt.includes('Giao Thức AI Co-Pilot'), 'docs/README.vi.md missing Vietnamese Quick Start or AI Co-Pilot guide');
for (const hostName of ['Claude Code', 'Codex', 'Antigravity', 'Cursor', 'OpenCode', 'VS Code']) {
    assert(readmeTxt.includes(hostName), `README.md missing host guide: ${hostName}`);
}

const mcpSrc = fs.readFileSync(path.join(repoRoot, 'bin', 'mcp-server.js'), 'utf-8');
for (const toolName of ['shipcheck', 'check_copy_vn', 'list_vn_presets', 'design_ledger', 'list_ui_templates', 'get_ui_template']) {
    assert(mcpSrc.includes(`name: '${toolName}'`), `MCP server missing v4.5 tool: ${toolName}`);
}

// CLI smoke test
const cliPresetsOut = execFileSync(process.execPath, [path.join(repoRoot, 'bin', 'cli.js'), 'vn-presets', 'list', '--json'], { encoding: 'utf-8' });
assert.strictEqual(JSON.parse(cliPresetsOut).count, 12);

// 6-Host installer CLI --dry-run + isolated real merge test (preserves existing user configs)
const dryRunText = execFileSync(
    process.execPath,
    [path.join(repoRoot, 'bin', 'cli.js'), 'install-hosts', '--host', 'all', '--dry-run'],
    { encoding: 'utf-8' }
);
assert(dryRunText.includes('~/.claude/skills/vibe-design-harness/'), 'dry-run must print ~/.claude/skills path');
assert(dryRunText.includes('~/.codex/skills/vibe-design-harness/'), 'dry-run must print ~/.codex/skills path');
assert(dryRunText.includes('~/.gemini/skills/vibe-design-harness/'), 'dry-run must print ~/.gemini/skills path');
assert(dryRunText.includes('~/.cursor/rules/vibe-design-harness.mdc'), 'dry-run must print ~/.cursor/rules path');
assert(dryRunText.includes('~/.config/opencode/opencode.json'), 'dry-run must print ~/.config/opencode path');
assert(dryRunText.includes('~/.vscode/mcp.json'), 'dry-run must print ~/.vscode/mcp.json path');
assert(dryRunText.includes('"mcpServers"') && dryRunText.includes('"mcp"') && dryRunText.includes('"servers"'), 'dry-run must print all 3 MCP JSON formats');

const tmpHostHome = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-hosts-'));
try {
    // 1. Dry-run into empty tmpHome must write NOTHING
    const dryJsonRaw = execFileSync(
        process.execPath,
        [path.join(repoRoot, 'scripts', 'install-hosts.mjs'), '--host', 'all', '--dry-run', '--json', '--base-home', tmpHostHome],
        { encoding: 'utf-8' }
    );
    const dryJson = JSON.parse(dryJsonRaw);
    assert.strictEqual(dryJson.ok, true);
    assert.strictEqual(dryJson.dryRun, true);
    assert.deepStrictEqual(dryJson.hosts, ['claude', 'codex', 'antigravity', 'cursor', 'opencode', 'vscode']);
    assert.strictEqual(fs.readdirSync(tmpHostHome).length, 0, '--dry-run must not write any files or directories');

    // 2. Seed existing configs across all 6 hosts & verify real install merges safely without destroying user entries
    fs.writeFileSync(
        path.join(tmpHostHome, '.claude.json'),
        JSON.stringify({ theme: 'dark', mcpServers: { existing_server: { command: 'node', args: ['keep.js'] } } }, null, 2),
        'utf-8'
    );
    fs.mkdirSync(path.join(tmpHostHome, '.codex'), { recursive: true });
    fs.writeFileSync(
        path.join(tmpHostHome, '.codex', 'config.toml'),
        'model = "gpt-5"\n\n[mcp_servers.keep_me]\ncommand = "echo"\nargs = ["ok"]\n',
        'utf-8'
    );
    fs.mkdirSync(path.join(tmpHostHome, '.gemini', 'antigravity'), { recursive: true });
    fs.writeFileSync(
        path.join(tmpHostHome, '.gemini', 'antigravity', 'mcp_config.json'),
        JSON.stringify({ mcpServers: { keep_ag: { command: 'python3', args: ['a.py'] } } }, null, 2),
        'utf-8'
    );
    fs.mkdirSync(path.join(tmpHostHome, '.cursor'), { recursive: true });
    fs.writeFileSync(
        path.join(tmpHostHome, '.cursor', 'mcp.json'),
        JSON.stringify({ mcpServers: { keep_cursor: { command: 'node', args: ['c.js'] } } }, null, 2),
        'utf-8'
    );
    fs.mkdirSync(path.join(tmpHostHome, '.config', 'opencode'), { recursive: true });
    fs.writeFileSync(
        path.join(tmpHostHome, '.config', 'opencode', 'opencode.json'),
        JSON.stringify({ theme: 'system', mcp: { keep_oc: { type: 'local', command: ['echo', 'hi'], enabled: true } } }, null, 2),
        'utf-8'
    );
    fs.mkdirSync(path.join(tmpHostHome, '.vscode'), { recursive: true });
    fs.writeFileSync(
        path.join(tmpHostHome, '.vscode', 'mcp.json'),
        JSON.stringify({ servers: { keep_vs: { type: 'stdio', command: 'node', args: ['v.js'] } } }, null, 2),
        'utf-8'
    );

    const appliedRaw = execFileSync(
        process.execPath,
        [path.join(repoRoot, 'bin', 'cli.js'), 'install-hosts', '--host', 'all', '--json', '--base-home', tmpHostHome],
        { encoding: 'utf-8' }
    );
    const applied = JSON.parse(appliedRaw);
    assert.strictEqual(applied.ok, true);
    assert.strictEqual(applied.dryRun, false);
    assert.strictEqual(applied.results.length, 6);

    assert(fs.existsSync(path.join(tmpHostHome, '.claude', 'skills', 'vibe-design-harness', 'SKILL.md')));
    assert(fs.existsSync(path.join(tmpHostHome, '.codex', 'skills', 'vibe-design-harness', 'SKILL.md')));
    assert(fs.existsSync(path.join(tmpHostHome, '.gemini', 'skills', 'vibe-design-harness', 'SKILL.md')));
    assert(fs.existsSync(path.join(tmpHostHome, '.cursor', 'rules', 'vibe-design-harness.mdc')));
    assert(fs.existsSync(path.join(tmpHostHome, '.config', 'opencode', 'skills', 'vibe-design-harness', 'SKILL.md')));
    assert(fs.existsSync(path.join(tmpHostHome, '.vscode', 'skills', 'vibe-design-harness', 'SKILL.md')));

    const mergedClaude = JSON.parse(fs.readFileSync(path.join(tmpHostHome, '.claude.json'), 'utf-8'));
    assert.strictEqual(mergedClaude.theme, 'dark');
    assert.deepStrictEqual(mergedClaude.mcpServers.existing_server, { command: 'node', args: ['keep.js'] });
    assert.strictEqual(mergedClaude.mcpServers['vibe-design-harness'].command, 'node');

    const mergedCodex = fs.readFileSync(path.join(tmpHostHome, '.codex', 'config.toml'), 'utf-8');
    assert(mergedCodex.includes('model = "gpt-5"') && mergedCodex.includes('[mcp_servers.keep_me]'));
    assert(mergedCodex.includes('[mcp_servers.vibe-design-harness]'));

    const mergedAg = JSON.parse(fs.readFileSync(path.join(tmpHostHome, '.gemini', 'antigravity', 'mcp_config.json'), 'utf-8'));
    assert.deepStrictEqual(mergedAg.mcpServers.keep_ag, { command: 'python3', args: ['a.py'] });
    assert.strictEqual(mergedAg.mcpServers['vibe-design-harness'].command, 'node');

    const mergedCursor = JSON.parse(fs.readFileSync(path.join(tmpHostHome, '.cursor', 'mcp.json'), 'utf-8'));
    assert.deepStrictEqual(mergedCursor.mcpServers.keep_cursor, { command: 'node', args: ['c.js'] });
    assert.strictEqual(mergedCursor.mcpServers['vibe-design-harness'].command, 'node');

    const mergedOc = JSON.parse(fs.readFileSync(path.join(tmpHostHome, '.config', 'opencode', 'opencode.json'), 'utf-8'));
    assert.strictEqual(mergedOc.theme, 'system');
    assert.deepStrictEqual(mergedOc.mcp.keep_oc, { type: 'local', command: ['echo', 'hi'], enabled: true });
    assert.strictEqual(mergedOc.mcp['vibe-design-harness'].type, 'local');
    assert.strictEqual(mergedOc.mcp['vibe-design-harness'].enabled, true);

    const mergedVs = JSON.parse(fs.readFileSync(path.join(tmpHostHome, '.vscode', 'mcp.json'), 'utf-8'));
    assert.deepStrictEqual(mergedVs.servers.keep_vs, { type: 'stdio', command: 'node', args: ['v.js'] });
    assert.strictEqual(mergedVs.servers['vibe-design-harness'].type, 'stdio');
    assert.strictEqual(mergedVs.servers['vibe-design-harness'].command, 'node');
} finally {
    fs.rmSync(tmpHostHome, { recursive: true, force: true });
}

// ============================================================================
// Suite 21: 22 Curated MIT UI Templates Library (Manifest SHA-256, Loader & CLI)
// ============================================================================
console.log('\nSuite 21: Verifying 22 Curated MIT UI Templates (Manifest SHA-256, Loader, Exporter, CLI & Zero-Slop Hygiene)...');
{
    const manifest = loadTemplateManifest();
    assert.strictEqual(manifest.tong_so, 22, `Expected 22 templates in manifest, got ${manifest.tong_so}`);
    assert.strictEqual(manifest.templates.length, 22, 'manifest.templates.length must equal 22');

    const listedAll = listUiTemplates();
    assert.strictEqual(listedAll.total, 22);
    assert.strictEqual(listedAll.matched, 22);

    const multiOnly = listUiTemplates({ multiFile: true });
    assert.strictEqual(multiOnly.matched, 0, `Expected 0 multi-file templates in MIT core release, got ${multiOnly.matched}`);
    const singleOnly = listUiTemplates({ multiFile: false });
    assert.strictEqual(singleOnly.matched, 22, `Expected 22 single-file core templates, got ${singleOnly.matched}`);

    // Verify every registered template exists and matches manifest SHA-256 + meta_sha256
    for (const entry of manifest.templates) {
        const entryFull = path.join(repoRoot, entry.file);
        assert(fs.existsSync(entryFull), `Missing template file: ${entry.file}`);
        const actualSha = crypto.createHash('sha256').update(fs.readFileSync(entryFull)).digest('hex');
        assert.strictEqual(actualSha, entry.sha256, `SHA-256 mismatch on ${entry.file}`);
        const metaFull = path.join(repoRoot, 'harness', 'templates', entry.slug, 'meta.json');
        assert(fs.existsSync(metaFull), `Missing meta.json for ${entry.slug}`);
        const actualMetaSha = crypto.createHash('sha256').update(fs.readFileSync(metaFull)).digest('hex');
        assert.strictEqual(actualMetaSha, entry.meta_sha256, `meta_sha256 mismatch on ${entry.slug}`);
    }

    // Path traversal guard
    assert.strictEqual(getUiTemplate('../package.json').found, false, 'Path traversal must be rejected');
    assert.strictEqual(getUiTemplate('../../README.md').found, false, 'Parent traversal must be rejected');

    // Inspect core MIT HTML & CSS templates
    const landingTpl = getUiTemplate('landing-atmospheric-dark', { includeContent: true });
    assert.strictEqual(landingTpl.found, true);
    assert.strictEqual(landingTpl.multi_file, false);
    assert(landingTpl.entryContent.includes('<html') || landingTpl.entryContent.includes('<!DOCTYPE'), 'landing-atmospheric-dark entry HTML must load');

    const cssTpl = getUiTemplate('kit-paper-instrument', { includeContent: true });
    assert.strictEqual(cssTpl.found, true);
    assert(cssTpl.entryContent.length > 100, 'kit-paper-instrument CSS must load');

    const tmpCopyRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-tpl-copy-'));
    try {
        // Single-file template export
        const singleOut = path.join(tmpCopyRoot, 'single');
        const singleRes = copyUiTemplate('landing-atmospheric-dark', singleOut);
        assert.strictEqual(singleRes.ok, true);
        assert.strictEqual(singleRes.copiedFiles, 1);
        assert(fs.existsSync(path.join(singleOut, 'template.html')));
        assert(!fs.existsSync(path.join(singleOut, 'meta.json')), 'meta.json should be omitted by default when exporting');

        // Refuses non-empty dir without overwrite
        const blockedRes = copyUiTemplate('landing-atmospheric-dark', singleOut);
        assert.strictEqual(blockedRes.ok, false, 'copyUiTemplate must refuse non-empty dir without overwrite');

        // Allows overwrite when explicitly requested
        const overwriteRes = copyUiTemplate('landing-atmospheric-dark', singleOut, { overwrite: true });
        assert.strictEqual(overwriteRes.ok, true, 'copyUiTemplate must allow overwrite: true');

        // CLI integration test
        const cliListRaw = execFileSync(process.execPath, [path.join(repoRoot, 'bin', 'cli.js'), 'templates', 'list', '--json'], { encoding: 'utf-8' });
        const cliList = JSON.parse(cliListRaw);
        assert.strictEqual(cliList.total, 22);
        assert.strictEqual(cliList.matched, 22);

        const cliMultiRaw = execFileSync(process.execPath, [path.join(repoRoot, 'bin', 'cli.js'), 'templates', 'list', '--multi-file', '--json'], { encoding: 'utf-8' });
        const cliMulti = JSON.parse(cliMultiRaw);
        assert.strictEqual(cliMulti.total, 22);
        assert.strictEqual(cliMulti.matched, 0);

        const cliGetRaw = execFileSync(process.execPath, [path.join(repoRoot, 'bin', 'cli.js'), 'templates', 'get', 'landing-atmospheric-dark', '--no-content', '--json'], { encoding: 'utf-8' });
        const cliGet = JSON.parse(cliGetRaw);
        assert.strictEqual(cliGet.found, true);
        assert.strictEqual(cliGet.entry, 'template.html');
    } finally {
        fs.rmSync(tmpCopyRoot, { recursive: true, force: true });
    }
    console.log('✅ Suite 21 Passed: 22/22 Curated MIT UI Templates, SHA-256, Exporter & CLI verified.');
}

// Full working-tree cleanroom + zero-CJK check across all project files (including newly created & untracked)
const cjkRegex = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;
const workingTreeViolations = [];
const skipTopDirs = new Set(['node_modules', '.git', '.agy-handoff', '.vibe-design']);
function sweepWorkingTree(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (dir === repoRoot && skipTopDirs.has(entry.name)) continue;
        if (entry.name === 'node_modules' || entry.name === '.git') continue;
        const full = path.join(dir, entry.name);
        const rel = path.relative(repoRoot, full).split(path.sep).join('/');
        if (entry.isDirectory()) {
            sweepWorkingTree(full);
        } else {
            const ext = path.extname(entry.name).toLowerCase();
            if (binaryExts.has(ext)) continue;
            const content = fs.readFileSync(full, 'utf-8');
            const lower = content.toLowerCase();
            for (const term of FORBIDDEN_IDENTIFIERS) {
                if (lower.includes(term)) {
                    workingTreeViolations.push(`LEAK ${rel} [${term.slice(0, 2)}***${term.slice(-2)}]`);
                }
            }
            if (cjkRegex.test(content)) {
                workingTreeViolations.push(`CJK ${rel}`);
            }
        }
    }
}
sweepWorkingTree(repoRoot);
assert.strictEqual(
    workingTreeViolations.length,
    0,
    `Working-tree cleanroom / zero-CJK violations found:\n${workingTreeViolations.join('\n')}`
);
console.log('✅ Suite 20 Passed: LICENSE, Multi-Agent Manifests, CLI/MCP & Full Working-Tree Cleanroom/Zero-CJK Gate verified.');

console.log('\n🎉 ALL 21 UNIFIED UI/UX TEST SUITES PASSED (100% Zero Defect — v4.5.0 Ready).\n');
