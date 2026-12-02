#!/usr/bin/env node
// Soát câu chữ của kho spec references/app-ui-ux trước khi giao: bắt những câu nói màu, mức nặng của nút
// mà không trỏ về luật gốc, và những lý lẽ chủ dự án đã bác (references/app-ui-ux/locked-rules.md) quay lại trong spec.
// Máy chỉ bắt được chữ, không hiểu nghĩa: không báo gì chưa chắc là đúng, báo thì phải đọc lại.
//
//   node scripts/lint-skill.mjs              chỉ các dòng mới thêm/sửa so với HEAD
//   node scripts/lint-skill.mjs --all        toàn bộ file .md của references/app-ui-ux (để rà lại)
//   node scripts/lint-skill.mjs <file.md>…   toàn bộ các file chỉ định
//
// Chạy từ gốc repo vibe-design-harness. Có lỗi thì thoát mã 1.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const skillDir = "references/app-ui-ux";

// Lý lẽ từng dẫn tới bản sai (locked-rules.md, dòng 1 và 3).
const rejectedArgumentPattern =
  /không mất (dữ liệu|gì)|lấy lại được|nối lại được|dùng (được )?tới hết kỳ|nhiều app (để|làm)|số đông (để|làm) (nó )?trung tính/i;
// Câu đang hạ một việc xuống trung tính.
const downgradePattern = /không đỏ|trung tính|không `?rose|icon xám|nút (xác nhận )?`?primary`? đen/i;
// Câu đang ghi lại chính lý lẽ đó để bác nó, không phải dùng nó.
const rebuttalPattern = /bác|đã dính|chưa đủ|không làm .{0,40}hết nguy hiểm|vẫn đỏ|đừng dùng lại|không lật/i;

// Câu quyết màu nguy hiểm cho một nút hay một hộp.
const dangerDecisionPattern =
  /không đỏ|nút nguy hiểm|isDestructive|nền `?rose-500\/1[05]|chữ `?rose-700|đỏ như hộp xoá|không `?rose/i;
