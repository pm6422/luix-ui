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

const TAG_RULE = {
  id: "own-corners",
  message:
    "Use the default corners of @luixtech/ui for input fields and buttons (rounded-full and rounded-*-none are allowed).",
};
const TAG_EXTS = new Set([".tsx", ".jsx"]);
const TAG_RE = /<(?:Input|SelectTrigger|Textarea|Button|LoadingButton)(?=[\s/>])/g;
const CORNER_RE =
  /(?<![\w-])rounded(?:-(?:[trblse]|[tb][lr]|[se][se]))?(?:-(?:xs|sm|md|lg|xl|\dxl|\[[^\]]*\]))?(?![\w-])/g;

const ICON_LIBRARY_RULE = {
  id: "icon-library",
  message: "Use the icons of @phosphor-icons/react.",
};
const ICON_LIBRARY_RE =
  /\bfrom\s*["'](?:@solar-icons\/react|solar-icon-set|lucide-react)(?:\/[^"']*)?["']/g;

const ADD_ICON_RULE = {
  id: "add-icon",
  message: 'Use <PlusIcon weight="regular" /> for adding and creating.',
};
const ADD_ICON_RE = /\bPlus(?:Circle|Square)Icon\b/g;

const ICON_WEIGHT_RULE = {
  id: "icon-weight",
  message:
    'Icons made of lines need weight="regular" (or "bold" for tiny marks), as the default "fill" turns many of them into solid shapes.',
};
const PHOSPHOR_IMPORT_RE =
  /import\s*\{([^}]*)\}\s*from\s*["']@phosphor-icons\/react["']/g;
const LINE_ICON_RE =
  /^(?:Plus|Minus|X|Checks?|List|ListChecks|ListBullets|Link|LinkSimple|CircleNotch|Waveform|Fingerprint|ChartLine(?:Up|Down)?|DotsThree(?:Vertical)?|DotsSix(?:Vertical)?|MagnifyingGlass(?:Plus|Minus)?|Sort(?:Ascending|Descending)|Trend(?:Up|Down)|Caret(?:Double)?(?:Up|Down|Left|Right)|CaretUpDown|Arrows?(?!.*(?:Circle|Fat))[A-Z]\w*)Icon$/;

/** The index after the string, comment or bracket that starts at i, or i + 1 for other characters. */
function skip(text, i) {
  const char = text[i];
  if (char === '"' || char === "'" || char === "`") {
    for (i++; i < text.length && text[i] !== char; ) {
      if (text[i] === "\\") i += 2;
      else if (char === "`" && text.startsWith("${", i)) i = skip(text, i + 1);
      else i++;
    }
    return i + 1;
  }
  if (text.startsWith("/*", i)) {
    const end = text.indexOf("*/", i + 2);
    return end < 0 ? text.length : end + 2;
  }
  if (text.startsWith("//", i)) {
    const end = text.indexOf("\n", i);
    return end < 0 ? text.length : end;
  }
  if (char === "{") {
    for (i++; i < text.length && text[i] !== "}"; ) i = skip(text, i);
    return i + 1;
  }
  return i + 1;
}

/** An own attribute of the tag whose attributes start at i, not those of elements in its attributes. */
function findAttribute(text, i, name) {
  while (i < text.length && text[i] !== ">") {
    if (/\s/.test(text[i - 1]) && text.startsWith(`${name}=`, i)) {
      const start = i + name.length + 1;
      return { start, value: text.slice(start, skip(text, start)) };
    }
    i = skip(text, i);
  }
  return null;
}

/** Icons of another library, add buttons with another icon than the plus, and line icons without a weight. */
function findIconProblems(content) {
  const problems = [];
  const add = (rule, index, match) => problems.push({ rule, index, match });

  for (const found of content.matchAll(ICON_LIBRARY_RE)) {
    add(ICON_LIBRARY_RULE, found.index, found[0]);
  }

  const names = new Set();
  // Blanks of the same length keep the positions, so that imports are not reported.
  const code = content.replace(PHOSPHOR_IMPORT_RE, (statement, list) => {
    for (const name of list.split(",")) names.add(name.trim());
    return statement.replace(/[^\n]/g, " ");
  });

  for (const found of code.matchAll(ADD_ICON_RE)) {
    if (names.has(found[0])) add(ADD_ICON_RULE, found.index, found[0]);
  }
  for (const found of code.matchAll(/<(\w+Icon)(?=[\s/>])/g)) {
    if (
      names.has(found[1]) &&
      LINE_ICON_RE.test(found[1]) &&
      !findAttribute(code, found.index + found[0].length, "weight")
    ) {
      add(ICON_WEIGHT_RULE, found.index, found[1]);
    }
  }
  return problems;
}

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

  if (ext === ".tsx" || ext === ".ts" || ext === ".jsx" || ext === ".js") {
    for (const { rule, index, match } of findIconProblems(content)) {
      const idx = content.slice(0, index).split("\n").length - 1;
      if (lines[idx].includes("luix-style-ignore")) continue;
      violations.push({
        file: rel,
        line: idx + 1,
        rule: rule.id,
        matches: [match],
        message: rule.message,
      });
    }
  }

  if (!TAG_EXTS.has(ext)) continue;
  for (const tag of content.matchAll(TAG_RE)) {
    const className = findAttribute(
      content,
      tag.index + tag[0].length,
      "className",
    );
    if (!className) continue;
    for (const corner of className.value.matchAll(CORNER_RE)) {
      const idx =
        content.slice(0, className.start + corner.index).split("\n").length - 1;
      if (lines[idx].includes("luix-style-ignore")) continue;
      violations.push({
        file: rel,
        line: idx + 1,
        rule: TAG_RULE.id,
        matches: [corner[0]],
        message: TAG_RULE.message,
      });
    }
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
