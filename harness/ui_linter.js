/**
 * VibeDesign-Harness UI Linter & Aesthetic Auditor (v4.0.0 — 105+ Tiered Anti-Slop, Multi-Stack & Architecture Gates)
 * 100% Pure JavaScript (Zero Python Dependency, Zero External Runtime, <5ms execution)
 *
 * Capabilities:
 *  - 105+ deterministic offline rules across 14 scopes (Web + iOS + Android + Flutter + React Native)
 *  - Tiered Governance:
 *      * floor    — Never waivable (a11y, truthfulness, native breakage, 2-layer material, destructive safety)
 *      * reflex   — Recurring AI defaults; waivable on the record with justification (>=12 chars)
 *      * advisory — High-craft polish notes (reported as warnings; optional --no-advisory filter)
 *  - Zero-noise lexical preprocessing: ignores HTML/JS/CSS comments, CSS custom properties (--var),
 *    error constructors (throw new Error / Timber logs), and Angular [routerLink] anchors
 *  - .viberc.json / .vibe-design/config.json / .vibe-design/waivers.json auto-loading
 *  - Inline ignore comments (<!-- vibe-disable rule-id -->) honoring Floor protection
 *  - Deterministic auto-remediation via fixContent()
 */

import fs from 'fs';
import path from 'path';

/**
 * Strip balanced call expressions (handling nested parentheses and quotes inside strings)
 * matching a given call-head pattern such as `throw new Error(` or `Timber.e(`.
 * Only matches call heads occurring OUTSIDE string literals, and never eats unclosed calls.
 */
function stripBalancedCalls(raw, headRegex) {
    const s = String(raw || '');
    const stickyHead = new RegExp(headRegex.source, 'y');
    let out = '';
    let i = 0;
    let quote = null;

    while (i < s.length) {
        const ch = s[i];
        if (quote) {
            if (ch === '\\' && i + 1 < s.length) {
                out += s.slice(i, i + 2);
                i += 2;
                continue;
            }
            if (ch === quote) quote = null;
            out += ch;
            i++;
            continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') {
            quote = ch;
            out += ch;
            i++;
            continue;
        }
        // Only try matching call head at identifier boundary
        const prev = i > 0 ? s[i - 1] : '';
        if (!/[A-Za-z0-9_$]/.test(prev)) {
            stickyHead.lastIndex = i;
            const m = stickyHead.exec(s);
            if (m) {
                let j = stickyHead.lastIndex; // positioned right after opening '('
                let depth = 1;
                let innerQuote = null;
                while (j < s.length && depth > 0) {
                    const c = s[j];
                    if (innerQuote) {
                        if (c === '\\') {
                            j += 2;
                            continue;
                        }
                        if (c === innerQuote) innerQuote = null;
                    } else {
                        if (c === '"' || c === "'" || c === '`') innerQuote = c;
                        else if (c === '(') depth++;
                        else if (c === ')') depth--;
                    }
                    j++;
                }
                if (depth === 0) {
                    const nlCount = (s.slice(i, j).match(/\n/g) || []).length;
                    out += nlCount > 0 ? '\n'.repeat(nlCount) : ' ';
                    i = j;
                    continue;
                }
            }
        }
        out += ch;
        i++;
    }
    return out;
}

const HTML_VOID_TAGS = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

/**
 * Scan a single HTML/JSX tag starting at `str[pos] === '<'` while respecting
 * quoted attribute strings (`"..."`, `'...'`) and balanced JSX attribute expressions (`{...}`).
 * Returns `{ end, isClose, rawTag, isSelfClose }` or `null` if not a valid tag.
 */
function scanMarkupTagAt(str, pos) {
    if (str[pos] !== '<') return null;
    if (str.startsWith('<>', pos)) return { end: pos + 2, isClose: false, rawTag: '', isSelfClose: false };
    if (str.startsWith('</>', pos)) return { end: pos + 3, isClose: true, rawTag: '', isSelfClose: false };
    const head = str.slice(pos).match(/^<(\/?)([a-zA-Z][\w:.-]*)(?=[\s/>])/);
    if (!head) return null;
    const isClose = head[1] === '/';
    const rawTag = head[2];
    let i = pos + head[0].length;
    let quote = null;
    let attrBrace = 0;
    while (i < str.length) {
        const c = str[i];
        if (quote) {
            if (c === '\\') { i += 2; continue; }
            if (c === quote) quote = null;
            i++;
            continue;
        }
        if (c === '"' || c === "'" || (attrBrace > 0 && c === '`')) {
            quote = c;
            i++;
            continue;
        }
        if (c === '{') { attrBrace++; i++; continue; }
        if (c === '}' && attrBrace > 0) { attrBrace--; i++; continue; }
        if (attrBrace === 0 && c === '>') {
            const isSelfClose = !isClose && i > pos && str[i - 1] === '/';
            return { end: i + 1, isClose, rawTag, isSelfClose };
        }
        i++;
    }
    return null;
}

/**
 * Single-pass multiline pushdown comment stripper for HTML, JSX/TSX, CSS, and code files.
 * Carries interleaved `'tag'`, `'expr'` (`{...}`), and `'rawcode'` (`<script>`/`<style>`)
 * frames across lines so:
 *  - HTML `<!-- -->`, JSX `{/* *\/}`, C-style block, and `//` code comments are stripped while preserving line numbers.
 *  - `//` and apostrophes inside HTML/JSX tag text (including multiline and nested inside `{ok && <p>\n<b>A</b> // B</p>}`) are preserved.
 *  - Delimiters inside string literals (`"/*"`, `'</p>'`, `'{'`) never alter tag/brace state or trigger comment stripping.
 */
export function stripCommentsOnly(raw = '') {
    const s = String(raw || '');
    let out = '';
    let i = 0;
    let quote = null;
    const stack = []; // frames: { kind: 'tag', key, caseSensitive } | { kind: 'expr', braceDepth } | { kind: 'rawcode', endTag }

    while (i < s.length) {
        const ch = s[i];
        const next = i + 1 < s.length ? s[i + 1] : '';
        const top = stack[stack.length - 1];
        const inTagText = Boolean(top && top.kind === 'tag');
        const inRawCode = Boolean(top && top.kind === 'rawcode');

        // 1. Inside code/expr/rawcode string literal
        if (quote) {
            if (ch === '\\' && i + 1 < s.length) {
                out += s.slice(i, i + 2);
                i += 2;
                continue;
            }
            if (ch === quote) quote = null;
            out += ch;
            i++;
            continue;
        }

        // 2. Closing </script> or </style> exits rawcode frame
        if (inRawCode && ch === '<' && next === '/') {
            const closeRe = new RegExp(`^<\\/${top.endTag}\\s*>`, 'i');
            const cm = s.slice(i).match(closeRe);
            if (cm) {
                stack.pop();
                out += cm[0];
                i += cm[0].length;
                continue;
            }
        }

        // 3. HTML comments <!-- ... --> (outside string literals and rawcode)
        if (!inRawCode && ch === '<' && s.startsWith('<!--', i)) {
            const end = s.indexOf('-->', i + 4);
            if (end !== -1) {
                const nlCount = (s.slice(i, end + 3).match(/\n/g) || []).length;
                out += nlCount > 0 ? '\n'.repeat(nlCount) : ' ';
                i = end + 3;
                continue;
            }
        }

        // 4. Inside HTML/JSX tag text: preserve prose (including `//` and apostrophes), track `{` exprs & nested tags
        if (inTagText) {
            if (ch === '{') {
                stack.push({ kind: 'expr', braceDepth: 1 });
                out += ch;
                i++;
                continue;
            }
            if (ch === '<') {
                const tag = scanMarkupTagAt(s, i);
                if (tag) {
                    const lowerTag = tag.rawTag.toLowerCase();
                    const isPascalJsx = tag.rawTag.length > 0 && (tag.rawTag.includes('.') || (/^[A-Z]/.test(tag.rawTag) && tag.rawTag !== tag.rawTag.toUpperCase()));
                    const key = isPascalJsx ? tag.rawTag : lowerTag;
                    const isVoidHtml = !isPascalJsx && tag.rawTag === lowerTag && HTML_VOID_TAGS.has(lowerTag);
                    if (tag.isClose) {
                        for (let sIdx = stack.length - 1; sIdx >= 0; sIdx--) {
                            if (stack[sIdx].kind !== 'tag') break;
                            const item = stack[sIdx];
                            if (item.key === key || (!item.caseSensitive && item.key === lowerTag)) {
                                stack.splice(sIdx);
                                break;
                            }
                        }
                    } else if (!tag.isSelfClose && !isVoidHtml) {
                        if (lowerTag === 'script' || lowerTag === 'style') {
                            stack.push({ kind: 'rawcode', endTag: lowerTag });
                        } else {
                            stack.push({ kind: 'tag', key, caseSensitive: isPascalJsx });
                        }
                    }
                    out += s.slice(i, tag.end);
                    i = tag.end;
                    continue;
                }
            }
            out += ch;
            i++;
            continue;
        }

        // 5. Code / JSX expr / <script> / <style> mode
        if (ch === '"' || ch === "'" || ch === '`') {
            quote = ch;
            out += ch;
            i++;
            continue;
        }

        // Block comment /* ... */ (also cleanly strips JSX {/* note */ })
        if (ch === '/' && next === '*') {
            const end = s.indexOf('*/', i + 2);
            if (end !== -1) {
                const nlCount = (s.slice(i, end + 2).match(/\n/g) || []).length;
                out += nlCount > 0 ? '\n'.repeat(nlCount) : ' ';
                i = end + 2;
                continue;
            }
        }

        // Single-line comment // ... (excluding URI schemes like https://)
        if (ch === '/' && next === '/') {
            const isUriScheme = i > 0 && s[i - 1] === ':';
            if (!isUriScheme) {
                const lineEnd = s.indexOf('\n', i + 2);
                if (lineEnd === -1) break;
                out += '\n';
                i = lineEnd + 1;
                continue;
            }
        }

        // Track nested braces inside JSX expr frame
        if (top && top.kind === 'expr') {
            if (ch === '{') {
                top.braceDepth++;
                out += ch;
                i++;
                continue;
            }
            if (ch === '}') {
                top.braceDepth--;
                if (top.braceDepth === 0) stack.pop();
                out += ch;
                i++;
                continue;
            }
        }

        // Enter HTML/JSX tag frame from top-level or JSX expr (not from <script>/<style> rawcode or TypeScript/Kotlin generics like Array<string>)
        if (!inRawCode && ch === '<' && (i === 0 || !/[A-Za-z0-9_$]/.test(s[i - 1]))) {
            const tag = scanMarkupTagAt(s, i);
            if (tag && !tag.isClose) {
                const lowerTag = tag.rawTag.toLowerCase();
                const isPascalJsx = tag.rawTag.length > 0 && (tag.rawTag.includes('.') || (/^[A-Z]/.test(tag.rawTag) && tag.rawTag !== tag.rawTag.toUpperCase()));
                const key = isPascalJsx ? tag.rawTag : lowerTag;
                const isVoidHtml = !isPascalJsx && tag.rawTag === lowerTag && HTML_VOID_TAGS.has(lowerTag);
                if (!tag.isSelfClose && !isVoidHtml) {
                    if (lowerTag === 'script' || lowerTag === 'style') {
                        stack.push({ kind: 'rawcode', endTag: lowerTag });
                    } else {
                        stack.push({ kind: 'tag', key, caseSensitive: isPascalJsx });
                    }
                }
                out += s.slice(i, tag.end);
                i = tag.end;
                continue;
            }
        }

        out += ch;
        i++;
    }
    return out;
}

