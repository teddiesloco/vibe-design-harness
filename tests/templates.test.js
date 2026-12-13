import assert from 'node:assert';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
    loadTemplateManifest,
    listUiTemplates,
    getUiTemplate,
    copyUiTemplate
} from '../index.js';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templatesRoot = path.join(repoRoot, 'harness', 'templates');

const FORBIDDEN = [
    ['na', 'teherk'].join(''), ['evon', 'dev'].join(''), ['impec', 'cable'].join(''),
    ['hall', 'mark'].join(''), ['scroll', 'craft'].join(''), ['erkam', 'yaman'].join(''),
    ['unslop', '-anything'].join(''), ['unslop', 'ovich'].join(''), ['taste', 'skill'].join(''),
    ['pba', 'kaus'].join(''), ['leon', 'xlnx'].join(''), ['nut', 'lope'].join(''),
    ['gen', 'jutsu'].join(''), ['dick', 'wu'].join(''), ['plugin', '87'].join(''),
    ['hey', 'damir'].join(''), ['agno', 'gad'].join(''), ['stitch', '-skills'].join(''),
    ['ui-ux', '-pro-max'].join('')
];
const PROPRIETARY_RE = new RegExp(['LicenseRef', 'AgentSea', 'Proprietary'].join('-'), 'i');
const BINARY_EXTS = new Set([
    '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.pdf',
    '.woff', '.woff2', '.ttf', '.eot', '.zip', '.tar', '.gz',
    '.mp4', '.webm', '.mov', '.mp3', '.wav', '.ogg', '.m4a'
]);
const CJK_RE = /[\u4E00-\u9FFF\u3400-\u4DBF]/;

const QUARANTINED_SLUGS = [
    'dashboard-soft-ui',
    'gallery-window-3d-carousel',
    'landing-realestate-ags',
    'login-christmas-interactive',
    'login-flashlight-minimal',
    'login-halloween-animated',
    'portfolio-doa-cinematic',
    'portfolio-mach-editorial',
    'portfolio-orbit-circle',
    'restaurant-menu-carousel',
    'showroom-auto-360'
];

// 1. Manifest & SHA-256 verification across all 22 core MIT templates
const manifest = loadTemplateManifest();
assert.strictEqual(manifest.tong_so, 22, `Expected 22 templates, got ${manifest.tong_so}`);
assert.strictEqual(manifest.templates.length, 22);

