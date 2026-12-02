#!/usr/bin/env node

/**
 * VibeDesign-Harness Unified CLI (v4.0.0)
 * 100% Pure UI/UX Engineering, 130+ Tiered Multi-Stack Anti-Slop Gates, Treatment/Chart/Style Engine,
 * 10 Web + 9 Mobile App Faces, 60fps Scroll Choreography & 4 Landing Archetypes
 */

import {
    lintUI,
    fixUI,
    scanProjectUI,
    STYLE_SYSTEMS,
    listStyleSystems,
    applyStyleDirection,
    readProjectChart,
    saveProjectChart,
    diagnoseUIProject,
    recordVisitReport,
    compareVisits,
    getAntiSlopReference,
    generateDesignMD,
    generateProductMD,
    listThemes,
    listComponents,
    listLintRules,
    listDesignCommands,
    getDesignCommand,
    recommendSurfaceMode,
    classifySurfaceKind,
    evaluatePreEmitCritique,
    LANDING_ARCHETYPES,
    recommendLandingArchetype,
    getLandingReference,
    generateSiteArchitectureMD,
    scaffoldLandingPage,
    fetchRemoteRules,
    checkVietnameseFontSupport,
    DASHBOARD_FACES,
    MOBILE_APP_FACES,
    recommendDashboardSystem,
    recommendMobileSystem,
    generateAppTokensCSS,
    getAppUIReference,
    runLiveUIProbe,
    scaffoldDashboardApp,
    scaffoldMobileApp,
    SCROLL_GRAMMARS,
    recommendScrollChoreography,
    verifyScrollFingerprint,
    getScrollChoreographyReference,
    scaffoldScrollStoryPage,
    TWO_LAYER_MATERIAL_SPEC,
    DEFAULT_DTCG_TOKENS,
    extractDesignSystemFromRepo,
    compileDTCGTokens,
    generateDesignPreviewHTML
} from '../index.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const args = process.argv.slice(2);
const command = args[0];

function getFlagValue(flag, fallback = null) {
    const idx = args.indexOf(flag);
    if (idx !== -1 && idx + 1 < args.length && !args[idx + 1].startsWith('--')) {
        return args[idx + 1];
    }
    return fallback;
}

