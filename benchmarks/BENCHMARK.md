# Benchmark — Vibe Design Harness

Offline wall-clock latency measured with `node scripts/benchmark.mjs` (no profiler enabled, warm-up runs discarded).

- **Version:** `v4.5.0`
- **Node.js:** `v22.23.1`
- **Platform:** `darwin-arm64`
- **CPU count:** `8`
- **Single-file iterations:** `100` (warm-up `10`)
- **Directory scan iterations:** `40` (warm-up `5`, includes filesystem read)

## Single-File `lintUI` Latency

| Fixture | Size (bytes) | Findings | Mean (ms) | p50 (ms) | p95 (ms) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `examples-vn/dashboard-slop.html` | 2639 | 13 | 1.69 | 1.12 | 4.12 |
| `examples-vn/saas-slop.html` | 3045 | 18 | 1.81 | 1.56 | 3.17 |
| `examples-vn/shop-slop.html` | 2533 | 14 | 1.51 | 1.40 | 2.74 |
| `examples-vn/spa-slop.html` | 3487 | 23 | 1.49 | 1.26 | 2.87 |

## Directory `scanProjectUI` Latency

| Target | Files | Total (bytes) | Findings | Mean (ms) | p50 (ms) | p95 (ms) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `examples-vn/` | 4 | 11704 | 68 | 5.29 | 4.89 | 7.30 |

## Reproduce

```bash
node scripts/benchmark.mjs
```
