#!/usr/bin/env node
/**
 * VibeDesign-Harness — Interactive Truth, Token-by-Intent, Alignment Lens & Root Overflow Verifier (v4.0.0)
 *
 * Dual-Mode Verifier:
 *  - Mode A (Live Browser via Playwright when installed or required with --require-browser):
 *    Launches headless Chromium, clicks tabs/switches/disclosures, checks computed RGB hues,
 *    verifies 2-Layer Material rules, runs Root Overflow-Clip Lift Check, and runs Alignment Lens
 *    (sibling <h2> left-edge alignment and sibling card top-edge alignment within grid rows).
 *  - Mode B (Zero-Dependency Static Directory & File AST Audit across .html/.tsx/.jsx/.vue/.svelte/.css/.scss):
 *    Inspects button/control markup, interactive handlers, Token-by-Intent semantic classes,
 *    2-Layer Material rules, WCAG 2.2 login autocomplete, and Vietnamese/Thai diacritic line-height safety.
 *
 * Usage:
 *   node scripts/verify-interactive.mjs <url-or-file-or-dir> [--json] [--require-browser]
 */

import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const DESTRUCTIVE_RE = /\b(delete|remove|destroy|revoke|terminate|cancel\s+(?:order|subscription|plan|booking)|leave\s+(?:workspace|team|group)|xóa|huỷ\s+đơn|hủy\s+gói)\b/i;
const POSITIVE_RE = /\b(save|confirm|create|publish|approve|complete|submit|lưu|xác\s+nhận|hoàn\s+tất|đăng\s+bài)\b/i;
const VN_OR_THAI_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ\u0E00-\u0E7F]/i;

const STATIC_SCAN_EXTENSIONS = new Set(['.html', '.tsx', '.jsx', '.vue', '.svelte', '.css', '.scss']);
const IGNORE_DIRS = new Set(['node_modules', '.git', '.next', '.nuxt', '.svelte-kit', 'dist', 'build', 'coverage', '.turbo', '.cache']);

function collectStaticFiles(targetPath, maxFiles = 200, collected = []) {
    if (!fs.existsSync(targetPath) || collected.length >= maxFiles) return collected;
    const stat = fs.statSync(targetPath);
    if (stat.isFile()) {
        collected.push(targetPath);
        return collected;
    }
    for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        if (collected.length >= maxFiles) break;
        if (entry.name.startsWith('.')) continue;
        if (IGNORE_DIRS.has(entry.name)) continue;
        const full = path.join(targetPath, entry.name);
        if (entry.isDirectory()) {
            collectStaticFiles(full, maxFiles, collected);
        } else if (STATIC_SCAN_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
            collected.push(full);
        }
    }
    return collected;
}

