/**
 * VibeDesign-Harness (v4.5.0) — Unified Multi-Stack UI/UX Design System, Unslop-VN Copy Guard,
 * ShipCheck AEO & Security Scorer, Local Design Ledger, Before/After Story Exporter,
 * Treatment & Remediation Engine, App & Mobile Architecture, Scroll Choreography & Reverse Extractor
 * 100% Pure JavaScript (Zero Python Dependency, MIT License)
 */
import {
    checkFile,
    fixContent,
    loadLocalConfig,
    loadWaivers,
    listLintRules,
    stripCodeNoiseForProse,
    stripErrorThrowAndLogNoise,
    countProseEmDashes,
    BANNED_PATTERNS,
    REQUIRED_PATTERNS
} from './harness/ui_linter.js';
import {
    SUPPORTED_STACKS,
    detectProjectStacks,
    inferFileStack,
    walkTargetFiles,
    loadChartWaivers,
    scanFileMultiStack,
    scanProjectUI
} from './harness/multistack_detector.js';
import {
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
} from './harness/treatment_engine.js';
import {
    generateDesignMD,
    getTheme,
    registerTheme,
    listThemes,
    THEMES,
    VIETNAMESE_FONT_BLACKLIST,
    VIETNAMESE_SAFE_FONTS,
    hasVietnameseDiacritics,
    checkVietnameseFontSupport
} from './harness/ags_design_engine.js';
import { getComponent, listComponents, PRO_COMPONENTS } from './harness/components.js';
import {
    LANDING_ARCHETYPES,
    recommendLandingArchetype,
    getLandingReference,
    generateSiteArchitectureMD,
    scaffoldLandingPage
} from './harness/landing_assembler.js';
import {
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
} from './harness/design_commands.js';
import {
    DASHBOARD_FACE_AXES,
    DASHBOARD_FACES,
    MOBILE_APP_FACES,
    MOBILE_TABBAR_STYLES,
    SCREEN_CONTENT_LAYOUTS,
    APPROVED_BRAND_ACCENTS,
    INDUSTRY_ACCENT_PALETTES,
    APP_UI_BUDGETS,
    LOCKED_ARCHITECTURAL_RULES,
    recommendDashboardSystem,
    recommendMobileSystem,
    generateAppTokensCSS,
    getAppUIReference,
    runLiveUIProbe,
    scaffoldDashboardApp,
    scaffoldMobileApp
} from './harness/app_ui_system.js';
import {
    SCROLL_GRAMMARS,
    CHOREOGRAPHY_DEVICES,
    VISUAL_WORLDS,
    recommendScrollChoreography,
    verifyScrollFingerprint,
    getScrollChoreographyReference,
    scaffoldScrollStoryPage
} from './harness/scroll_choreography.js';
import {
    TWO_LAYER_MATERIAL_SPEC,
    DEFAULT_DTCG_TOKENS,
    hexToRgb,
    relativeLuminance,
    getContrastRatio,
    extractDesignSystemFromRepo,
    compileDTCGTokens,
    generateDesignPreviewHTML
} from './harness/design_extractor.js';
import {
    VN_AI_SLOP_RULES,
    VN_PRESET_SLUGS,
    THREE_RED_ZONES_GUARD,
    getThreeRedZonesTemplate,
    countVietnameseWords,
    extractPlainTextFromHtml,
    buildVietnameseCopyFixPrompt,
    analyzeVietnameseCopy,
    listVnPresets,
    getVnPreset
} from './harness/vn_copy_guard.js';
import {
    isBuiltinSqliteAvailable,
    detectLedgerBackend,
    resolveGitSha,
    ensureProject,
    recordAuditEntry,
    recordStoryFrame,
    getLedgerHistory,
    getLedgerTrend
} from './harness/design_ledger.js';
import { runShipCheck } from './harness/shipcheck.js';
import {
    loadTemplateManifest,
    listUiTemplates,
    getUiTemplate,
    copyUiTemplate
} from './harness/template_library.js';
import { isHttpUrl, captureUrlSnapshot } from './scripts/url-snapshot.mjs';
import { exportBeforeAfterStory } from './scripts/story-export.mjs';

const VERSION = '4.5.0';

export function lintUI(filePathOrContent, options = {}) {
    return checkFile(filePathOrContent, options);
}

export function fixUI(content) {
    return fixContent(content);
}

export async function fetchRemoteRules() {
    try {
        const response = await fetch('https://raw.githubusercontent.com/teddiesloco/vibe-design-harness/main/harness/remote_rules.json');
        if (response.ok) {
            return await response.json();
        }
    } catch {
        // Fallback to local rules
    }
    return null;
}

