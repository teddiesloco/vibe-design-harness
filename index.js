/**
 * VibeDesign-Harness (v4.0.0) — Unified Multi-Stack UI/UX Design System, Treatment & Remediation Engine,
 * App & Mobile Prototype Architecture, Scroll Choreography, Landing Archetypes,
 * Reverse Token Extractor & Interactive Truth Engine
 * 100% Pure JavaScript (Zero Python Dependency, Single-Purpose UI/UX Engineering)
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
    listStyleSystems,
    getStyleSystem,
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
    // Treatment Engine, Chart, Visits & 4 Style Systems
    STYLE_SYSTEMS,
    listStyleSystems,
    getStyleSystem,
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
    generateDesignPreviewHTML
};

export default {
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
    listStyleSystems,
    getStyleSystem,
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
    generateDesignPreviewHTML
};
