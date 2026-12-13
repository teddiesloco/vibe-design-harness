/**
 * VibeDesign-Harness — Multi-Stack Lexical UI & Anti-Slop Scanner (v4.0.0)
 * 100% Pure JavaScript (Zero External Runtime Dependencies)
 *
 * Scans Web (React, Next.js, Vue, Nuxt, Svelte, Astro, Angular, HTML/CSS/Tailwind, PHP/ERB/Liquid/Twig)
 * and Native Mobile (SwiftUI, UIKit, Jetpack Compose, Android XML, Flutter/Dart, React Native/Expo, Ionic)
 * with stack auto-detection, tiered Floor/Reflex/Advisory reporting, project chart waivers, and zero false-positive noise.
 */

import fs from 'fs';
import path from 'path';
import { checkFile, loadWaivers } from './ui_linter.js';

export const SUPPORTED_STACKS = {
    web: {
        id: 'web',
        name: 'Web (HTML / CSS / Tailwind / React / Next / Vue / Svelte / Astro / Angular)',
        extensions: ['.html', '.htm', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.vue', '.svelte', '.astro', '.css', '.scss', '.less', '.pcss', '.php', '.erb', '.liquid', '.hbs', '.ejs', '.twig', '.njk']
    },
    ios: {
        id: 'ios',
        name: 'Native iOS (SwiftUI / UIKit)',
        extensions: ['.swift']
    },
    android: {
        id: 'android',
        name: 'Native Android (Jetpack Compose / Android XML)',
        extensions: ['.kt', '.kts', '.xml']
    },
    flutter: {
        id: 'flutter',
        name: 'Flutter (Dart)',
        extensions: ['.dart']
    },
    'react-native': {
        id: 'react-native',
        name: 'React Native / Expo',
        extensions: ['.tsx', '.jsx', '.ts', '.js']
    }
};

const ALL_SCAN_EXTENSIONS = new Set(
    Object.values(SUPPORTED_STACKS).flatMap(s => s.extensions)
);

const DEFAULT_IGNORE_DIRS = new Set([
    'node_modules', '.git', '.next', '.nuxt', '.svelte-kit', '.astro',
    'dist', 'build', 'out', 'coverage', '.turbo', '.cache',
    'Pods', '.dart_tool', '.gradle', 'target', 'vendor', '__pycache__'
]);

/**
 * Auto-detect stacks and project kind from manifest files and file extensions
 */
export function detectProjectStacks(targetPath = process.cwd()) {
    const resolved = path.resolve(targetPath);
    if (!fs.existsSync(resolved)) {
        throw new Error(`E-v4-comprehensive-upgrade-001: Target path does not exist: ${resolved}`);
    }

    const stat = fs.statSync(resolved);
    const rootDir = stat.isDirectory() ? resolved : path.dirname(resolved);
    const stacks = new Set();
    const frameworks = new Set();

    // 1. Inspect manifests in rootDir
    const pkgPath = path.join(rootDir, 'package.json');
    if (fs.existsSync(pkgPath)) {
        try {
            const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
            const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
            if (deps['react-native'] || deps['expo']) {
                stacks.add('react-native');
                frameworks.add(deps['expo'] ? 'expo' : 'react-native');
            }
            if (deps['next']) { stacks.add('web'); frameworks.add('next'); }
            if (deps['react'] && !deps['react-native']) { stacks.add('web'); frameworks.add('react'); }
            if (deps['vue'] || deps['nuxt']) { stacks.add('web'); frameworks.add(deps['nuxt'] ? 'nuxt' : 'vue'); }
            if (deps['svelte']) { stacks.add('web'); frameworks.add('svelte'); }
            if (deps['astro']) { stacks.add('web'); frameworks.add('astro'); }
            if (deps['@angular/core']) { stacks.add('web'); frameworks.add('angular'); }
            if (deps['@ionic/core'] || deps['@capacitor/core']) { stacks.add('web'); frameworks.add('ionic-capacitor'); }
            if (deps['tailwindcss']) frameworks.add('tailwind');
        } catch {
            // ignore malformed package.json
        }
    }

    if (fs.existsSync(path.join(rootDir, 'pubspec.yaml'))) {
        stacks.add('flutter');
        frameworks.add('flutter');
    }
    if (fs.existsSync(path.join(rootDir, 'Package.swift')) || fs.readdirSync(rootDir).some(f => f.endsWith('.xcodeproj') || f.endsWith('.xcworkspace'))) {
        stacks.add('ios');
        frameworks.add('swiftui-uikit');
    }
    if (fs.existsSync(path.join(rootDir, 'build.gradle')) || fs.existsSync(path.join(rootDir, 'build.gradle.kts')) || fs.existsSync(path.join(rootDir, 'AndroidManifest.xml'))) {
        stacks.add('android');
        frameworks.add('android-compose-xml');
    }

    // 2. Also inspect extensions of files under target
    const files = walkTargetFiles(resolved, { maxFiles: 120 });
    for (const f of files) {
        const ext = path.extname(f).toLowerCase();
        if (ext === '.swift') stacks.add('ios');
        else if (ext === '.kt' || ext === '.kts') stacks.add('android');
        else if (ext === '.xml' && /android|layout|manifest|strings/i.test(f)) stacks.add('android');
        else if (ext === '.dart') stacks.add('flutter');
        else if (['.tsx', '.jsx', '.ts', '.js'].includes(ext)) {
            const sample = safeReadHead(f, 512);
            if (/from\s+['"]react-native['"]|from\s+['"]expo-/.test(sample)) {
                stacks.add('react-native');
            } else {
                stacks.add('web');
            }
        } else if (ALL_SCAN_EXTENSIONS.has(ext)) {
            stacks.add('web');
        }
    }

    if (stacks.size === 0) stacks.add('web');

    const stackList = [...stacks];
    const hasNative = stackList.some(s => ['ios', 'android', 'flutter', 'react-native'].includes(s));
    const hasWeb = stackList.includes('web');
    const projectKind = hasNative && hasWeb
        ? 'hybrid-multiplatform'
        : hasNative
            ? 'mobile-app'
            : (frameworks.has('next') || frameworks.has('react') || frameworks.has('vue') || frameworks.has('svelte') || frameworks.has('angular') ? 'web-app' : 'website');

    return {
        rootDir,
        stacks: stackList,
        frameworks: [...frameworks],
        projectKind
    };
}

function safeReadHead(filePath, bytes = 512) {
    try {
        const fd = fs.openSync(filePath, 'r');
        const buf = Buffer.alloc(bytes);
        const read = fs.readSync(fd, buf, 0, bytes, 0);
        fs.closeSync(fd);
        return buf.slice(0, read).toString('utf-8');
    } catch {
        return '';
    }
}

/**
 * Determine stack for an individual file
 */
export function inferFileStack(filePath, content = '', detectedStacks = ['web']) {
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.swift') return 'ios';
    if (ext === '.kt' || ext === '.kts') return 'android';
    if (ext === '.xml') return 'android';
    if (ext === '.dart') return 'flutter';
    if (['.tsx', '.jsx', '.ts', '.js'].includes(ext)) {
        if (/from\s+['"]react-native['"]|StyleSheet\.create\s*\(|from\s+['"]expo/.test(content)) {
            return 'react-native';
        }
        if (detectedStacks.includes('react-native') && !detectedStacks.includes('web')) {
            return 'react-native';
        }
    }
    return 'web';
}

/**
 * Walk directory collecting scannable UI source files
 */
export function walkTargetFiles(targetPath, options = {}) {
    const maxFiles = options.maxFiles || 250;
    const ignorePaths = new Set([...DEFAULT_IGNORE_DIRS, ...(options.ignorePaths || [])]);
    const collected = [];

    function visit(current) {
        if (collected.length >= maxFiles || !fs.existsSync(current)) return;
        const stat = fs.statSync(current);
        if (stat.isFile()) {
            const ext = path.extname(current).toLowerCase();
            if (ALL_SCAN_EXTENSIONS.has(ext)) {
                collected.push(current);
            }
            return;
        }
        const entries = fs.readdirSync(current, { withFileTypes: true });
        for (const entry of entries) {
            if (collected.length >= maxFiles) break;
            if (entry.name.startsWith('.') && entry.name !== '.vibe-design') continue;
            if (ignorePaths.has(entry.name)) continue;
            const full = path.join(current, entry.name);
            if (entry.isDirectory()) {
                visit(full);
            } else if (ALL_SCAN_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
                collected.push(full);
            }
        }
    }

    visit(path.resolve(targetPath));
    return collected;
}

/**
 * Parse accepted rule waivers recorded inside .vibe-design/chart.md
 */
export function loadChartWaivers(projectRoot = process.cwd()) {
    const chartPath = path.resolve(projectRoot, '.vibe-design/chart.md');
    if (!fs.existsSync(chartPath)) return [];
    try {
        const text = fs.readFileSync(chartPath, 'utf-8');
        const acceptedMatch = text.match(/##\s+Accepted\s*\n([\s\S]*?)(?:\n##\s+|$)/i);
        if (!acceptedMatch) return [];
        const waivers = [];
        for (const line of acceptedMatch[1].split('\n')) {
            const m = line.match(/^\s*-\s*`?([a-z0-9-]+)`?\s*:\s*(.+)$/i);
            if (m) {
                waivers.push({ rule: m[1].trim(), reason: m[2].trim(), source: 'chart.md' });
            }
        }
        return waivers;
    } catch {
        return [];
    }
}

/**
 * Scan a single file with multi-stack awareness
 */
export function scanFileMultiStack(filePath, options = {}) {
    const resolved = path.resolve(filePath);
    if (!fs.existsSync(resolved)) {
        throw new Error(`E-v4-comprehensive-upgrade-001: Target file does not exist: ${resolved}`);
    }
    const content = fs.readFileSync(resolved, 'utf-8');
    const stack = options.stack || inferFileStack(resolved, content, options.detectedStacks || ['web']);
    const result = checkFile(resolved, {
        ...options,
        stack
    });
    return {
        ...result,
        stack
    };
}

/**
 * Scan an entire project directory or single UI file across Web & Native Mobile stacks
 */
export function scanProjectUI(targetPath = process.cwd(), options = {}) {
    const startMs = Date.now();
    const resolved = path.resolve(targetPath);
    if (!fs.existsSync(resolved)) {
        throw new Error(`E-v4-comprehensive-upgrade-001: Target path does not exist: ${resolved}`);
    }

    const detection = detectProjectStacks(resolved);
    const projectRoot = options.projectRoot || detection.rootDir;

    // Load .vibe-design/config.json if present
    let projectConfig = {};
    const cfgPath = path.join(projectRoot, '.vibe-design', 'config.json');
    if (fs.existsSync(cfgPath)) {
        try {
            projectConfig = JSON.parse(fs.readFileSync(cfgPath, 'utf-8'));
        } catch {
            projectConfig = {};
        }
    }

    const fileWaivers = loadWaivers(projectRoot, options.waivers);
    const chartWaivers = loadChartWaivers(projectRoot);
    const ignoreRules = (projectConfig.ignoreRules || []).map(r => {
        if (typeof r === 'object' && r !== null) {
            return {
                rule: typeof (r.rule || r.check) === 'string' ? (r.rule || r.check).trim() : '',
                reason: typeof r.reason === 'string' ? r.reason.trim() : ''
            };
        }
        // Bare rule strings without author justification must fail BR-001 (>=12 chars)
        return { rule: typeof r === 'string' ? r.trim() : '', reason: '' };
    });
    const mergedWaivers = [...fileWaivers, ...chartWaivers, ...ignoreRules];

    const files = walkTargetFiles(resolved, {
        maxFiles: options.maxFiles || 250,
        ignorePaths: [...(projectConfig.ignorePaths || []), ...(options.ignorePaths || [])]
    });

    const allFindings = [];
    const allWaived = [];
    const allRejectedWaivers = [];
    const allWarnings = [];
    const fileReports = [];
    let floorCount = 0;
    let reflexCount = 0;
    let advisoryCount = 0;

    for (const file of files) {
        const res = scanFileMultiStack(file, {
            ...options,
            projectRoot,
            detectedStacks: detection.stacks,
            waivers: mergedWaivers
        });

        const relPath = path.relative(projectRoot, file) || path.basename(file);
        for (const f of (res.findings || [])) {
            if (f.tier === 'floor') floorCount++;
            else if (f.tier === 'reflex') reflexCount++;
            else advisoryCount++;
            allFindings.push({ ...f, file: relPath, stack: res.stack });
        }
        for (const w of (res.waived || [])) {
            allWaived.push({ ...w, file: relPath });
        }
        for (const rw of (res.rejectedWaivers || [])) {
            allRejectedWaivers.push({ ...rw, file: relPath });
        }
        for (const warn of (res.warnings || [])) {
            if (warn.includes('too-many-waivers')) {
                allWarnings.push(`(${relPath}) ${warn}`);
            }
        }

        if ((res.findings || []).length > 0 || (res.rejectedWaivers || []).length > 0) {
            fileReports.push({
                file: relPath,
                stack: res.stack,
                passed: res.passed,
                violation_count: res.violation_count,
                findings: res.findings,
                rejectedWaivers: res.rejectedWaivers
            });
        }
    }

    // Project waivers matching multiple files count once; independent inline directives (file + line) count individually
    const distinctActiveWaivers = new Set(allWaived.map(w => (
        w.source === 'inline'
            ? `inline::${w.file}::${w.line ?? 0}::${w.id}::${w.reason}`
            : `project::${w.id}::${w.reason}`
    )));
    if (distinctActiveWaivers.size > 5 && !allWarnings.some(w => w.includes('too-many-waivers'))) {
        allWarnings.push(`⚠️ WARN [too-many-waivers]: ${distinctActiveWaivers.size} distinct active waivers (>5) across scanned project. Document intentional style choices in DESIGN.md or fix the underlying defects.`);
    }

    const blockingCount = floorCount + reflexCount + (options.strictAdvisory ? advisoryCount : 0);
    const durationMs = Date.now() - startMs;

    return {
        target: resolved,
        projectKind: detection.projectKind,
        detectedStacks: detection.stacks,
        frameworks: detection.frameworks,
        filesScanned: files.length,
        passed: blockingCount === 0,
        summary: {
            floor: floorCount,
            reflex: reflexCount,
            advisory: advisoryCount,
            blocking: blockingCount,
            waived: distinctActiveWaivers.size,
            waivedOccurrences: allWaived.length,
            rejectedWaivers: allRejectedWaivers.length
        },
        findings: allFindings,
        warnings: allWarnings,
        waivedFindings: allWaived,
        rejectedWaivers: allRejectedWaivers,
        fileReports,
        durationMs
    };
}

export default {
    SUPPORTED_STACKS,
    detectProjectStacks,
    inferFileStack,
    walkTargetFiles,
    loadChartWaivers,
    scanFileMultiStack,
    scanProjectUI
};
