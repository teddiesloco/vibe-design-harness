#!/usr/bin/env node
/**
 * VibeDesign-Harness — Cleanroom Interactive Before/After Story Exporter (v4.5.0 · MIT)
 * Generates a 100% offline Interactive Before/After Comparison Slider HTML page
 * with live delta scorecards (UI Slop, Vietnamese Copy, ShipCheck AEO, Floor/Reflex fixes),
 * optional intermediate pass timeline (`Before -> Pass 1..N -> After`), Desktop/Mobile preview toggle,
 * and Auto-Play sweep mode ready to screen-record or share.
 *
 * Also supports optional `--mp4 <output.mp4>` when Playwright + FFmpeg are installed on the machine.
 *
 * Usage:
 *   node scripts/story-export.mjs --before examples-vn/spa-slop.html --after fixed.html --out story.html [--passes p1.html,p2.html] [--title "..."] [--mp4 out.mp4] [--json]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { checkFile } from '../harness/ui_linter.js';
import { analyzeVietnameseCopy } from '../harness/vn_copy_guard.js';
import { runShipCheck } from '../harness/shipcheck.js';

const require = createRequire(import.meta.url);

function escapeHtml(text) {
    return String(text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function encodeBase64Utf8(value) {
    return Buffer.from(JSON.stringify(value), 'utf-8').toString('base64');
}

function loadHtmlInput(pathOrHtml, fallbackLabel) {
    if (
        typeof pathOrHtml === 'string' &&
        pathOrHtml.length < 512 &&
        !pathOrHtml.includes('\n') &&
        fs.existsSync(pathOrHtml) &&
        fs.statSync(pathOrHtml).isFile()
    ) {
        const resolved = path.resolve(pathOrHtml);
        return {
            label: fallbackLabel || path.basename(resolved),
            sourcePath: resolved,
            html: fs.readFileSync(resolved, 'utf-8')
        };
    }
    return {
        label: fallbackLabel || 'inline',
        sourcePath: null,
        html: String(pathOrHtml || '')
    };
}

async function measureFrameMetrics(frame) {
    const lint = checkFile(frame.html, { stack: 'web' });
    const floorFails = lint.findings.filter(f => f.tier === 'floor').length;
    const reflexFails = lint.findings.filter(f => f.tier === 'reflex').length;
    const advisoryFails = lint.findings.filter(f => f.tier === 'advisory').length;
    const uiScore = Math.max(0, Math.min(100, 100 - (floorFails * 18 + reflexFails * 8 + advisoryFails * 2)));
    const vnCopy = analyzeVietnameseCopy(frame.html, { isHtml: true });

    let shipScore = null;
    if (frame.sourcePath && fs.existsSync(frame.sourcePath)) {
        const ship = await runShipCheck(frame.sourcePath, { staticOnly: true });
        shipScore = ship.totalScore;
    } else {
        const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-story-metric-'));
        try {
            const tmpFile = path.join(tmpDir, 'index.html');
            fs.writeFileSync(tmpFile, frame.html, 'utf-8');
            const ship = await runShipCheck(tmpFile, { staticOnly: true });
            shipScore = ship.totalScore;
        } finally {
            fs.rmSync(tmpDir, { recursive: true, force: true });
        }
    }

    return {
        uiScore,
        vnCopyScore: vnCopy.score,
        shipScore,
        floorFails,
        reflexFails,
        advisoryFails,
        slopPhrases: vnCopy.slopMatches.length
    };
}

function formatDelta(before, after, lowerIsBetter = false) {
    const diff = after - before;
    const sign = diff > 0 ? '+' : '';
    const positive = lowerIsBetter ? diff < 0 : diff > 0;
    const negative = lowerIsBetter ? diff > 0 : diff < 0;
    return {
        before,
        after,
        diff,
        label: `${sign}${diff}`,
        tone: positive ? 'good' : (negative ? 'bad' : 'neutral')
    };
}

function renderStoryHtml({ title, beforeFrame, afterFrame, passFrames, metrics }) {
    const deltaUi = formatDelta(metrics.before.uiScore, metrics.after.uiScore, false);
    const deltaCopy = formatDelta(metrics.before.vnCopyScore, metrics.after.vnCopyScore, false);
    const deltaShip = formatDelta(metrics.before.shipScore, metrics.after.shipScore, false);
    const deltaFloor = formatDelta(metrics.before.floorFails, metrics.after.floorFails, true);
    const deltaReflex = formatDelta(metrics.before.reflexFails, metrics.after.reflexFails, true);

    const timelineFrames = [
        { key: 'before', label: 'Trước (Before)', html: beforeFrame.html },
        ...passFrames.map((pf, idx) => ({
            key: `pass-${idx + 1}`,
            label: pf.label || `Lượt sửa ${idx + 1}`,
            html: pf.html
        })),
        { key: 'after', label: 'Sau (After)', html: afterFrame.html }
    ];

    const payloadB64 = encodeBase64Utf8({
        beforeHtml: beforeFrame.html,
        afterHtml: afterFrame.html,
        timeline: timelineFrames
    });

    const passButtons = timelineFrames.length > 2
        ? `<div class="pass-strip" role="group" aria-label="Tiến trình từng lượt sửa">${timelineFrames.slice(1).map((f, idx) => (
            `<button type="button" class="pill-btn${idx === timelineFrames.length - 2 ? ' is-active' : ''}" data-right-idx="${idx + 1}">${escapeHtml(f.label)}</button>`
        )).join('')}</div>`
        : '';

    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} — Before / After Story</title>
  <style>
    :root {
      --bg: #FAF8F4;
      --surface: #FFFFFF;
      --surface-muted: #F2EFE8;
      --border: #DDD6C8;
      --ink: #141413;
      --muted: #57534E;
      --good: #1F6F3D;
      --good-bg: #ECFDF3;
      --bad: #B91C1C;
      --bad-bg: #FEF2F2;
      --sans: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--sans);
      line-height: 1.55;
      padding: 20px;
    }
    .shell {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      flex-wrap: wrap;
      border-bottom: 1px solid var(--border);
      padding-bottom: 14px;
    }
    .eyebrow {
      font-family: var(--mono);
      font-size: 11px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--good);
      font-weight: 700;
      margin-bottom: 4px;
    }
    h1 {
      margin: 0;
      font-size: 24px;
      line-height: 1.25;
      letter-spacing: -0.02em;
    }
    .controls {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .btn, .pill-btn {
      appearance: none;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      font-family: var(--sans);
      font-size: 13px;
      font-weight: 600;
      padding: 7px 12px;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease;
    }
    .btn:hover, .pill-btn:hover { background: var(--surface-muted); }
    .btn:focus-visible, .pill-btn:focus-visible, input[type="range"]:focus-visible {
      outline: 2px solid var(--good);
      outline-offset: 2px;
    }
    .btn.is-primary, .pill-btn.is-active {
      background: var(--ink);
      color: #FFFFFF;
      border-color: var(--ink);
    }
    .metrics-bar {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 10px;
    }
    .metric {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 14px;
      font-variant-numeric: tabular-nums;
    }
    .metric-name {
      font-family: var(--mono);
      font-size: 11px;
      text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 6px;
    }
    .metric-nums {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .metric-main {
      font-family: var(--mono);
      font-size: 18px;
      font-weight: 700;
    }
    .delta-tag {
      font-family: var(--mono);
      font-size: 12px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 6px;
      background: var(--surface-muted);
      color: var(--muted);
    }
    .delta-tag.good { background: var(--good-bg); color: var(--good); }
    .delta-tag.bad { background: var(--bad-bg); color: var(--bad); }
    .pass-strip {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .stage-wrap {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .stage-frame {
      position: relative;
      width: 100%;
      height: 620px;
      margin: 0 auto;
      border: 1px solid var(--border);
      border-radius: 10px;
      overflow: hidden;
      background: #FFFFFF;
      transition: width 220ms ease;
      user-select: none;
    }
    .stage-frame.is-mobile {
      width: 390px;
      max-width: 100%;
    }
    .layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .layer iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
      background: #FFFFFF;
    }
    .layer-before {
      clip-path: inset(0 50% 0 0);
    }
    .divider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 2px;
      background: var(--ink);
      pointer-events: none;
      z-index: 10;
    }
    .handle {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 40px;
      height: 40px;
      border-radius: 999px;
      background: var(--ink);
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--mono);
      font-size: 13px;
      font-weight: 700;
      box-shadow: 0 6px 18px rgba(20, 20, 19, 0.25);
    }
    .corner-tag {
      position: absolute;
      top: 12px;
      z-index: 9;
      font-family: var(--mono);
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 6px;
      letter-spacing: 0.04em;
    }
    .tag-before { left: 12px; background: var(--bad); color: #FFFFFF; }
    .tag-after { right: 12px; background: var(--good); color: #FFFFFF; }
    .slider-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .slider-row label {
      font-family: var(--mono);
      font-size: 12px;
      color: var(--muted);
      white-space: nowrap;
    }
    .slider-row input[type="range"] {
      flex: 1;
      accent-color: var(--ink);
      cursor: ew-resize;
    }
    .footer-note {
      font-family: var(--mono);
      font-size: 11.5px;
      color: var(--muted);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    @media (max-width: 900px) {
      .metrics-bar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .stage-frame { height: 520px; }
    }
  </style>
</head>
<body>
  <main class="shell">
    <header class="topbar">
      <div>
        <div class="eyebrow">VibeDesign-Harness v4.5 · Interactive Before / After Story</div>
        <h1>${escapeHtml(title)}</h1>
      </div>
      <div class="controls">
        <button type="button" class="btn is-primary" id="btn-desktop" aria-pressed="true">Desktop</button>
        <button type="button" class="btn" id="btn-mobile" aria-pressed="false">Mobile 390px</button>
        <button type="button" class="btn" id="btn-autoplay" aria-pressed="false">Tự trượt demo</button>
      </div>
    </header>

    <section class="metrics-bar" aria-label="Bảng so sánh điểm số Trước và Sau">
      <div class="metric">
        <div class="metric-name">Điểm UI Chống Slop</div>
        <div class="metric-nums">
          <span class="metric-main">${deltaUi.before} → ${deltaUi.after}</span>
          <span class="delta-tag ${deltaUi.tone}">${deltaUi.label}</span>
        </div>
      </div>
      <div class="metric">
        <div class="metric-name">Giọng Văn Việt</div>
        <div class="metric-nums">
          <span class="metric-main">${deltaCopy.before} → ${deltaCopy.after}</span>
          <span class="delta-tag ${deltaCopy.tone}">${deltaCopy.label}</span>
        </div>
      </div>
      <div class="metric">
        <div class="metric-name">ShipCheck AEO</div>
        <div class="metric-nums">
          <span class="metric-main">${deltaShip.before} → ${deltaShip.after}</span>
          <span class="delta-tag ${deltaShip.tone}">${deltaShip.label}</span>
        </div>
      </div>
      <div class="metric">
        <div class="metric-name">Lỗi Floor (Nghiêm trọng)</div>
        <div class="metric-nums">
          <span class="metric-main">${deltaFloor.before} → ${deltaFloor.after}</span>
          <span class="delta-tag ${deltaFloor.tone}">${deltaFloor.label}</span>
        </div>
      </div>
      <div class="metric">
        <div class="metric-name">Lỗi Reflex</div>
        <div class="metric-nums">
          <span class="metric-main">${deltaReflex.before} → ${deltaReflex.after}</span>
          <span class="delta-tag ${deltaReflex.tone}">${deltaReflex.label}</span>
        </div>
      </div>
    </section>

    ${passButtons}

    <section class="stage-wrap" aria-label="Khung kéo trượt so sánh Trước và Sau">
      <div class="stage-frame" id="stage-frame">
        <span class="corner-tag tag-before">TRƯỚC · BEFORE</span>
        <span class="corner-tag tag-after" id="after-badge">SAU · AFTER</span>
        <div class="layer layer-after">
          <iframe id="frame-after" title="Giao diện sau khi sửa" sandbox="allow-same-origin"></iframe>
        </div>
        <div class="layer layer-before" id="layer-before">
          <iframe id="frame-before" title="Giao diện trước khi sửa" sandbox="allow-same-origin"></iframe>
        </div>
        <div class="divider" id="divider" aria-hidden="true">
          <div class="handle">&lt;|&gt;</div>
        </div>
      </div>

      <div class="slider-row">
        <label for="compare-slider">Kéo so sánh Trước / Sau (<span id="pct-label">50%</span>)</label>
        <input id="compare-slider" type="range" min="0" max="100" value="50">
      </div>
    </section>

    <footer class="footer-note">
      <span>Chạy 100% offline không cần FFmpeg · Giấy phép MIT (AgentSea)</span>
      <span>Mẹo quay clip 20 giây: bấm "Tự trượt demo" rồi ghi màn hình chia sẻ Facebook / Unikorn.vn</span>
    </footer>
  </main>

  <script id="story-data" type="text/plain">${payloadB64}</script>
  <script>
    (function () {
      "use strict";
      function decodeBase64Utf8(b64) {
        var bin = atob(b64.trim());
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder("utf-8").decode(bytes);
      }
      var data = JSON.parse(decodeBase64Utf8(document.getElementById("story-data").textContent));
      var frameBefore = document.getElementById("frame-before");
      var frameAfter = document.getElementById("frame-after");
      var layerBefore = document.getElementById("layer-before");
      var divider = document.getElementById("divider");
      var slider = document.getElementById("compare-slider");
      var pctLabel = document.getElementById("pct-label");
      var stageFrame = document.getElementById("stage-frame");
      var afterBadge = document.getElementById("after-badge");
      var btnDesktop = document.getElementById("btn-desktop");
      var btnMobile = document.getElementById("btn-mobile");
      var btnAutoplay = document.getElementById("btn-autoplay");

      frameBefore.srcdoc = data.beforeHtml;
      frameAfter.srcdoc = data.afterHtml;

      function setSplit(pct) {
        var clamped = Math.max(0, Math.min(100, Number(pct)));
        layerBefore.style.clipPath = "inset(0 " + (100 - clamped) + "% 0 0)";
        divider.style.left = clamped + "%";
        slider.value = String(Math.round(clamped));
        pctLabel.textContent = Math.round(clamped) + "%";
      }

      slider.addEventListener("input", function () {
        setSplit(slider.value);
      });

      btnDesktop.addEventListener("click", function () {
        stageFrame.classList.remove("is-mobile");
        btnDesktop.classList.add("is-primary");
        btnDesktop.setAttribute("aria-pressed", "true");
        btnMobile.classList.remove("is-primary");
        btnMobile.setAttribute("aria-pressed", "false");
      });

      btnMobile.addEventListener("click", function () {
        stageFrame.classList.add("is-mobile");
        btnMobile.classList.add("is-primary");
        btnMobile.setAttribute("aria-pressed", "true");
        btnDesktop.classList.remove("is-primary");
        btnDesktop.setAttribute("aria-pressed", "false");
      });

      var passBtns = document.querySelectorAll("[data-right-idx]");
      passBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-right-idx"));
          var item = data.timeline[idx];
          if (!item) return;
          frameAfter.srcdoc = item.html;
          afterBadge.textContent = item.label.toUpperCase();
          passBtns.forEach(function (b) { b.classList.remove("is-active"); });
          btn.classList.add("is-active");
        });
      });

      var rafId = null;
      var playing = false;
      function stopPlay() {
        playing = false;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        btnAutoplay.classList.remove("is-primary");
        btnAutoplay.setAttribute("aria-pressed", "false");
        btnAutoplay.textContent = "Tự trượt demo";
      }

      btnAutoplay.addEventListener("click", function () {
        if (playing) {
          stopPlay();
          return;
        }
        playing = true;
        btnAutoplay.classList.add("is-primary");
        btnAutoplay.setAttribute("aria-pressed", "true");
        btnAutoplay.textContent = "Dừng trượt";
        var start = performance.now();
        function tick(now) {
          if (!playing) return;
          var elapsed = (now - start) / 1000;
          var pos = 50 + Math.sin(elapsed * 1.4) * 46;
          setSplit(pos);
          rafId = requestAnimationFrame(tick);
        }
        rafId = requestAnimationFrame(tick);
      });

      setSplit(50);
    })();
  </script>
</body>
</html>
`;
}

async function tryRenderMp4(storyHtmlPath, mp4OutPath) {
    // Check FFmpeg availability
    const ff = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    if (ff.error || ff.status !== 0) {
        return { rendered: false, reason: 'FFmpeg not found in PATH; Interactive HTML slider was still generated.' };
    }
    let pw = null;
    for (const pkg of ['playwright', 'playwright-core']) {
        try {
            const mod = require(pkg);
            if (mod && mod.chromium) { pw = mod; break; }
        } catch {
            // Optional dependency
        }
    }
    if (!pw) {
        return { rendered: false, reason: 'Playwright not installed; Interactive HTML slider was still generated.' };
    }

    const tmpFramesDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-story-mp4-'));
    let browser = null;
    try {
        browser = await pw.chromium.launch({ headless: true });
        const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
        await page.goto(pathToFileURL(storyHtmlPath).href, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(300);

        const totalFrames = 30;
        for (let i = 0; i < totalFrames; i++) {
            const pct = Math.round(95 - (i / (totalFrames - 1)) * 90);
            await page.evaluate((val) => {
                const input = document.getElementById('compare-slider');
                if (input) {
                    input.value = String(val);
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                }
            }, pct);
            await page.waitForTimeout(40);
            const frameFile = path.join(tmpFramesDir, `frame-${String(i).padStart(3, '0')}.png`);
            await page.screenshot({ path: frameFile });
        }

        const resolvedMp4 = path.resolve(mp4OutPath);
        fs.mkdirSync(path.dirname(resolvedMp4), { recursive: true });
        const enc = spawnSync('ffmpeg', [
            '-y',
            '-framerate', '10',
            '-i', path.join(tmpFramesDir, 'frame-%03d.png'),
            '-c:v', 'libx264',
            '-pix_fmt', 'yuv420p',
            '-movflags', '+faststart',
            resolvedMp4
        ], { stdio: 'pipe' });

        if (enc.status !== 0) {
            return { rendered: false, reason: `FFmpeg exited with code ${enc.status}` };
        }
        return { rendered: true, mp4Path: resolvedMp4, frames: totalFrames };
    } catch (err) {
        return { rendered: false, reason: `MP4 capture skipped: ${err.message || err}` };
    } finally {
        if (browser) {
            try { await browser.close(); } catch { /* ignore */ }
        }
        fs.rmSync(tmpFramesDir, { recursive: true, force: true });
    }
}