// Câu chọn nút nền đặc.
const primaryDecisionPattern = /(là|thành|sang|dùng) (nút )?`primary`(?!-)|(một|duy nhất) nút `primary`|nút `primary` (duy nhất|["“])|`primary` "/;
// "Không đỏ" của một thứ không phải hành động (tiêu đề lỗi, chấm chưa đọc, câu "đã dừng") dựa vào luật màu
// mang nghĩa (M4, M7, M30), không phải I4: gắn I4 vào đó là sai nghĩa.
const dangerRulePattern = /\bI4\b|\bM(4|7|30)\b|locked-rules/;
const primaryRulePattern = /\bI[23]\b|ngoại lệ có tên|locked-rules/;

function listSkillMarkdown(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory).flatMap((name) => {
    const filePath = join(directory, name);

    if (statSync(filePath).isDirectory()) return listSkillMarkdown(filePath);

    return filePath.endsWith(".md") ? [filePath] : [];
  });
}

// Số dòng (tính từ 1) đã thêm hoặc sửa trong mỗi file so với HEAD, kể cả file chưa track.
function collectChangedLines() {
  const changedLines = new Map();
  const diff = execFileSync("git", ["diff", "HEAD", "--unified=0", "--no-color", "--", skillDir], {
    encoding: "utf8",
  });
  let currentFile = "";

  for (const line of diff.split("\n")) {
    if (line.startsWith("+++ ")) {
      currentFile = line.slice(4).replace(/^b\//, "");
      continue;
    }

    const hunk = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);

    if (hunk && currentFile.endsWith(".md")) {
      const start = Number(hunk[1]);
      const count = hunk[2] === undefined ? 1 : Number(hunk[2]);
      const lines = changedLines.get(currentFile) ?? new Set();

      for (let offset = 0; offset < count; offset++) lines.add(start + offset);
      changedLines.set(currentFile, lines);
    }
  }

  const untracked = execFileSync("git", ["ls-files", "--others", "--exclude-standard", "--", skillDir], {
    encoding: "utf8",
  })
    .split("\n")
    .filter((filePath) => filePath.endsWith(".md"));

  for (const filePath of untracked) changedLines.set(filePath, "all");

  return changedLines;
}

function splitBlocks(text) {
  const blocks = [];
  let current = null;
  let parents = [];
  let sectionText = "";
  let isInCodeFence = false;

  text.split("\n").forEach((line, index) => {
    const lineNumber = index + 1;

    if (/^\s*```/.test(line)) {
      isInCodeFence = !isInCodeFence;
      current = null;
      parents = [];
      return;
    }

    if (isInCodeFence) return;

    if (!line.trim()) {
      current = null;
      parents = [];
      return;
    }

    if (/^\*\*[A-Z]\d+[a-z]?\.|^#/.test(line)) sectionText = line;

    const isBullet = /^\s*([-*]|\d+\.)\s/.test(line);
    const isBlockStart = isBullet || /^\s*\||^#/.test(line);

    if (isBlockStart || !current) {
      const indent = isBullet ? line.match(/^\s*/)[0].length : -1;

      parents = parents.filter((parent) => parent.indent < indent);
      current = {
        startLine: lineNumber,
        endLine: lineNumber,
        text: line,
        indent,
        contextText: [sectionText, ...parents.map((parent) => parent.text)].join("\n"),
      };
      blocks.push(current);
      parents.push(current);
      return;
    }

    current.endLine = lineNumber;
    current.text += `\n${line}`;
  });

  return blocks;
}

function lintBlock(block) {
  const problems = [];
  const { text } = block;
  const fullText = `${block.contextText}\n${text}`;
  const textWithoutNegatedPrimary = text.replace(/không[^.;:]{0,60}`primary`/gi, "");

  if (rejectedArgumentPattern.test(text) && downgradePattern.test(text) && !rebuttalPattern.test(fullText)) {
    problems.push(
      'Dùng lý lẽ đã bị bác để hạ một việc xuống trung tính ("không mất dữ liệu", "lấy lại được", "tới hết kỳ"…). Xét lại ba câu của I4, xem locked-rules.md.',
    );
  }

  if (dangerDecisionPattern.test(text) && !dangerRulePattern.test(fullText)) {
    problems.push("Quyết màu nguy hiểm (đỏ hay không đỏ) mà không ghi mã I4 trong khối này hay khối cha.");
  }

  if (primaryDecisionPattern.test(textWithoutNegatedPrimary) && !primaryRulePattern.test(fullText)) {
    problems.push('Chọn nút `primary` mà không ghi I2/I3 (hay "ngoại lệ có tên") trong khối này hay khối cha.');
  }

  return problems;
}

function lintFile(filePath, changedLines) {
  const blocks = splitBlocks(readFileSync(filePath, "utf8"));
  const findings = [];

  for (const block of blocks) {
    if (changedLines !== "all") {
      let isTouched = false;

      for (let line = block.startLine; line <= block.endLine; line++) {
        if (changedLines.has(line)) isTouched = true;
      }

      if (!isTouched) continue;
    }

    for (const problem of lintBlock(block)) findings.push({ path: filePath, line: block.startLine, problem, text: block.text });
  }

  return findings;
}

const args = process.argv.slice(2);
const isAll = args.includes("--all");
const explicitFiles = args.filter((arg) => !arg.startsWith("--"));
let targets;

if (explicitFiles.length) targets = new Map(explicitFiles.map((filePath) => [filePath, "all"]));
else if (isAll) targets = new Map(listSkillMarkdown(skillDir).map((filePath) => [filePath, "all"]));
else targets = collectChangedLines();

// Kiểm tra version hợp lệ từ package.json (và đối chiếu VERSION trong skillDir nếu có).
function lintVersionFiles() {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const pkgVersion = String(pkg.version || "").trim();
  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(pkgVersion)) {
    return [
      {
        path: "package.json",
        line: 1,
        problem: `Version trong package.json không hợp lệ (${pkgVersion}).`,
        text: pkgVersion,
      },
    ];
  }

  const versionFilePath = join(skillDir, "VERSION");
  if (!existsSync(versionFilePath)) return [];

  const skillVersion = readFileSync(versionFilePath, "utf8").trim();
  if (pkgVersion === skillVersion) return [];

  return [
    {
      path: versionFilePath,
      line: 1,
      problem: `VERSION (${skillVersion}) lệch package.json (${pkgVersion}): tăng version thì sửa cả hai.`,
      text: skillVersion,
    },
  ];
}

// Trần cỡ file (KB): SKILL.md và bộ "luôn mở" cần giữ gọn để tránh phình ngữ cảnh.
const skillFileLimitKb = 48;
const alwaysOpenLimitKb = 95;
const referenceFileLimitKb = 70;
const alwaysOpenFiles = ["principles.md", "budgets.md", "brand-tokens.md", "checklist.md", "locked-rules.md"];
const filesWaitingSplit = new Set([]);

function lintFileSizes() {
  const findings = [];
  const toKb = (byteCount) => Math.round(byteCount / 1024);
  const skillPath = existsSync(join(skillDir, "SKILL.md")) ? join(skillDir, "SKILL.md") : "SKILL.md";
  if (existsSync(skillPath)) {
    const skillKb = toKb(statSync(skillPath).size);
    if (skillKb > skillFileLimitKb) {
      findings.push({ path: skillPath, line: 1, problem: `SKILL.md ${skillKb}KB, trần ${skillFileLimitKb}KB.`, text: "" });
    }
  }

  const presentAlwaysOpen = alwaysOpenFiles.filter((fileName) => existsSync(join(skillDir, fileName)));
  const alwaysOpenKb = toKb(
    presentAlwaysOpen.reduce((total, fileName) => total + statSync(join(skillDir, fileName)).size, 0),
  );

  if (alwaysOpenKb > alwaysOpenLimitKb) {
    findings.push({
      path: skillDir,
      line: 1,
      problem: `Bộ luôn mở (${presentAlwaysOpen.join(", ")}) ${alwaysOpenKb}KB, trần ${alwaysOpenLimitKb}KB.`,
      text: "",
    });
  }

  for (const filePath of listSkillMarkdown(skillDir)) {
    const fileKb = toKb(statSync(filePath).size);
    const relativePath = relative(skillDir, filePath);

    if (fileKb > referenceFileLimitKb && !filesWaitingSplit.has(relativePath)) {
      findings.push({ path: filePath, line: 1, problem: `${relativePath} ${fileKb}KB, trần ${referenceFileLimitKb}KB.`, text: "" });
    }
  }

  return findings;
}

// locked-rules.md là chỗ ghi các lý lẽ đã bác, chính nó không phải spec.
const findings = [...targets]
  .filter(([filePath]) => !filePath.endsWith("locked-rules.md"))
  .flatMap(([filePath, changedLines]) => lintFile(filePath, changedLines))
  .concat(lintVersionFiles())
  .concat(lintFileSizes());

if (!findings.length) {
  console.log(`lint-skill: không bắt được câu nào (${targets.size} file). Máy chỉ đọc chữ, vẫn phải tự đọc lại.`);
  process.exit(0);
}

for (const finding of findings) {
  const excerpt = finding.text.replace(/\s+/g, " ").slice(0, 220);

  console.log(`${relative(process.cwd(), finding.path)}:${finding.line}\n  ${finding.problem}\n  > ${excerpt}\n`);
}

console.log(`lint-skill: ${findings.length} chỗ cần đọc lại.`);
process.exit(1);