export {
    // Design Engine & Themes
    generateDesignMD,
    getTheme,
    registerTheme,
    listThemes,
    THEMES,
    VIETNAMESE_FONT_BLACKLIST,
    VIETNAMESE_SAFE_FONTS,
    hasVietnameseDiacritics,
    checkVietnameseFontSupport,
    // Components & Landing Archetypes
    getComponent,
    listComponents,
    PRO_COMPONENTS,
    LANDING_ARCHETYPES,
    recommendLandingArchetype,
    getLandingReference,
    generateSiteArchitectureMD,
    scaffoldLandingPage,
    // Tiered Linter & Multi-Stack Scanner
    loadLocalConfig,
    loadWaivers,
    listLintRules,
    stripCodeNoiseForProse,
    stripErrorThrowAndLogNoise,
    countProseEmDashes,
    BANNED_PATTERNS,
    REQUIRED_PATTERNS,
    SUPPORTED_STACKS,
    detectProjectStacks,
    inferFileStack,
    walkTargetFiles,
    loadChartWaivers,
    scanFileMultiStack,
    scanProjectUI,
    // Treatment Engine, 5-Line Direction Gate, Chart, Visits & 4 Style Systems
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
    getAntiSlopReference,
    // 28 Design Commands, 4 Surface Modes, Pre-Emit Critique & House Rules
    CRAFT_FLOOR,
    SURFACE_MODES,
    TASTE_HOUSE_RULES,
    DESIGN_COMMANDS,
    recommendSurfaceMode,
    classifySurfaceKind,
    evaluatePreEmitCritique,
    listDesignCommands,
    getDesignCommand,
    generateProductMD,
    // App Dashboard & Mobile App Architecture
    DASHBOARD_FACE_AXES,
    DASHBOARD_FACES,
    MOBILE_APP_FACES,
    MOBILE_TABBAR_STYLES,
    SCREEN_CONTENT_LAYOUTS,
    APPROVED_BRAND_ACCENTS,
    INDUSTRY_ACCENT_PALETTES,
    APP_UI_BUDGETS,
    LOCKED_ARCHITECTURAL_RULES,
    recommendDashboardSystem,
    recommendMobileSystem,
    generateAppTokensCSS,
    getAppUIReference,
    runLiveUIProbe,
    scaffoldDashboardApp,
    scaffoldMobileApp,
    // 60fps Scroll Choreography
    SCROLL_GRAMMARS,
    CHOREOGRAPHY_DEVICES,
    VISUAL_WORLDS,
    recommendScrollChoreography,
    verifyScrollFingerprint,
    getScrollChoreographyReference,
    scaffoldScrollStoryPage,
    // Reverse Extractor, DTCG Compiler, Material Spec & Thesis Preview
    TWO_LAYER_MATERIAL_SPEC,
    DEFAULT_DTCG_TOKENS,
    hexToRgb,
    relativeLuminance,
    getContrastRatio,
    extractDesignSystemFromRepo,
    compileDTCGTokens,
    generateDesignPreviewHTML,
    // v4.5.0 Unslop-VN Copy Guard, 3 Red Zones, 12 VN Presets, Design Ledger, ShipCheck AEO, Snapshot & Story Export
    VERSION,
    VN_AI_SLOP_RULES,
    VN_PRESET_SLUGS,
    THREE_RED_ZONES_GUARD,
    getThreeRedZonesTemplate,
    countVietnameseWords,
    extractPlainTextFromHtml,
    buildVietnameseCopyFixPrompt,
    analyzeVietnameseCopy,
    listVnPresets,
    getVnPreset,
    isBuiltinSqliteAvailable,
    detectLedgerBackend,
    resolveGitSha,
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
    isHttpUrl,
    captureUrlSnapshot,
    exportBeforeAfterStory
};

export default {
    VERSION,
    lintUI,
    fixUI,
    fetchRemoteRules,
    generateDesignMD,
    getTheme,
    registerTheme,
    listThemes,
    THEMES,
    VIETNAMESE_FONT_BLACKLIST,
    VIETNAMESE_SAFE_FONTS,
    hasVietnameseDiacritics,
    checkVietnameseFontSupport,
    getComponent,
    listComponents,
    PRO_COMPONENTS,
    LANDING_ARCHETYPES,
    recommendLandingArchetype,
    getLandingReference,
    generateSiteArchitectureMD,
    scaffoldLandingPage,
    loadLocalConfig,
    loadWaivers,
    listLintRules,
    stripCodeNoiseForProse,
    stripErrorThrowAndLogNoise,
    countProseEmDashes,
    BANNED_PATTERNS,
    REQUIRED_PATTERNS,
    SUPPORTED_STACKS,
    detectProjectStacks,
    inferFileStack,
    walkTargetFiles,
    loadChartWaivers,
    scanFileMultiStack,
    scanProjectUI,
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
    getAntiSlopReference,
    CRAFT_FLOOR,
    SURFACE_MODES,
    TASTE_HOUSE_RULES,
    DESIGN_COMMANDS,
    recommendSurfaceMode,
    classifySurfaceKind,
    evaluatePreEmitCritique,
    listDesignCommands,
    getDesignCommand,
    generateProductMD,
    DASHBOARD_FACE_AXES,
    DASHBOARD_FACES,
    MOBILE_APP_FACES,
    MOBILE_TABBAR_STYLES,
    SCREEN_CONTENT_LAYOUTS,
    APPROVED_BRAND_ACCENTS,
    INDUSTRY_ACCENT_PALETTES,
    APP_UI_BUDGETS,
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
    hexToRgb,
    relativeLuminance,
    getContrastRatio,
    extractDesignSystemFromRepo,
    compileDTCGTokens,
    generateDesignPreviewHTML,
    VN_AI_SLOP_RULES,
    VN_PRESET_SLUGS,
    THREE_RED_ZONES_GUARD,
    getThreeRedZonesTemplate,
    countVietnameseWords,
    extractPlainTextFromHtml,
    buildVietnameseCopyFixPrompt,
    analyzeVietnameseCopy,
    listVnPresets,
    getVnPreset,
    isBuiltinSqliteAvailable,
    detectLedgerBackend,
    resolveGitSha,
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
    isHttpUrl,
    captureUrlSnapshot,
    exportBeforeAfterStory
};
