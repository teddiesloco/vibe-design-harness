/**
 * VibeDesign-Harness — UI Template Library Loader & Exporter
 * Serves all 22 curated anti-slop MIT templates (single-file core library + multi-file export engine)
 * from harness/templates/manifest.json with strict path-traversal guards.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const TEMPLATES_ROOT = path.join(REPO_ROOT, 'harness', 'templates');
const MANIFEST_PATH = path.join(TEMPLATES_ROOT, 'manifest.json');
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function loadTemplateManifest(options = {}) {
    const root = options.templatesRoot ? path.resolve(options.templatesRoot) : TEMPLATES_ROOT;
    const manifestPath = path.join(root, 'manifest.json');
    if (!fs.existsSync(manifestPath)) {
        return { ngay: null, tong_so: 0, phan_loai: {}, templates: [] };
    }
    return JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
}

function resolveTemplateDir(slug, templatesRoot = TEMPLATES_ROOT) {
    if (typeof slug !== 'string' || !SLUG_RE.test(slug)) {
        return null;
    }
    const baseRoot = path.resolve(templatesRoot);
    const candidate = path.resolve(baseRoot, slug);
    const rel = path.relative(baseRoot, candidate);
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
        return null;
    }
    return candidate;
}

function readMetaIfExists(templateDir) {
    const metaPath = path.join(templateDir, 'meta.json');
    if (!fs.existsSync(metaPath)) return null;
    try {
        return JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
    } catch {
        return null;
    }
}

function listRelativeFiles(dir, baseDir = dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === '.DS_Store' || entry.name === '__MACOSX') continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            out.push(...listRelativeFiles(full, baseDir));
        } else if (entry.isFile()) {
            out.push(path.relative(baseDir, full).split(path.sep).join('/'));
        }
    }
    return out.sort();
}

export function listUiTemplates(options = {}) {
    const templatesRoot = options.templatesRoot ? path.resolve(options.templatesRoot) : TEMPLATES_ROOT;
    const manifest = loadTemplateManifest({ templatesRoot });
    const category = options.category ? String(options.category).toLowerCase() : null;
    const stack = options.stack ? String(options.stack).toLowerCase() : null;
    const query = options.query ? String(options.query).toLowerCase() : null;
    const onlyMultiFile = options.multiFile === true;
    const onlySingleFile = options.multiFile === false;

    const items = [];
    for (const entry of manifest.templates || []) {
        const dir = resolveTemplateDir(entry.slug, templatesRoot);
        const meta = dir ? readMetaIfExists(dir) : null;
        const isMulti = Boolean(entry.multi_file || (meta && meta.multi_file));

        if (category && String(entry.loai || '').toLowerCase() !== category) continue;
        if (stack && !String(entry.stack || '').toLowerCase().includes(stack)) continue;
        if (onlyMultiFile && !isMulti) continue;
        if (onlySingleFile && isMulti) continue;

        const record = {
            slug: entry.slug,
            ten: entry.ten || (meta && meta.ten) || entry.slug,
            loai: entry.loai,
            stack: entry.stack,
            diem: entry.diem,
            thang: entry.thang || 30,
            file: entry.file,
            entry: entry.entry || path.basename(entry.file || ''),
            multi_file: isMulti,
            file_count: entry.file_count || (meta && meta.file_count) || 1,
            config_files: entry.config_files || (meta && meta.config_files) || [],
            mo_ta: (meta && meta.mo_ta) || '',
            tuy_bien: (meta && meta.tuy_bien) || ''
        };

        if (query) {
            const hay = `${record.slug} ${record.ten} ${record.loai} ${record.stack} ${record.mo_ta}`.toLowerCase();
            if (!hay.includes(query)) continue;
        }
        items.push(record);
    }

    return {
        updated_at: manifest.ngay,
        total: manifest.tong_so || (manifest.templates || []).length,
        matched: items.length,
        categories: manifest.phan_loai || {},
        templates: items
    };
}

export function getUiTemplate(slug, options = {}) {
    const templatesRoot = options.templatesRoot ? path.resolve(options.templatesRoot) : TEMPLATES_ROOT;
    const baseRepoRoot = options.repoRoot ? path.resolve(options.repoRoot) : (options.templatesRoot ? templatesRoot : REPO_ROOT);
    const includeContent = options.includeContent !== false;
    const dir = resolveTemplateDir(slug, templatesRoot);
    if (!dir || !fs.existsSync(dir)) {
        return { found: false, slug, error: 'Template not found or invalid slug.' };
    }
    const manifest = loadTemplateManifest({ templatesRoot });
    const manifestEntry = (manifest.templates || []).find((t) => t.slug === slug);
    if (!manifestEntry) {
        return { found: false, slug, error: 'Template slug not registered in manifest.json.' };
    }

    const meta = readMetaIfExists(dir) || {};
    const entryFullPath = path.resolve(baseRepoRoot, manifestEntry.file);
    const relCheck = path.relative(templatesRoot, entryFullPath);
    if (!relCheck || relCheck.startsWith('..') || !fs.existsSync(entryFullPath)) {
        return { found: false, slug, error: 'Template entry file missing on disk.' };
    }

    const files = listRelativeFiles(dir).filter((f) => f !== 'meta.json');
    const isMulti = Boolean(manifestEntry.multi_file || meta.multi_file || files.length > 1);
    const result = {
        found: true,
        slug: manifestEntry.slug,
        ten: manifestEntry.ten || meta.ten || manifestEntry.slug,
        loai: manifestEntry.loai,
        stack: manifestEntry.stack,
        diem: manifestEntry.diem,
        thang: manifestEntry.thang || 30,
        entry: manifestEntry.entry || path.basename(manifestEntry.file),
        file: manifestEntry.file,
        absoluteDir: dir,
        absoluteEntry: entryFullPath,
        multi_file: isMulti,
        file_count: files.length,
        config_files: manifestEntry.config_files || meta.config_files || [],
        files: files.slice(0, 200),
        filesTruncated: files.length > 200,
        sha256: manifestEntry.sha256,
        meta
    };

    if (includeContent) {
        result.entryContent = fs.readFileSync(entryFullPath, 'utf-8');
    }
    return result;
}

export function copyUiTemplate(slug, targetDir, options = {}) {
    const info = getUiTemplate(slug, {
        includeContent: false,
        templatesRoot: options.templatesRoot,
        repoRoot: options.repoRoot
    });
    if (!info.found) {
        return { ok: false, slug, error: info.error };
    }
    if (!targetDir || typeof targetDir !== 'string') {
        return { ok: false, slug, error: 'Target directory path is required.' };
    }
    const absTarget = path.resolve(targetDir);
    const overwrite = options.overwrite === true;
    const includeMeta = options.includeMeta === true;

    if (fs.existsSync(absTarget)) {
        const existing = fs.readdirSync(absTarget);
        if (existing.length > 0 && !overwrite) {
            return {
                ok: false,
                slug,
                targetDir: absTarget,
                error: 'Target directory is not empty. Pass overwrite: true (or --overwrite) to replace.'
            };
        }
    }
    fs.mkdirSync(absTarget, { recursive: true });

    let copiedFiles = 0;
    const copyTree = (srcDir, dstDir) => {
        for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
            if (entry.name === '.DS_Store' || entry.name === '__MACOSX') continue;
            if (!includeMeta && srcDir === info.absoluteDir && entry.name === 'meta.json') continue;
            const s = path.join(srcDir, entry.name);
            const d = path.join(dstDir, entry.name);
            if (entry.isDirectory()) {
                fs.mkdirSync(d, { recursive: true });
                copyTree(s, d);
            } else if (entry.isFile()) {
                fs.copyFileSync(s, d);
                copiedFiles += 1;
            }
        }
    };
    copyTree(info.absoluteDir, absTarget);

    return {
        ok: true,
        slug: info.slug,
        ten: info.ten,
        loai: info.loai,
        entry: info.entry,
        entryPath: path.join(absTarget, info.entry),
        targetDir: absTarget,
        copiedFiles,
        config_files: info.config_files
    };
}