function auditSingleStaticSource(content, label, failures, warnings) {
    let testedControls = 0;

    // 1. Inspect <button ...>...</button> for Token-by-Intent & Interactive Truth
    const buttonRegex = /<button([^>]*)>([\s\S]*?)<\/button>/gi;
    let match;
    while ((match = buttonRegex.exec(content)) !== null) {
        const attrs = match[1] || '';
        const innerText = (match[2] || '').replace(/<[^>]+>/g, '').trim();
        testedControls++;

        const classMatch = attrs.match(/class(?:Name)?=["']([^"']+)["']/i);
        const cls = classMatch ? classMatch[1] : '';

        // Gate 1: Token-by-Intent (Destructive label wearing primary/emerald/indigo/blue fill)
        if (DESTRUCTIVE_RE.test(innerText)) {
            if (/\bbg-(?:indigo|blue|emerald|green|teal|violet|primary)(?:-\d+)?\b/i.test(cls)) {
                failures.push(`[token-by-intent] (${label}) Destructive button "${innerText}" uses primary/positive background class (${cls}). Use subtle rose (bg-rose-500/10 text-rose-700) or neutral secondary.`);
            }
        }

        // Constructive label wearing danger/rose/red fill
        if (POSITIVE_RE.test(innerText) && !DESTRUCTIVE_RE.test(innerText)) {
            if (/\bbg-(?:rose|red|danger)(?:-\d+)?\b/i.test(cls)) {
                failures.push(`[token-by-intent] (${label}) Constructive button "${innerText}" uses danger red background class (${cls}). Reserve red/rose for destructive actions.`);
            }
        }

        // Gate 2: Interactive Truth for toggle/switch/disclosure controls
        if (/\b(?:aria-pressed|aria-expanded|aria-checked|role=["']switch["'])\b/i.test(attrs)) {
            const hasHandler = /\b(?:onclick|onClick|@click|v-on:click|on:click|hx-get|hx-post|data-sc-|data-action|type=["']submit["'])\b/i.test(attrs);
            if (!hasHandler && !/<script[\s>]/i.test(content)) {
                warnings.push(`[interactive-truth] (${label}) Toggle/disclosure control "${innerText || 'unnamed'}" declares ARIA state but has no event handler or script binding.`);
            }
        }
    }

    // 2. Gate 3: 2-Layer Material Discipline (No backdrop-blur on Content Layer tags or CSS card classes)
    const contentLayerBlur = /<(article|section|table|tr|td|li|main)[^>]*class(?:Name)?=["'][^"']*\bbackdrop-blur(?:-(?:sm|md|lg|xl|2xl|3xl))?\b[^"']*["']/gi;
    let blurMatch;
    while ((blurMatch = contentLayerBlur.exec(content)) !== null) {
        failures.push(`[2-layer-material] (${label}) Content Layer <${blurMatch[1].toLowerCase()}> uses backdrop-blur. Keep Liquid Glass strictly on Functional Layer chrome.`);
    }

    // 3. Gate 4: WCAG 2.2 (3.3.8 Accessible Authentication) login-form autocomplete
    const passwordInputRe = /<input\b[^>]*type=["']password["'][^>]*>/gi;
    while ((match = passwordInputRe.exec(content)) !== null) {
        if (!/\bautoComplete\s*=|\bautocomplete\s*=/i.test(match[0])) {
            warnings.push(`[wcag-2.2-auth] (${label}) Password <input> missing autocomplete="current-password" or "new-password" (WCAG 2.2 SC 3.3.8).`);
        }
    }

    // 4. Gate 5: Vietnamese & Thai stacked diacritics line-height safety
    if (VN_OR_THAI_RE.test(content)) {
        const tightTailwindRe = /<(?:p|body|article|div)\b[^>]*class(?:Name)?=["'][^"']*\b(?:leading-none|leading-tight|leading-\[1(?:\.[0-2]\d*)?\])\b[^"']*["']/i;
        const tightCssRe = /(?:body|p)\s*\{[^}]*line-height\s*:\s*1(?:\.[0-2]\d*)?\s*[;}]/i;
        if (tightTailwindRe.test(content) || tightCssRe.test(content)) {
            warnings.push(`[diacritic-line-height] (${label}) Vietnamese/Thai stacked diacritics detected with tight body line-height (<1.3). Use leading-relaxed (>=1.5) to prevent clipped accents.`);
        }
    }

    return testedControls;
}

/**
 * Zero-dependency static HTML/JSX/Vue/Svelte/CSS Interactive Truth & Directory Auditor
 */
export function runStaticInteractiveAudit(targetOrContent) {
    const failures = [];
    const warnings = [];
    let testedControls = 0;
    let filesScanned = 0;
    let source = '<raw_html>';

    if (typeof targetOrContent === 'string' && fs.existsSync(targetOrContent)) {
        const resolved = path.resolve(targetOrContent);
        source = resolved;
        const stat = fs.statSync(resolved);
        if (stat.isDirectory()) {
            const files = collectStaticFiles(resolved);
            filesScanned = files.length;
            for (const f of files) {
                const rel = path.relative(resolved, f) || path.basename(f);
                const content = fs.readFileSync(f, 'utf-8');
                testedControls += auditSingleStaticSource(content, rel, failures, warnings);
            }
        } else {
            filesScanned = 1;
            const content = fs.readFileSync(resolved, 'utf-8');
            testedControls += auditSingleStaticSource(content, path.basename(resolved), failures, warnings);
        }
    } else {
        filesScanned = 1;
        testedControls += auditSingleStaticSource(String(targetOrContent || ''), '<raw_html>', failures, warnings);
    }

    return {
        url: source,
        mode: 'static-ast',
        filesScanned,
        passed: failures.length === 0,
        testedControls,
        failures,
        warnings
    };
}

async function resolvePlaywright(options = {}) {
    if (options._simulateMissingBrowser) return null;
    try {
        return await import('playwright');
    } catch {
        // Fallback: try NODE_PATH or global Playwright module if explicitly configured
        try {
            const req = createRequire(import.meta.url);
            return req('playwright');
        } catch {
            return null;
        }
    }
}

export async function runInteractiveTruthAudit(target, options = {}) {
    const requireBrowser = Boolean(options.requireBrowser);
    const isRemote = /^https?:\/\//i.test(String(target || ''));
    const existsOnDisk = !isRemote && typeof target === 'string' && fs.existsSync(target);
    const isDirectory = existsOnDisk && fs.statSync(target).isDirectory();

    // Directory targets use static AST scanning unless requireBrowser explicitly demands browser mode
    if (isDirectory && !requireBrowser) {
        return runStaticInteractiveAudit(target);
    }

    let playwright = null;
    if (!options.forceStatic) {
        playwright = await resolvePlaywright(options);
    }

    if (!playwright) {
        if (requireBrowser) {
            throw new Error('E-v4-comprehensive-upgrade-006: --require-browser was specified, but Playwright/Chromium is unavailable. Install Playwright & Chromium rather than falling back to static mode.');
        }
        if (isRemote) {
            throw new Error('Playwright is required to audit remote http(s) URLs. Pass a local HTML/TSX file/directory or install playwright.');
        }
        return runStaticInteractiveAudit(target);
    }

    if (isDirectory && requireBrowser) {
        const indexHtml = path.join(path.resolve(target), 'index.html');
        if (!fs.existsSync(indexHtml)) {
            throw new Error(`E-v4-comprehensive-upgrade-006: --require-browser requires an HTML file or URL, but directory ${path.resolve(target)} has no index.html.`);
        }
        target = indexHtml;
    }

    const url = isRemote
        ? target
        : pathToFileURL(path.resolve(target)).href;

    let browser;
    const launchOpts = { headless: true };
    const execPath = options.executablePath || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
    if (execPath) launchOpts.executablePath = execPath;
    try {
        browser = await playwright.chromium.launch(launchOpts);
    } catch (err) {
        if (requireBrowser) {
            throw new Error(`E-v4-comprehensive-upgrade-006: Chromium failed to launch under --require-browser: ${err.message}`);
        }
        if (isRemote) throw err;
        return runStaticInteractiveAudit(target);
    }

    try {
        const page = await browser.newPage({ viewport: { width: options.width || 1440, height: options.height || 900 } });
        await page.goto(url, { waitUntil: 'networkidle', timeout: options.timeoutMs || 20000 });
        await page.waitForTimeout(250);

        const report = await page.evaluate(async () => {
            const failures = [];
            const warnings = [];
            const vis = (el) => {
                if (!el) return false;
                const r = el.getBoundingClientRect();
                const s = getComputedStyle(el);
                return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05;
            };

            const parseRgb = (str) => {
                const m = (str || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
                return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null;
            };

            const rgbToHueSat = ({ r, g, b }) => {
                const rn = r / 255, gn = g / 255, bn = b / 255;
                const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
                const d = max - min;
                const l = (max + min) / 2;
                const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
                let h = 0;
                if (d !== 0) {
                    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
                    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
                    else h = ((rn - gn) / d + 4) * 60;
                }
                return { h, s, l };
            };

            const DESTRUCTIVE_RE_IN = /\b(delete|remove|destroy|revoke|terminate|cancel\s+(?:order|subscription|plan|booking)|leave\s+(?:workspace|team|group)|xóa|huỷ\s+đơn|hủy\s+gói)\b/i;
            const POSITIVE_RE_IN = /\b(save|confirm|create|publish|approve|complete|submit|lưu|xác\s+nhận|hoàn\s+tất|đăng\s+bài)\b/i;

            // 1. Token-by-Intent hue check
            for (const btn of document.querySelectorAll('button, [role="button"], a[class*="btn"], a[class*="button"]')) {
                if (!vis(btn)) continue;
                const label = (btn.innerText || btn.getAttribute('aria-label') || '').trim();
                if (!label || label.length > 50) continue;

                const bg = parseRgb(getComputedStyle(btn).backgroundColor);
                const fg = parseRgb(getComputedStyle(btn).color);
                const sample = (bg && bg.a > 0.15) ? bg : fg;
                if (!sample) continue;

                const { h, s } = rgbToHueSat(sample);
                if (s < 0.22) continue;

                const isRedHue = h >= 335 || h <= 22;
                const isGreenOrBlueHue = h >= 85 && h <= 265;

                if (DESTRUCTIVE_RE_IN.test(label) && isGreenOrBlueHue) {
                    failures.push(`[token-by-intent] Destructive action "${label}" uses non-danger hue (${Math.round(h)}°).`);
                }
                if (POSITIVE_RE_IN.test(label) && !DESTRUCTIVE_RE_IN.test(label) && isRedHue) {
                    failures.push(`[token-by-intent] Constructive action "${label}" uses danger red hue (${Math.round(h)}°).`);
                }
            }

            // 2. 2-Layer Material check
            for (const el of document.querySelectorAll('article, section, table, main')) {
                if (!vis(el)) continue;
                const s = getComputedStyle(el);
                const bf = s.backdropFilter || s.webkitBackdropFilter || 'none';
                if (bf !== 'none' && /blur\(/i.test(bf)) {
                    failures.push(`[2-layer-material] Content Layer <${el.tagName.toLowerCase()}> uses backdrop-filter (${bf}).`);
                }
            }

            // 3. Root Overflow-Clip Lift Check
            const htmlEl = document.documentElement;
            const bodyEl = document.body;
            const prevHtmlOverflowX = htmlEl.style.overflowX;
            const prevBodyOverflowX = bodyEl.style.overflowX;
            let overflowLiftCheck = { overflowDetected: false, scrollWidth: htmlEl.scrollWidth, innerWidth: window.innerWidth };
            try {
                htmlEl.style.setProperty('overflow-x', 'visible', 'important');
                bodyEl.style.setProperty('overflow-x', 'visible', 'important');
                void htmlEl.offsetWidth;
                const liftedScrollWidth = Math.max(htmlEl.scrollWidth, bodyEl.scrollWidth);
                const innerW = window.innerWidth;
                const overflowDetected = liftedScrollWidth > innerW + 2;
                overflowLiftCheck = { overflowDetected, scrollWidth: liftedScrollWidth, innerWidth: innerW };
                if (overflowDetected) {
                    failures.push(`[root-overflow-clip-lift] Lifting root overflow-x clip exposed hidden horizontal overflow (${liftedScrollWidth}px > ${innerW}px).`);
                }
            } finally {
                htmlEl.style.overflowX = prevHtmlOverflowX;
                bodyEl.style.overflowX = prevBodyOverflowX;
            }

            // 4. Alignment Lens Check (sibling <h2> left-edge alignment & grid/flex row card top-edge alignment)
            const alignmentIssues = [];
            const visibleH2s = [...document.querySelectorAll('h2')].filter(el => {
                if (!vis(el)) return false;
                const st = getComputedStyle(el);
                return st.textAlign !== 'center' && st.textAlign !== 'right';
            });
            // Compare left-aligned h2s sharing the same direct section parent column band
            const h2ByBand = new Map();
            for (const h2 of visibleH2s) {
                const r = h2.getBoundingClientRect();
                const band = Math.round(r.left / 120);
                if (!h2ByBand.has(band)) h2ByBand.set(band, []);
                h2ByBand.get(band).push({ text: (h2.innerText || '').trim().slice(0, 32), left: r.left });
            }
            for (const group of h2ByBand.values()) {
                if (group.length < 2) continue;
                const lefts = group.map(g => g.left);
                const drift = Math.round(Math.max(...lefts) - Math.min(...lefts));
                if (drift > 4 && drift < 48) {
                    const msg = `[alignment-lens] Sibling <h2> left edges drift by ${drift}px (${group.map(g => `"${g.text}"@${Math.round(g.left)}px`).join(', ')}).`;
                    alignmentIssues.push(msg);
                    warnings.push(msg);
                }
            }

            // Check sibling card top-edge alignment within horizontal grid/flex rows
            let checkedCardRows = 0;
            const containers = [...document.querySelectorAll('div, section, ul')].filter(el => {
                if (!vis(el)) return false;
                const st = getComputedStyle(el);
                return st.display === 'grid' || (st.display === 'flex' && st.flexDirection.startsWith('row'));
            });
            for (const container of containers) {
                const children = [...container.children].filter(vis);
                if (children.length < 2) continue;
                // Group children into horizontal rows (y-overlap)
                const rows = [];
                for (const child of children) {
                    const r = child.getBoundingClientRect();
                    if (r.width < 80 || r.height < 60) continue;
                    let placed = false;
                    for (const row of rows) {
                        const ref = row[0].rect;
                        const overlapsY = Math.min(ref.bottom, r.bottom) - Math.max(ref.top, r.top) > 20;
                        const distinctX = Math.abs(ref.left - r.left) > 40;
                        if (overlapsY && distinctX) {
                            row.push({ rect: r });
                            placed = true;
                            break;
                        }
                    }
                    if (!placed) rows.push([{ rect: r }]);
                }
                for (const row of rows) {
                    if (row.length < 2) continue;
                    checkedCardRows++;
                    const tops = row.map(c => c.rect.top);
                    const drift = Math.round(Math.max(...tops) - Math.min(...tops));
                    if (drift > 4 && drift < 40) {
                        const msg = `[alignment-lens] Sibling cards in grid/flex row have top-edge misalignment of ${drift}px.`;
                        alignmentIssues.push(msg);
                        warnings.push(msg);
                    }
                }
            }

            // 5. Interactive Truth toggle/switch click verification
            let testedControls = 0;
            const switches = [...document.querySelectorAll('[role="switch"], [aria-pressed], [aria-expanded]')].filter(vis).slice(0, 8);
            for (const sw of switches) {
                const attr = sw.hasAttribute('aria-checked') ? 'aria-checked'
                    : sw.hasAttribute('aria-pressed') ? 'aria-pressed' : 'aria-expanded';
                const beforeAttr = sw.getAttribute(attr);
                const beforeHtml = document.body.innerHTML.length;
                sw.click();
                await new Promise(r => setTimeout(r, 80));
                const afterAttr = sw.getAttribute(attr);
                const afterHtml = document.body.innerHTML.length;
                testedControls++;
                if (beforeAttr === afterAttr && beforeHtml === afterHtml) {
                    warnings.push(`[interactive-truth] Control "${(sw.innerText || sw.id || attr).trim().slice(0, 30)}" did not update ${attr} or DOM when clicked.`);
                } else {
                    sw.click();
                    await new Promise(r => setTimeout(r, 40));
                }
            }

            return {
                mode: 'playwright-live',
                passed: failures.length === 0,
                testedControls,
                overflowLiftCheck,
                alignmentLens: {
                    checkedHeadings: visibleH2s.length,
                    checkedCardRows,
                    issues: alignmentIssues
                },
                failures,
                warnings
            };
        });

        return { url, ...report };
    } finally {
        await browser.close();
    }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) {
    const cliArgs = process.argv.slice(2);
    const target = cliArgs.find(a => !a.startsWith('--'));
    const asJson = cliArgs.includes('--json');
    const requireBrowser = cliArgs.includes('--require-browser');
    if (!target) {
        console.error('Usage: node scripts/verify-interactive.mjs <url-or-file-or-dir> [--json] [--require-browser]');
        process.exit(1);
    }
    runInteractiveTruthAudit(target, { requireBrowser })
        .then(res => {
            if (asJson) {
                console.log(JSON.stringify(res, null, 2));
            } else {
                console.log(`\n🧪 Interactive Truth & Alignment Audit (${res.mode}): ${res.url}`);
                if (res.filesScanned) console.log(`   Files Scanned: ${res.filesScanned}`);
                console.log(`   Controls Verified: ${res.testedControls}`);
                if (res.overflowLiftCheck) {
                    console.log(`   Root Overflow-Clip Lift: ${res.overflowLiftCheck.overflowDetected ? 'FAIL' : 'OK'} (${res.overflowLiftCheck.scrollWidth}px / ${res.overflowLiftCheck.innerWidth}px)`);
                }
                if (res.alignmentLens) {
                    console.log(`   Alignment Lens: ${res.alignmentLens.checkedHeadings} headings, ${res.alignmentLens.checkedCardRows} card rows (${res.alignmentLens.issues.length} drift warnings)`);
                }
                res.failures.forEach(f => console.error(`   ❌ ${f}`));
                res.warnings.forEach(w => console.warn(`   ⚠️ ${w}`));
                if (res.passed) console.log('   ✅ PASSED: Zero interactive truth, material, overflow, or semantic intent violations.\n');
            }
            process.exit(res.passed ? 0 : 1);
        })
        .catch(err => {
            if (asJson) {
                const codeMatch = String(err.message || '').match(/E-v4-comprehensive-upgrade-\d{3}/);
                console.log(JSON.stringify({
                    passed: false,
                    mode: requireBrowser ? 'playwright-live' : 'error',
                    code: codeMatch ? codeMatch[0] : null,
                    error: err.message
                }, null, 2));
            } else {
                console.error(`❌ Error: ${err.message}`);
            }
            process.exit(1);
        });
}
