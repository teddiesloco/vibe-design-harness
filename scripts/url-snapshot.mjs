#!/usr/bin/env node
/**
 * VibeDesign-Harness — Cleanroom Standalone URL & Local HTML Snapshot Utility (v4.5.0 · MIT)
 * Captures a live HTTP(S) URL or a local HTML file into a clean standalone HTML snapshot.
 *
 * Mode A (Playwright live DOM capture): Used automatically if `playwright` / `playwright-core`
 *   and Chromium are installed (unless `--static-only` is passed).
 * Mode B (Zero-dependency static HTTP fetch / local read fallback): Runs everywhere on Node 18+
 *   without Playwright, strips noisy ad/tracker scripts when `--clean` is active, and injects `<base>`.
 *
 * Usage:
 *   node scripts/url-snapshot.mjs <url-or-html-file> [--out snapshot.html] [--static-only] [--no-clean] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export function isHttpUrl(target) {
    return /^https?:\/\//i.test(String(target || '').trim());
}

function tryLoadPlaywright() {
    for (const pkg of ['playwright', 'playwright-core']) {
        try {
            const mod = require(pkg);
            if (mod && mod.chromium) return mod;
        } catch {
            // Optional dependency
        }
    }
    return null;
}

function extractTitle(html) {
    const m = String(html || '').match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    return m ? m[1].replace(/\s+/g, ' ').trim() : '';
}

function cleanAndNormalizeHtml(rawHtml, baseHref = '', cleanTrackers = true) {
    let html = String(rawHtml || '');
    if (cleanTrackers) {
        // Strip common analytics / pixel scripts that break offline snapshots
        html = html.replace(
            /<script\b[^>]*src=["'][^"']*(?:googletagmanager|google-analytics|fbevents|connect\.facebook\.net|hotjar|clarity\.ms|tiktok)[^"']*["'][^>]*>[\s\S]*?<\/script>/gi,
            ''
        );
    }

    if (baseHref && !/<base\b/i.test(html)) {
        if (/<head\b[^>]*>/i.test(html)) {
            html = html.replace(/<head\b([^>]*)>/i, `<head$1>\n  <base href="${baseHref.replace(/"/g, '&quot;')}">`);
        } else {
            html = `<!DOCTYPE html>\n<html><head><meta charset="UTF-8"><base href="${baseHref.replace(/"/g, '&quot;')}"></head><body>${html}</body></html>`;
        }
    }

    return html;
}

async function captureViaPlaywright(targetUrl, options = {}) {
    const pw = tryLoadPlaywright();
    if (!pw) return null;

    const timeoutMs = Number(options.timeoutMs) || 15000;
    let browser = null;
    try {
        browser = await pw.chromium.launch({ headless: true });
        const page = await browser.newPage({
            viewport: { width: Number(options.width) || 1280, height: Number(options.height) || 800 }
        });
        await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: timeoutMs });
        await page.waitForTimeout(400);
        const renderedHtml = await page.content();
        const pageTitle = await page.title();
        return { html: renderedHtml, title: pageTitle, mode: 'playwright-dom' };
    } catch {
        return null;
    } finally {
        if (browser) {
            try { await browser.close(); } catch { /* ignore */ }
        }
    }
}

/**
 * Capture a live URL or local HTML file into a standalone HTML snapshot.
 * @param {string} target HTTP(S) URL or local HTML file path
 * @param {Object} options { outPath?, staticOnly?, clean?, timeoutMs?, fetchImpl? }
 */
export async function captureUrlSnapshot(target, options = {}) {
    const rawTarget = String(target || '').trim();
    if (!rawTarget) {
        throw new Error('captureUrlSnapshot requires a URL (http/https) or local HTML file path.');
    }

    const cleanTrackers = options.clean !== false;
    const staticOnly = Boolean(options.staticOnly);
    const timeoutMs = Number(options.timeoutMs) || 12000;

    let mode = 'static-local';
    let source = rawTarget;
    let rawHtml = '';
    let baseHref = '';
    let statusCode = 200;

    if (isHttpUrl(rawTarget)) {
        const parsed = new URL(rawTarget);
        const dir = parsed.pathname.endsWith('/') ? parsed.pathname : path.posix.dirname(parsed.pathname);
        baseHref = `${parsed.origin}${dir.endsWith('/') ? dir : `${dir}/`}`;

        if (!staticOnly) {
            const pwRes = await captureViaPlaywright(rawTarget, options);
            if (pwRes && pwRes.html) {
                mode = pwRes.mode;
                rawHtml = pwRes.html;
            }
        }

        if (!rawHtml) {
            mode = 'static-fetch';
            const fetchFn = options.fetchImpl || globalThis.fetch;
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), timeoutMs);
            try {
                const res = await fetchFn(rawTarget, {
                    signal: controller.signal,
                    headers: { 'User-Agent': 'VibeDesign-Harness/4.5.0 (Snapshot)' }
                });
                statusCode = res.status;
                rawHtml = await res.text();
            } finally {
                clearTimeout(timer);
            }
        }
    } else {
        const resolved = path.resolve(rawTarget);
        if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
            throw new Error(`Snapshot target file does not exist: ${resolved}`);
        }
        source = resolved;
        const fileUrl = pathToFileURL(resolved).href;

        if (!staticOnly && options.preferPlaywrightForLocal) {
            const pwRes = await captureViaPlaywright(fileUrl, options);
            if (pwRes && pwRes.html) {
                mode = pwRes.mode;
                rawHtml = pwRes.html;
            }
        }

        if (!rawHtml) {
            mode = 'static-local';
            rawHtml = fs.readFileSync(resolved, 'utf-8');
        }
    }

    const html = cleanAndNormalizeHtml(rawHtml, baseHref, cleanTrackers);
    const title = extractTitle(html);
    const bytes = Buffer.byteLength(html, 'utf-8');

    let outputPath = null;
    if (options.outPath) {
        outputPath = path.resolve(options.outPath);
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, html, 'utf-8');
    }

    return {
        ok: true,
        mode,
        source,
        statusCode,
        title,
        bytes,
        outputPath,
        html
    };
}

// CLI Entrypoint
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
    const argv = process.argv.slice(2);
    const target = argv.find(a => !a.startsWith('--'));
    const outIdx = argv.indexOf('--out');
    const outPath = (outIdx !== -1 && argv[outIdx + 1] && !argv[outIdx + 1].startsWith('--')) ? argv[outIdx + 1] : null;
    const staticOnly = argv.includes('--static-only');
    const clean = !argv.includes('--no-clean');
    const asJson = argv.includes('--json');

    if (!target) {
        console.error('Usage: node scripts/url-snapshot.mjs <url-or-file> [--out snapshot.html] [--static-only] [--no-clean] [--json]');
        process.exit(1);
    }

    captureUrlSnapshot(target, { outPath, staticOnly, clean })
        .then(res => {
            if (asJson) {
                const { html: _omitted, ...meta } = res;
                console.log(JSON.stringify(meta, null, 2));
            } else if (res.outputPath) {
                console.log(`✅ Snapshot saved (${res.mode}, ${res.bytes} bytes) -> ${res.outputPath}`);
            } else {
                console.log(res.html);
            }
            process.exit(0);
        })
        .catch(err => {
            console.error(`❌ Snapshot failed: ${err.message || err}`);
            process.exit(1);
        });
}

export default {
    isHttpUrl,
    captureUrlSnapshot
};
