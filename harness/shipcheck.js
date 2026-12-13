/**
 * VibeDesign-Harness — ShipCheck AEO + Social VN + Vietnamese Language + Vibe-Code Security + UI Slop Scorer (v4.5.0 · MIT)
 * Audits a local web directory, single HTML file, or live HTTP(S) URL and scores 0–100 across 5 axes (20 pts each):
 *  (a) AI Search / AEO (`llms.txt`, `robots.txt` for AI crawlers, valid JSON-LD Schema, semantic document metadata)
 *  (b) Vietnam Social Share Readiness (Facebook / Zalo Open Graph tags: `og:title`, `og:description`, `og:image`, `twitter:card`)
 *  (c) Vietnamese Language & Font Safety (`lang="vi"`, UTF-8 charset, Vietnamese diacritics font guard, line-height safety, VN AI copy score)
 *  (d) Vibe-Code Security Hygiene (hardcoded secrets/API keys/JWTs, XSS sinks like `dangerouslySetInnerHTML`/`innerHTML`/`eval`, unsafe forms & links)
 *  (e) Composite UI Anti-Slop Score (backed by VibeDesign-Harness 130+ tiered Floor/Reflex/Advisory gates)
 */

import fs from 'node:fs';
import path from 'node:path';
import { scanProjectUI } from './multistack_detector.js';
import { checkFile } from './ui_linter.js';
import { checkVietnameseFontSupport, hasVietnameseDiacritics } from './ags_design_engine.js';
import { analyzeVietnameseCopy } from './vn_copy_guard.js';
import { captureUrlSnapshot, isHttpUrl } from '../scripts/url-snapshot.mjs';

const IGNORE_DIRS = new Set(['node_modules', '.git', '.next', '.nuxt', 'dist', 'build', 'coverage', '.vibe-design']);
const CODE_SCAN_EXTS = new Set(['.html', '.htm', '.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.vue', '.svelte', '.css', '.scss']);

const AI_BOT_NAMES = ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'OAI-SearchBot', 'ChatGPT-User', 'Google-Extended'];

