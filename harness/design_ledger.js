/**
 * VibeDesign-Harness — Local Design Quality Ledger (v4.5.0 · MIT)
 * Tracks UI Slop Score, Vietnamese Copy Naturalness Score, ShipCheck AEO Score,
 * Floor/Reflex counts, and Story Frames across commits and treatment passes.
 *
 * Storage Architecture:
 *  - Primary: `.vibe-design/ledger.db` using Node's built-in `node:sqlite` (zero external deps, WAL mode)
 *  - Automatic Fallback: `.vibe-design/ledger.jsonl` (pure append-only JSONL, zero deps) on older Node runtimes
 *    or when `{ storage: 'jsonl' }` is explicitly requested.
 *
 * Schema:
 *  - projects (id, name, stack, brand_direction_5lines, locked_theme, root_path, created_at, updated_at)
 *  - audits (id, project_id, git_sha, target_url_or_path, ui_slop_score, vn_copy_score, shipcheck_aeo_score, floor_fails, reflex_fails, created_at)
 *  - story_frames (id, audit_id, pass_index, label, html_path, png_path, created_at)
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const require = createRequire(import.meta.url);

let cachedSqliteModule = undefined;

function loadBuiltinSqlite() {
    if (cachedSqliteModule !== undefined) return cachedSqliteModule;
    try {
        const mod = require('node:sqlite');
        if (mod && typeof mod.DatabaseSync === 'function') {
            cachedSqliteModule = mod;
            return cachedSqliteModule;
        }
    } catch {
        // Older Node runtime without built-in node:sqlite
    }
    cachedSqliteModule = null;
    return null;
}

export function isBuiltinSqliteAvailable() {
    return loadBuiltinSqlite() !== null;
}

export function detectLedgerBackend(options = {}) {
    if (options.storage === 'jsonl') return 'jsonl';
    if (options.storage === 'sqlite') {
        if (!isBuiltinSqliteAvailable()) {
            throw new Error('Built-in node:sqlite is unavailable in this Node runtime; omit storage="sqlite" to use JSONL fallback.');
        }
        return 'sqlite';
    }
    return isBuiltinSqliteAvailable() ? 'sqlite' : 'jsonl';
}

export function resolveGitSha(projectRoot = process.cwd()) {
    try {
        const out = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
            cwd: path.resolve(projectRoot),
            stdio: ['ignore', 'pipe', 'ignore'],
            encoding: 'utf-8'
        }).trim();
        return out || 'local';
    } catch {
        return 'local';
    }
}

function getLedgerPaths(projectRoot = process.cwd()) {
    const resolvedRoot = path.resolve(projectRoot);
    const vibeDir = path.join(resolvedRoot, '.vibe-design');
    return {
        root: resolvedRoot,
        vibeDir,
        dbPath: path.join(vibeDir, 'ledger.db'),
        jsonlPath: path.join(vibeDir, 'ledger.jsonl')
    };
}

function resolveEffectiveBackend(projectRoot, options = {}) {
    if (options.storage === 'jsonl' || options.storage === 'sqlite') {
        return detectLedgerBackend(options);
    }
    const paths = getLedgerPaths(projectRoot);
    // Respect existing store when only one exists on disk
    if (!fs.existsSync(paths.dbPath) && fs.existsSync(paths.jsonlPath)) {
        return 'jsonl';
    }
    return detectLedgerBackend(options);
}

// ============================================================================
// SQLITE BACKEND (node:sqlite built-in)
// ============================================================================

const SQLITE_SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    stack TEXT DEFAULT 'web',
    brand_direction_5lines TEXT DEFAULT '',
    locked_theme TEXT DEFAULT '',
    root_path TEXT UNIQUE NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL,
    git_sha TEXT DEFAULT 'local',
    target_url_or_path TEXT NOT NULL,
    ui_slop_score REAL DEFAULT 0,
    vn_copy_score REAL DEFAULT 100,
    shipcheck_aeo_score REAL DEFAULT 0,
    floor_fails INTEGER DEFAULT 0,
    reflex_fails INTEGER DEFAULT 0,
    created_at TEXT NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS story_frames (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    audit_id INTEGER NOT NULL,
    pass_index INTEGER NOT NULL,
    label TEXT NOT NULL,
    html_path TEXT DEFAULT '',
    png_path TEXT DEFAULT '',
    created_at TEXT NOT NULL,
    FOREIGN KEY (audit_id) REFERENCES audits(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_audits_project_created ON audits(project_id, created_at);
CREATE INDEX IF NOT EXISTS idx_story_frames_audit ON story_frames(audit_id, pass_index);
`;

function withSqliteDb(projectRoot, fn, createIfMissing = true) {
    const paths = getLedgerPaths(projectRoot);
    if (!createIfMissing && !fs.existsSync(paths.dbPath)) {
        return null;
    }
    fs.mkdirSync(paths.vibeDir, { recursive: true });
    const sqlite = loadBuiltinSqlite();
    const db = new sqlite.DatabaseSync(paths.dbPath);
    try {
        db.exec(SQLITE_SCHEMA);
        return fn(db, paths);
    } finally {
        db.close();
    }
}

function toPlainRow(row) {
    return row ? { ...row } : null;
}

// ============================================================================
// JSONL FALLBACK BACKEND (Zero Dependencies)
// ============================================================================

function readJsonlStore(jsonlPath) {
    const store = { projects: [], audits: [], story_frames: [] };
    if (!fs.existsSync(jsonlPath)) return store;

    const lines = fs.readFileSync(jsonlPath, 'utf-8').split('\n').filter(Boolean);
    for (const line of lines) {
        try {
            const rec = JSON.parse(line);
            if (rec.record_type === 'project') {
                const idx = store.projects.findIndex(p => p.id === rec.id || p.root_path === rec.root_path);
                const clean = { ...rec };
                delete clean.record_type;
                if (idx >= 0) store.projects[idx] = clean;
                else store.projects.push(clean);
            } else if (rec.record_type === 'audit') {
                const clean = { ...rec };
                delete clean.record_type;
                store.audits.push(clean);
            } else if (rec.record_type === 'story_frame') {
                const clean = { ...rec };
                delete clean.record_type;
                store.story_frames.push(clean);
            }
        } catch {
            // Skip malformed lines safely
        }
    }
    return store;
}

function appendJsonlRecord(jsonlPath, recordType, data) {
    fs.mkdirSync(path.dirname(jsonlPath), { recursive: true });
    const payload = JSON.stringify({ record_type: recordType, ...data });
    fs.appendFileSync(jsonlPath, `${payload}\n`, 'utf-8');
}

function nextId(items) {
    return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

// ============================================================================
// PUBLIC LEDGER OPERATIONS
// ============================================================================

function normalizeDirection(dir) {
    if (!dir) return '';
    if (typeof dir === 'string') return dir;
    return JSON.stringify(dir);
}

/**
 * Create or update the project record in the local design ledger.
 */