/**
 * Export an offline Interactive Before/After Slider HTML story (and optional MP4 when Playwright + FFmpeg are available).
 * @param {Object} options { before, after, passes?, title?, outPath?, mp4Path? }
 */
export async function exportBeforeAfterStory(options = {}) {
    if (!options.before || !options.after) {
        throw new Error('exportBeforeAfterStory requires both `before` and `after` HTML file paths or HTML strings.');
    }

    const beforeFrame = loadHtmlInput(options.before, 'Before');
    const afterFrame = loadHtmlInput(options.after, 'After');
    const passList = Array.isArray(options.passes) ? options.passes : [];
    const passFrames = passList.map((p, i) => loadHtmlInput(p, `Pass ${i + 1}`));
    const title = options.title || 'Lột Xác Giao Diện Trước / Sau (Unslop-VN)';

    const [beforeMetrics, afterMetrics] = await Promise.all([
        measureFrameMetrics(beforeFrame),
        measureFrameMetrics(afterFrame)
    ]);

    const metrics = {
        before: beforeMetrics,
        after: afterMetrics,
        delta: {
            uiScore: afterMetrics.uiScore - beforeMetrics.uiScore,
            vnCopyScore: afterMetrics.vnCopyScore - beforeMetrics.vnCopyScore,
            shipScore: afterMetrics.shipScore - beforeMetrics.shipScore,
            floorFails: afterMetrics.floorFails - beforeMetrics.floorFails,
            reflexFails: afterMetrics.reflexFails - beforeMetrics.reflexFails
        }
    };

    const html = renderStoryHtml({ title, beforeFrame, afterFrame, passFrames, metrics });

    let outputPath = null;
    if (options.outPath) {
        outputPath = path.resolve(options.outPath);
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, html, 'utf-8');
    }

    let mp4Result = null;
    if (options.mp4Path) {
        let htmlForVideo = outputPath;
        let cleanupTmp = null;
        if (!htmlForVideo) {
            cleanupTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vdh-story-html-'));
            htmlForVideo = path.join(cleanupTmp, 'story.html');
            fs.writeFileSync(htmlForVideo, html, 'utf-8');
        }
        mp4Result = await tryRenderMp4(htmlForVideo, options.mp4Path);
        if (cleanupTmp) fs.rmSync(cleanupTmp, { recursive: true, force: true });
    }

    return {
        ok: true,
        title,
        outputPath,
        passCount: passFrames.length,
        metrics,
        mp4: mp4Result,
        html
    };
}