function printHelp() {
    console.log(`
🎨 VibeDesign-Harness CLI v4.0.0 — Multi-Stack UI/UX Design, Treatment, App/Mobile & Anti-Slop Engine

Usage:
  npx vibe-design-harness <command> [options]

Multi-Stack Linting, Remediation & Treatment Commands (v4.0.0):
  scan [path] [--stack <s|all>] [--no-advisory] [--strict-advisory] [--json]
                                         Scan Web + iOS + Android + Flutter + React Native with 130+ tiered gates
  review [path] [--scope <label>] [--no-save] [--json]
                                         Run 5-axis diagnosis, Heavy/Light/Healthy triage & record visit report
  treat [path] [--style <name>] [--brand <hex>] [--json]
                                         Generate prioritized remediation plan + optional Brand-Preserving Style pass
  style [name|list] [--brand <hex>] [--font <name>] [--platform <p>] [--json]
                                         List or apply 4 brand-preserving style systems (material_you, ios_native, monochrome, editorial)
  chart [read|save] [dir] [--brand <hex>] [--style <name>] [--task <task>]
                                         Read or write standing .vibe-design/chart.md project context
  follow-up [dir] [--json]               Compare latest vs. previous visit scores in .vibe-design/visits/
  anti-slop-ref [topic]                  Read or list 14 Cleanroom multi-stack & remediation references

Core UI/UX, Commands & Surface Modes (v4.0.0):
  lint <file> [--fix] [--scope <scope>] [--stack <stack>] [--no-advisory]
                                         Audit HTML/JSX/CSS/Native file for 130+ Floor/Reflex/Advisory rules
  rules [--scope <scope>] [--stack <stack>] [--no-advisory]
                                         List all 130+ deterministic tiered detector rules
  command [name|list] [--category <cat>] Get one of 28 design commands (inspect/plan/refine/polish/production)
  surface-mode [brief] [--json]          Recommend Surface Mode (persuade/experience/operate/read) & Business Kind
  pre-emit [--p 4 --h 4 --e 4 --s 4 --r 4 --v 4] [--json]
                                         Run 6-axis Pre-Emit Critique Gate (Philosophy/Hierarchy/Execution/Specificity/Restraint/Variety)
  init-context [theme] [--name <brand>]  Generate paired PRODUCT.md + DESIGN.md in current directory
  design-system <theme> [accent]         Generate DESIGN.md brand tokens (17 themes incl. amoled_obsidian)
  check-font <fontName>                  Verify Vietnamese Unicode diacritics support (U+0102–U+1EF9)
  themes                                 List 17 Themes + 4 Landing Archetypes + 4 Style Systems + 10 Web & 9 Mobile Faces + 5 Scroll Grammars
  components                             List curated zero-slop Pro UI component blocks

Landing Archetypes & Multi-Page Site Architecture (v4.0.0):
  landing-archetype [brief] [--json]     Recommend Landing Archetype (blueprint, dark_glow, smb_saas, landing_lead)
  landing-ref [topic]                    Read or list 6 Cleanroom Landing Page reference guides
  site-md [output] [--name <n>] [--domain <d>] [--archetype <a>] [--brief <b>]
                                         Generate multi-page SITE.md route & surface-mode architecture blueprint
  scaffold <theme> [output] [--framework react|html] [--archetype <id>]
                                         Assemble zero-slop Landing Page (HTML or React TSX)

App, Dashboard & Mobile Prototype Commands (10 Web Faces + 9 Mobile Faces × 97 Specs):
  dashboard [userRole] [--job <job>] [--industry <ind>]
  scaffold-dashboard [face] [output] [--framework react|html]
  mobile [userRole] [--job <job>] [--industry <ind>] [--platform ios|android]
  scaffold-mobile [face] [output] [--title <title>] [--accent <accent>]
  tokens-css [face] [accent] [output]
  ui-ref [topic]
  probe [url] [--mobile] [--quick] [--stress] [--sweep]

Scroll Choreography Commands (60fps VibeScroll):
  scroll [brief] [--grammar <g>] [--world <w>]
  scaffold-scroll [output] [--grammar <g>] [--world <w>] [--brand <name>] [--inline]
  scroll-ref [topic]
  fingerprint <jsonCandidate> [jsonHistory]

Reverse Extractor, DTCG Tokens & Interactive Truth Verification:
  extract-design [dirOrFile] [--out <file>] [--preserve-existing]
  compile-dtcg [jsonFile] [--out <file>] [--amoled]
  preview-thesis [output.html] [--brand <name>] [--primary <hex>]
  material-spec
  verify-interactive <url|file|dir> [--json] [--require-browser]

Examples:
  npx vibe-design-harness scan ./src
  npx vibe-design-harness review ./src --scope checkout
  npx vibe-design-harness style monochrome --brand "#1f6f3d"
  npx vibe-design-harness landing-archetype "local spa booking with Zalo"
  npx vibe-design-harness verify-interactive ./dist --require-browser
`);
}