export function ensureProject(projectRoot = process.cwd(), info = {}, options = {}) {
    const backend = resolveEffectiveBackend(projectRoot, options);
    const paths = getLedgerPaths(projectRoot);
    const now = options.timestamp || new Date().toISOString();
    const name = info.name || path.basename(paths.root) || 'vibe-project';
    const stack = Array.isArray(info.stack) ? info.stack.join(', ') : (info.stack || 'web');
    const brandDirection = normalizeDirection(info.brand_direction_5lines ?? info.brandDirection);
    const lockedTheme = info.locked_theme ?? info.lockedTheme ?? '';

    if (backend === 'sqlite') {
        return withSqliteDb(projectRoot, (db) => {
            const existing = toPlainRow(
                db.prepare('SELECT * FROM projects WHERE root_path = ?').get(paths.root)
            );
            if (existing) {
                const mergedName = info.name || existing.name;
                const mergedStack = info.stack ? stack : existing.stack;
                const mergedDir = brandDirection || existing.brand_direction_5lines;
                const mergedTheme = lockedTheme || existing.locked_theme;
                db.prepare(
                    'UPDATE projects SET name = ?, stack = ?, brand_direction_5lines = ?, locked_theme = ?, updated_at = ? WHERE id = ?'
                ).run(mergedName, mergedStack, mergedDir, mergedTheme, now, existing.id);
                const updated = toPlainRow(db.prepare('SELECT * FROM projects WHERE id = ?').get(existing.id));
                return { backend, ledgerPath: paths.dbPath, project: updated };
            }
            const res = db.prepare(
                'INSERT INTO projects (name, stack, brand_direction_5lines, locked_theme, root_path, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
            ).run(name, stack, brandDirection, lockedTheme, paths.root, now, now);
            const created = toPlainRow(db.prepare('SELECT * FROM projects WHERE id = ?').get(Number(res.lastInsertRowid)));
            return { backend, ledgerPath: paths.dbPath, project: created };
        });
    }

    const store = readJsonlStore(paths.jsonlPath);
    const existing = store.projects.find(p => p.root_path === paths.root);
    const project = existing
        ? {
            ...existing,
            name: info.name || existing.name,
            stack: info.stack ? stack : existing.stack,
            brand_direction_5lines: brandDirection || existing.brand_direction_5lines,
            locked_theme: lockedTheme || existing.locked_theme,
            updated_at: now
        }
        : {
            id: nextId(store.projects),
            name,
            stack,
            brand_direction_5lines: brandDirection,
            locked_theme: lockedTheme,
            root_path: paths.root,
            created_at: now,
            updated_at: now
        };
    appendJsonlRecord(paths.jsonlPath, 'project', project);
    return { backend: 'jsonl', ledgerPath: paths.jsonlPath, project };
}