const diskDirs = fs.readdirSync(templatesRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
assert.strictEqual(diskDirs.length, 22, `Expected exactly 22 template directories on disk, found ${diskDirs.length}`);
for (const q of QUARANTINED_SLUGS) {
    assert(!diskDirs.includes(q), `Quarantined template directory must not exist in OSS release: ${q}`);
    assert.strictEqual(getUiTemplate(q).found, false, `Quarantined template slug must not resolve: ${q}`);
}

for (const t of manifest.templates) {
    const entryFull = path.join(repoRoot, t.file);
    assert(fs.existsSync(entryFull), `Missing entry: ${t.file}`);
    const actualSha = crypto.createHash('sha256').update(fs.readFileSync(entryFull)).digest('hex');
    assert.strictEqual(actualSha, t.sha256, `SHA-256 mismatch on ${t.file}`);
    const metaFull = path.join(templatesRoot, t.slug, 'meta.json');
    assert(fs.existsSync(metaFull), `Missing meta.json: ${t.slug}`);
    const actualMetaSha = crypto.createHash('sha256').update(fs.readFileSync(metaFull)).digest('hex');
    assert.strictEqual(actualMetaSha, t.meta_sha256, `meta_sha256 mismatch on ${t.slug}`);
}

// 2. Loader, filters, path traversal protection
assert.strictEqual(listUiTemplates().total, 22);
assert.strictEqual(listUiTemplates().matched, 22);
assert.strictEqual(listUiTemplates({ multiFile: true }).matched, 0);
assert.strictEqual(listUiTemplates({ multiFile: false }).matched, 22);
assert.strictEqual(getUiTemplate('../package.json').found, false);
assert.strictEqual(getUiTemplate('../../README.md').found, false);
assert.strictEqual(getUiTemplate('non-existent-slug').found, false);

const landing = getUiTemplate('landing-atmospheric-dark', { includeContent: true });
assert.strictEqual(landing.found, true);
assert.strictEqual(landing.multi_file, false);
assert.strictEqual(landing.file_count, 1);
assert(landing.entryContent.includes('<!DOCTYPE') || landing.entryContent.includes('<html'));
const landingListed = listUiTemplates({ query: 'landing-atmospheric-dark' }).templates.find((t) => t.slug === 'landing-atmospheric-dark');
assert.strictEqual(landing.file_count, landingListed.file_count, 'listUiTemplates and getUiTemplate must report identical file_count');

const cssKit = getUiTemplate('kit-paper-instrument', { includeContent: true });
assert.strictEqual(cssKit.found, true);
assert.strictEqual(cssKit.entry, 'template.css');
assert(cssKit.entryContent.length > 100);

// Verify package.json publish allowlist excludes teardown/ and tests/
{
    const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
    assert.strictEqual(pkg.name, 'vibe-design-harness');
    assert.strictEqual(pkg.version, '4.5.0');
    assert.strictEqual(pkg.license, 'MIT');
    assert(Array.isArray(pkg.files) && pkg.files.length > 0, 'package.json must declare an explicit files allowlist');
    assert(!pkg.files.some((f) => /^(?:teardown|tests|\.github|docs)\b/.test(f)), 'package.json files allowlist must exclude teardown/, tests/, .github/ and docs/');
}

// 3. Copy/export (core single-file + isolated synthetic multi-file fixture) + CLI verification
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-tpl-verify-'));
try {
    // 3a. Single-file core HTML & CSS export
    const outSingle = path.join(tmp, 'single');
    const rSingle = copyUiTemplate('landing-atmospheric-dark', outSingle);
    assert.strictEqual(rSingle.ok, true);
    assert.strictEqual(rSingle.copiedFiles, 1);
    assert(fs.existsSync(path.join(outSingle, 'template.html')));
    assert(!fs.existsSync(path.join(outSingle, 'meta.json')));
    assert.strictEqual(copyUiTemplate('landing-atmospheric-dark', outSingle).ok, false);
    assert.strictEqual(copyUiTemplate('landing-atmospheric-dark', outSingle, { overwrite: true }).ok, true);

    const outCss = path.join(tmp, 'css-kit');
    const rCss = copyUiTemplate('kit-paper-instrument', outCss);
    assert.strictEqual(rCss.ok, true);
    assert.strictEqual(rCss.copiedFiles, 1);
    assert(fs.existsSync(path.join(outCss, 'template.css')));
    assert(!fs.existsSync(path.join(outCss, 'meta.json')));

    // 3b. Test multi-file engine with an isolated synthetic fixture (test-only, never shipped)
    const fxRoot = path.join(tmp, 'synthetic-templates');
    const fxPackDir = path.join(fxRoot, 'synthetic-multi-pack');
    fs.mkdirSync(path.join(fxPackDir, 'css'), { recursive: true });
    fs.mkdirSync(path.join(fxPackDir, 'js'), { recursive: true });
    fs.writeFileSync(path.join(fxPackDir, 'index.html'), '<!doctype html><html><body>Synthetic Fixture</body></html>\n', 'utf8');
    fs.writeFileSync(path.join(fxPackDir, 'css', 'theme.css'), ':root { --bg: #0b0d12; }\n', 'utf8');
    fs.writeFileSync(path.join(fxPackDir, 'js', 'config.js'), 'export const TITLE = "Synthetic";\n', 'utf8');
    fs.writeFileSync(path.join(fxPackDir, 'meta.json'), JSON.stringify({
        slug: 'synthetic-multi-pack',
        ten: 'Synthetic Multi Pack',
        loai: 'web-app',
        stack: 'html-css-js',
        entry: 'index.html',
        multi_file: true,
        file_count: 3,
        config_files: ['js/config.js', 'css/theme.css']
    }, null, 2), 'utf8');
    fs.writeFileSync(path.join(fxRoot, 'manifest.json'), JSON.stringify({
        ngay: '2026-12-13',
        tong_so: 1,
        phan_loai: { 'web-app': 1 },
        templates: [{
            slug: 'synthetic-multi-pack',
            ten: 'Synthetic Multi Pack',
            loai: 'web-app',
            stack: 'html-css-js',
            diem: 28,
            thang: 30,
            entry: 'index.html',
            file: 'synthetic-multi-pack/index.html',
            multi_file: true,
            file_count: 3,
            config_files: ['js/config.js', 'css/theme.css'],
            sha256: 'synthetic'
        }]
    }, null, 2), 'utf8');

    const fxList = listUiTemplates({ multiFile: true, templatesRoot: fxRoot });
    assert.strictEqual(fxList.total, 1);
    assert.strictEqual(fxList.matched, 1);
    const fxGet = getUiTemplate('synthetic-multi-pack', { includeContent: true, templatesRoot: fxRoot });
    assert.strictEqual(fxGet.found, true);
    assert.strictEqual(fxGet.multi_file, true);
    assert.strictEqual(fxGet.file_count, 3);
    assert.deepStrictEqual(fxGet.config_files, ['js/config.js', 'css/theme.css']);
    assert(fxGet.entryContent.includes('Synthetic Fixture'));

    const fxOut = path.join(tmp, 'synthetic-out');
    const fxCopy = copyUiTemplate('synthetic-multi-pack', fxOut, { templatesRoot: fxRoot });
    assert.strictEqual(fxCopy.ok, true);
    assert.strictEqual(fxCopy.copiedFiles, 3);
    assert(fs.existsSync(path.join(fxOut, 'index.html')));
    assert(fs.existsSync(path.join(fxOut, 'css', 'theme.css')));
    assert(fs.existsSync(path.join(fxOut, 'js', 'config.js')));
    assert(!fs.existsSync(path.join(fxOut, 'meta.json')));
    assert.strictEqual(copyUiTemplate('synthetic-multi-pack', fxOut, { templatesRoot: fxRoot }).ok, false);

    // 3c. CLI integration
    const cliList = JSON.parse(execFileSync(process.execPath, [
        path.join(repoRoot, 'bin', 'cli.js'), 'templates', 'list', '--json'
    ], { encoding: 'utf8' }));
    assert.strictEqual(cliList.total, 22);
    assert.strictEqual(cliList.matched, 22);

    const cliMulti = JSON.parse(execFileSync(process.execPath, [
        path.join(repoRoot, 'bin', 'cli.js'), 'templates', 'list', '--multi-file', '--json'
    ], { encoding: 'utf8' }));
    assert.strictEqual(cliMulti.total, 22);
    assert.strictEqual(cliMulti.matched, 0);

    const cliGet = JSON.parse(execFileSync(process.execPath, [
        path.join(repoRoot, 'bin', 'cli.js'), 'templates', 'get', 'landing-atmospheric-dark', '--no-content', '--json'
    ], { encoding: 'utf8' }));
    assert.strictEqual(cliGet.found, true);
    assert.strictEqual(cliGet.entry, 'template.html');

    const cliOut = path.join(tmp, 'cli-copy');
    const cliCopy = JSON.parse(execFileSync(process.execPath, [
        path.join(repoRoot, 'bin', 'cli.js'), 'templates', 'copy', 'landing-atmospheric-dark', cliOut, '--json'
    ], { encoding: 'utf8' }));
    assert.strictEqual(cliCopy.ok, true);
    assert.strictEqual(cliCopy.copiedFiles, 1);
    assert(fs.existsSync(path.join(cliOut, 'template.html')));
} finally {
    fs.rmSync(tmp, { recursive: true, force: true });
}

// 4. Live MCP stdio server verification (33 tools including list_ui_templates & get_ui_template)
const reqs = [
    JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'verify', version: '1.0' } } }),
    JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }),
    JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'list_ui_templates', arguments: {} } }),
    JSON.stringify({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'list_ui_templates', arguments: { multiFile: true } } }),
    JSON.stringify({ jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'get_ui_template', arguments: { slug: 'landing-atmospheric-dark', includeContent: false } } }),
].join('\n') + '\n';
const mcpRun = spawnSync(process.execPath, [path.join(repoRoot, 'bin', 'mcp-server.js')], {
    input: reqs,
    encoding: 'utf8',
    env: { ...process.env, VDH_MCP_ZERO_DEP: '1' }
});
assert.strictEqual(mcpRun.status, 0, `MCP server exited with ${mcpRun.status}`);
const mcpLines = mcpRun.stdout.trim().split('\n').map((l) => JSON.parse(l));
assert.strictEqual(mcpLines.find((x) => x.id === 2).result.tools.length, 33);
const mcpList = JSON.parse(mcpLines.find((x) => x.id === 3).result.content[0].text);
assert.strictEqual(mcpList.total, 22);
assert.strictEqual(mcpList.matched, 22);
const mcpMulti = JSON.parse(mcpLines.find((x) => x.id === 4).result.content[0].text);
assert.strictEqual(mcpMulti.total, 22);
assert.strictEqual(mcpMulti.matched, 0);
const mcpGet = JSON.parse(mcpLines.find((x) => x.id === 5).result.content[0].text);
assert.strictEqual(mcpGet.found, true);
assert.strictEqual(mcpGet.slug, 'landing-atmospheric-dark');

