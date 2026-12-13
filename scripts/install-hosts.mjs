#!/usr/bin/env node

/**
 * VibeDesign-Harness v4.5.0 (MIT) — 6-Host Universal Installer
 * Cài đặt gọn Skill / Rule + cấu hình MCP an toàn cho đủ 6 môi trường AI Host:
 *   1. Claude Code        (~/.claude/skills/vibe-design-harness/ + ~/.claude.json)
 *   2. OpenAI Codex       (~/.codex/skills/vibe-design-harness/ + ~/.codex/config.toml)
 *   3. Google Antigravity (~/.gemini/skills/vibe-design-harness/ + ~/.gemini/antigravity/mcp_config.json)
 *   4. Cursor             (~/.cursor/rules/vibe-design-harness.mdc + ~/.cursor/mcp.json)
 *   5. OpenCode           (~/.config/opencode/skills/vibe-design-harness/ + ~/.config/opencode/opencode.json)
 *   6. VS Code (Copilot)  (~/.vscode/skills/vibe-design-harness/ + ~/.vscode/mcp.json)
 *
 * Bảo vệ tuyệt đối:
 *   - Chế độ --dry-run không tạo thư mục, không ghi bất kỳ file nào.
 *   - Khi ghi thật: chỉ merge duy nhất mục "vibe-design-harness", giữ nguyên 100% cấu hình cũ.
 *   - Từ chối ghi đè symlink/hardlink trỏ ra ngoài hoặc file JSON đang lỗi cú pháp.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '..');

export const SERVER_NAME = 'vibe-design-harness';
export const SUPPORTED_HOSTS = Object.freeze([
    'claude',
    'codex',
    'antigravity',
    'cursor',
    'opencode',
    'vscode'
]);

function ensureSafeInsideRoot(relPath, baseHome) {
    const resolvedRoot = path.resolve(baseHome);
    const resolvedTarget = path.resolve(resolvedRoot, relPath);
    if (resolvedTarget !== resolvedRoot && !resolvedTarget.startsWith(resolvedRoot + path.sep)) {
        throw new Error(`Đường dẫn vượt khỏi thư mục người dùng cho phép: ${relPath}`);
    }
    return resolvedTarget;
}

function assertNotHostileLink(filePath) {
    let st;
    try {
        st = fs.lstatSync(filePath);
    } catch (err) {
        if (err && err.code === 'ENOENT') return { exists: false, isSymlink: false };
        throw err;
    }
    if (st.isSymbolicLink()) {
        let realTarget = null;
        try {
            realTarget = fs.realpathSync(filePath);
        } catch {
            realTarget = null;
        }
        return { exists: true, isSymlink: true, realTarget };
    }
    if (st.nlink > 1) {
        throw new Error(`Từ chối ghi đè hardlink để bảo vệ file hiện có: ${filePath}`);
    }
    return { exists: true, isSymlink: false };
}

function atomicWriteUtf8(targetPath, content) {
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    const tmpPath = `${targetPath}.tmp-${process.pid}-${Date.now()}`;
    fs.writeFileSync(tmpPath, content, { encoding: 'utf8', mode: 0o644 });
    fs.renameSync(tmpPath, targetPath);
}

function resolveHosts(hostArg = 'all') {
    const normalized = String(hostArg || 'all').trim().toLowerCase();
    if (normalized === 'all') return [...SUPPORTED_HOSTS];
    const parts = normalized.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length === 0) return [...SUPPORTED_HOSTS];
    const invalid = parts.filter((h) => !SUPPORTED_HOSTS.includes(h));
    if (invalid.length > 0) {
        throw new Error(
            `Host không hợp lệ: "${invalid.join(', ')}". Chỉ hỗ trợ: all, ${SUPPORTED_HOSTS.join(', ')}.`
        );
    }
    return [...new Set(parts)];
}

function buildHostPlan(host, baseHome, mcpServerAbsPath, sources) {
    const stdEntry = {
        command: 'node',
        args: [mcpServerAbsPath]
    };
    const stdMcpBlock = {
        mcpServers: {
            [SERVER_NAME]: stdEntry
        }
    };

    if (host === 'claude') {
        const skillDir = ensureSafeInsideRoot('.claude/skills/vibe-design-harness', baseHome);
        const mcpConfigPath = ensureSafeInsideRoot('.claude.json', baseHome);
        return {
            host,
            label: 'Claude Code',
            skillKind: 'skill',
            skillSourcePath: sources.skillSourcePath,
            skillDir,
            skillFile: path.join(skillDir, 'SKILL.md'),
            displaySkillDir: '~/.claude/skills/vibe-design-harness/',
            mcpConfigPath,
            displayMcpConfig: '~/.claude.json',
            mcpFormat: 'json',
            mcpRootKey: 'mcpServers',
            mcpEntry: stdEntry,
            mcpJsonBlock: stdMcpBlock
        };
    }

    if (host === 'codex') {
        const skillDir = ensureSafeInsideRoot('.codex/skills/vibe-design-harness', baseHome);
        const mcpConfigPath = ensureSafeInsideRoot('.codex/config.toml', baseHome);
        const tomlBlock = [
            `[mcp_servers.${SERVER_NAME}]`,
            `command = ${JSON.stringify('node')}`,
            `args = [${JSON.stringify(mcpServerAbsPath)}]`
        ].join('\n');
        return {
            host,
            label: 'OpenAI Codex',
            skillKind: 'skill',
            skillSourcePath: sources.skillSourcePath,
            skillDir,
            skillFile: path.join(skillDir, 'SKILL.md'),
            displaySkillDir: '~/.codex/skills/vibe-design-harness/',
            mcpConfigPath,
            displayMcpConfig: '~/.codex/config.toml',
            mcpFormat: 'toml',
            mcpRootKey: 'mcp_servers',
            mcpEntry: stdEntry,
            mcpJsonBlock: stdMcpBlock,
            tomlBlock
        };
    }

    if (host === 'antigravity') {
        const skillDir = ensureSafeInsideRoot('.gemini/skills/vibe-design-harness', baseHome);
        const mcpConfigPath = ensureSafeInsideRoot('.gemini/antigravity/mcp_config.json', baseHome);
        return {
            host,
            label: 'Google Antigravity (agy)',
            skillKind: 'skill',
            skillSourcePath: sources.skillSourcePath,
            skillDir,
            skillFile: path.join(skillDir, 'SKILL.md'),
            displaySkillDir: '~/.gemini/skills/vibe-design-harness/',
            mcpConfigPath,
            displayMcpConfig: '~/.gemini/antigravity/mcp_config.json',
            mcpFormat: 'json',
            mcpRootKey: 'mcpServers',
            mcpEntry: stdEntry,
            mcpJsonBlock: stdMcpBlock
        };
    }

    if (host === 'cursor') {
        const skillDir = ensureSafeInsideRoot('.cursor/rules', baseHome);
        const mcpConfigPath = ensureSafeInsideRoot('.cursor/mcp.json', baseHome);
        return {
            host,
            label: 'Cursor',
            skillKind: 'rule',
            skillSourcePath: sources.cursorRuleSourcePath,
            skillDir,
            skillFile: path.join(skillDir, `${SERVER_NAME}.mdc`),
            displaySkillDir: `~/.cursor/rules/${SERVER_NAME}.mdc`,
            mcpConfigPath,
            displayMcpConfig: '~/.cursor/mcp.json',
            mcpFormat: 'json',
            mcpRootKey: 'mcpServers',
            mcpEntry: stdEntry,
            mcpJsonBlock: stdMcpBlock
        };
    }

    if (host === 'opencode') {
        const skillDir = ensureSafeInsideRoot('.config/opencode/skills/vibe-design-harness', baseHome);
        const mcpConfigPath = ensureSafeInsideRoot('.config/opencode/opencode.json', baseHome);
        const opencodeEntry = {
            type: 'local',
            command: ['node', mcpServerAbsPath],
            enabled: true
        };
        return {
            host,
            label: 'OpenCode',
            skillKind: 'skill',
            skillSourcePath: sources.skillSourcePath,
            skillDir,
            skillFile: path.join(skillDir, 'SKILL.md'),
            displaySkillDir: '~/.config/opencode/skills/vibe-design-harness/',
            mcpConfigPath,
            displayMcpConfig: '~/.config/opencode/opencode.json',
            mcpFormat: 'opencode-json',
            mcpRootKey: 'mcp',
            mcpEntry: opencodeEntry,
            mcpJsonBlock: {
                mcp: {
                    [SERVER_NAME]: opencodeEntry
                }
            }
        };
    }

    // vscode (VS Code Copilot / MCP)
    const skillDir = ensureSafeInsideRoot('.vscode/skills/vibe-design-harness', baseHome);
    const mcpConfigPath = ensureSafeInsideRoot('.vscode/mcp.json', baseHome);
    const vscodeEntry = {
        type: 'stdio',
        command: 'node',
        args: [mcpServerAbsPath]
    };
    return {
        host: 'vscode',
        label: 'VS Code (Copilot / MCP)',
        skillKind: 'skill',
        skillSourcePath: sources.skillSourcePath,
        skillDir,
        skillFile: path.join(skillDir, 'SKILL.md'),
        displaySkillDir: '~/.vscode/skills/vibe-design-harness/',
        mcpConfigPath,
        displayMcpConfig: '~/.vscode/mcp.json',
        mcpFormat: 'vscode-json',
        mcpRootKey: 'servers',
        mcpEntry: vscodeEntry,
        mcpJsonBlock: {
            servers: {
                [SERVER_NAME]: vscodeEntry
            }
        }
    };
}

function mergeJsonMcpConfig(configPath, rootKey, mcpEntry) {
    const info = assertNotHostileLink(configPath);
    if (info.isSymlink) {
        throw new Error(`Từ chối ghi đè file cấu hình dạng symlink: ${configPath}`);
    }
    let data = {};
    if (info.exists) {
        const raw = fs.readFileSync(configPath, 'utf8');
        if (raw.trim().length > 0) {
            try {
                const parsed = JSON.parse(raw);
                if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
                    throw new Error('Root JSON phải là object');
                }
                data = parsed;
            } catch (err) {
                throw new Error(
                    `File cấu hình JSON hiện có bị lỗi cú pháp (${configPath}): ${err.message}. Hủy ghi để bảo vệ cấu hình cũ.`
                );
            }
        }
    }
    if (!data[rootKey] || typeof data[rootKey] !== 'object' || Array.isArray(data[rootKey])) {
        data[rootKey] = {};
    }
    data[rootKey][SERVER_NAME] = mcpEntry;
    atomicWriteUtf8(configPath, `${JSON.stringify(data, null, 2)}\n`);
    return { status: info.exists ? 'merged' : 'created', configPath };
}

function mergeTomlMcpConfig(configPath, tomlBlock) {
    const info = assertNotHostileLink(configPath);
    if (info.isSymlink) {
        throw new Error(`Từ chối ghi đè file cấu hình dạng symlink: ${configPath}`);
    }
    let existing = '';
    if (info.exists) {
        existing = fs.readFileSync(configPath, 'utf8');
    }
    const sectionRe = /\[mcp_servers\.(?:"vibe-design-harness"|vibe-design-harness)\][\s\S]*?(?=\n\[|$)/;
    const nextText = sectionRe.test(existing)
        ? existing.replace(sectionRe, tomlBlock)
        : `${existing.trimEnd()}${existing.trim() ? '\n\n' : ''}${tomlBlock}`;
    atomicWriteUtf8(configPath, `${nextText.trimEnd()}\n`);
    return { status: info.exists ? 'merged' : 'created', configPath };
}

function installSkillFile(plan) {
    const sourcePath = plan.skillSourcePath;
    let dirStat = null;
    try {
        dirStat = fs.lstatSync(plan.skillDir);
    } catch (err) {
        if (!err || err.code !== 'ENOENT') throw err;
    }
    if (dirStat && dirStat.isSymbolicLink()) {
        let realDir = null;
        try {
            realDir = fs.realpathSync(plan.skillDir);
        } catch {
            realDir = null;
        }
        if (plan.skillKind === 'skill' && realDir === REPO_ROOT) {
            return { status: 'already_linked', skillFile: plan.skillFile };
        }
        throw new Error(`Thư mục đích hiện là symlink trỏ nơi khác (${plan.skillDir} -> ${realDir || 'broken'}). Hủy ghi để bảo vệ.`);
    }
    const fileInfo = assertNotHostileLink(plan.skillFile);
    if (fileInfo.isSymlink) {
        if (fileInfo.realTarget === sourcePath) {
            return { status: 'already_linked', skillFile: plan.skillFile };
        }
        throw new Error(`File đích là symlink trỏ nơi khác: ${plan.skillFile}`);
    }
    const content = fs.readFileSync(sourcePath, 'utf8');
    atomicWriteUtf8(plan.skillFile, content);
    return { status: fileInfo.exists ? 'updated' : 'created', skillFile: plan.skillFile };
}

export function installHosts({ host = 'all', dryRun = false, baseHome = os.homedir() } = {}) {
    const hosts = resolveHosts(host);
    const resolvedHome = path.resolve(baseHome);
    const skillSourcePath = path.join(REPO_ROOT, 'SKILL.md');
    const cursorRuleSourcePath = path.join(REPO_ROOT, '.cursor', 'rules', `${SERVER_NAME}.mdc`);
    const mcpServerAbsPath = path.join(REPO_ROOT, 'bin', 'mcp-server.js');

    if (!fs.existsSync(skillSourcePath)) {
        throw new Error(`Không tìm thấy SKILL.md tại ${skillSourcePath}`);
    }
    if (!fs.existsSync(mcpServerAbsPath)) {
        throw new Error(`Không tìm thấy MCP server tại ${mcpServerAbsPath}`);
    }
    if (hosts.includes('cursor') && !fs.existsSync(cursorRuleSourcePath)) {
        throw new Error(`Không tìm thấy Cursor rule tại ${cursorRuleSourcePath}`);
    }

    const sources = { skillSourcePath, cursorRuleSourcePath };
    const plans = hosts.map((h) => buildHostPlan(h, resolvedHome, mcpServerAbsPath, sources));
    const results = [];

    for (const plan of plans) {
        if (dryRun) {
            results.push({
                host: plan.host,
                label: plan.label,
                mode: 'dry-run',
                skillKind: plan.skillKind,
                skillDir: plan.skillDir,
                displaySkillDir: plan.displaySkillDir,
                skillFile: plan.skillFile,
                mcpConfigPath: plan.mcpConfigPath,
                displayMcpConfig: plan.displayMcpConfig,
                mcpFormat: plan.mcpFormat,
                mcpRootKey: plan.mcpRootKey,
                mcpJsonBlock: plan.mcpJsonBlock,
                ...(plan.tomlBlock ? { tomlBlock: plan.tomlBlock } : {})
            });
            continue;
        }

        const skillRes = installSkillFile(plan);
        const mcpRes = plan.mcpFormat === 'toml'
            ? mergeTomlMcpConfig(plan.mcpConfigPath, plan.tomlBlock)
            : mergeJsonMcpConfig(plan.mcpConfigPath, plan.mcpRootKey, plan.mcpEntry);

        results.push({
            host: plan.host,
            label: plan.label,
            mode: 'applied',
            skillKind: plan.skillKind,
            skillDir: plan.skillDir,
            displaySkillDir: plan.displaySkillDir,
            skillFile: skillRes.skillFile,
            skillStatus: skillRes.status,
            mcpConfigPath: mcpRes.configPath,
            displayMcpConfig: plan.displayMcpConfig,
            mcpFormat: plan.mcpFormat,
            mcpRootKey: plan.mcpRootKey,
            mcpStatus: mcpRes.status,
            mcpJsonBlock: plan.mcpJsonBlock,
            ...(plan.tomlBlock ? { tomlBlock: plan.tomlBlock } : {})
        });
    }

    return {
        ok: true,
        package: SERVER_NAME,
        dryRun: Boolean(dryRun),
        hosts,
        mcpServer: mcpServerAbsPath,
        mcpJsonSnippet: {
            mcpServers: {
                [SERVER_NAME]: {
                    command: 'node',
                    args: [mcpServerAbsPath]
                }
            }
        },
        openCodeMcpSnippet: {
            mcp: {
                [SERVER_NAME]: {
                    type: 'local',
                    command: ['node', mcpServerAbsPath],
                    enabled: true
                }
            }
        },
        vscodeMcpSnippet: {
            servers: {
                [SERVER_NAME]: {
                    type: 'stdio',
                    command: 'node',
                    args: [mcpServerAbsPath]
                }
            }
        },
        results
    };
}

export function formatInstallReport(report) {
    const lines = [];
    lines.push('');
    lines.push(
        report.dryRun
            ? `VibeDesign-Harness — Xem trước cài đặt ${report.hosts.length} Host (--dry-run, CHƯA ghi file nào):`
            : `VibeDesign-Harness — Đã cài đặt an toàn cho ${report.hosts.length} Host (giữ nguyên cấu hình cũ):`
    );
    lines.push('');

    for (const item of report.results) {
        const statusTag = report.dryRun
            ? '[DRY-RUN]'
            : `[OK · ${item.skillKind}:${item.skillStatus} · mcp:${item.mcpStatus}]`;
        lines.push(`• ${item.label} ${statusTag}`);
        lines.push(`  - ${item.skillKind === 'rule' ? 'Rule file ' : 'Skill dir '}: ${item.displaySkillDir} (${item.skillFile})`);
        lines.push(`  - MCP config: ${item.displayMcpConfig} (${item.mcpConfigPath})`);
        if (item.tomlBlock) {
            lines.push('  - Khối Codex TOML:');
            for (const l of item.tomlBlock.split('\n')) lines.push(`      ${l}`);
        }
    }

    lines.push('');
    lines.push('1) MCP JSON chuẩn (Claude Code / Antigravity / Cursor / .mcp.json):');
    lines.push(JSON.stringify(report.mcpJsonSnippet, null, 2));
    lines.push('');
    lines.push('2) OpenCode MCP JSON (opencode.json):');
    lines.push(JSON.stringify(report.openCodeMcpSnippet, null, 2));
    lines.push('');
    lines.push('3) VS Code MCP JSON (.vscode/mcp.json):');
    lines.push(JSON.stringify(report.vscodeMcpSnippet, null, 2));
    if (report.dryRun) {
        lines.push('');
        lines.push('Chạy bỏ cờ --dry-run để ghi thật và tự động merge an toàn (không ghi đè server khác).');
    }
    lines.push('');
    return lines.join('\n');
}

function parseCliArgs(argv) {
    let host = 'all';
    let dryRun = false;
    let asJson = false;
    let baseHome = os.homedir();
    let help = false;

    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--dry-run') {
            dryRun = true;
        } else if (arg === '--json') {
            asJson = true;
        } else if (arg === '--help' || arg === '-h') {
            help = true;
        } else if (arg === '--host' && i + 1 < argv.length) {
            host = argv[++i];
        } else if (arg.startsWith('--host=')) {
            host = arg.slice('--host='.length);
        } else if (arg === '--base-home' && i + 1 < argv.length) {
            baseHome = argv[++i];
        } else if (arg.startsWith('--base-home=')) {
            baseHome = arg.slice('--base-home='.length);
        }
    }
    return { host, dryRun, asJson, baseHome, help };
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
    try {
        const opts = parseCliArgs(process.argv.slice(2));
        if (opts.help) {
            console.log(`Usage: node scripts/install-hosts.mjs [--host all|claude|codex|antigravity|cursor|opencode|vscode] [--dry-run] [--json]`);
            process.exit(0);
        }
        const report = installHosts(opts);
        if (opts.asJson) {
            console.log(JSON.stringify(report, null, 2));
        } else {
            console.log(formatInstallReport(report));
        }
    } catch (err) {
        console.error(`Lỗi install-hosts: ${err.message}`);
        process.exit(1);
    }
}