/**
 * Record an audit snapshot (UI Slop Score, VN Copy Score, ShipCheck AEO Score, Floor/Reflex counts).
 */
export function recordAuditEntry(projectRoot = process.cwd(), audit = {}, options = {}) {
    const backend = resolveEffectiveBackend(projectRoot, options);
    const paths = getLedgerPaths(projectRoot);
    const now = options.timestamp || audit.created_at || new Date().toISOString();

    const ensured = ensureProject(projectRoot, {
        name: audit.projectName,
        stack: audit.stack,
        brand_direction_5lines: audit.brand_direction_5lines,
        locked_theme: audit.locked_theme
    }, { storage: backend, timestamp: now });

    const projectId = audit.project_id || ensured.project.id;
    const gitSha = audit.git_sha || resolveGitSha(paths.root);
    const targetUrlOrPath = String(audit.target_url_or_path || audit.target || paths.root);
    const uiSlopScore = Number.isFinite(Number(audit.ui_slop_score)) ? Number(audit.ui_slop_score) : 0;
    const vnCopyScore = Number.isFinite(Number(audit.vn_copy_score)) ? Number(audit.vn_copy_score) : 100;
    const shipcheckAeoScore = Number.isFinite(Number(audit.shipcheck_aeo_score)) ? Number(audit.shipcheck_aeo_score) : 0;
    const floorFails = Number.isFinite(Number(audit.floor_fails)) ? Math.max(0, Math.round(Number(audit.floor_fails))) : 0;
    const reflexFails = Number.isFinite(Number(audit.reflex_fails)) ? Math.max(0, Math.round(Number(audit.reflex_fails))) : 0;

    if (backend === 'sqlite') {
        return withSqliteDb(projectRoot, (db) => {
            const res = db.prepare(`
                INSERT INTO audits (
                    project_id, git_sha, target_url_or_path,
                    ui_slop_score, vn_copy_score, shipcheck_aeo_score,
                    floor_fails, reflex_fails, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `).run(
                projectId,
                gitSha,
                targetUrlOrPath,
                uiSlopScore,
                vnCopyScore,
                shipcheckAeoScore,
                floorFails,
                reflexFails,
                now
            );
            const row = toPlainRow(db.prepare('SELECT * FROM audits WHERE id = ?').get(Number(res.lastInsertRowid)));
            return { backend, ledgerPath: paths.dbPath, project: ensured.project, audit: row };
        });
    }

    const store = readJsonlStore(paths.jsonlPath);
    const row = {
        id: nextId(store.audits),
        project_id: projectId,
        git_sha: gitSha,
        target_url_or_path: targetUrlOrPath,
        ui_slop_score: uiSlopScore,
        vn_copy_score: vnCopyScore,
        shipcheck_aeo_score: shipcheckAeoScore,
        floor_fails: floorFails,
        reflex_fails: reflexFails,
        created_at: now
    };
    appendJsonlRecord(paths.jsonlPath, 'audit', row);
    return { backend: 'jsonl', ledgerPath: paths.jsonlPath, project: ensured.project, audit: row };
}

/**
 * Record a story frame (Before / Pass 1..N / After) linked to an audit entry.
 */
export function recordStoryFrame(projectRoot = process.cwd(), frame = {}, options = {}) {
    const backend = resolveEffectiveBackend(projectRoot, options);
    const paths = getLedgerPaths(projectRoot);
    const now = options.timestamp || new Date().toISOString();
    const auditId = Number(frame.audit_id);
    if (!Number.isFinite(auditId) || auditId <= 0) {
        throw new Error('recordStoryFrame requires a valid numeric audit_id.');
    }
    const passIndex = Number.isFinite(Number(frame.pass_index)) ? Number(frame.pass_index) : 0;
    const label = String(frame.label || `Pass ${passIndex}`);
    const htmlPath = String(frame.html_path || '');
    const pngPath = String(frame.png_path || '');

    if (backend === 'sqlite') {
        return withSqliteDb(projectRoot, (db) => {
            const res = db.prepare(`
                INSERT INTO story_frames (audit_id, pass_index, label, html_path, png_path, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
            `).run(auditId, passIndex, label, htmlPath, pngPath, now);
            const row = toPlainRow(db.prepare('SELECT * FROM story_frames WHERE id = ?').get(Number(res.lastInsertRowid)));
            return { backend, ledgerPath: paths.dbPath, frame: row };
        });
    }

    const store = readJsonlStore(paths.jsonlPath);
    const row = {
        id: nextId(store.story_frames),
        audit_id: auditId,
        pass_index: passIndex,
        label,
        html_path: htmlPath,
        png_path: pngPath,
        created_at: now
    };
    appendJsonlRecord(paths.jsonlPath, 'story_frame', row);
    return { backend: 'jsonl', ledgerPath: paths.jsonlPath, frame: row };
}