// CLI Entrypoint
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
    const argv = process.argv.slice(2);
    const getVal = (flag, fallback = null) => {
        const idx = argv.indexOf(flag);
        return (idx !== -1 && argv[idx + 1] && !argv[idx + 1].startsWith('--')) ? argv[idx + 1] : fallback;
    };
    const before = getVal('--before');
    const after = getVal('--after');
    const outPath = getVal('--out', 'story-before-after.html');
    const mp4Path = getVal('--mp4', null);
    const title = getVal('--title', 'Lột Xác Giao Diện Trước / Sau (Unslop-VN)');
    const passesRaw = getVal('--passes', '');
    const passes = passesRaw ? passesRaw.split(',').map(s => s.trim()).filter(Boolean) : [];
    const asJson = argv.includes('--json');

    if (!before || !after) {
        console.error('Usage: node scripts/story-export.mjs --before <before.html> --after <after.html> [--out story.html] [--passes p1.html,p2.html] [--title "..."] [--mp4 out.mp4] [--json]');
        process.exit(1);
    }

    exportBeforeAfterStory({ before, after, passes, title, outPath, mp4Path })
        .then(res => {
            if (asJson) {
                const { html: _omitted, ...summary } = res;
                console.log(JSON.stringify(summary, null, 2));
            } else {
                console.log(`✅ Interactive Before/After Story exported -> ${res.outputPath}`);
                console.log(`   UI Score: ${res.metrics.before.uiScore} -> ${res.metrics.after.uiScore} (${res.metrics.delta.uiScore >= 0 ? '+' : ''}${res.metrics.delta.uiScore})`);
                console.log(`   VN Copy : ${res.metrics.before.vnCopyScore} -> ${res.metrics.after.vnCopyScore} (${res.metrics.delta.vnCopyScore >= 0 ? '+' : ''}${res.metrics.delta.vnCopyScore})`);
                console.log(`   ShipCheck: ${res.metrics.before.shipScore} -> ${res.metrics.after.shipScore} (${res.metrics.delta.shipScore >= 0 ? '+' : ''}${res.metrics.delta.shipScore})`);
                if (res.mp4) {
                    console.log(res.mp4.rendered ? `   MP4 Video: ${res.mp4.mp4Path}` : `   MP4 Notice: ${res.mp4.reason}`);
                }
            }
            process.exit(0);
        })
        .catch(err => {
            console.error(`❌ Story export failed: ${err.message || err}`);
            process.exit(1);
        });
}

export default {
    exportBeforeAfterStory
};
