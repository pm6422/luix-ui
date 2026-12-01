#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const warnOnly = args.includes("--warn");
const targetArg = args.find((arg) => !arg.startsWith("-")) || "src";
const rootDir = path.resolve(process.cwd(), targetArg);

if (!fs.existsSync(rootDir)) {
  console.error(`[luix-style-lint] Directory not found: ${rootDir}`);
  process.exit(1);
}

const RULES = [
  {
    id: "forbidden-palette",
    message:
      "Avoid non-whitelisted Tailwind palettes (use monochrome tokens or emerald/rose/amber/blue).",
    exts: new Set([".tsx", ".ts", ".jsx", ".js"]),
    re: /\b(?:bg|text|border|ring|from|to|via|fill|stroke)-(?:indigo|purple|violet|pink|fuchsia|cyan|lime)-\d{2,3}\b/g,
  },
  {
    id: "hardcoded-hex",
    message:
      "Avoid hardcoded hex color utility classes; use semantic design tokens instead.",
    exts: new Set([".tsx", ".ts", ".jsx", ".js"]),
    re: /\b(?:bg|text|border|ring|fill|stroke)-\[#[0-9a-fA-F]{3,8}\]/g,
  },
  {
    id: "single-theme-border",
    message:
      "Avoid single-theme border-white/* or border-black/*; use border-border/* instead.",
    exts: new Set([".tsx", ".ts", ".jsx", ".js"]),
    re: /\bborder-(?:white|black)\/\d+/g,
  },
  {
    id: "token-redef",
    message:
      "Do not redefine base @luixtech/ui semantic CSS variables in application CSS.",
    exts: new Set([".css"]),
    re: /--(?:background|foreground|primary|card|muted|border|radius)\s*:/g,
  },
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name === "node_modules" ||
        entry.name === "dist" ||
        full.includes(`${path.sep}components${path.sep}ui`)
      ) {
        continue;
      }
      walk(full, files);
    } else {
      files.push(full);
    }
  }
  return files;
}

const files = walk(rootDir);
const violations = [];

for (const file of files) {
  const ext = path.extname(file);
  const content = fs.readFileSync(file, "utf8");

  // File-level opt-out for intentional brand artwork / domain color pickers
  if (content.slice(0, 300).includes("luix-style-ignore")) {
    continue;
  }

  const lines = content.split("\n");
  const rel = path.relative(process.cwd(), file);

  for (const rule of RULES) {
    if (!rule.exts.has(ext)) continue;
    lines.forEach((line, idx) => {
      if (line.includes("luix-style-ignore")) return;
      const matches = line.match(rule.re);
      if (matches) {
        violations.push({
          file: rel,
          line: idx + 1,
          rule: rule.id,
          matches: [...new Set(matches)],
          message: rule.message,
        });
      }
    });
  }
}

if (violations.length === 0) {
  console.log(
    `[luix-style-lint] Passed (${files.length} files scanned, 0 violations).`,
  );
  process.exit(0);
}

const counts = {};
for (const v of violations) {
  counts[v.rule] = (counts[v.rule] || 0) + 1;
}

console.log(
  `[luix-style-lint] Found ${violations.length} violation(s) across ${files.length} files: ${JSON.stringify(counts)}`,
);
for (const v of violations) {
  console.log(
    `  ${v.file}:${v.line} [${v.rule}] ${v.matches.join(", ")} — ${v.message}`,
  );
}

if (warnOnly) {
  console.log("[luix-style-lint] Running in --warn mode; exiting with 0.");
  process.exit(0);
}

process.exit(1);