// 5. Cleanroom, zero-proprietary & Zero-CJK sweep across all 22 templates + harness files
const violations = [];
function sweep(targetPath) {
    const stat = fs.statSync(targetPath);
    if (stat.isDirectory()) {
        for (const e of fs.readdirSync(targetPath, { withFileTypes: true })) {
            sweep(path.join(targetPath, e.name));
        }
        return;
    }
    if (BINARY_EXTS.has(path.extname(targetPath).toLowerCase())) return;
    const text = fs.readFileSync(targetPath, 'utf8');
    const lower = text.toLowerCase();
    const rel = path.relative(repoRoot, targetPath);
    for (const term of FORBIDDEN) {
        if (lower.includes(term)) violations.push(`LEAK ${rel}`);
    }
    if (PROPRIETARY_RE.test(text)) violations.push(`PROPRIETARY ${rel}`);
    if (CJK_RE.test(text)) violations.push(`CJK ${rel}`);
}
for (const p of [
    templatesRoot,
    path.join(repoRoot, 'harness', 'template_library.js'),
    path.join(repoRoot, 'index.js'),
    path.join(repoRoot, 'bin', 'cli.js'),
    path.join(repoRoot, 'bin', 'mcp-server.js'),
    path.join(repoRoot, 'references', 'templates.md'),
    path.join(repoRoot, 'SKILL.md'),
    path.join(repoRoot, 'README.md'),
    path.join(repoRoot, 'package.json'),
]) {
    sweep(p);
}
assert.strictEqual(violations.length, 0, `Cleanroom/Proprietary/CJK violations:\n${violations.join('\n')}`);
console.log('✅ templates.test.js PASSED: 22/22 Curated MIT UI Templates, Synthetic Multi-File Fixture, SHA-256, CLI, 33 MCP Tools, 0 CJK, 0 Cleanroom Leaks.');
