#!/usr/bin/env node

/**
 * VibeDesign-Harness v4.5.0 (MIT) — Environment Doctor
 * Kiểm tra nhanh các công cụ trên máy người dùng (node, node:sqlite, playwright, ffmpeg),
 * báo rõ tiếng Việt thành phần nào đã có / thiếu / dùng để làm gì, kèm lệnh cài chuẩn
 * cho macOS, Windows và Linux để AI Coding Agent có thể xin phép 1 câu rồi tự cài.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '..');

function detectOsKey(platform = process.platform) {
    if (platform === 'darwin') return 'macos';
    if (platform === 'win32') return 'windows';
    return 'linux';
}

function probeBinary(binName, versionArgs = ['--version']) {
    const res = spawnSync(binName, versionArgs, {
        encoding: 'utf8',
        timeout: 4000,
        windowsHide: true
    });
    if (res.error || res.status !== 0) {
        return { installed: false, version: null, path: null };
    }
    const firstLine = String(res.stdout || res.stderr || '')
        .split(/\r?\n/)
        .map((l) => l.trim())
        .find(Boolean) || null;

    let resolvedPath = null;
    const locator = process.platform === 'win32' ? 'where' : 'which';
    const locRes = spawnSync(locator, [binName], {
        encoding: 'utf8',
        timeout: 2000,
        windowsHide: true
    });
    if (!locRes.error && locRes.status === 0) {
        resolvedPath = String(locRes.stdout || '').split(/\r?\n/).map((s) => s.trim()).find(Boolean) || null;
    }

    return {
        installed: true,
        version: firstLine ? firstLine.slice(0, 120) : null,
        path: resolvedPath
    };
}

function probeNodeSqlite() {
    const require = createRequire(import.meta.url);
    try {
        const mod = require('node:sqlite');
        const ok = Boolean(mod && typeof mod.DatabaseSync === 'function');
        return {
            installed: ok,
            version: ok ? `node:sqlite (Node ${process.versions.node})` : null,
            path: ok ? 'built-in:node:sqlite' : null
        };
    } catch {
        return { installed: false, version: null, path: null };
    }
}

function probePlaywright() {
    const require = createRequire(path.join(REPO_ROOT, 'package.json'));
    try {
        const pkgPath = require.resolve('playwright/package.json');
        const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
        return {
            installed: true,
            version: pkg.version ? `playwright@${pkg.version}` : 'playwright',
            path: path.dirname(pkgPath)
        };
    } catch {
        // Fallback: kiểm tra gói playwright-core hoặc binary playwright trên PATH
        try {
            const corePkgPath = require.resolve('playwright-core/package.json');
            const pkg = JSON.parse(fs.readFileSync(corePkgPath, 'utf8'));
            return {
                installed: true,
                version: pkg.version ? `playwright-core@${pkg.version}` : 'playwright-core',
                path: path.dirname(corePkgPath)
            };
        } catch {
            return probeBinary('playwright', ['--version']);
        }
    }
}

export function runDoctor({ platform = process.platform } = {}) {
    const osKey = detectOsKey(platform);
    const nodeMajor = Number.parseInt(String(process.versions.node || '0').split('.')[0], 10);
    const nodeOk = Number.isFinite(nodeMajor) && nodeMajor >= 20;
    const sqliteInfo = probeNodeSqlite();
    const pwInfo = probePlaywright();
    const ffmpegInfo = probeBinary('ffmpeg', ['-version']);

    const rawChecks = [
        {
            id: 'node',
            name: 'Node.js (>= 20)',
            required: true,
            installed: nodeOk,
            version: `v${process.versions.node}`,
            path: process.execPath,
            purpose_vi: 'Chạy lõi 130+ luật chống AI slop, kiểm văn tiếng Việt Unslop-VN, ShipCheck AEO và 33 công cụ MCP.',
            estimated_size_vi: '~40 MB (miễn phí 100%)',
            install_commands: {
                macos: 'brew install node',
                windows: 'winget install OpenJS.NodeJS.LTS',
                linux: 'sudo apt-get update && sudo apt-get install -y nodejs npm'
            }
        },
        {
            id: 'node:sqlite',
            name: 'Node.js SQLite (node:sqlite)',
            required: false,
            installed: sqliteInfo.installed,
            version: sqliteInfo.version,
            path: sqliteInfo.path,
            purpose_vi: 'Lưu lịch sử chấm điểm chất lượng giao diện trong .vibe-design/ledger.db (nếu chưa có sẽ tự dùng file .jsonl an toàn).',
            estimated_size_vi: 'Tích hợp sẵn từ Node.js >= 22.5 (miễn phí 100%)',
            install_commands: {
                macos: 'brew upgrade node',
                windows: 'winget upgrade OpenJS.NodeJS.LTS',
                linux: 'curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs'
            }
        },
        {
            id: 'playwright',
            name: 'Playwright + Chromium',
            required: false,
            installed: pwInfo.installed,
            version: pwInfo.version,
            path: pwInfo.path,
            purpose_vi: 'Chụp trang web thật cho url-snapshot, kiểm tra DOM sống (probe / verify-interactive) và quay video Trước/Sau cho story-export --mp4.',
            estimated_size_vi: '~160 MB trình duyệt Chromium cục bộ (miễn phí 100%)',
            install_commands: {
                macos: 'npm install -D playwright && npx playwright install chromium',
                windows: 'npm install -D playwright && npx playwright install chromium',
                linux: 'npm install -D playwright && npx playwright install --with-deps chromium'
            }
        },
        {
            id: 'ffmpeg',
            name: 'FFmpeg',
            required: false,
            installed: ffmpegInfo.installed,
            version: ffmpegInfo.version,
            path: ffmpegInfo.path,
            purpose_vi: 'Xuất video MP4 trình diễn kéo thanh trượt Trước/Sau khi chạy story-export --mp4.',
            estimated_size_vi: '~80 MB (miễn phí 100%)',
            install_commands: {
                macos: 'brew install ffmpeg',
                windows: 'winget install Gyan.FFmpeg',
                linux: 'sudo apt-get update && sudo apt-get install -y ffmpeg'
            }
        }
    ];

    const checks = rawChecks.map((item) => ({
        ...item,
        status_vi: item.installed ? 'Đã cài sẵn' : (item.required ? 'Thiếu (Bắt buộc)' : 'Thiếu (Tùy chọn)'),
        recommended_install: item.installed ? null : item.install_commands[osKey]
    }));

    const missingRequired = checks.filter((c) => c.required && !c.installed).map((c) => c.id);
    const missingOptional = checks.filter((c) => !c.required && !c.installed).map((c) => c.id);

    const summaryVi = missingRequired.length > 0
        ? `Máy đang thiếu thành phần bắt buộc: ${missingRequired.join(', ')}. Cần cài trước khi tiếp tục.`
        : missingOptional.length > 0
            ? `Lõi VibeDesign-Harness đã sẵn sàng. Còn thiếu công cụ tùy chọn (${missingOptional.join(', ')}) — chỉ cần cài nếu dùng chụp live URL hoặc xuất video MP4.`
            : 'Tất cả công cụ lõi và nâng cao đều đã sẵn sàng XANH 100%.';

    return {
        ok: missingRequired.length === 0,
        ready: missingRequired.length === 0,
        package: 'vibe-design-harness',
        version: '4.5.0',
        platform,
        osKey,
        checks,
        missing_required: missingRequired,
        missing_optional: missingOptional,
        summary_vi: summaryVi
    };
}

export function formatDoctorReport(report) {
    const lines = [];
    lines.push('');
    lines.push(`VibeDesign-Harness v${report.version} — Kiểm Tra Môi Trường Máy (${report.osKey.toUpperCase()} / ${report.platform})`);
    lines.push('');
    for (const c of report.checks) {
        const icon = c.installed ? '[XANH]' : (c.required ? '[THIẾU BẮT BUỘC]' : '[THIẾU TÙY CHỌN]');
        const ver = c.version ? ` — ${c.version}` : '';
        lines.push(`• ${icon} ${c.name}${ver}`);
        lines.push(`  - Dùng để làm gì : ${c.purpose_vi}`);
        if (!c.installed) {
            lines.push(`  - Dung lượng ước : ${c.estimated_size_vi}`);
            lines.push(`  - Lệnh cài (${report.osKey}): ${c.recommended_install}`);
            lines.push(`  - Đa hệ điều hành:`);
            lines.push(`      macOS  : ${c.install_commands.macos}`);
            lines.push(`      Windows: ${c.install_commands.windows}`);
            lines.push(`      Linux  : ${c.install_commands.linux}`);
        }
    }
    lines.push('');
    lines.push(`Kết luận: ${report.summary_vi}`);
    lines.push('');
    return lines.join('\n');
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
    const asJson = process.argv.includes('--json');
    const report = runDoctor();
    if (asJson) {
        console.log(JSON.stringify(report, null, 2));
    } else {
        console.log(formatDoctorReport(report));
    }
    process.exit(report.ok ? 0 : 1);
}