const SECRET_PATTERNS = [
    { id: 'hardcoded-openai-key', label: 'Hardcoded OpenAI-style key (sk-...)', regex: /\bsk-(?:proj-|live-)?[A-Za-z0-9_-]{20,}\b/g },
    { id: 'hardcoded-aws-key', label: 'Hardcoded AWS Access Key (AKIA...)', regex: /\bAKIA[0-9A-Z]{16}\b/g },
    { id: 'hardcoded-google-key', label: 'Hardcoded Google API key (AIza...)', regex: /\bAIza[0-9A-Za-z_-]{30,}\b/g },
    { id: 'hardcoded-private-key', label: 'Embedded PEM private key block', regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g },
    { id: 'hardcoded-jwt', label: 'Hardcoded JWT bearer/service token', regex: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{8,}\b/g },
    {
        id: 'hardcoded-secret-assignment',
        label: 'Hardcoded API key / secret / token literal in client code',
        regex: /\b[A-Za-z0-9_]*(?:api[_-]?key|api[_-]?secret|secret[_-]?(?:key|token)?|private[_-]?(?:key|token)|access[_-]?token|service[_-]?role[_-]?key|supabase[_-]?key|auth[_-]?token)\b\s*[:=]\s*["'][A-Za-z0-9._-]{16,}["']/gi
    }
];

const XSS_PATTERNS = [
    { id: 'xss-dangerously-set', label: 'React dangerouslySetInnerHTML sink', regex: /\bdangerouslySetInnerHTML\b/g },
    { id: 'xss-innerhtml', label: 'Direct DOM innerHTML / outerHTML assignment', regex: /\.(?:innerHTML|outerHTML)\s*(?:\+)?=/g },
    { id: 'xss-document-write', label: 'Unsafe document.write() call', regex: /\bdocument\.write\s*\(/g },
    { id: 'xss-eval', label: 'Dynamic eval() or new Function() execution', regex: /\b(?:eval\s*\(|new\s+Function\s*\()/g }
];

function isSensitiveEnvFile(fileName) {
    const base = path.basename(fileName).toLowerCase();
    if (base === '.env') return true;
    if (!base.startsWith('.env.')) return false;
    return !/^\.env\.(?:example|sample|template|dist)$/i.test(base);
}

function collectDirectoryFiles(rootDir, maxFiles = 150, acc = []) {
    if (!fs.existsSync(rootDir) || acc.length >= maxFiles) return acc;
    for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
        if (acc.length >= maxFiles) break;
        if (entry.name.startsWith('.') && !isSensitiveEnvFile(entry.name)) continue;
        if (IGNORE_DIRS.has(entry.name)) continue;
        const full = path.join(rootDir, entry.name);
        if (entry.isDirectory()) {
            collectDirectoryFiles(full, maxFiles, acc);
        } else {
            acc.push(full);
        }
    }
    return acc;
}

function getMetaContent(html, attrName, attrVal) {
    const escaped = attrVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re1 = new RegExp(`<meta\\b[^>]*${attrName}=["']${escaped}["'][^>]*content=["']([^"']*)["'][^>]*>`, 'i');
    const re2 = new RegExp(`<meta\\b[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${escaped}["'][^>]*>`, 'i');
    const m = html.match(re1) || html.match(re2);
    return m ? m[1].trim() : null;
}

function extractJsonLdBlocks(html) {
    const blocks = [];
    const rx = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = rx.exec(html)) !== null) {
        const raw = m[1].trim();
        try {
            const parsed = JSON.parse(raw);
            blocks.push({ valid: true, type: parsed['@type'] || (Array.isArray(parsed['@graph']) ? '@graph' : 'Unknown') });
        } catch (err) {
            blocks.push({ valid: false, error: err.message });
        }
    }
    return blocks;
}

function extractDeclaredFonts(sources) {
    const fonts = new Set();
    const cssFontRe = /font-family\s*:\s*([^;}{<>]+)/gi;
    const twFontRe = /font-\[\s*['"]?([A-Za-z0-9\s_-]+?)['"]?\s*\]/g;
    for (const src of sources) {
        let m;
        while ((m = cssFontRe.exec(src)) !== null) {
            const list = m[1].split(',');
            for (const item of list) {
                const name = item.replace(/^[\s'"]+|[\s'"]+$/g, '').trim();
                if (
                    !name ||
                    name.length > 60 ||
                    /[=:()]/.test(name) ||
                    /^(?:sans-serif|serif|monospace|system-ui|-apple-system|BlinkMacSystemFont|ui-sans-serif|ui-monospace|inherit|initial)$/i.test(name)
                ) {
                    continue;
                }
                fonts.add(name);
            }
        }
        while ((m = twFontRe.exec(src)) !== null) {
            const name = m[1].replace(/_/g, ' ').trim();
            if (name) fonts.add(name);
        }
    }
    return [...fonts];
}

function checkRobotsTxtForAiBots(robotsContent) {
    if (!robotsContent) return { exists: false, blockedBots: [] };
    const blockedBots = [];
    const lines = robotsContent.split(/\r?\n/);
    let currentAgents = [];

    for (const rawLine of lines) {
        const line = rawLine.replace(/#.*$/, '').trim();
        if (!line) {
            currentAgents = [];
            continue;
        }
        const uaMatch = line.match(/^User-agent\s*:\s*(.+)$/i);
        if (uaMatch) {
            currentAgents.push(uaMatch[1].trim());
            continue;
        }
        const disallowMatch = line.match(/^Disallow\s*:\s*(.*)$/i);
        if (disallowMatch && disallowMatch[1].trim() === '/') {
            for (const ua of currentAgents) {
                if (ua === '*') {
                    blockedBots.push('* (chặn toàn bộ bot)');
                } else {
                    const matchedBot = AI_BOT_NAMES.find(b => b.toLowerCase() === ua.toLowerCase());
                    if (matchedBot) blockedBots.push(matchedBot);
                }
            }
        }
    }

    return { exists: true, blockedBots: [...new Set(blockedBots)] };
}

async function fetchOptionalText(url, fetchImpl, timeoutMs = 6000) {
    const fetchFn = fetchImpl || globalThis.fetch;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetchFn(url, { signal: controller.signal });
        if (!res.ok) return null;
        return await res.text();
    } catch {
        return null;
    } finally {
        clearTimeout(timer);
    }
}

function findLocalSupportFile(baseDir, fileName) {
    const candidates = [
        path.join(baseDir, fileName),
        path.join(baseDir, 'public', fileName),
        path.join(baseDir, 'static', fileName)
    ];
    for (const c of candidates) {
        if (fs.existsSync(c) && fs.statSync(c).isFile()) {
            return { exists: true, path: c, content: fs.readFileSync(c, 'utf-8') };
        }
    }
    return { exists: false, path: null, content: null };
}

function gradeFromScore(score) {
    if (score >= 92) return 'A+';
    if (score >= 82) return 'A';
    if (score >= 70) return 'B';
    if (score >= 55) return 'C';
    if (score >= 40) return 'D';
    return 'F';
}

/**
 * Run ShipCheck AEO + Social VN + Vietnamese Language + Security + UI Slop audit.
 * @param {string} target Local directory, local HTML file, or live HTTP(S) URL
 * @param {Object} options { staticOnly?, fetchImpl? }
 */
export async function runShipCheck(target = process.cwd(), options = {}) {
    const rawTarget = String(target || process.cwd()).trim();
    let mode = 'directory';
    let resolvedTarget = rawTarget;
    let primaryHtml = '';
    let codeFiles = [];
    let llmsInfo = { exists: false, path: null, content: null };
    let robotsInfo = { exists: false, path: null, content: null };
    let uiScan = null;

    if (isHttpUrl(rawTarget)) {
        mode = 'url';
        const snap = await captureUrlSnapshot(rawTarget, {
            staticOnly: options.staticOnly !== false,
            clean: false,
            fetchImpl: options.fetchImpl
        });
        primaryHtml = snap.html;
        codeFiles = [{ label: rawTarget, content: primaryHtml }];

        const parsed = new URL(rawTarget);
        const [llmsTxt, robotsTxt] = await Promise.all([
            fetchOptionalText(`${parsed.origin}/llms.txt`, options.fetchImpl),
            fetchOptionalText(`${parsed.origin}/robots.txt`, options.fetchImpl)
        ]);
        if (llmsTxt && llmsTxt.trim().length > 10) llmsInfo = { exists: true, path: `${parsed.origin}/llms.txt`, content: llmsTxt };
        if (robotsTxt && robotsTxt.trim().length > 5) robotsInfo = { exists: true, path: `${parsed.origin}/robots.txt`, content: robotsTxt };

        const lintRes = checkFile(primaryHtml, { stack: 'web' });
        uiScan = {
            filesScanned: 1,
            summary: {
                floor: lintRes.findings.filter(f => f.tier === 'floor').length,
                reflex: lintRes.findings.filter(f => f.tier === 'reflex').length,
                advisory: lintRes.findings.filter(f => f.tier === 'advisory').length
            },
            findings: lintRes.findings
        };
    } else {
        resolvedTarget = path.resolve(rawTarget);
        if (!fs.existsSync(resolvedTarget)) {
            throw new Error(`ShipCheck target does not exist: ${resolvedTarget}`);
        }
        const stat = fs.statSync(resolvedTarget);
        if (stat.isFile()) {
            mode = 'file';
            const parentDir = path.dirname(resolvedTarget);
            primaryHtml = fs.readFileSync(resolvedTarget, 'utf-8');
            codeFiles = [{ label: path.basename(resolvedTarget), content: primaryHtml }];
            llmsInfo = findLocalSupportFile(parentDir, 'llms.txt');
            robotsInfo = findLocalSupportFile(parentDir, 'robots.txt');
            const lintRes = checkFile(resolvedTarget);
            uiScan = {
                filesScanned: 1,
                summary: {
                    floor: lintRes.findings.filter(f => f.tier === 'floor').length,
                    reflex: lintRes.findings.filter(f => f.tier === 'reflex').length,
                    advisory: lintRes.findings.filter(f => f.tier === 'advisory').length
                },
                findings: lintRes.findings
            };
        } else {
            mode = 'directory';
            llmsInfo = findLocalSupportFile(resolvedTarget, 'llms.txt');
            robotsInfo = findLocalSupportFile(resolvedTarget, 'robots.txt');
            const allFiles = collectDirectoryFiles(resolvedTarget);
            const htmlFiles = allFiles.filter(f => /\.html?$/i.test(f));
            const indexCandidate = htmlFiles.find(f => path.basename(f).toLowerCase() === 'index.html') || htmlFiles[0];
            if (indexCandidate) {
                primaryHtml = fs.readFileSync(indexCandidate, 'utf-8');
            }
            for (const f of allFiles) {
                const ext = path.extname(f).toLowerCase();
                if (CODE_SCAN_EXTS.has(ext) || isSensitiveEnvFile(f)) {
                    codeFiles.push({
                        label: path.relative(resolvedTarget, f),
                        content: fs.readFileSync(f, 'utf-8')
                    });
                }
            }
            uiScan = scanProjectUI(resolvedTarget);
        }
    }

    // ------------------------------------------------------------------------
    // AXIS 1: AI Search / AEO (20 points)
    // ------------------------------------------------------------------------
    const aeoFindings = [];
    let aeoPoints = 20;

    if (!llmsInfo.exists) {
        aeoPoints -= 6;
        aeoFindings.push({ severity: 'high', id: 'aeo-missing-llms-txt', message: 'Thiếu tệp /llms.txt hướng dẫn máy tìm kiếm AI (ChatGPT, Claude, Perplexity) đọc đúng dịch vụ & bảng giá.' });
    }

    const robotsAudit = checkRobotsTxtForAiBots(robotsInfo.content);
    if (!robotsAudit.exists) {
        aeoPoints -= 4;
        aeoFindings.push({ severity: 'medium', id: 'aeo-missing-robots-txt', message: 'Thiếu tệp robots.txt khai báo quy tắc thu thập cho bot tìm kiếm và bot AI.' });
    } else if (robotsAudit.blockedBots.length > 0) {
        aeoPoints -= 5;
        aeoFindings.push({ severity: 'high', id: 'aeo-robots-blocks-ai', message: `robots.txt đang chặn bot AI: ${robotsAudit.blockedBots.join(', ')}.` });
    }

    const jsonLdBlocks = extractJsonLdBlocks(primaryHtml);
    const validJsonLd = jsonLdBlocks.filter(b => b.valid);
    if (jsonLdBlocks.length === 0) {
        aeoPoints -= 5;
        aeoFindings.push({ severity: 'high', id: 'aeo-missing-jsonld', message: 'Thiếu dữ liệu cấu trúc JSON-LD (<script type="application/ld+json">) cho Organization / Product / LocalBusiness.' });
    } else if (validJsonLd.length === 0) {
        aeoPoints -= 5;
        aeoFindings.push({ severity: 'high', id: 'aeo-invalid-jsonld', message: 'Khối JSON-LD bị lỗi cú pháp JSON, trình thu thập AI không đọc được.' });
    }

    const hasTitle = /<title[^>]*>[^<]{4,}<\/title>/i.test(primaryHtml);
    const metaDesc = getMetaContent(primaryHtml, 'name', 'description');
    const h1Count = (primaryHtml.match(/<h1\b/gi) || []).length;
    if (!hasTitle) {
        aeoPoints -= 2;
        aeoFindings.push({ severity: 'medium', id: 'aeo-missing-title', message: 'Thiếu thẻ <title> rõ nghĩa.' });
    }
    if (!metaDesc) {
        aeoPoints -= 2;
        aeoFindings.push({ severity: 'medium', id: 'aeo-missing-meta-desc', message: 'Thiếu thẻ <meta name="description"> tóm tắt trang.' });
    }
    if (h1Count !== 1 && primaryHtml) {
        aeoPoints -= 1;
        aeoFindings.push({ severity: 'low', id: 'aeo-h1-structure', message: `Cần đúng 1 thẻ <h1> chính mỗi trang (hiện có ${h1Count}).` });
    }
    aeoPoints = Math.max(0, Math.min(20, aeoPoints));

    // ------------------------------------------------------------------------
    // AXIS 2: Chia sẻ MXH Việt — Facebook / Zalo Open Graph (20 points)
    // ------------------------------------------------------------------------
    const socialFindings = [];
    let socialPoints = 20;

    const ogTitle = getMetaContent(primaryHtml, 'property', 'og:title');
    const ogDesc = getMetaContent(primaryHtml, 'property', 'og:description');
    const ogImage = getMetaContent(primaryHtml, 'property', 'og:image');
    const ogType = getMetaContent(primaryHtml, 'property', 'og:type');
    const twitterCard = getMetaContent(primaryHtml, 'name', 'twitter:card');

    if (!ogTitle) {
        socialPoints -= 6;
        socialFindings.push({ severity: 'high', id: 'social-missing-og-title', message: 'Thiếu og:title — khi dán link lên Zalo/Facebook sẽ mất tiêu đề đẹp.' });
    } else if (ogTitle.length > 75) {
        socialPoints -= 2;
        socialFindings.push({ severity: 'low', id: 'social-og-title-long', message: `og:title dài ${ogTitle.length} ký tự (> 75), dễ bị cắt đuôi trên thẻ xem trước Zalo/Facebook.` });
    }

    if (!ogDesc) {
        socialPoints -= 5;
        socialFindings.push({ severity: 'high', id: 'social-missing-og-desc', message: 'Thiếu og:description — thẻ xem trước MXH không có dòng mô tả thuyết phục.' });
    }

    if (!ogImage) {
        socialPoints -= 6;
        socialFindings.push({ severity: 'high', id: 'social-missing-og-image', message: 'Thiếu og:image (khuyên dùng ảnh 1200x630px) cho thẻ xem trước Facebook/Zalo.' });
    }

    if (!ogType) {
        socialPoints -= 1;
        socialFindings.push({ severity: 'low', id: 'social-missing-og-type', message: 'Thiếu og:type (website / article / product).' });
    }
    if (!twitterCard) {
        socialPoints -= 2;
        socialFindings.push({ severity: 'low', id: 'social-missing-twitter-card', message: 'Thiếu twitter:card (summary_large_image).' });
    }
    socialPoints = Math.max(0, Math.min(20, socialPoints));

    // ------------------------------------------------------------------------
    // AXIS 3: Ngôn ngữ & Font Tiếng Việt (20 points)
    // ------------------------------------------------------------------------
    const vnFindings = [];
    let vnPoints = 20;

    const hasLangVi = /<html\b[^>]*\blang=["']vi(?:-[A-Za-z]+)?["']/i.test(primaryHtml);
    const hasUtf8 = /<meta\b[^>]*charset=["']?utf-8["']?/i.test(primaryHtml);
    if (!hasLangVi) {
        vnPoints -= 5;
        vnFindings.push({ severity: 'high', id: 'vn-missing-lang-vi', message: 'Thiếu khai báo <html lang="vi"> giúp trình duyệt và máy đọc hiểu đúng tiếng Việt.' });
    }
    if (!hasUtf8) {
        vnPoints -= 3;
        vnFindings.push({ severity: 'medium', id: 'vn-missing-utf8', message: 'Thiếu <meta charset="UTF-8">, nguy cơ vỡ mã dấu tiếng Việt.' });
    }

    const declaredFonts = extractDeclaredFonts(codeFiles.map(f => f.content));
    const badFonts = [];
    for (const fontName of declaredFonts) {
        const res = checkVietnameseFontSupport(fontName, primaryHtml);
        if (!res.supported) badFonts.push(fontName);
    }
    if (badFonts.length > 0) {
        vnPoints -= Math.min(8, badFonts.length * 4);
        vnFindings.push({ severity: 'high', id: 'vn-bad-diacritic-font', message: `Font vỡ dấu tiếng Việt: ${badFonts.join(', ')}. Đổi sang Be Vietnam Pro, Bricolage Grotesque hoặc Fraunces.` });
    }

    if (hasVietnameseDiacritics(primaryHtml)) {
        const tightLineHeight = /(?:body|p)\s*\{[^}]*line-height\s*:\s*1(?:\.[0-2]\d*)?\s*[;}]/i.test(primaryHtml) ||
            /\b(?:leading-none|leading-tight)\b/.test(primaryHtml);
        if (tightLineHeight) {
            vnPoints -= 3;
            vnFindings.push({ severity: 'medium', id: 'vn-tight-line-height', message: 'Phát hiện line-height quá sát (< 1.3 hoặc leading-none/leading-tight) dễ cắt dấu mũ và dấu nặng tiếng Việt.' });
        }
    }

    const vnCopyReport = analyzeVietnameseCopy(primaryHtml, { isHtml: true });
    if (!vnCopyReport.isEmpty && vnCopyReport.score < 75) {
        const copyDeduction = vnCopyReport.score < 50 ? 6 : 3;
        vnPoints -= copyDeduction;
        vnFindings.push({
            severity: vnCopyReport.score < 50 ? 'high' : 'medium',
            id: 'vn-ai-slop-copy',
            message: `Điểm giọng văn tự nhiên thấp (${vnCopyReport.score}/100, ${vnCopyReport.slopMatches.length} cụm sáo ngữ AI, ${vnCopyReport.longParagraphs.length} đoạn >45 từ).`
        });
    }
    vnPoints = Math.max(0, Math.min(20, vnPoints));

    // ------------------------------------------------------------------------
    // AXIS 4: An toàn Vibe-Code Security (20 points)
    // ------------------------------------------------------------------------
    const secFindings = [];
    let secPoints = 20;
    let criticalSecurityCount = 0;

    for (const file of codeFiles) {
        const baseName = path.basename(file.label);
        if (isSensitiveEnvFile(baseName)) {
            secPoints -= 10;
            criticalSecurityCount++;
            secFindings.push({ severity: 'critical', id: 'sec-env-in-webroot', file: file.label, message: `Tệp ${baseName} nằm trực tiếp trong thư mục web công khai!` });
            for (const pat of SECRET_PATTERNS) {
                const rx = new RegExp(pat.regex.source, pat.regex.flags);
                if (rx.test(file.content)) {
                    secPoints -= 8;
                    criticalSecurityCount++;
                    secFindings.push({ severity: 'critical', id: pat.id, file: file.label, message: `${pat.label} bị cứng trong ${file.label}. Đưa về biến môi trường server ngay.` });
                }
            }
            continue;
        }
        for (const pat of SECRET_PATTERNS) {
            const rx = new RegExp(pat.regex.source, pat.regex.flags);
            if (rx.test(file.content)) {
                secPoints -= 8;
                criticalSecurityCount++;
                secFindings.push({ severity: 'critical', id: pat.id, file: file.label, message: `${pat.label} bị cứng trong ${file.label}. Đưa về biến môi trường server ngay.` });
            }
        }
        for (const pat of XSS_PATTERNS) {
            const rx = new RegExp(pat.regex.source, pat.regex.flags);
            if (rx.test(file.content)) {
                secPoints -= 4;
                secFindings.push({ severity: 'high', id: pat.id, file: file.label, message: `${pat.label} trong ${file.label} có nguy cơ XSS.` });
            }
        }

        // Unprotected forms
        const formTags = file.content.match(/<form\b[^>]*>/gi) || [];
        for (const formTag of formTags) {
            const hasMethod = /\bmethod=["'](?:post|dialog)["']/i.test(formTag);
            if (!hasMethod) {
                secPoints -= 2;
                secFindings.push({ severity: 'medium', id: 'sec-form-get-default', file: file.label, message: `<form> trong ${file.label} thiếu method="post", dữ liệu người dùng dễ lộ trên URL.` });
            }
        }

        const blankLinks = file.content.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || [];
        for (const linkTag of blankLinks) {
            if (!/\brel=["'][^"']*noopener/i.test(linkTag)) {
                secPoints -= 1;
                secFindings.push({ severity: 'low', id: 'sec-tabnabbing-link', file: file.label, message: `Liên kết target="_blank" trong ${file.label} thiếu rel="noopener noreferrer".` });
            }
        }
    }
    secPoints = Math.max(0, Math.min(20, secPoints));

    // ------------------------------------------------------------------------
    // AXIS 5: Điểm UI Anti-Slop Tổng Hợp (20 points)
    // ------------------------------------------------------------------------
    const floorFails = uiScan.summary?.floor || 0;
    const reflexFails = uiScan.summary?.reflex || 0;
    const advisoryFails = uiScan.summary?.advisory || 0;
    const uiDeduction = floorFails * 4 + reflexFails * 2 + Math.floor(advisoryFails / 2);
    const uiPoints = Math.max(0, Math.min(20, 20 - uiDeduction));
    const uiScore100 = Math.round((uiPoints / 20) * 100);

    const uiFindings = (uiScan.findings || []).slice(0, 15).map(f => ({
        severity: f.tier === 'floor' ? 'high' : (f.tier === 'reflex' ? 'medium' : 'low'),
        id: f.id,
        tier: f.tier,
        file: f.file || mode,
        message: f.message
    }));

    const totalScore = Math.round(aeoPoints + socialPoints + vnPoints + secPoints + uiPoints);
    const grade = gradeFromScore(totalScore);
    const readyToShip = totalScore >= 80 && criticalSecurityCount === 0 && floorFails === 0;

    return {
        target: resolvedTarget,
        mode,
        totalScore,
        grade,
        readyToShip,
        summary: {
            criticalSecurity: criticalSecurityCount,
            floorFails,
            reflexFails,
            advisoryFails,
            vnCopyScore: vnCopyReport.score,
            uiSlopScore: uiScore100
        },
        axes: {
            aeo: {
                name: 'AI Search / AEO',
                points: aeoPoints,
                maxPoints: 20,
                score100: Math.round((aeoPoints / 20) * 100),
                checks: {
                    hasLlmsTxt: llmsInfo.exists,
                    hasRobotsTxt: robotsAudit.exists,
                    blockedAiBots: robotsAudit.blockedBots,
                    validJsonLdCount: validJsonLd.length
                },
                findings: aeoFindings
            },
            social_vn: {
                name: 'Chia sẻ MXH Việt (FB/Zalo)',
                points: socialPoints,
                maxPoints: 20,
                score100: Math.round((socialPoints / 20) * 100),
                checks: {
                    hasOgTitle: Boolean(ogTitle),
                    hasOgDescription: Boolean(ogDesc),
                    hasOgImage: Boolean(ogImage),
                    hasTwitterCard: Boolean(twitterCard)
                },
                findings: socialFindings
            },
            vietnamese_guard: {
                name: 'Ngôn ngữ & Font Tiếng Việt',
                points: vnPoints,
                maxPoints: 20,
                score100: Math.round((vnPoints / 20) * 100),
                checks: {
                    hasLangVi,
                    hasUtf8,
                    declaredFonts,
                    badFonts,
                    vnCopyScore: vnCopyReport.score,
                    vnCopyGrade: vnCopyReport.grade
                },
                findings: vnFindings
            },
            vibe_security: {
                name: 'An toàn Vibe-Code Security',
                points: secPoints,
                maxPoints: 20,
                score100: Math.round((secPoints / 20) * 100),
                checks: {
                    filesChecked: codeFiles.length,
                    criticalCount: criticalSecurityCount
                },
                findings: secFindings
            },
            ui_slop: {
                name: 'Điểm UI Slop Tổng Hợp',
                points: uiPoints,
                maxPoints: 20,
                score100: uiScore100,
                checks: {
                    filesScanned: uiScan.filesScanned || 1,
                    floorFails,
                    reflexFails,
                    advisoryFails
                },
                findings: uiFindings
            }
        }
    };
}

export default {
    runShipCheck
};
