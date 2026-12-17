#!/usr/bin/env node
/**
 * Reproducible offline micro-benchmark for vibe-design-harness.
 * Usage:
 *   node scripts/benchmark.mjs
 *   node scripts/benchmark.mjs --write   # writes benchmarks/BENCHMARK.md
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { lintUI, scanProjectUI, VERSION } from '../index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FIXTURE_DIR = path.join(ROOT, 'examples-vn');
const OUT_FILE = path.join(ROOT, 'benchmarks', 'BENCHMARK.md');

const WARMUP = 10;
const ITERATIONS = 100;

function percentile(sorted, p) {
  const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return sorted[Math.max(0, idx)];
}

function measure(fn, warmup = WARMUP, iterations = ITERATIONS) {
  let last;
  for (let i = 0; i < warmup; i += 1) last = fn();
  const samples = new Array(iterations);
  for (let i = 0; i < iterations; i += 1) {
    const t0 = performance.now();
    last = fn();
    samples[i] = performance.now() - t0;
  }
  samples.sort((a, b) => a - b);
  const sum = samples.reduce((a, b) => a + b, 0);
  return {
    last,
    meanMs: sum / iterations,
    p50Ms: percentile(samples, 50),
    p95Ms: percentile(samples, 95),
    minMs: samples[0],
  };
}

const files = fs
  .readdirSync(FIXTURE_DIR)
  .filter((name) => name.endsWith('.html'))
  .sort();

const rows = [];
for (const name of files) {
  const full = path.join(FIXTURE_DIR, name);
  const code = fs.readFileSync(full, 'utf8');
  const stats = measure(() => lintUI(code, name));
  const findings = Array.isArray(stats.last?.findings)
    ? stats.last.findings.length
    : (stats.last?.errors?.length || 0) + (stats.last?.warnings?.length || 0);
  rows.push({
    target: `examples-vn/${name}`,
    bytes: Buffer.byteLength(code, 'utf8'),
    findings,
    ...stats,
  });
}

const dirStats = measure(() => scanProjectUI(FIXTURE_DIR, { includeAdvisory: true }), 5, 40);
const totalBytes = rows.reduce((a, r) => a + r.bytes, 0);
const dirFindings = dirStats.last?.findings?.length ?? 0;

const fmt = (n) => n.toFixed(2);
const lines = [
  '# Benchmark — Vibe Design Harness',
  '',
  'Offline wall-clock latency measured with `node scripts/benchmark.mjs` (no profiler enabled, warm-up runs discarded).',
  '',
  `- **Version:** \`v${VERSION}\``,
  `- **Node.js:** \`${process.version}\``,
  `- **Platform:** \`${process.platform}-${process.arch}\``,
  `- **CPU count:** \`${os.cpus().length}\``,
  `- **Single-file iterations:** \`${ITERATIONS}\` (warm-up \`${WARMUP}\`)`,
  '- **Directory scan iterations:** `40` (warm-up `5`, includes filesystem read)',
  '',
  '## Single-File `lintUI` Latency',
  '',
  '| Fixture | Size (bytes) | Findings | Mean (ms) | p50 (ms) | p95 (ms) |',
  '| :--- | ---: | ---: | ---: | ---: | ---: |',
  ...rows.map(
    (r) => `| \`${r.target}\` | ${r.bytes} | ${r.findings} | ${fmt(r.meanMs)} | ${fmt(r.p50Ms)} | ${fmt(r.p95Ms)} |`,
  ),
  '',
  '## Directory `scanProjectUI` Latency',
  '',
  '| Target | Files | Total (bytes) | Findings | Mean (ms) | p50 (ms) | p95 (ms) |',
  '| :--- | ---: | ---: | ---: | ---: | ---: | ---: |',
  `| \`examples-vn/\` | ${dirStats.last?.filesScanned ?? files.length} | ${totalBytes} | ${dirFindings} | ${fmt(dirStats.meanMs)} | ${fmt(dirStats.p50Ms)} | ${fmt(dirStats.p95Ms)} |`,
  '',
  '## Reproduce',
  '',
  '```bash',
  'node scripts/benchmark.mjs',
  '```',
  '',
];

const report = lines.join('\n');
if (process.argv.includes('--write')) {
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, report, 'utf8');
  console.log(`Wrote ${path.relative(ROOT, OUT_FILE)}`);
} else {
  process.stdout.write(report);
}