async function main() {
    if (!command || command === 'help' || command === '--help' || command === '-h') {
        printHelp();
        process.exit(0);
    }

    if (command === 'scan') {
        const target = (args[1] && !args[1].startsWith('--')) ? args[1] : process.cwd();
        const stack = getFlagValue('--stack', null);
        const includeAdvisory = !args.includes('--no-advisory');
        const strictAdvisory = args.includes('--strict-advisory');
        const asJson = args.includes('--json');

        const res = scanProjectUI(target, { stack, includeAdvisory, strictAdvisory });
        if (asJson) {
            console.log(JSON.stringify(res, null, 2));
        } else {
            console.log(`\n🛡️ Multi-Stack UI Scan: ${res.target}`);
            console.log(`   Kind: ${res.projectKind} | Stacks: ${res.detectedStacks.join(', ')} | Files: ${res.filesScanned} (${res.durationMs}ms)`);
            console.log(`   Floor: ${res.summary.floor} | Reflex: ${res.summary.reflex} | Advisory: ${res.summary.advisory} | Waived: ${res.summary.waived} | Rejected Waivers: ${res.summary.rejectedWaivers}`);
            for (const f of res.findings.slice(0, 30)) {
                console.log(`   [${f.tier.toUpperCase()}] (${f.file}) ${f.message}`);
            }
            for (const rw of res.rejectedWaivers) {
                console.error(`   ❌ WAIVER REJECTED (${rw.rule}): ${rw.reason}`);
            }
            for (const w of (res.warnings || [])) {
                console.warn(`   ${w}`);
            }
            console.log(res.passed ? '✅ PASSED: Zero blocking Floor/Reflex findings.\n' : '❌ FAILED: Blocking Floor/Reflex findings detected.\n');
        }
        process.exit(res.passed ? 0 : 1);
    }

    if (command === 'review') {
        const target = (args[1] && !args[1].startsWith('--')) ? args[1] : process.cwd();
        const scopeLabel = getFlagValue('--scope', 'project');
        const noSave = args.includes('--no-save');
        const asJson = args.includes('--json');

        const diagnosis = diagnoseUIProject(target);
        let visit = null;
        if (!noSave) {
            const rootDir = fs.statSync(diagnosis.target).isDirectory() ? diagnosis.target : path.dirname(diagnosis.target);
            visit = recordVisitReport(rootDir, diagnosis, { scope: scopeLabel });
        }
        if (asJson) {
            console.log(JSON.stringify({ diagnosis, visit }, null, 2));
        } else {
            console.log(`\n🩺 UI 5-Axis Diagnosis (${diagnosis.triage.toUpperCase()}) — Average ${diagnosis.averageScore}/5.0`);
            console.log(`   Scores: Task=${diagnosis.scores.task_path}/5 | Truth=${diagnosis.scores.truthfulness}/5 | Platform=${diagnosis.scores.platform_fit}/5 | Visual=${diagnosis.scores.visual_craft}/5 | Motion=${diagnosis.scores.motion_states}/5`);
            console.log(`   Findings: Floor=${diagnosis.summary.floor}, Reflex=${diagnosis.summary.reflex}, Advisory=${diagnosis.summary.advisory}`);
            console.log(`   Guidance: ${diagnosis.triageGuidance}`);
            if (visit) console.log(`   Visit Saved: ${visit.path}\n`);
        }
        process.exit(0);
    }

    if (command === 'treat') {
        const target = (args[1] && !args[1].startsWith('--')) ? args[1] : process.cwd();
        const styleName = getFlagValue('--style', null);
        const brandColor = getFlagValue('--brand', null);
        const asJson = args.includes('--json');

        const diagnosis = diagnoseUIProject(target);
        const stylePlan = styleName ? applyStyleDirection(styleName, { brandColor }) : null;
        const payload = { diagnosis, stylePlan };
        if (asJson) {
            console.log(JSON.stringify(payload, null, 2));
        } else {
            console.log(`\n🔧 Treatment Plan (${diagnosis.triage.toUpperCase()}): ${diagnosis.target}`);
            console.log(`   ${diagnosis.triageGuidance}`);
            console.log('\n   Execution Order:');
            diagnosis.remediationOrder.forEach(step => console.log(`   - ${step}`));
            if (stylePlan) {
                console.log(`\n   Brand-Preserving Style Lock: ${stylePlan.styleName} (Brand: ${stylePlan.brandPreservation.brandColor})`);
            }
            console.log('');
        }
        process.exit(0);
    }

    if (command === 'style') {
        const name = (args[1] && !args[1].startsWith('--')) ? args[1] : 'list';
        const asJson = args.includes('--json');
        if (name === 'list') {
            const styles = listStyleSystems();
            if (asJson) console.log(JSON.stringify(styles, null, 2));
            else {
                console.log('\n🎨 4 Brand-Preserving Style Systems:');
                console.table(styles);
            }
            process.exit(0);
        }
        const plan = applyStyleDirection(name, {
            brandColor: getFlagValue('--brand', null),
            brandFont: getFlagValue('--font', null),
            platform: getFlagValue('--platform', 'web'),
            product: getFlagValue('--product', 'Digital product interface')
        });
        console.log(JSON.stringify(plan, null, 2));
        process.exit(0);
    }

    if (command === 'chart') {
        const sub = (args[1] && !args[1].startsWith('--')) ? args[1] : 'read';
        const dir = (args[2] && !args[2].startsWith('--')) ? args[2] : process.cwd();
        if (sub === 'save' || sub === 'init') {
            const task = getFlagValue('--task', null);
            const res = saveProjectChart(dir, {
                brandColor: getFlagValue('--brand', undefined),
                style: getFlagValue('--style', 'none'),
                topTasks: task ? [task] : undefined
            });
            console.log(`✅ Saved Project Chart -> ${res.path}`);
            process.exit(0);
        }
        const res = readProjectChart(dir);
        if (res.exists) console.log(res.content);
        else console.log(JSON.stringify(res, null, 2));
        process.exit(0);
    }

    if (command === 'follow-up') {
        const dir = (args[1] && !args[1].startsWith('--')) ? args[1] : process.cwd();
        const res = compareVisits(dir);
        console.log(JSON.stringify(res, null, 2));
        process.exit(0);
    }

    if (command === 'anti-slop-ref') {
        const topic = args[1] || 'list';
        const res = getAntiSlopReference(topic);
        console.log(res.content ? res.content : JSON.stringify(res, null, 2));
        process.exit(res.found ? 0 : 1);
    }

    if (command === 'landing-archetype') {
        const brief = args.slice(1).filter(a => !a.startsWith('--')).join(' ') || '';
        const res = recommendLandingArchetype(brief);
        console.log(JSON.stringify(res, null, 2));
        process.exit(0);
    }

    if (command === 'landing-ref') {
        const topic = args[1] || 'list';
        const res = getLandingReference(topic);
        console.log(res.content ? res.content : JSON.stringify(res, null, 2));
        process.exit(res.found ? 0 : 1);
    }

    if (command === 'site-md') {
        const outputFile = (args[1] && !args[1].startsWith('--')) ? args[1] : null;
        const md = generateSiteArchitectureMD({
            siteName: getFlagValue('--name', 'AgentSea Platform'),
            domain: getFlagValue('--domain', 'example.com'),
            archetype: getFlagValue('--archetype', null),
            brief: getFlagValue('--brief', '')
        });
        if (outputFile) {
            const resolvedOut = path.resolve(process.cwd(), outputFile);
            fs.writeFileSync(resolvedOut, md, 'utf-8');
            console.log(`✅ Generated SITE.md Architecture Blueprint -> ${outputFile}`);
        } else {
            console.log(md);
        }
        process.exit(0);
    }

    if (command === 'surface-mode') {
        const brief = args.slice(1).filter(a => !a.startsWith('--')).join(' ') || '';
        const mode = recommendSurfaceMode(brief);
        const kind = classifySurfaceKind(brief);
        console.log(JSON.stringify({ brief: brief || 'general', surfaceMode: mode, businessKind: kind }, null, 2));
        process.exit(0);
    }

    if (command === 'pre-emit') {
        const scores = {
            philosophy: Number(getFlagValue('--p', '4')),
            hierarchy: Number(getFlagValue('--h', '4')),
            execution: Number(getFlagValue('--e', '4')),
            specificity: Number(getFlagValue('--s', '4')),
            restraint: Number(getFlagValue('--r', '4')),
            variety: Number(getFlagValue('--v', '4'))
        };
        const res = evaluatePreEmitCritique(scores);
        console.log(JSON.stringify(res, null, 2));
        process.exit(res.passed ? 0 : 1);
    }

    if (command === 'lint') {
        const target = args[1];
        if (!target) {
            console.error('❌ Error: Please specify a file path or HTML string to lint.');
            process.exit(1);
        }

        const shouldFix = args.includes('--fix');
        if (shouldFix && fs.existsSync(target) && fs.statSync(target).isFile()) {
            const rawContent = fs.readFileSync(target, 'utf-8');
            const fixRes = fixUI(rawContent);
            if (fixRes.changed) {
                fs.writeFileSync(target, fixRes.fixedContent, 'utf-8');
                console.log(`✨ AUTO-FIX: Remediated ${fixRes.fixCount} AI-slop patterns in ${target}`);
            }
        }

        const scope = getFlagValue('--scope', 'all');
        const stack = getFlagValue('--stack', null);
        const includeAdvisory = !args.includes('--no-advisory');
        const strictAdvisory = args.includes('--strict-advisory');
        const useRemote = args.includes('--remote');
        const options = { scope, stack, includeAdvisory, strictAdvisory };

        if (useRemote) {
            console.log('🔄 Fetching remote aesthetic rules...');
            const remoteRules = await fetchRemoteRules();
            if (remoteRules && remoteRules.banned_classes) {
                options.banned_patterns = remoteRules.banned_classes;
            }
        }

        const result = lintUI(target, options);
        console.log(`\n🔍 Linting: ${result.file} (scope: ${result.scope}, stack: ${result.stack})`);
        if (result.passed) {
            console.log('✅ PASSED: Zero Floor/Reflex violations found. Aesthetic grade: Studio-Quality.');
            if (result.warnings && result.warnings.length > 0) {
                result.warnings.forEach(w => console.warn(`   ${w}`));
            }
            process.exit(0);
        } else {
            console.error(`❌ FAILED: Found ${result.violation_count} design anti-pattern violations:`);
            result.errors.forEach(e => console.error(`   ${e}`));
            process.exit(1);
        }
    }

    if (command === 'rules') {
        const scope = getFlagValue('--scope', 'all');
        const stack = getFlagValue('--stack', null);
        const includeAdvisory = !args.includes('--no-advisory');
        const list = listLintRules(scope, { stack, includeAdvisory });
        console.log(`\n🛡️ Deterministic Tiered Anti-Slop & Multi-Stack Rules (${list.length} rules | scope: ${scope}${stack ? `, stack: ${stack}` : ''}):`);
        console.table(list.map(r => ({ id: r.id, scope: r.scope, tier: r.tier, stacks: r.stacks.join(','), fixable: r.fixable })));
        process.exit(0);
    }

    if (command === 'dashboard') {
        const userRole = args[1] && !args[1].startsWith('--') ? args[1] : '';
        const primaryJob = getFlagValue('--job', '');
        const industry = getFlagValue('--industry', '');
        const exp = args.includes('--experimental');

        const rec = recommendDashboardSystem({ userRole, primaryJob, industry, allowExperimental: exp });
        console.log('\n📐 Recommended App & Dashboard System Architecture:');
        console.log(JSON.stringify(rec, null, 2));
        process.exit(0);
    }

    if (command === 'scaffold-dashboard') {
        const face = (args[1] && !args[1].startsWith('--')) ? args[1] : 'clean';
        const outputFile = (args[2] && !args[2].startsWith('--')) ? args[2] : null;
        const framework = getFlagValue('--framework', 'html');
        const brand = getFlagValue('--brand', 'AgentSea Workspace');
        const accent = getFlagValue('--accent', 'indigo');

        const result = scaffoldDashboardApp({ face, framework, brand, accent });
        if (outputFile) {
            const resolvedPath = path.resolve(process.cwd(), outputFile);
            fs.writeFileSync(resolvedPath, result.code, 'utf-8');
            console.log(`🎉 Assembled App Dashboard (${result.face} / ${result.framework}) -> ${outputFile}`);
        } else {
            console.log(result.code);
        }
        process.exit(0);
    }

    if (command === 'mobile') {
        const userRole = args[1] && !args[1].startsWith('--') ? args[1] : '';
        const primaryJob = getFlagValue('--job', '');
        const industry = getFlagValue('--industry', '');
        const platform = getFlagValue('--platform', 'ios');
        const showcaseMode = args.includes('--showcase');

        const rec = recommendMobileSystem({ userRole, primaryJob, industry, platform, showcaseMode });
        console.log('\n📱 Recommended Mobile App Architecture (Law J1-J19):');
        console.log(JSON.stringify(rec, null, 2));
        process.exit(0);
    }

    if (command === 'scaffold-mobile') {
        const face = (args[1] && !args[1].startsWith('--')) ? args[1] : 'clean';
        const outputFile = (args[2] && !args[2].startsWith('--')) ? args[2] : null;
        const title = getFlagValue('--title', null);
        const accent = getFlagValue('--accent', null);

        const result = scaffoldMobileApp({ face, title, accent });
        if (outputFile) {
            const resolvedPath = path.resolve(process.cwd(), outputFile);
            fs.writeFileSync(resolvedPath, result.code, 'utf-8');
            console.log(`🎉 Assembled Mobile App Prototype (Face: ${result.face}, Screens: ${result.screens.length}, Flows: ${result.flows.length}) -> ${outputFile}`);
        } else {
            console.log(result.code);
        }
        process.exit(0);
    }

    if (command === 'tokens-css') {
        const face = (args[1] && !args[1].startsWith('--')) ? args[1] : 'clean';
        const accent = (args[2] && !args[2].startsWith('--')) ? args[2] : 'neutral';
        const outputFile = (args[3] && !args[3].startsWith('--')) ? args[3] : null;
        const res = generateAppTokensCSS({ face, accent });
        if (outputFile) {
            const resolvedPath = path.resolve(process.cwd(), outputFile);
            fs.writeFileSync(resolvedPath, res.css, 'utf-8');
            console.log(`✅ Generated Tailwind v4 App Tokens CSS (Face: ${res.face}, Accent: ${res.accent.name}) -> ${outputFile}`);
        } else {
            console.log(res.css);
        }
        process.exit(0);
    }

    if (command === 'ui-ref' || command === 'ref') {
        const topic = args[1] || 'list';
        const res = getAppUIReference(topic);
        console.log(res.content ? res.content : JSON.stringify(res, null, 2));
        process.exit(0);
    }

    if (command === 'scroll') {
        const brief = (args[1] && !args[1].startsWith('--')) ? args[1] : '';
        const grammar = getFlagValue('--grammar', null);
        const world = getFlagValue('--world', null);
        const rec = recommendScrollChoreography({ brief, grammar, world });
        console.log('\n🎬 Recommended Scroll Choreography & Scrollytelling Blueprint:');
        console.log(JSON.stringify(rec, null, 2));
        process.exit(0);
    }

    if (command === 'scaffold-scroll') {
        const outputFile = (args[1] && !args[1].startsWith('--')) ? args[1] : null;
        const grammar = getFlagValue('--grammar', 'filmic_six_act');
        const world = getFlagValue('--world', 'low_key_cinematic');
        const brandName = getFlagValue('--brand', 'AETHER');
        const inlineRuntime = args.includes('--inline');

        const res = scaffoldScrollStoryPage({ brandName, grammar, world, inlineRuntime });
        if (outputFile) {
            const resolvedPath = path.resolve(process.cwd(), outputFile);
            fs.writeFileSync(resolvedPath, res.html, 'utf-8');
            console.log(`🎉 Assembled 60fps Scrollytelling Page (${res.grammar.id} / ${res.world.id}) -> ${outputFile}`);
        } else {
            console.log(res.html);
        }
        process.exit(0);
    }

    if (command === 'scroll-ref') {
        const topic = args[1] || 'list';
        const res = getScrollChoreographyReference(topic);
        console.log(res.content ? res.content : JSON.stringify(res, null, 2));
        process.exit(0);
    }

    if (command === 'fingerprint') {
        const candStr = args[1] || '{}';
        const histStr = args[2] || '[]';
        const candidate = JSON.parse(candStr);
        const history = JSON.parse(histStr);
        const res = verifyScrollFingerprint(candidate, history);
        console.log(JSON.stringify(res, null, 2));
        process.exit(res.passed ? 0 : 1);
    }

    if (command === 'probe') {
        const url = args[1] && !args[1].startsWith('--') ? args[1] : '';
        const res = runLiveUIProbe({
            url,
            mobile: args.includes('--mobile'),
            quick: args.includes('--quick'),
            stress: args.includes('--stress'),
            dark: args.includes('--dark'),
            sweep: args.includes('--sweep'),
            dryRun: !url || args.includes('--dry-run')
        });
        if (res.stdout) console.log(res.stdout);
        if (res.stderr) console.error(res.stderr);
        if (!url || args.includes('--dry-run')) {
            console.log(JSON.stringify(res, null, 2));
        }
        process.exit(res.exit_code || 0);
    }

    if (command === 'command' || command === 'commands') {
        const sub = (args[1] && !args[1].startsWith('--')) ? args[1] : 'list';
        const cat = getFlagValue('--category', null);
        if (!sub || sub === 'list') {
            const list = listDesignCommands(cat);
            console.log(`\n🎯 Available Design & Remediation Commands (${list.length} Flows):`);
            console.table(list);
            process.exit(0);
        }
        const playbook = getDesignCommand(sub);
        console.log(`\n# 🎯 Design Command: /${playbook.name} (${playbook.category.toUpperCase()})`);
        console.log(`${playbook.summary}\n`);
        console.log('## Execution Checklist:');
        playbook.checklist.forEach((item, i) => console.log(`  ${i + 1}. ${item}`));
        console.log(`\n## Agent Directive:\n  ${playbook.directive}\n`);
        process.exit(0);
    }

    if (command === 'init-context') {
        const theme = (args[1] && !args[1].startsWith('--')) ? args[1] : 'linear';
        const name = getFlagValue('--name', 'Project');
        const designMd = generateDesignMD(theme);
        const productMd = generateProductMD({ name });
        const designPath = path.resolve(process.cwd(), 'DESIGN.md');
        const productPath = path.resolve(process.cwd(), 'PRODUCT.md');
        fs.writeFileSync(designPath, designMd, 'utf-8');
        fs.writeFileSync(productPath, productMd, 'utf-8');
        console.log(`✅ Initialized paired design context:`);
        console.log(`   - ${productPath}`);
        console.log(`   - ${designPath} (theme: ${theme})`);
        process.exit(0);
    }

    if (command === 'scaffold') {
        const theme = args[1] || 'linear';
        const outputFile = args[2] && !args[2].startsWith('--') ? args[2] : null;
        const framework = getFlagValue('--framework', 'html');
        const archetype = getFlagValue('--archetype', null);

        const result = scaffoldLandingPage({ theme, framework, archetype });
        if (outputFile) {
            const resolvedPath = path.resolve(process.cwd(), outputFile);
            fs.writeFileSync(resolvedPath, result.code, 'utf-8');
            console.log(`🎉 Assembled studio-grade ${result.theme} (${framework}) -> ${outputFile}`);
        } else {
            console.log(result.code);
        }
        process.exit(0);
    }

    if (command === 'design-system') {
        const theme = args[1] || 'linear';
        const accent = args[2] || null;
        const doc = generateDesignMD(theme, accent);
        console.log(doc);
        process.exit(0);
    }

    if (command === 'themes') {
        const allThemes = listThemes();
        console.log(`\n🎨 Supported Landing Themes (${allThemes.length} Themes):`);
        console.table(allThemes);
        console.log(`\n🏛️ Supported Landing Page Archetypes (${Object.keys(LANDING_ARCHETYPES).length} Archetypes):`);
        console.table(Object.values(LANDING_ARCHETYPES).map(a => ({
            id: a.id,
            name: a.name,
            surface_mode: a.surface_mode,
            default_theme: a.default_theme
        })));
        console.log(`\n🩺 Brand-Preserving Style Systems (${Object.keys(STYLE_SYSTEMS).length} Styles):`);
        console.table(listStyleSystems().map(s => ({
            id: s.id,
            name: s.name,
            platforms: s.platforms.join(', ')
        })));
        console.log('\n📐 Supported App & Dashboard Faces (10 Faces across 5 Axes):');
        console.table(Object.values(DASHBOARD_FACES).map(f => ({
            id: f.id,
            name: f.name,
            verified: f.verified,
            nav: f.nav,
            container: f.container,
            surface: f.surface,
            font: f.font
        })));
        console.log('\n📱 Supported Mobile App Faces (9 Faces + 6 Tab Bar Styles):');
        console.table(Object.values(MOBILE_APP_FACES).map(f => ({
            id: f.id,
            name: f.name,
            verified: f.verified,
            surface_mode: f.surface_mode,
            font: f.font,
            template_file: f.template_file
        })));
        console.log('\n🎬 Supported Scroll Choreography Grammars (5 Grammars):');
        console.table(Object.values(SCROLL_GRAMMARS).map(g => ({
            id: g.id,
            name: g.name,
            vhBudget: `${g.vhBudget[0]}-${g.vhBudget[1]}vh`,
            acts: g.acts.length
        })));
        process.exit(0);
    }

    if (command === 'check-font') {
        const fontName = args.slice(1).join(' ') || 'Be Vietnam Pro';
        console.log('\n🔤 Vietnamese Font Support Check (U+0102–U+1EF9):');
        console.log(JSON.stringify(checkVietnameseFontSupport(fontName), null, 2));
        process.exit(0);
    }

    if (command === 'components') {
        console.log('\n🧱 Curated Pro Component Blocks:');
        console.table(listComponents());
        process.exit(0);
    }

    if (command === 'extract-design') {
        const target = (args[1] && !args[1].startsWith('--')) ? args[1] : process.cwd();
        const outFile = getFlagValue('--out', null);
        const preserveExisting = args.includes('--preserve-existing');
        const res = extractDesignSystemFromRepo(target, { preserveExisting });
        if (outFile) {
            const resolvedOut = path.resolve(process.cwd(), outFile);
            if (preserveExisting && fs.existsSync(resolvedOut)) {
                console.log(`⚠️ Preserved existing ${outFile}: ${res.mergeGuidance || 'Merge extracted tokens manually.'}`);
            } else {
                fs.writeFileSync(resolvedOut, res.designMD, 'utf-8');
                console.log(`✅ Extracted DESIGN.md from ${res.filesScanned} files -> ${outFile}`);
            }
        } else {
            console.log(res.designMD);
        }
        process.exit(0);
    }

    if (command === 'compile-dtcg') {
        const inputPath = (args[1] && !args[1].startsWith('--')) ? args[1] : null;
        const outFile = getFlagValue('--out', null);
        const amoled = args.includes('--amoled');
        const tree = inputPath && fs.existsSync(inputPath)
            ? JSON.parse(fs.readFileSync(inputPath, 'utf-8'))
            : DEFAULT_DTCG_TOKENS;
        const res = compileDTCGTokens(tree, { amoled });
        if (outFile) {
            const resolvedOut = path.resolve(process.cwd(), outFile);
            fs.writeFileSync(resolvedOut, res.css, 'utf-8');
            console.log(`✅ Compiled W3C DTCG 3-tier tokens (${res.lightTokenCount} light / ${res.darkTokenCount} dark${amoled ? ` / ${res.amoledTokenCount} AMOLED` : ''}) -> ${outFile}`);
        } else {
            console.log(res.css);
        }
        process.exit(res.valid ? 0 : 1);
    }

    if (command === 'preview-thesis') {
        const outFile = (args[1] && !args[1].startsWith('--')) ? args[1] : null;
        const brandName = getFlagValue('--brand', 'AgentSea Studio');
        const primaryHex = getFlagValue('--primary', '#4f46e5');
        const html = generateDesignPreviewHTML({ brandName, primaryHex });
        if (outFile) {
            const resolvedOut = path.resolve(process.cwd(), outFile);
            fs.writeFileSync(resolvedOut, html, 'utf-8');
            console.log(`🎉 Generated Interactive Visual & Motion Thesis Preview -> ${outFile}`);
        } else {
            console.log(html);
        }
        process.exit(0);
    }

    if (command === 'material-spec') {
        console.log(JSON.stringify(TWO_LAYER_MATERIAL_SPEC, null, 2));
        process.exit(0);
    }

    if (command === 'verify-interactive') {
        const target = args[1];
        if (!target) {
            console.error('Usage: npx vibe-design-harness verify-interactive <url|file|dir> [--json] [--require-browser]');
            process.exit(1);
        }
        const scriptPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../scripts/verify-interactive.mjs');
        const proc = spawnSync(process.execPath, [scriptPath, ...args.slice(1)], { stdio: 'inherit' });
        process.exit(proc.error ? 1 : (proc.status ?? 1));
    }

    console.error(`❌ Unknown command: ${command}`);
    printHelp();
    process.exit(1);
}

main().catch(err => {
    console.error('CLI Fatal Error:', err.message || err);
    process.exit(1);
});