const ERROR_AND_LOG_CALL_RE = /\b(?:throw\s+(?:new\s+)?[A-Za-z0-9_.]*(?:Error|Exception)|new\s+[A-Za-z0-9_.]*(?:Error|Exception)|(?:Timber|Log|logger|console)\.[a-zA-Z]+)\s*\(/g;

const preserveLineCount = (m) => {
    const nl = (m.match(/\n/g) || []).length;
    return nl > 0 ? '\n'.repeat(nl) : ' ';
};

/**
 * Strip comments, CSS custom properties, and non-UI diagnostic/error-throw strings
 * while preserving line count so prose/copy rules keep exact line numbers.
 */
export function stripCodeNoiseForProse(raw = '') {
    let s = stripCommentsOnly(raw);
    // Remove <style> and <script> blocks for prose scanning (preserving line numbers)
    s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, preserveLineCount);
    s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, preserveLineCount);
    // Remove JS/TS/Kotlin/Java/Swift/Dart error constructors & logger statements (parenthesis/quote aware)
    s = stripBalancedCalls(s, ERROR_AND_LOG_CALL_RE);
    // Remove CSS custom property tokens like --space-4 or var(--color-primary)
    s = s.replace(/--[a-zA-Z0-9_-]+/g, ' ');
    return s;
}

/**
 * Strip comments and developer throw/log statements (e.g. Kotlin throw, Timber.e, JS throw new Error)
 * before running user-facing error copy rules like oops-error.
 */
export function stripErrorThrowAndLogNoise(raw = '') {
    const s = stripCommentsOnly(raw);
    return stripBalancedCalls(s, ERROR_AND_LOG_CALL_RE);
}

/**
 * Count true editorial em-dashes in human-readable copy (never counting CSS --vars,
 * HTML comments <!--, CLI flags --fix, or horizontal rules ---).
 */
export function countProseEmDashes(raw = '') {
    const cleaned = stripCodeNoiseForProse(raw)
        // Strip HTML/JSX tags so attributes like data-x="--foo" or CLI examples in <code> don't inflate
        .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, ' ')
        .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, ' ')
        .replace(/<[^>]+>/g, ' ');
    const unicodeEm = (cleaned.match(/\u2014/g) || []).length;
    // Match ASCII double-hyphen ONLY between words or padded spaces (not --- or --flag)
    const asciiDouble = (cleaned.match(/(?<=[A-Za-z0-9\u00C0-\u1EF9])\s--\s(?=[A-Za-z0-9\u00C0-\u1EF9])|(?<=[A-Za-z0-9\u00C0-\u1EF9])--(?=[A-Za-z0-9\u00C0-\u1EF9])/g) || []).length;
    return unicodeEm + asciiDouble;
}

/**
 * 105+ Deterministic Offline Detector Rules
 * Each rule: { id, scope, tier: 'floor'|'reflex'|'advisory', stacks: ['web'|'ios'|'android'|'flutter'|'react-native'|'all'], pattern, message, fix?, proseOnly?, stripThrows? }
 */