/**
 * Read audit history & story frames from local ledger.
 */
export function getLedgerHistory(projectRoot = process.cwd(), options = {}) {
    const backend = resolveEffectiveBackend(projectRoot, options);
    const paths = getLedgerPaths(projectRoot);
    const limit = Number(options.limit) > 0 ? Number(options.limit) : 20;

    if (backend === 'sqlite') {
        if (!fs.existsSync(paths.dbPath)) {
            return {
                backend,
                ledgerPath: paths.dbPath,
                exists: false,
                projects: [],
                audits: [],
                storyFrames: []
            };
        }
        return withSqliteDb(projectRoot, (db) => {
            const projects = db.prepare('SELECT * FROM projects ORDER BY id ASC').all().map(toPlainRow);
            const audits = db.prepare('SELECT * FROM audits ORDER BY created_at DESC, id DESC LIMIT ?').all(limit).map(toPlainRow).reverse();
            const storyFrames = db.prepare('SELECT * FROM story_frames ORDER BY audit_id ASC, pass_index ASC').all().map(toPlainRow);
            return {
                backend,
                ledgerPath: paths.dbPath,
                exists: true,
                projects,
                audits,
                storyFrames
            };
        }, false);
    }

    if (!fs.existsSync(paths.jsonlPath)) {
        return {
            backend: 'jsonl',
            ledgerPath: paths.jsonlPath,
            exists: false,
            projects: [],
            audits: [],
            storyFrames: []
        };
    }

    const store = readJsonlStore(paths.jsonlPath);
    const sortedAudits = [...store.audits]
        .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)) || (a.id - b.id));
    const audits = sortedAudits.slice(-limit);
    const storyFrames = [...store.story_frames]
        .sort((a, b) => (a.audit_id - b.audit_id) || (a.pass_index - b.pass_index));

    return {
        backend: 'jsonl',
        ledgerPath: paths.jsonlPath,
        exists: true,
        projects: store.projects,
        audits,
        storyFrames
    };
}

/**
 * Compute score progression trend across recorded audits.
 */
export function getLedgerTrend(projectRoot = process.cwd(), options = {}) {
    const history = getLedgerHistory(projectRoot, options);
    const audits = history.audits;

    if (audits.length === 0) {
        return {
            ...history,
            totalAudits: 0,
            verdict: 'EMPTY',
            latest: null,
            previous: null,
            baseline: null,
            deltaSincePrevious: null,
            deltaSinceBaseline: null
        };
    }

    const baseline = audits[0];
    const latest = audits[audits.length - 1];
    const previous = audits.length >= 2 ? audits[audits.length - 2] : null;

    const computeDelta = (from, to) => ({
        ui_slop_score: Number((to.ui_slop_score - from.ui_slop_score).toFixed(2)),
        vn_copy_score: Number((to.vn_copy_score - from.vn_copy_score).toFixed(2)),
        shipcheck_aeo_score: Number((to.shipcheck_aeo_score - from.shipcheck_aeo_score).toFixed(2)),
        floor_fails: to.floor_fails - from.floor_fails,
        reflex_fails: to.reflex_fails - from.reflex_fails
    });

    const deltaSincePrevious = previous ? computeDelta(previous, latest) : null;
    const deltaSinceBaseline = audits.length >= 2 ? computeDelta(baseline, latest) : null;

    let verdict = 'BASELINE';
    if (deltaSincePrevious) {
        const scoreGain =
            deltaSincePrevious.ui_slop_score +
            deltaSincePrevious.vn_copy_score +
            deltaSincePrevious.shipcheck_aeo_score;
        const floorWorse = deltaSincePrevious.floor_fails > 0;
        const floorBetter = deltaSincePrevious.floor_fails < 0;
        if (floorWorse || scoreGain < 0) verdict = 'REGRESSED';
        else if (floorBetter || scoreGain > 0 || deltaSincePrevious.reflex_fails < 0) verdict = 'IMPROVED';
        else verdict = 'STABLE';
    }

    return {
        ...history,
        totalAudits: audits.length,
        verdict,
        latest,
        previous,
        baseline,
        deltaSincePrevious,
        deltaSinceBaseline
    };
}

export default {
    isBuiltinSqliteAvailable,
    detectLedgerBackend,
    resolveGitSha,
    ensureProject,
    recordAuditEntry,
    recordStoryFrame,
    getLedgerHistory,
    getLedgerTrend
};