export const BANNED_PATTERNS = [
    // =========================================================================
    // 1. COLOR, SURFACE & GRADIENT SLOP (18 rules)
    // =========================================================================
    {
        id: 'generic-purple-gradient',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web', 'react-native'],
        pattern: /from-purple-\d+\s+to-blue-\d+/i,
        message: 'Generic purple-to-blue AI gradient detected [generic-purple-gradient]',
        fix: 'from-zinc-900 to-black'
    },
    {
        id: 'cheesy-indigo-gradient',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web', 'react-native'],
        pattern: /bg-gradient-to-r\s+from-indigo-\d+\s+via-purple-\d+/i,
        message: 'Cheesy generic AI gradient detected [cheesy-indigo-gradient]',
        fix: 'bg-zinc-950 border border-zinc-800'
    },
    {
        id: 'weak-gray-backdrop',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /(?<!selection:|hover:|focus:)\bbg-(gray|zinc|slate)-800(?!\/)\b/i,
        message: 'Weak gray background (use deep dark bg-zinc-950 or #08090a) [weak-gray-backdrop]',
        fix: 'bg-zinc-950'
    },
    {
        id: 'raw-inline-gradient',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /style="[^"]*background:\s*linear-gradient[^"]*"/i,
        message: 'Raw inline gradient detected (use semantic tokens) [raw-inline-gradient]',
        fix: 'class="bg-zinc-950 border border-zinc-800"'
    },
    {
        id: 'harsh-multi-gradient',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /from-(rose|pink|purple|amber)-\d+\s+to-(indigo|blue|emerald|teal)-\d+/i,
        message: 'Harsh multi-gradient clash on surface (use neutral surface + 1 subtle semantic accent) [harsh-multi-gradient]'
    },
    {
        id: 'conic-gradient-slop',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /conic-gradient/i,
        message: 'Conic-gradient = visual slop (use palette-matched low-chroma tonal grade) [conic-gradient-slop]'
    },
    {
        id: 'gradient-text',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web', 'ios', 'android', 'flutter', 'react-native'],
        pattern: /gradient.*text|bg-clip-text\s+text-transparent|background-clip\s*:\s*text|ShaderMask\s*\([^)]*LinearGradient|Brush\.linearGradient[\s\S]{0,80}TextStyle/i,
        message: 'Gradient headline text = lazy AI tell (use solid high-contrast ink + single intentional accent) [gradient-text]'
    },
    {
        id: 'pink-orange-gradient',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /from-pink-\d+\s+to-orange-\d+/i,
        message: 'Pink-to-orange creator gradient = slop (use palette-matched tonal grade) [pink-orange-gradient]'
    },
    {
        id: 'radial-spotlight-glow',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /blur-3xl[^>]*radial-gradient|radial-gradient\([^)]+\)[^>]*blur-(?:2xl|3xl)/i,
        message: 'Floating radial-gradient spotlight cloud behind copy is a reflex AI decoration [radial-spotlight-glow]'
    },
    {
        id: 'radial-halo',
        scope: 'color',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /radial-gradient\(\s*(?:circle|ellipse)\s+at\s+(?:50%|center|top)[^)]*(?:purple|violet|indigo|139,\s*92,\s*246|99,\s*102,\s*241)/i,
        message: 'Decorative violet/indigo radial-gradient background halo reads as generated template chrome [radial-halo]'
    },
    {
        id: 'repeating-stripes-gradient',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /repeating-(?:linear|radial)-gradient/i,
        message: 'Repeating-gradient decorative stripes are a recurring generated-UI signature [repeating-stripes-gradient]'
    },
    {
        id: 'ai-color-palette',
        scope: 'color',
        tier: 'reflex',
        stacks: ['all'],
        pattern: /(?:#7c3aed|#8b5cf6|#a855f7)[\s\S]{0,180}(?:#06b6d4|#22d3ee|#3b82f6|#ec4899)|LinearGradient\s*\([\s\S]{0,120}(?:\.purple|Colors\.purple|#7c3aed|#8b5cf6)[\s\S]{0,120}(?:\.blue|\.cyan|Colors\.blue|Colors\.cyan|#3b82f6)/i,
        message: 'Default AI purple-cyan / violet-pink neon palette detected [ai-color-palette]'
    },
    {
        id: 'cream-palette',
        scope: 'color',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /#f5f0e6[\s\S]{0,160}#(?:1c1917|292524)[\s\S]{0,160}#(?:c2410c|b45309|d97706)/i,
        message: 'Generic warm-cream + terracotta palette cliché detected — verify brand specificity [cream-palette]'
    },
    {
        id: 'dark-glow',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web', 'ios', 'android', 'flutter', 'react-native'],
        pattern: /shadow-\[0_0_(?:2[0-9]|[3-9]\d)px_rgba\((?:139|124|99|168|236)|box-shadow:\s*0\s+0\s+(?:2[4-9]|[3-9]\d)px\s+rgba\((?:139|124|99|168|236)|\.shadow\(color:\s*Color\.purple/i,
        message: 'Neon glowing box-shadow accent on dark card reads as AI-generated template [dark-glow]'
    },
    {
        id: 'gray-on-color',
        scope: 'color',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\bbg-(?:indigo|blue|violet|emerald|teal|amber|rose)-(?:500|600|700)\b[^"']*\btext-(?:gray|slate|zinc|neutral)-(?:400|500)\b[^"']*["']/i,
        message: 'Pure neutral gray text on saturated colored surface looks muddy; tint text to the surface hue [gray-on-color]'
    },
    {
        id: 'low-contrast-pair',
        scope: 'color',
        tier: 'floor',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\b(?:bg-white\b[^"']*\btext-(?:gray|zinc|slate)-(?:200|300)\b|bg-(?:zinc|slate|gray)-950\b[^"']*\btext-(?:gray|zinc|slate)-(?:700|800)\b)[^"']*["']/i,
        message: 'Low-contrast text/surface pair violates WCAG 2.2 AA (>= 4.5:1 body contrast) [low-contrast-pair]'
    },
    {
        id: 'template-theme',
        scope: 'color',
        tier: 'advisory',
        stacks: ['web', 'flutter', 'android'],
        pattern: /Colors\.deepPurple|ColorScheme\.fromSeed\(\s*seedColor:\s*Colors\.deepPurple\b|primarySwatch:\s*Colors\.blue\b/i,
        message: 'Untouched starter template theme color (Colors.deepPurple / Colors.blue default seed) [template-theme]'
    },
    {
        id: 'rn-template-literal-color',
        scope: 'color',
        tier: 'advisory',
        stacks: ['react-native'],
        pattern: /(?:backgroundColor|color|borderColor)\s*:\s*`#[0-9a-fA-F]{3,8}`/i,
        message: 'Hardcoded hex color inside React Native template literal; route through semantic theme tokens [rn-template-literal-color]'
    },

    // =========================================================================
    // 2. LAYOUT, CARDS & VISUAL STRUCTURE (21 rules)
    // =========================================================================
    {
        id: 'unstyled-native-button',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<button(?![^>]*(?:class|className|style)=)/i,
        message: 'Unstyled native button tag detected [unstyled-native-button]',
        fix: '<button class="px-4 py-2 rounded-lg bg-zinc-100 text-zinc-900 font-medium hover:bg-white transition"'
    },
    {
        id: 'elongated-pill-cta',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /rounded-full\s+px-(?:10|12|14|16)/i,
        message: 'Elongated pill CTA button detected (use rounded-lg or rounded-xl with balanced padding) [elongated-pill-cta]',
        fix: 'rounded-xl px-7'
    },
    {
        id: 'border-accent-on-rounded',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\brounded-(?:lg|xl|2xl|3xl)\b[^"']*\bborder-[lrtb]-(?:2|4|8)\b[^"']*["']|class(?:Name)?=["'][^"']*\bborder-[lrtb]-(?:2|4|8)\b[^"']*\brounded-(?:lg|xl|2xl|3xl)\b[^"']*["']/i,
        message: 'Thick side-tab accent border on a rounded card clashes with rounded corners — classic AI tell [border-accent-on-rounded]'
    },
    {
        id: 'side-tab',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web', 'flutter'],
        pattern: /border-left\s*:\s*(?:[3-9]|\d{2})px\s+solid\s+(?:#[0-9a-f]{3,6}|rgb|hsl|var\(--(?:primary|accent))|Border\(\s*left:\s*BorderSide\([^)]*width:\s*[3-9]/i,
        message: 'Decorative thick left/right accent bar (side-tab) on card container is a recurring AI tell [side-tab]'
    },
    {
        id: 'gpt-thin-border-wide-shadow',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\bborder\b[^"']*\bshadow-2xl\b[^"']*["'][\s\S]{1,400}class(?:Name)?=["'][^"']*\bborder\b[^"']*\bshadow-2xl\b[^"']*["']/i,
        message: 'Row of cards each wearing a hairline border plus wide shadow-2xl is a recurring generated-UI signature [gpt-thin-border-wide-shadow]'
    },
    {
        id: 'numbered-section-labels',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web'],
        pattern: />\s*01\s*<\/span>[\s\S]{1,1200}>\s*02\s*<\/span>[\s\S]{1,1200}>\s*03\s*<\/span>/i,
        message: 'Repeated 01 / 02 / 03 index badges on cards/sections are AI editorial scaffolding [numbered-section-labels]'
    },
    {
        id: 'broken-image',
        scope: 'layout',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<img(?![^>]*\b(?:src|:src|v-bind:src|ngSrc)=)[^>]*>|<img[^>]*\bsrc=["'](?:#|about:blank|placeholder\.jpg|placeholder\.png|todo|undefined|null)["'][^>]*>/i,
        message: 'Broken or placeholder <img> tag detected (use real asset or remove tag) [broken-image]'
    },
    {
        id: 'viewport-h-screen-ios-trap',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /\bmin-h-screen\b|\bh-screen\b/i,
        message: 'Viewport Trap: Use min-h-dvh or h-dvh instead of min-h-screen / h-screen to prevent iOS Safari dynamic address-bar jumps [viewport-h-screen-ios-trap]',
        fix: 'min-h-dvh'
    },
    {
        id: 'nested-cards',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['all'],
        pattern: /<(?:div|section|article)[^>]*class(?:Name)?=["'][^"']*\brounded-(?:xl|2xl|3xl)\b[^"']*\bborder\b[^"']*\bshadow-(?:sm|md|lg|xl)\b[^"']*["'][^>]*>[\s\S]{0,220}<(?:div|article)[^>]*class(?:Name)?=["'][^"']*\brounded-(?:xl|2xl)\b[^"']*\bborder\b[^"']*\bshadow-(?:sm|md|lg)\b[^"']*["']|<Card\b[^>]*>[\s\S]{0,180}<Card\b/i,
        message: 'Nested cards inside cards create visual clutter; flatten using spacing, hairlines, or tonal sections [nested-cards]'
    },
    {
        id: 'monotonous-spacing',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:<section[^>]*class(?:Name)?=["'][^"']*\bpy-16\b[^"']*["'][\s\S]{0,900}){4,}/i,
        message: 'Four or more consecutive sections using identical vertical padding (monotonous rhythm) [monotonous-spacing]'
    },
    {
        id: 'cramped-padding',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<(?:section|article|dialog)[^>]*class(?:Name)?=["'][^"']*\b(?:p-1|p-1\.5|p-2)\b[^"']*\bborder\b[^"']*["']/i,
        message: 'Cramped container padding (<=8px) on bordered section/article/dialog hurts legibility [cramped-padding]'
    },
    {
        id: 'edge-flush-cards',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\boverflow-x-auto\b(?![^"']*\b(?:px-|p-|scroll-px-))[^"']*["']/i,
        message: 'Horizontal scroll container without horizontal padding leaves cards flush against viewport edges [edge-flush-cards]'
    },
    {
        id: 'clipped-overflow-container',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\boverflow-hidden\b[^"']*["'][^>]*>[\s\S]{0,180}class(?:Name)?=["'][^"']*\b(?:absolute|fixed)\b[^"']*\b-(?:top|bottom|left|right)-(?:[4-9]|1[0-6])\b/i,
        message: 'Negatively positioned child inside overflow-hidden parent risks visual clipping [clipped-overflow-container]'
    },
    {
        id: 'codex-grid-background',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /linear-gradient\(to\s+right,\s*rgba?\([^)]+\)\s+1px,\s*transparent\s+1px\)\s*,\s*linear-gradient\(to\s+bottom/i,
        message: 'Decorative CSS grid-line background pattern detected — ensure it fits technical/blueprint brief [codex-grid-background]'
    },
    {
        id: 'hard-offset-shadow',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /shadow-\[(?:[4-9]|1\d)px_(?:[4-9]|1\d)px_0(?:px)?_#000/i,
        message: 'Hard neo-brutalist offset shadow detected — verify intentional neo-brutalist direction [hard-offset-shadow]'
    },
    {
        id: 'icon-tile-stack',
        scope: 'layout',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<(?:div|span)[^>]*class(?:Name)?=["'][^"']*\b(?:w-10\s+h-10|w-12\s+h-12|size-10|size-12)\b[^"']*\brounded-(?:lg|xl|2xl)\b[^"']*\bbg-(?:indigo|purple|violet|blue|emerald|pink)-\d+\/(?:10|15|20)\b[^"']*["'][^>]*>[\s\S]{0,160}<(?:svg|i\b)[\s\S]{0,180}<h[2-4]/i,
        message: 'Tinted icon tile stacked above card heading is a signature generated-template reflex [icon-tile-stack]'
    },
    {
        id: 'hero-eyebrow-chip',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<(?:div|span)[^>]*class(?:Name)?=["'][^"']*\binline-flex\b[^"']*\brounded-full\b[^"']*["'][^>]*>[\s\S]{0,140}<\/(?:div|span)>\s*<h1\b/i,
        message: 'Floating pill eyebrow chip directly above Hero <h1> reads as generic SaaS template [hero-eyebrow-chip]'
    },
    {
        id: 'kicker-above-heading',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<(?:p|span|div)[^>]*class(?:Name)?=["'][^"']*\buppercase\b[^"']*\btracking-(?:wider|widest)\b[^"']*["'][^>]*>[^<]{3,40}<\/(?:p|span|div)>\s*<h[1-3]\b/i,
        message: 'Tracked-uppercase kicker stacked above every heading is an AI template default [kicker-above-heading]'
    },
    {
        id: 'buried-raster',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<img[^>]*class(?:Name)?=["'][^"']*\bopacity-(?:10|15|20|25|30)\b[^"']*["']/i,
        message: 'Photograph buried under heavy low opacity (<=30%) wastes visual proof; show real imagery clearly [buried-raster]'
    },
    {
        id: 'organic-clip-path',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /clip-path\s*:\s*polygon\((?:[^,]+,){7,}/i,
        message: 'Complex multi-point polygon clip-path blob looks dated and brittle across viewports [organic-clip-path]'
    },
    {
        id: 'shape-assembled-illustration',
        scope: 'layout',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<svg[^>]*viewBox[^>]*>(?:[\s\S]*?<(?:circle|rect|ellipse|polygon)\b){10,}[\s\S]*?<\/svg>/i,
        message: 'Large primitive-shape-assembled inline SVG illustration detected — replace with real UI/photo or studio vector [shape-assembled-illustration]'
    },

    // =========================================================================
    // 3. TYPOGRAPHY & HIERARCHY (18 rules)
    // =========================================================================
    {
        id: 'ai-slop-fonts',
        scope: 'type',
        tier: 'reflex',
        stacks: ['all'],
        pattern: /\b(Space\s*Grotesk|Syne|Outfit|Sora|Chivo|Unbounded)\b/i,
        message: 'Overused AI-slop display font detected (use Inter, Plus Jakarta Sans, Be Vietnam Pro, Bricolage Grotesque, or IBM Plex Sans) [ai-slop-fonts]',
        fix: 'Plus Jakarta Sans'
    },
    {
        id: 'default-font-stack',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web', 'flutter', 'android'],
        pattern: /font-family\s*:\s*(?:Arial|Helvetica|Times\s+New\s+Roman|Roboto)\s*(?:,\s*(?:sans-serif|serif))?\s*;/i,
        message: 'Unconfigured starter font family (Arial / plain Roboto) without intentional typographic pairing [default-font-stack]'
    },
    {
        id: 'hardcoded-font-var-prefix-trap',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /font-family\s*:\s*['"]?(?!var\()[vV]ar[a-zA-Z0-9\s-]+['"]?\s*[;,}]/,
        message: 'Hardcoded font starting with "var" (e.g., Varela) should be tokenized via CSS custom property var(--font-*) [hardcoded-font-var-prefix-trap]'
    },
    {
        id: 'italic-serif-display',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<h1[^>]*class(?:Name)?=["'][^"']*\bfont-serif\b[^"']*\bitalic\b[^"']*["']|<h1[^>]*class(?:Name)?=["'][^"']*\bitalic\b[^"']*\bfont-serif\b[^"']*["']/i,
        message: 'Oversized italic serif hero H1 has become a default AI-startup trope — set roman or intentional display [italic-serif-display]'
    },
    {
        id: 'justified-text',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /\btext-justify\b(?![^"']*hyphens-auto)/i,
        message: 'Justified text without hyphens-auto creates vertical rivers of whitespace [justified-text]',
        fix: 'text-left'
    },
    {
        id: 'crushed-letter-spacing',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /tracking-\[-0\.0[6-9]em\]|letter-spacing:\s*-0\.0[6-9]em/i,
        message: 'Letter-spacing crushed past legibility (<-0.05em) [crushed-letter-spacing]'
    },
    {
        id: 'wide-body-tracking',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<p[^>]*class(?:Name)?=["'][^"']*\btracking-(?:widest|wider)\b[^"']*["']/i,
        message: 'Wide tracking on body paragraphs disrupts word shapes and slows reading [wide-body-tracking]'
    },
    {
        id: 'skipped-heading',
        scope: 'type',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<h1[\s>](?:(?!<h2[\s>])[\s\S])*?<h3[\s>]/i,
        message: 'Skipped heading level (<h1> followed by <h3> with no <h2> in between) breaks accessibility outline [skipped-heading]'
    },
    {
        id: 'flat-type-hierarchy',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<h1[^>]*class(?:Name)?=["'][^"']*\btext-(?:sm|base)\b[^"']*["']/i,
        message: 'Flat type hierarchy: <h1> rendered at body size (text-sm / text-base) loses visual anchor [flat-type-hierarchy]'
    },
    {
        id: 'oversized-h1',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<h1[^>]*class(?:Name)?=["'][^"']*\btext-\[(?:1[1-9]\d|[2-9]\d{2})px\]\b[^"']*["']/i,
        message: 'Oversized rigid H1 (>=110px without clamp()) risks severe clipping on laptops and mobile [oversized-h1]'
    },
    {
        id: 'tiny-text',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web', 'ios', 'android', 'flutter', 'react-native'],
        pattern: /\btext-\[(?:[1-9]|10)px\]|font-size\s*:\s*(?:[1-9]|10)px\b|fontSize\s*[:=]\s*(?:[1-9]|10)(?:\.sp|\.0)?\b/i,
        message: 'Tiny illegible text (<=10px / 10sp) fails readability floor (minimum 11px micro-label, 14-16px body) [tiny-text]'
    },
    {
        id: 'undersized-ui-text',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<(?:button|input|select|textarea)[^>]*class(?:Name)?=["'][^"']*\btext-\[(?:[89]|1[01])px\]\b[^"']*["']/i,
        message: 'Undersized functional text on interactive control/input (<12px; inputs on mobile need >=16px to prevent iOS zoom) [undersized-ui-text]'
    },
    {
        id: 'all-caps-body',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<p[^>]*class(?:Name)?=["'][^"']*\buppercase\b[^"']*["'][^>]*>[^<]{40,}<\/p>/i,
        message: 'All-caps body paragraph severely reduces reading speed; reserve uppercase for short <=3-word labels [all-caps-body]'
    },
    {
        id: 'tight-leading',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<p[^>]*class(?:Name)?=["'][^"']*\b(?:leading-none|leading-tight|leading-\[1\.[01]\])\b[^"']*["']/i,
        message: 'Tight line-height (<=1.25) on body paragraph crowds descenders; use leading-relaxed (1.5-1.65) [tight-leading]'
    },
    {
        id: 'sea-diacritics-tight-leading',
        scope: 'type',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<(?:p|h1|h2|h3)[^>]*class(?:Name)?=["'][^"']*\bleading-none\b[^"']*["'][^>]*>[^<]*[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđก-๛]/i,
        message: 'Vietnamese/Thai stacked diacritics with leading-none clip accents vertically; use >=1.25 headings / >=1.5 body [sea-diacritics-tight-leading]'
    },
    {
        id: 'tracked-caps-label',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:class(?:Name)?=["'][^"']*\buppercase\b[^"']*\btracking-(?:wider|widest|\[0\.[1-9]\d*em\])\b[^"']*["'][\s\S]{0,600}){4,}/i,
        message: 'Repeated tracked-uppercase eyebrow labels (4+ times) read as AI template reflex [tracked-caps-label]'
    },
    {
        id: 'unbalanced-heading',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<h[12][^>]*>[^<]{75,}<\/h[12]>/i,
        message: 'Long heading (>=75 chars) without text-wrap: balance risks orphan straggler word on last line [unbalanced-heading]'
    },
    {
        id: 'line-length-unbounded',
        scope: 'type',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<p[^>]*class(?:Name)?=["'][^"']*\bmax-w-none\b[^"']*["'][^>]*>[^<]{120,}<\/p>/i,
        message: 'Unbounded long paragraph (max-w-none) exceeds comfortable 45-75ch reading measure [line-length-unbounded]'
    },

    // =========================================================================
    // 4. MOTION, ANIMATION & INTERACTION CRAFT (10 rules)
    // =========================================================================
    {
        id: 'animate-bounce',
        scope: 'motion',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /\banimate-bounce\b/i,
        message: 'Bounce animation = AI motion slop (use exponential ease-out cubic-bezier(0.16, 1, 0.3, 1)) [animate-bounce]',
        fix: 'transition-transform duration-300'
    },
    {
        id: 'bounce-easing',
        scope: 'motion',
        tier: 'reflex',
        stacks: ['web', 'ios', 'android', 'flutter'],
        pattern: /cubic-bezier\(\s*[0-9.]+\s*,\s*1\.[3-9][0-9]*|ease-elastic|ease-bounce|Curves\.bounceOut|Curves\.elasticOut/i,
        message: 'Overshoot/elastic easing feels dated and tacky (use natural deceleration cubic-bezier(0.16, 1, 0.3, 1)) [bounce-easing]'
    },
    {
        id: 'pulsing-dot',
        scope: 'motion',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /rounded-full[^>]*\banimate-(?:pulse|ping)\b|\banimate-(?:pulse|ping)\b[^>]*rounded-full/i,
        message: 'Decorative pulsing status dot simulates fake liveness (use static indicator unless tied to live socket data) [pulsing-dot]'
    },
    {
        id: 'blinking-cursor',
        scope: 'motion',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /animate-(?:blink|caret)|@keyframes\s+(?:blink|cursor-blink|caret)/i,
        message: 'Decorative fake blinking terminal cursor detected — keep only on real live inputs [blinking-cursor]'
    },
    {
        id: 'marquee-slop',
        scope: 'motion',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<marquee\b|animate-marquee|@keyframes\s+marquee\b/i,
        message: 'Auto-scrolling marquee competes for peripheral attention and fails prefers-reduced-motion unless pauseable [marquee-slop]'
    },
    {
        id: 'transition-all',
        scope: 'motion',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /\btransition-all\b|transition\s*:\s*all\b/i,
        message: 'transition-all animates layout properties (width/height/padding) causing jank; transition explicit transform/opacity/colors [transition-all]',
        fix: 'transition-[transform,opacity,background-color]'
    },
    {
        id: 'hover-scale-on-card',
        scope: 'dashboard',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\brounded-(?:xl|2xl|3xl)\b[^"']*\bhover:scale-(?:105|110)\b[^"']*["']/i,
        message: 'Rule P7/F22: hover:scale-105 on cards blurs text during transition; elevate shadow one step (hover:shadow-md) instead [hover-scale-on-card]',
        fix: 'hover:shadow-md'
    },
    {
        id: 'entrance-everywhere',
        scope: 'motion',
        tier: 'advisory',
        stacks: ['web', 'react-native', 'flutter'],
        pattern: /(?:whileInView=|data-aos=|initial=\{\{\s*opacity:\s*0[\s\S]{0,400}){6,}/i,
        message: '6+ stacked entrance animations slow down scanning; reserve motion for 1-2 meaningful focal moments [entrance-everywhere]'
    },
    {
        id: 'missing-reduced-motion',
        scope: 'motion',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /@keyframes\s+[a-zA-Z0-9_-]+[\s\S]{0,400}animation\s*:\s*[^;]*infinite(?![\s\S]*prefers-reduced-motion)/i,
        message: 'Infinite CSS keyframe animation defined without @media (prefers-reduced-motion: reduce) guard [missing-reduced-motion]'
    },
    {
        id: 'infinite-ambient-no-toggle',
        scope: 'motion',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /requestAnimationFrame\s*\([\s\S]{0,600}(?:canvas|THREE|WebGL)(?![\s\S]*(?:prefers-reduced-motion|IntersectionObserver|paused))/i,
        message: 'Continuous requestAnimationFrame ambient scene lacks prefers-reduced-motion or off-screen pause guard [infinite-ambient-no-toggle]'
    },

    // =========================================================================
    // 5. COPYWRITING, CADENCE & TRUTHFULNESS (16 rules)
    // =========================================================================
    {
        id: 'marketing-buzzword',
        scope: 'copy',
        tier: 'reflex',
        stacks: ['all'],
        proseOnly: true,
        pattern: /\b(unleash|revolutionize|supercharge|empowering|next-gen|seamless\s+platform|transformative\s+platform|game-changing|synergize|world-class|cutting-edge|enterprise-grade)\b/i,
        message: 'Generic AI marketing buzzword detected (write specific verbs and concrete outcomes) [marketing-buzzword]'
    },
    {
        id: 'fake-placeholder-brand',
        scope: 'copy',
        tier: 'reflex',
        stacks: ['all'],
        proseOnly: true,
        pattern: /\b(Acme\s+Corp|Acme\s+Inc|Nexus\s+AI|Flowbit|Quantumly|NovaCore|Vanguard\s+Labs)\b|\bAcme\b/i,
        message: 'Fake placeholder brand name detected (use real project name or domain-specific brand) [fake-placeholder-brand]'
    },
    {
        id: 'theater-slop-phrase',
        scope: 'copy',
        tier: 'reflex',
        stacks: ['all'],
        proseOnly: true,
        pattern: /\b(security\s+theater|productivity\s+theater|compliance\s+theater|innovation\s+theater)\b/i,
        message: 'Dismissing something as "X theater" is a recurring AI copy tic [theater-slop-phrase]'
    },
    {
        id: 'aphoristic-cadence',
        scope: 'copy',
        tier: 'reflex',
        stacks: ['all'],
        proseOnly: true,
        pattern: /Not\s+a\s+[a-z]+\.\s+A\s+[a-z]+\.|No\s+fluff\.\s+No\s+bloat\.\s+Just\b/i,
        message: 'Manufactured-contrast aphorism ("Not a X. A Y." / "No fluff. Just Z.") reads as AI cadence [aphoristic-cadence]'
    },
    {
        id: 'scroll-to-explore-filler',
        scope: 'copy',
        tier: 'reflex',
        stacks: ['web'],
        proseOnly: true,
        pattern: />\s*(?:Scroll\s+to\s+explore|Swipe\s+down\s+to\s+discover|Scroll\s+down\s+for\s+more)\s*</i,
        message: 'Filler scroll prompt ("Scroll to explore") is a banned AI cliché; use visual framing to pull the reader down [scroll-to-explore-filler]'
    },
    {
        id: 'oops-error',
        scope: 'copy',
        tier: 'floor',
        stacks: ['all'],
        stripThrows: true,
        pattern: /["'>]\s*(?:Oops!?|Whoops!?|Uh\s*oh!?)\s*(?:Something\s+went\s+wrong|looks\s+like|we\s+hit\s+a\s+snag|an\s+error)/i,
        message: 'Cutesy "Oops! Something went wrong" error copy hides the real cause and recovery action [oops-error]'
    },
    {
        id: 'welcome-back-slop',
        scope: 'copy',
        tier: 'advisory',
        stacks: ['all'],
        proseOnly: true,
        pattern: />\s*Welcome\s+back,\s*(?:John|Jane|Sarah|Alex|Admin|User)!?\s*</i,
        message: 'Generic "Welcome back, John!" greeting wastes prime top-of-screen real estate [welcome-back-slop]'
    },
    {
        id: 'vague-button',
        scope: 'copy',
        tier: 'advisory',
        stacks: ['all'],
        proseOnly: true,
        pattern: /<(?:button|a)\b[^>]*>\s*(?:Click\s+here|Submit|Learn\s+more|Read\s+more|Do\s+it)\s*<\/(?:button|a)>/i,
        message: 'Vague action label ("Click here" / "Submit" / "Learn more"); name the concrete action and outcome [vague-button]'
    },
    {
        id: 'repeated-container-text',
        scope: 'copy',
        tier: 'advisory',
        stacks: ['web'],
        proseOnly: true,
        pattern: /\b(Lorem\s+ipsum|dolor\s+sit\s+amet|consectetur\s+adipiscing)\b/i,
        message: 'Lorem ipsum placeholder text found in interface copy [repeated-container-text]'
    },
    {
        id: 'unverified-claim',
        scope: 'truth',
        tier: 'floor',
        stacks: ['all'],
        proseOnly: true,
        pattern: /\b(?:Trusted\s+by\s+10,?000\+\s+(?:teams|companies|developers)|10x\s+faster\s+than\s+(?:the\s+)?competition|99\.99?%\s+uptime\s+SLA\s+guaranteed)\b/i,
        message: 'Unverified synthetic social-proof / speed claim detected; use real verified figures or explicit [need: metric] placeholder [unverified-claim]'
    },
    {
        id: 'invented-stat',
        scope: 'truth',
        tier: 'floor',
        stacks: ['all'],
        proseOnly: true,
        pattern: />\s*(?:10,?000\+|50,?000\+|1M\+)\s*(?:Happy\s+Users|Active\s+Teams|5-Star\s+Reviews)\s*</i,
        message: 'Synthetic round-number vanity stat detected; never invent metrics or counts [invented-stat]'
    },
    {
        id: 'fabricated-slash-year-label',
        scope: 'truth',
        tier: 'reflex',
        stacks: ['all'],
        proseOnly: true,
        pattern: /\b(?:SYSTEM|METRICS|EDITION|ARCHIVE|PROTOCOL|RELEASE|STATUS)\s*\/\/\s*202[0-9]\b/i,
        message: 'Fabricated "LABEL // YEAR" header (e.g., SYSTEM // 2025) is a signature AI decoration tell [fabricated-slash-year-label]'
    },
    {
        id: 'fabricated-estd-badge',
        scope: 'truth',
        tier: 'reflex',
        stacks: ['all'],
        proseOnly: true,
        pattern: />\s*EST(?:D|ABLISHED)?\.?\s+(?:19|20)\d{2}\s*</i,
        message: 'Invented "ESTD. YYYY" heritage badge in a generated UI is an AI fabrication tell [fabricated-estd-badge]'
    },
    {
        id: 'foreign-avatar-with-vn-name',
        scope: 'truth',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /(?:randomuser\.me\/api\/portraits|i\.pravatar\.cc|xsgames\.co\/randomusers)/i,
        message: 'Generic randomuser/pravatar stock avatar service risks mismatched faces (especially next to Vietnamese names); use real photos or consistent initials [foreign-avatar-with-vn-name]'
    },
    {
        id: 'failed-load-as-empty-copy',
        scope: 'truth',
        tier: 'advisory',
        stacks: ['all'],
        pattern: /catch\s*\([^)]*\)\s*\{[^}]{0,120}(?:No\s+items\s+yet|No\s+orders\s+yet|Empty\s+state)/i,
        message: 'Catching an error and showing "No items yet" hides failed loads as empty states; render an explicit retryable error state [failed-load-as-empty-copy]'
    },
    {
        id: 'loaded-hate-symbol-ornament',
        scope: 'truth',
        tier: 'floor',
        stacks: ['all'],
        pattern: /\b(?:rising-sun-rays|confederate-flag-motif|swastika-ornament)\b/i,
        message: 'Loaded extremist/militarist emblem detected in decorative motif class/asset name [loaded-hate-symbol-ornament]'
    },

    // =========================================================================
    // 6. GENERIC AI SLOP ARTIFACTS (6 rules)
    // =========================================================================
    {
        id: 'toy-box-logo',
        scope: 'slop',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*w-\d+\s+h-\d+\s+rounded-[^"']*bg-gradient-to-[^"']*text-white[^"']*font-black[^"']*["']>\s*[A-Z0-9]{2,3}\s*<\/div>/i,
        message: 'Toy-box initial sticker logo detected (use minimalist SVG vector mark or typographic wordmark) [toy-box-logo]'
    },
    {
        id: 'emoji-in-badge',
        scope: 'slop',
        tier: 'reflex',
        stacks: ['all'],
        pattern: />\s*[🪙🔥⭐🎁🎉🚀💸✨]\s*</i,
        message: 'Raw emoji used as UI icon in element (use subtle monochrome 14-16px SVG vector icon) [emoji-in-badge]'
    },
    {
        id: 'sparkle-icon',
        scope: 'slop',
        tier: 'reflex',
        stacks: ['all'],
        pattern: /<(?:Sparkles|Sparkle|Wand2|WandSparkles)\b|sfSymbol:\s*"sparkles"|Icons\.auto_awesome\b/i,
        message: 'Generic AI sparkle/magic-wand icon cliché detected — use domain-specific iconography [sparkle-icon]'
    },
    {
        id: 'default-lucide-slop',
        scope: 'slop',
        tier: 'advisory',
        stacks: ['web', 'react-native'],
        pattern: /import\s*\{[^}]*\b(?:Sparkles|Rocket|Zap|Flame)\b[^}]*\b(?:Sparkles|Rocket|Zap|Flame)\b[^}]*\}\s*from\s*['"]lucide-react['"]/i,
        message: 'Multiple stock AI-template icon clichés (Sparkles/Rocket/Zap/Flame) imported together from lucide-react [default-lucide-slop]'
    },
    {
        id: 'status-dot-slop',
        scope: 'slop',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:<span[^>]*class(?:Name)?=["'][^"']*\bw-(?:1\.5|2)\s+h-(?:1\.5|2)\s+rounded-full\s+bg-(?:emerald|green|indigo|blue|amber)-\d+\b[^"']*["'][^>]*><\/span>[\s\S]{0,400}){4,}/i,
        message: 'Colored status dot pasted beside 4+ labels creates decorative clutter [status-dot-slop]'
    },
    {
        id: 'glass-everywhere',
        scope: 'slop',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /(?:\bbackdrop-blur(?:-(?:sm|md|lg|xl|2xl|3xl))?\b[\s\S]{0,500}){4,}/i,
        message: 'Excessive backdrop-blur (>=4 occurrences in one view) degrades GPU perf and muddies hierarchy [glass-everywhere]'
    },

    // =========================================================================
    // 7. ACCESSIBILITY & WEB FUNDAMENTALS (8 rules — mostly FLOOR)
    // =========================================================================
    {
        id: 'clickable-div',
        scope: 'a11y',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<(?:div|span)\b(?![^>]*(?:\brole=["'](?:button|link|tab|menuitem|option|switch|checkbox)["']|\brouterLink\b|\[routerLink\]))[^>]*\b(?:onClick|onclick|@click|v-on:click|\(click\))\s*=/i,
        message: 'Clickable <div>/<span> without semantic <button>/<a> or keyboard role breaks keyboard & screen-reader access [clickable-div]'
    },
    {
        id: 'focus-removed',
        scope: 'a11y',
        tier: 'floor',
        stacks: ['web'],
        pattern: /(?:\boutline-none\b(?![^"']*\b(?:focus-visible:ring|focus:ring|focus-visible:outline|ring-2))|outline\s*:\s*(?:none|0)\s*!important)/i,
        message: 'Focus ring removed (outline-none / outline: none !important) without visible :focus-visible replacement [focus-removed]',
        fix: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'
    },
    {
        id: 'img-no-alt',
        scope: 'a11y',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<img\b(?![^>]*\balt\s*=)[^>]*>/i,
        message: '<img> element missing alt attribute (provide descriptive alt or explicit alt="" for decorative images) [img-no-alt]'
    },
    {
        id: 'placeholder-label',
        scope: 'a11y',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<input\b(?![^>]*(?:\btype=["'](?:hidden|submit|button|checkbox|radio|search)["']|\baria-label\b|\baria-labelledby\b|\bid=))[^>]*\bplaceholder=/i,
        message: 'Form <input> relies solely on placeholder with no id/aria-label/visible label (disappears once user types) [placeholder-label]'
    },
    {
        id: 'zoom-disabled',
        scope: 'a11y',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<meta[^>]*name=["']viewport["'][^>]*(?:user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*1(?:\.0)?\b)/i,
        message: 'Viewport meta disables pinch-to-zoom (user-scalable=no / maximum-scale=1) violating WCAG 2.2 AA [zoom-disabled]'
    },
    {
        id: 'missing-inputmode-numeric',
        scope: 'a11y',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<input\b(?![^>]*(?:\binputmode=|\btype=["'](?:number|tel|password|email|search|hidden|checkbox|radio)["']))[^>]*(?:name|id|placeholder)=["'][^"']*(?:amount|price|phone|otp|pin|qty|quantity|so_tien|dien_thoai)[^"']*["']/i,
        message: 'Numeric/phone/OTP input missing inputmode="numeric"/"decimal" or type="tel" (forces alpha keyboard on mobile — J13) [missing-inputmode-numeric]'
    },
    {
        id: 'content-hidden-at-rest',
        scope: 'a11y',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<h1[^>]*class(?:Name)?=["'][^"']*\bopacity-0\b(?![^"']*\b(?:data-enter|data-sc-))[^"']*["']/i,
        message: 'Primary Hero <h1> rendered with opacity-0 at rest risks blank LCP / invisible screen if JS fails [content-hidden-at-rest]'
    },
    {
        id: 'login-form-missing-autocomplete',
        scope: 'a11y',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<input\b[^>]*type=["']password["'](?![^>]*autocomplete=)/i,
        message: 'WCAG 2.2 (3.3.8 Accessible Auth): password input missing autocomplete="current-password" or "new-password" [login-form-missing-autocomplete]'
    },

    // =========================================================================
    // 8. NATIVE MOBILE & CROSS-PLATFORM CRAFT (10 rules — iOS / Android / Flutter / RN)
    // =========================================================================
    {
        id: 'unvirtualized-list',
        scope: 'native',
        tier: 'floor',
        stacks: ['ios', 'android', 'flutter', 'react-native'],
        pattern: /(?:ScrollView\s*\{[\s\S]{0,120}ForEach\s*\(|<ScrollView\b[^>]*>[\s\S]{0,220}\.map\s*\(|SingleChildScrollView\s*\([\s\S]{0,160}Column\s*\([\s\S]{0,120}\.map\(|Column\s*\([^)]*verticalScroll[^)]*\)\s*\{[\s\S]{0,160}\.forEach\s*\{)/i,
        message: 'Unvirtualized scrollable list (.map/ForEach inside ScrollView/Column) causes jank & OOM; use FlatList, LazyVStack, LazyColumn, or ListView.builder [unvirtualized-list]'
    },
    {
        id: 'fixed-text-size',
        scope: 'native',
        tier: 'floor',
        stacks: ['ios', 'android', 'flutter', 'react-native'],
        pattern: /(?:allowFontScaling\s*=\s*\{?\s*false\s*\}?|textScaleFactor\s*:\s*1(?:\.0)?\b|TextScaler\.noScaling|\.dynamicTypeSize\(\.\.\.DynamicTypeSize\.large\)|fontSize\s*=\s*\d+\.dp\b)/i,
        message: 'Text scaling / Dynamic Type disabled (allowFontScaling=false, TextScaler.noScaling, or .dp instead of .sp on Android) [fixed-text-size]'
    },
    {
        id: 'back-gesture-broken',
        scope: 'native',
        tier: 'floor',
        stacks: ['ios', 'android', 'react-native'],
        pattern: /(?:\.navigationBarBackButtonHidden\(\s*true\s*\)|gestureEnabled\s*:\s*false|BackHandler\.addEventListener[\s\S]{0,80}return\s+true\s*;?\s*\})/i,
        message: 'Native back swipe gesture disabled (navigationBarBackButtonHidden / gestureEnabled: false) breaks platform navigation [back-gesture-broken]'
    },
    {
        id: 'drawer-nav-mobile',
        scope: 'native',
        tier: 'reflex',
        stacks: ['ios', 'android', 'flutter', 'react-native'],
        pattern: /(?:createDrawerNavigator|ModalNavigationDrawer|Scaffold\s*\([^)]*drawer\s*:)/i,
        message: 'Hamburger drawer navigation used on mobile app where 3-5 bottom tabs belong (website-in-a-phone smell) [drawer-nav-mobile]'
    },
    {
        id: 'hover-only-touch',
        scope: 'native',
        tier: 'reflex',
        stacks: ['web', 'react-native', 'flutter'],
        pattern: /class(?:Name)?=["'][^"']*\bopacity-0\b[^"']*\bgroup-hover:opacity-100\b(?![^"']*\b(?:focus-within:opacity-100|sm:opacity-0))[^"']*["']/i,
        message: 'Action hidden behind hover-only opacity-0 group-hover:opacity-100 is unreachable on touch/mobile screens [hover-only-touch]'
    },
    {
        id: 'keyboard-cover-risk',
        scope: 'native',
        tier: 'reflex',
        stacks: ['react-native', 'android', 'flutter'],
        pattern: /resizeToAvoidBottomInset\s*:\s*false|android:windowSoftInputMode=["']adjustNothing["']/i,
        message: 'Keyboard avoidance disabled (resizeToAvoidBottomInset: false / adjustNothing) lets the soft keyboard cover form inputs [keyboard-cover-risk]'
    },
    {
        id: 'safe-area-off',
        scope: 'native',
        tier: 'floor',
        stacks: ['ios', 'android', 'flutter', 'react-native'],
        pattern: /\.ignoresSafeArea\(\s*\)(?![\s\S]{0,40}background)|SafeArea\s*\([^)]*(?:top:\s*false,\s*bottom:\s*false)/i,
        message: 'Content ignores Safe Area insets (notch/Dynamic Island/home indicator overlap risk) [safe-area-off]'
    },
    {
        id: 'webview-in-phone-footer',
        scope: 'native',
        tier: 'reflex',
        stacks: ['ios', 'android', 'flutter', 'react-native'],
        pattern: /(?:Text\(["']©\s*202\d\s+[^"']+All\s+rights\s+reserved["']\)|Text\(["']Subscribe\s+to\s+our\s+newsletter["']\))/i,
        message: 'Website marketing footer / newsletter signup inside native mobile screen (website-in-a-phone tell) [webview-in-phone-footer]'
    },
    {
        id: 'mobile-small-touch-target',
        scope: 'mobile',
        tier: 'reflex',
        stacks: ['web', 'react-native', 'ios', 'android', 'flutter'],
        pattern: /<(?:button|a)\b[^>]*class(?:Name)?=["'][^"']*\b(?:w-6\s+h-6|w-7\s+h-7|size-6|size-7)\b(?![^"']*\bp-[234])[^"']*["']/i,
        message: 'Touch target smaller than 44x44px (w-6/w-7 icon button without expanded hit padding — Law J4) [mobile-small-touch-target]'
    },
    {
        id: 'android-compose-dp-font',
        scope: 'native',
        tier: 'floor',
        stacks: ['android'],
        pattern: /Text\s*\([\s\S]{0,160}fontSize\s*=\s*\d+\.dp\b/i,
        message: 'Jetpack Compose Text uses .dp instead of .sp for fontSize, breaking user font-size accessibility settings [android-compose-dp-font]'
    },

    // =========================================================================
    // 9. APP & DASHBOARD ARCHITECTURAL GATES (7 rules)
    // =========================================================================
    {
        id: 'solid-red-destructive-button',
        scope: 'dashboard',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<button[^>]*class(?:Name)?=["'][^"']*\bbg-(?:rose|red)-(?:500|600|700)\b[^"']*\btext-white\b[^"']*["']/i,
        message: 'Locked Rule #2 (I4): Destructive buttons must use subtle rose fill (bg-rose-500/10 text-rose-700), never solid bg-rose-500/600 text-white [solid-red-destructive-button]',
        fix: 'bg-rose-500/10 text-rose-700 hover:bg-rose-500/15'
    },
    {
        id: 'scrollbar-width-none-on-vertical',
        scope: 'dashboard',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /overflow-y-(?:auto|scroll)[^"']*\bscrollbar-none\b/i,
        message: 'Locked Rule #13 (I18): Never hide vertical scrollbars with scrollbar-width:none (causes horizontal layout jump); use 4px transparent-thumb autohide [scrollbar-width-none-on-vertical]'
    },
    {
        id: 'tight-stacked-nav-gap',
        scope: 'dashboard',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<(?:nav|aside)[^>]*class(?:Name)?=["'][^"']*\b(?:gap-0\.5|space-y-0\.5)\b[^"']*["']/i,
        message: 'Locked Rule #19: Stacked interactive nav/sidebar items require at least 4px gap (gap-1), never gap-0.5 or space-y-0.5 [tight-stacked-nav-gap]',
        fix: 'gap-1'
    },
    {
        id: 'hardcoded-white-on-primary-token',
        scope: 'dashboard',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /\bbg-primary\s+text-white\b/i,
        message: 'Brand Token Rule: Use bg-primary text-primary-foreground instead of bg-primary text-white so dark-mode inverted primary remains legible [hardcoded-white-on-primary-token]',
        fix: 'bg-primary text-primary-foreground'
    },
    {
        id: 'tailwind-v4-self-referential-token',
        scope: 'dashboard',
        tier: 'floor',
        stacks: ['web'],
        pattern: /--color-([a-z0-9-]+):\s*var\(--color-\1\)/i,
        message: 'Tailwind v4 Trap (W2): Self-referential @theme token (--color-x: var(--color-x)) creates a circular CSS variable; map to var(--x) instead [tailwind-v4-self-referential-token]'
    },
    {
        id: 'rainbow-kpi-metric-cards',
        scope: 'dashboard',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /bg-blue-500\/10[\s\S]{0,400}bg-emerald-500\/10[\s\S]{0,400}bg-amber-500\/10[\s\S]{0,400}bg-purple-500\/10/i,
        message: 'Four separate rainbow KPI cards detected; unify top metrics into one calm divide-x strip in neutral foreground [rainbow-kpi-metric-cards]'
    },
    {
        id: 'missing-tabular-nums-kpi',
        scope: 'dashboard',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<td[^>]*class(?:Name)?=["'][^"']*\btext-right\b(?![^"']*\b(?:tabular-nums|font-mono|mono))[^"']*["'][^>]*>\s*(?:\$|€|£|₫)?\d[\d,.]+/i,
        message: 'Right-aligned numeric table cell missing tabular-nums causes jittery column alignment [missing-tabular-nums-kpi]'
    },

    // =========================================================================
    // 10. 2-LAYER MATERIAL DISCIPLINE (3 rules)
    // =========================================================================
    {
        id: 'liquid-glass-on-content-card',
        scope: 'material',
        tier: 'floor',
        stacks: ['web'],
        pattern: /<(?:article|section|table|tr|td|li|main)[^>]*class(?:Name)?=["'][^"']*\bbackdrop-blur(?:-(?:sm|md|lg|xl|2xl|3xl))?\b[^"']*["']/i,
        message: '2-Layer Material Rule (M1): Translucent glass (backdrop-blur) belongs strictly on Functional Layer chrome (header, nav, toolbar, sheet, modal), never on Content Layer elements [liquid-glass-on-content-card]'
    },
    {
        id: 'glass-on-glass-stack',
        scope: 'material',
        tier: 'reflex',
        stacks: ['web'],
        pattern: /<(?:header|nav|dialog)[^>]*class(?:Name)?=["'][^"']*\bbackdrop-blur[^"']*["'][^>]*>[\s\S]{0,260}<(?:div|nav|aside)[^>]*class(?:Name)?=["'][^"']*\bbackdrop-blur[^"']*["']/i,
        message: '2-Layer Material Rule (M2): Stacked glass-on-glass degrades legibility and GPU compositing [glass-on-glass-stack]'
    },
    {
        id: 'missing-reduced-transparency-fallback',
        scope: 'material',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /backdrop-filter\s*:\s*blur\((?!0)(?![\s\S]*prefers-reduced-transparency)/i,
        message: '2-Layer Material Rule (M3): backdrop-filter blur declared without @media (prefers-reduced-transparency: reduce) opaque fallback [missing-reduced-transparency-fallback]'
    },

    // =========================================================================
    // 11. LANDING & TASTE CRAFT GATES (8 rules)
    // =========================================================================
    {
        id: 'image-caption-clutter',
        scope: 'landing',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<figure[^>]*>[\s\S]{0,300}<img[\s\S]{0,120}<figcaption[^>]*>[^<]{90,}<\/figcaption>/i,
        message: 'Verbose paragraph caption (>90 chars) under marketing visual clutters frame (House Rule #1) [image-caption-clutter]'
    },
    {
        id: 'shader-on-local-place',
        scope: 'landing',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<meta[^>]*name=["']site-kind["'][^>]*content=["']other["'][\s\S]{0,4000}(?:THREE\.ShaderMaterial|WebGLRenderer|gl_FragColor)/i,
        message: 'House Rule #8: Shaders/WebGL scenes belong on tech/software/gaming sites, not local cafes, clinics, or physical shops [shader-on-local-place]'
    },
    {
        id: 'timed-carousel-autoplay',
        scope: 'landing',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /autoplay\s*:\s*\{[^}]*delay\s*:\s*[1-4]\d{3}|setInterval\s*\([^,]+(?:nextSlide|carousel|setActiveTab)/i,
        message: 'Auto-advancing carousel/timed tabs pull content away mid-read (House Rule #5) [timed-carousel-autoplay]'
    },
    {
        id: 'real-vat-or-fake-phone-leak',
        scope: 'landing',
        tier: 'advisory',
        stacks: ['web'],
        proseOnly: true,
        pattern: /\b(?:555-01\d{2}|VAT\s*#?\s*[A-Z]{2}\d{8,12})\b/i,
        message: 'House Rule #9: Avoid synthetic VAT register numbers or fake phone strings in demo/placeholder copy [real-vat-or-fake-phone-leak]'
    },
    {
        id: 'landing-lead-fabricated-testimonial',
        scope: 'landing',
        tier: 'advisory',
        stacks: ['web'],
        proseOnly: true,
        pattern: /["“][^"”]{10,120}["”]\s*[-—]\s*(?:John\s+Doe|Jane\s+Smith|Sarah\s+M\.|Nguyen\s+Van\s+A)\b/i,
        message: 'Fabricated placeholder testimonial name detected (B46: mark [need: real customer quote] instead of inventing testimonials) [landing-lead-fabricated-testimonial]'
    },
    {
        id: 'dark-mode-pitch-black-unintended',
        scope: 'landing',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /class(?:Name)?=["'][^"']*\bbg-\[#000000\]\b[^"']*\btext-\[#ffffff\]\b(?![^"']*\bamoled)/i,
        message: 'Harsh #000000 + #ffffff pure contrast without AMOLED mode; prefer obsidian (#08090a/#09090b) + #fafafa [dark-mode-pitch-black-unintended]'
    },
    {
        id: 'heading-rhythm-crowded',
        scope: 'landing',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /<\/p>\s*<h2[^>]*class(?:Name)?=["'][^"']*\b(?:mt-0|mt-1|my-0)\b[^"']*["']/i,
        message: 'Section <h2> crowded directly against previous paragraph (mt-0/mt-1) breaks vertical reading rhythm [heading-rhythm-crowded]'
    },
    {
        id: 'design-system-inline-hex-overload',
        scope: 'design-system',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:bg-\[#[0-9a-fA-F]{6}\][\s\S]{0,200}){5,}/i,
        message: '5+ ad-hoc arbitrary hex classes (bg-[#...]) bypassing DESIGN.md semantic tokens [design-system-inline-hex-overload]'
    },

    // =========================================================================
    // 12. DESIGN-SYSTEM TOKEN DRIFT & RENDER HYGIENE (5 rules)
    // =========================================================================
    {
        id: 'design-system-font-drift',
        scope: 'design-system',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:font-\[['"][^'"]+['"]\][\s\S]{0,300}){4,}/i,
        message: '4+ arbitrary inline font declarations drift outside DESIGN.md font tokens [design-system-font-drift]'
    },
    {
        id: 'design-system-radius-drift',
        scope: 'design-system',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:rounded-\[\d+px\][\s\S]{0,250}){4,}/i,
        message: '4+ arbitrary pixel border-radius values drift outside DESIGN.md radius scale [design-system-radius-drift]'
    },
    {
        id: 'design-system-font-size-drift',
        scope: 'design-system',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:text-\[\d+px\][\s\S]{0,250}){5,}/i,
        message: '5+ arbitrary pixel text sizes drift outside DESIGN.md typographic scale [design-system-font-size-drift]'
    },
    {
        id: 'design-system-color-drift',
        scope: 'design-system',
        tier: 'advisory',
        stacks: ['web'],
        pattern: /(?:text-\[#[0-9a-fA-F]{6}\][\s\S]{0,200}){5,}/i,
        message: '5+ arbitrary hex text colors drift outside DESIGN.md semantic palette [design-system-color-drift]'
    },
    {
        id: 'inline-script-error-swallow',
        scope: 'design-system',
        tier: 'advisory',
        stacks: ['all'],
        pattern: /catch\s*\([^)]*\)\s*\{\s*\}/,
        message: 'Empty catch {} block silently swallows UI errors instead of surfacing actionable state [inline-script-error-swallow]'
    }
];

export const REQUIRED_PATTERNS = [
    { pattern: /(bg-zinc-950|bg-slate-950|#08090a|#09090b|#050505|#05060f|#000000|#f4f4f6|#f4f4ef|bg-surface|bg-background|bg-white|#ffffff|#fbfbfd|#fafafa|#f8fbfd|#f4f6f5|#f7f5f0)/i, message: 'Foundation background color token missing' },
    { pattern: /(font-|tracking-tight|inter|be vietnam|ibm plex|geist|oswald|bricolage|plus jakarta|sans-serif|serif|--app-font|system-ui)/i, message: 'Modern typography scale declaration missing' }
];

/**
 * List all available deterministic detector rules (105+ rules)
 */
export function listLintRules(scope = null, options = {}) {
    const includeAdvisory = options.includeAdvisory !== false;
    const stack = options.stack || null;

    let rules = BANNED_PATTERNS.map(r => ({
        id: r.id,
        scope: r.scope || 'slop',
        tier: r.tier || 'reflex',
        stacks: r.stacks || ['web'],
        message: r.message,
        fixable: Boolean(r.fix)
    }));

    if (scope && scope !== 'all') {
        rules = rules.filter(r => r.scope === scope);
    }
    if (!includeAdvisory) {
        rules = rules.filter(r => r.tier !== 'advisory');
    }
    if (stack && stack !== 'all') {
        rules = rules.filter(r => r.stacks.includes('all') || r.stacks.includes(stack));
    }
    return rules;
}

/**
 * Auto-discover and load local .viberc.json, vibe.config.json, or .vibe-design/config.json if present
 */
export function loadLocalConfig(customPath = null) {
    const candidates = customPath ? [customPath] : [
        path.resolve(process.cwd(), '.viberc.json'),
        path.resolve(process.cwd(), '.viberc'),
        path.resolve(process.cwd(), 'vibe.config.json'),
        path.resolve(process.cwd(), '.vibe-design/config.json')
    ];

    for (const file of candidates) {
        if (fs.existsSync(file)) {
            try {
                const raw = fs.readFileSync(file, 'utf-8');
                return JSON.parse(raw);
            } catch {
                // Ignore parse errors, fallback to default
            }
        }
    }
    return null;
}

/**
 * Load structured waivers from .vibe-design/waivers.json (or explicit array)
 */
export function loadWaivers(baseDir = process.cwd(), explicitWaivers = null) {
    if (Array.isArray(explicitWaivers)) return explicitWaivers;
    const candidate = path.resolve(baseDir, '.vibe-design/waivers.json');
    if (fs.existsSync(candidate)) {
        try {
            const parsed = JSON.parse(fs.readFileSync(candidate, 'utf-8'));
            if (Array.isArray(parsed)) return parsed;
        } catch {
            // ignore malformed JSON
        }
    }
    return [];
}

/**
 * Parse inline ignore comments with author-supplied justification reason (>= 12 chars),
 * preserving directive scope (`file` | `line` | `next-line`) and exact 1-based line number:
 *   <!-- vibe-disable rule1, rule2 : Reason explaining why this exception holds -->
 *   /* vibe-disable-line rule1 -- Reason explaining why this exception holds *\/
 *   // vibe-disable-next-line rule1 | Reason explaining why this exception holds
 */
function extractInlineIgnores(content) {
    const ignored = new Map();
    const lines = String(content || '').split('\n');
    const regex = /vibe-disable(-line|-next-line)?\s+([^\n]*?)(?:-->|\*\/|$)/gi;
    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
        const lineText = lines[lineIdx];
        regex.lastIndex = 0;
        let match;
        while ((match = regex.exec(lineText)) !== null) {
            const modifier = (match[1] || '').toLowerCase();
            const scopeType = modifier === '-line' ? 'line' : (modifier === '-next-line' ? 'next-line' : 'file');
            const body = (match[2] || '').trim();
            if (!body) continue;
            const sepIdx = body.search(/\s*(?::|--|\|)\s*/);
            const rulePart = sepIdx === -1 ? body : body.slice(0, sepIdx);
            const reason = sepIdx === -1 ? '' : body.slice(sepIdx).replace(/^\s*(?::|--|\|)\s*/, '').trim();
            const tokens = rulePart.split(/[,\s]+/).map(s => s.trim().toLowerCase()).filter(Boolean);
            for (const t of tokens) {
                if (!ignored.has(t)) ignored.set(t, []);
                ignored.get(t).push({ reason, line: lineIdx + 1, scopeType });
            }
        }
    }
    return ignored;
}

function getMatchLines(pattern, text) {
    const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
    const re = new RegExp(pattern.source, flags);
    const lines = [];
    let m;
    while ((m = re.exec(text)) !== null) {
        let lineNo = 1;
        for (let i = 0; i < m.index; i++) {
            if (text.charCodeAt(i) === 10) lineNo++;
        }
        lines.push(lineNo);
        if (m[0].length === 0) re.lastIndex++;
    }
    return lines;
}

function entryCoversLine(entry, targetLine) {
    if (entry.scopeType === 'file') return true;
    if (entry.scopeType === 'line') return entry.line === targetLine;
    if (entry.scopeType === 'next-line') return entry.line + 1 === targetLine;
    return false;
}

/**
 * Check raw HTML/JSX/CSS/Native content or file for AI-slop & architectural anti-patterns
 * @param {string} filePathOrContent File path or raw source string
 * @param {Object} options Optional config / scope / stack / waivers / includeAdvisory / strictAdvisory / banned_patterns
 */
export function checkFile(filePathOrContent, options = {}) {
    let content = '';
    let filePath = filePathOrContent;

    if (typeof filePathOrContent === 'string' && fs.existsSync(filePathOrContent) && fs.statSync(filePathOrContent).isFile()) {
        try {
            content = fs.readFileSync(filePathOrContent, 'utf-8');
        } catch (err) {
            return {
                file: filePathOrContent,
                success: false,
                passed: false,
                errors: [`File read error: ${err.message}`],
                warnings: []
            };
        }
    } else {
        content = filePathOrContent || '';
        filePath = '<raw_content>';
    }

    const localConfig = loadLocalConfig(options.configPath);
    const activeOptions = { ...localConfig, ...options };
    const scope = activeOptions.scope || 'all';
    const stack = activeOptions.stack || null;
    const includeAdvisory = activeOptions.includeAdvisory !== false;
    const strictAdvisory = Boolean(activeOptions.strictAdvisory);
    const inlineIgnores = extractInlineIgnores(content);

    const baseDir = filePath !== '<raw_content>' ? path.dirname(path.resolve(filePath)) : process.cwd();
    const waivers = loadWaivers(activeOptions.projectRoot || baseDir, activeOptions.waivers);
    const waiverMap = new Map();
    for (const w of waivers) {
        const ruleId = String(w.rule || w.check || '').toLowerCase().trim();
        if (!ruleId) continue;
        waiverMap.set(ruleId, w);
    }

    const wildcardEntries = activeOptions.allowWildcardIgnore !== false ? (inlineIgnores.get('*') || []) : [];
    const wildcardIgnore = wildcardEntries.length > 0;
    const validWildcardEntries = wildcardEntries.filter(e => typeof e.reason === 'string' && e.reason.trim().length >= 12);

    const errors = [];
    const warnings = [];
    const findings = [];
    const waived = [];
    const rejectedWaivers = [];

    let activeBanned = [...BANNED_PATTERNS];
    if (scope && scope !== 'all') {
        activeBanned = activeBanned.filter(r => r.scope === scope);
    }
    if (stack && stack !== 'all') {
        activeBanned = activeBanned.filter(r => !r.stacks || r.stacks.includes('all') || r.stacks.includes(stack));
    }

    if (activeOptions.banned_patterns && Array.isArray(activeOptions.banned_patterns)) {
        activeOptions.banned_patterns.forEach((item, idx) => {
            if (typeof item === 'string') {
                activeBanned.push({ id: `custom-${idx}`, scope: 'custom', tier: 'reflex', stacks: ['all'], pattern: new RegExp(item, 'i'), message: `Custom rule violation: ${item}` });
            } else if (item.pattern) {
                activeBanned.push({ id: item.id || `custom-${idx}`, scope: item.scope || 'custom', tier: item.tier || 'reflex', stacks: item.stacks || ['all'], pattern: new RegExp(item.pattern, 'i'), message: item.message || 'Custom violation' });
            }
        });
    }

    // Precompute cleaned variants once for zero-noise comment, prose & error-constructor checks
    const proseContent = stripCodeNoiseForProse(content);
    const throwStrippedContent = stripErrorThrowAndLogNoise(content);

    for (const rule of activeBanned) {
        const tier = rule.tier || 'reflex';
        if (tier === 'advisory' && !includeAdvisory) continue;

        const targetText = rule.proseOnly ? proseContent : throwStrippedContent;

        const matchLines = getMatchLines(rule.pattern, targetText);
        if (matchLines.length === 0) continue;

        const idLower = (rule.id || '').toLowerCase();
        const explicitInlineEntries = rule.id ? (inlineIgnores.get(idLower) || []) : [];
        const combinedInline = [...explicitInlineEntries, ...wildcardEntries];
        const recordWaiver = waiverMap.get(idLower);

        // Determine which inline entries actually apply to the matched line(s)
        const appliedEntries = [];
        let uncoveredMatchExists = false;
        let sawShortInlineOnCoveredLine = false;
        let sawFloorAttempt = false;

        for (const mLine of matchLines) {
            const covering = combinedInline.filter(e => entryCoversLine(e, mLine));
            if (covering.length === 0) {
                uncoveredMatchExists = true;
            } else {
                if (tier === 'floor') {
                    sawFloorAttempt = true;
                } else {
                    const validCovering = covering.filter(e => typeof e.reason === 'string' && e.reason.trim().length >= 12);
                    if (validCovering.length === 0) {
                        sawShortInlineOnCoveredLine = true;
                        uncoveredMatchExists = true;
                    } else {
                        for (const vc of validCovering) appliedEntries.push(vc);
                    }
                }
            }
        }

        if (tier === 'floor') {
            if (recordWaiver || sawFloorAttempt) {
                rejectedWaivers.push({
                    rule: rule.id,
                    tier: 'floor',
                    code: 'E-v4-comprehensive-upgrade-002',
                    reason: !recordWaiver && wildcardIgnore && explicitInlineEntries.length === 0
                        ? 'Floor rules cannot be bypassed by wildcard vibe-disable *; fix the underlying accessibility, truthfulness, material, or safety defect.'
                        : 'Floor rules are non-waivable; fix the underlying accessibility, truthfulness, material, or safety defect.'
                });
            }
        } else {
            let projectCovered = false;
            if (recordWaiver) {
                const candidateReason = typeof recordWaiver.reason === 'string' ? recordWaiver.reason.trim() : '';
                if (candidateReason.length < 12) {
                    rejectedWaivers.push({
                        rule: rule.id,
                        tier,
                        code: 'E-v4-comprehensive-upgrade-002',
                        reason: 'Waiver rejected: justification reason must be a string of at least 12 characters describing why this exception holds.'
                    });
                } else {
                    waived.push({
                        id: rule.id,
                        scope: rule.scope,
                        tier,
                        source: 'project',
                        reason: candidateReason
                    });
                    projectCovered = true;
                }
            }
            if (sawShortInlineOnCoveredLine) {
                rejectedWaivers.push({
                    rule: rule.id,
                    tier,
                    code: 'E-v4-comprehensive-upgrade-002',
                    reason: 'Waiver rejected: justification reason must be a string of at least 12 characters describing why this exception holds.'
                });
            }
            if (appliedEntries.length > 0) {
                const seenApplied = new Set();
                for (const entry of appliedEntries) {
                    const key = `${entry.line}::${entry.reason}`;
                    if (seenApplied.has(key)) continue;
                    seenApplied.add(key);
                    waived.push({
                        id: rule.id,
                        scope: rule.scope,
                        tier,
                        source: 'inline',
                        line: entry.line,
                        reason: entry.reason.trim()
                    });
                }
            }
            if (projectCovered || (!uncoveredMatchExists && appliedEntries.length > 0)) {
                continue;
            }
        }

        findings.push({
            id: rule.id,
            scope: rule.scope || 'slop',
            tier,
            message: rule.message,
            fixable: Boolean(rule.fix)
        });

        if (tier === 'advisory' && !strictAdvisory) {
            warnings.push(`⚠️ ADVISORY [${rule.id}]: ${rule.message}`);
        } else {
            errors.push(`❌ FAIL [${tier.toUpperCase()}]: ${rule.message}`);
        }
    }

    // Editorial em-dash saturation check (file-level metric; only file-scoped directives or project waivers apply)
    if (scope === 'all' || scope === 'copy') {
        const emDashCount = countProseEmDashes(content);
        if (emDashCount >= 12) {
            const emDashWaiver = waiverMap.get('em-dash-overuse');
            const emDashWaiverReason = typeof emDashWaiver?.reason === 'string' ? emDashWaiver.reason.trim() : '';
            const fileScopedInline = [
                ...(inlineIgnores.get('em-dash-overuse') || []),
                ...wildcardEntries
            ].filter(e => e.scopeType === 'file');
            const validFileInline = fileScopedInline.filter(e => typeof e.reason === 'string' && e.reason.trim().length >= 12);

            let emDashWaived = false;
            if (emDashWaiver && emDashWaiverReason.length >= 12) {
                waived.push({ id: 'em-dash-overuse', scope: 'copy', tier: 'advisory', source: 'project', reason: emDashWaiverReason });
                emDashWaived = true;
            }
            if (validFileInline.length > 0) {
                const seenEm = new Set();
                for (const entry of validFileInline) {
                    const key = `${entry.line}::${entry.reason}`;
                    if (seenEm.has(key)) continue;
                    seenEm.add(key);
                    waived.push({ id: 'em-dash-overuse', scope: 'copy', tier: 'advisory', source: 'inline', line: entry.line, reason: entry.reason.trim() });
                }
                emDashWaived = true;
            }
            if (!emDashWaived) {
                warnings.push(`⚠️ WARN: High em-dash saturation (${emDashCount} prose instances) — common AI copywriting tell [em-dash-overuse]`);
            }
        }
    }

    if (waived.length > 5) {
        warnings.push(`⚠️ WARN [too-many-waivers]: ${waived.length} active waivers (>5). Document intentional style choices in DESIGN.md or fix the underlying defects.`);
    }

    if (!stack || stack === 'web' || stack === 'all') {
        for (const { pattern, message } of REQUIRED_PATTERNS) {
            if (!pattern.test(content)) {
                warnings.push(`⚠️ WARN: ${message}`);
            }
        }
    }

    const passed = errors.length === 0;
    return {
        file: filePath,
        scope,
        stack: stack || 'web',
        success: true,
        passed,
        errors,
        warnings,
        findings,
        waived,
        rejectedWaivers,
        violation_count: errors.length
    };
}

/**
 * Auto-fixer: deterministically remediates safe AI-slop patterns into production-grade tokens
 * @param {string} content Raw HTML/JSX/CSS content string
 */
export function fixContent(content) {
    let fixed = content;
    let fixCount = 0;

    // 1. Replace weak gray-800 with deep obsidian/zinc-950
    if (/\bbg-(gray|zinc|slate)-800\b/i.test(fixed)) {
        fixed = fixed.replace(/\bbg-(gray|zinc|slate)-800\b/gi, 'bg-zinc-950');
        fixCount++;
    }

    // 2. Replace generic purple-to-blue gradients
    if (/from-purple-\d+\s+to-blue-\d+/i.test(fixed)) {
        fixed = fixed.replace(/from-purple-\d+\s+to-blue-\d+/gi, 'from-zinc-900 to-black');
        fixCount++;
    }

    // 3. Replace pink-to-orange gradients
    if (/from-pink-\d+\s+to-orange-\d+/i.test(fixed)) {
        fixed = fixed.replace(/from-pink-\d+\s+to-orange-\d+/gi, 'from-zinc-900 to-zinc-950');
        fixCount++;
    }

    // 4. Replace unstyled button tags
    if (/<button(?![^>]*(?:class|className)=)/i.test(fixed)) {
        fixed = fixed.replace(/<button(?![^>]*(?:class|className)=)([^>]*)>/gi, '<button class="px-5 py-2.5 rounded-lg bg-white text-zinc-900 font-semibold hover:bg-zinc-200 transition shadow-sm"$1>');
        fixCount++;
    }

    // 5. Replace animate-bounce with smooth transition
    if (/\banimate-bounce\b/i.test(fixed)) {
        fixed = fixed.replace(/\banimate-bounce\b/gi, 'transition-transform duration-300');
        fixCount++;
    }

    // 6. Replace decorative animate-pulse on dots
    if (/\banimate-pulse\b/i.test(fixed)) {
        fixed = fixed.replace(/\banimate-pulse\b/gi, 'opacity-90');
        fixCount++;
    }

    // 7. Replace elongated pill CTA padding
    if (/rounded-full\s+px-(?:10|12|14|16)/i.test(fixed)) {
        fixed = fixed.replace(/rounded-full\s+px-(?:10|12|14|16)/gi, 'rounded-xl px-7');
        fixCount++;
    }

    // 8. Replace banned AI-slop fonts with Plus Jakarta Sans
    if (/\b(Space\s*Grotesk|Syne|Outfit|Sora|Chivo|Unbounded)\b/i.test(fixed)) {
        fixed = fixed.replace(/\b(Space\s*Grotesk|Syne|Outfit|Sora|Chivo|Unbounded)\b/gi, 'Plus Jakarta Sans');
        fixCount++;
    }

    // 9. Fix text-justify without hyphens
    if (/\btext-justify\b(?![^"']*hyphens-auto)/i.test(fixed)) {
        fixed = fixed.replace(/\btext-justify\b/gi, 'text-left');
        fixCount++;
    }

    // 10. Fix bg-primary text-white -> bg-primary text-primary-foreground
    if (/\bbg-primary\s+text-white\b/i.test(fixed)) {
        fixed = fixed.replace(/\bbg-primary\s+text-white\b/gi, 'bg-primary text-primary-foreground');
        fixCount++;
    }

    // 11. Fix solid red destructive buttons -> subtle rose semantic button (Locked Rule #2)
    if (/<button([^>]*)class(?:Name)?=["']([^"']*)\bbg-(?:rose|red)-(?:500|600|700)\b([^"']*)\btext-white\b([^"']*)["']/i.test(fixed)) {
        fixed = fixed.replace(
            /\bbg-(?:rose|red)-(?:500|600|700)\b(\s+)\btext-white\b/gi,
            'bg-rose-500/10$1text-rose-700 hover:bg-rose-500/15'
        );
        fixCount++;
    }

    // 12. Fix hover:scale-105 on cards -> hover:shadow-md (Rule P7/F22)
    if (/\bhover:scale-(?:105|110)\b/i.test(fixed)) {
        fixed = fixed.replace(/\bhover:scale-(?:105|110)\b/gi, 'hover:shadow-md');
        fixCount++;
    }

    // 13. Fix min-h-screen / h-screen -> min-h-dvh / h-dvh (iOS Safari viewport jump)
    if (/\bmin-h-screen\b/i.test(fixed)) {
        fixed = fixed.replace(/\bmin-h-screen\b/gi, 'min-h-dvh');
        fixCount++;
    }
    if (/\bh-screen\b/i.test(fixed)) {
        fixed = fixed.replace(/\bh-screen\b/gi, 'h-dvh');
        fixCount++;
    }

    // 14. Fix transition-all -> explicit GPU-friendly properties
    if (/\btransition-all\b/i.test(fixed)) {
        fixed = fixed.replace(/\btransition-all\b/gi, 'transition-[transform,opacity,background-color]');
        fixCount++;
    }
    if (/transition\s*:\s*all\b/i.test(fixed)) {
        fixed = fixed.replace(/transition\s*:\s*all\b/gi, 'transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease, background-color 180ms ease');
        fixCount++;
    }

    // 15. Restore pinch-to-zoom on viewport meta
    if (/<meta[^>]*name=["']viewport["'][^>]*(?:user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*1(?:\.0)?\b)/i.test(fixed)) {
        fixed = fixed.replace(/,?\s*user-scalable\s*=\s*(?:no|0)/gi, '').replace(/,?\s*maximum-scale\s*=\s*1(?:\.0)?\b/gi, '');
        fixCount++;
    }

    // 16. Replace bare outline-none with accessible focus-visible ring
    if (/\boutline-none\b(?![^"']*\b(?:focus-visible:ring|focus:ring|ring-2))/i.test(fixed)) {
        fixed = fixed.replace(/\boutline-none\b(?![^"']*\b(?:focus-visible:ring|focus:ring|ring-2))/gi, 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2');
        fixCount++;
    }

    // 17. Fix tight stacked nav gap-0.5 -> gap-1
    if (/<(?:nav|aside)[^>]*class(?:Name)?=["'][^"']*\b(?:gap-0\.5|space-y-0\.5)\b[^"']*["']/i.test(fixed)) {
        fixed = fixed.replace(/(<(?:nav|aside)[^>]*class(?:Name)?=["'][^"']*)\bgap-0\.5\b/gi, '$1gap-1')
            .replace(/(<(?:nav|aside)[^>]*class(?:Name)?=["'][^"']*)\bspace-y-0\.5\b/gi, '$1space-y-1');
        fixCount++;
    }

    return {
        fixedContent: fixed,
        fixCount,
        changed: fixCount > 0
    };
}

export default {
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
};
