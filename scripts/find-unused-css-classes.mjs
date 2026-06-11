import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";

const root = process.cwd();

const ignoredDirs = new Set([
  "node_modules",
  ".next",
  ".git",
  "out",
  "dist",
  "build",
  "coverage",
]);

const cssExts = [".css"];
const sourceExts = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".mdx",
  ".html",
]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignoredDirs.has(entry.name)) {
        walk(path.join(dir, entry.name), files);
      }
      continue;
    }

    files.push(path.join(dir, entry.name));
  }

  return files;
}

function normalize(filePath) {
  return path.relative(root, filePath).replaceAll("\\", "/");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildExactClassRegex(className) {
  return new RegExp(
    `(?<![A-Za-z0-9_-])${escapeRegExp(className)}(?![A-Za-z0-9_-])`,
    "g",
  );
}

function lineNumberForIndex(content, index) {
  return content.slice(0, index).split("\n").length;
}

function extractClassesFromSelector(selector) {
  const classes = new Set();

  // Captures .class-name and escaped CSS class names like .hover\:thing
  const classRegex = /\.((?:\\.|[-_a-zA-Z0-9\u00A0-\uFFFF])+)/g;

  let match;
  while ((match = classRegex.exec(selector))) {
    const raw = match[1];

    // Avoid accidental numeric matches like .5rem if parser sees weird CSS.
    if (/^\d/.test(raw)) continue;

    const cleaned = raw.replaceAll("\\", "");

    if (!cleaned) continue;
    if (cleaned.startsWith("-")) continue;

    classes.add(cleaned);
  }

  return classes;
}

const allFiles = walk(root);

const cssFiles = allFiles.filter((file) =>
  cssExts.some((ext) => file.endsWith(ext)),
);

const sourceFiles = allFiles.filter((file) =>
  sourceExts.has(path.extname(file)),
);

const classDefinitions = new Map();

for (const cssFile of cssFiles) {
  const css = fs.readFileSync(cssFile, "utf8");

  let rootNode;
  try {
    rootNode = postcss.parse(css, { from: cssFile });
  } catch (error) {
    console.warn(`Could not parse CSS: ${normalize(cssFile)}`);
    console.warn(`  ${error.message}`);
    continue;
  }

  rootNode.walkRules((rule) => {
    if (!rule.selector) return;

    const classes = extractClassesFromSelector(rule.selector);

    for (const className of classes) {
      const existing = classDefinitions.get(className) ?? [];

      existing.push({
        cssFile,
        line: rule.source?.start?.line ?? "?",
        selector: rule.selector,
      });

      classDefinitions.set(className, existing);
    }
  });
}

const sourceCache = sourceFiles.map((file) => ({
  file,
  content: fs.readFileSync(file, "utf8"),
}));

const usedClasses = new Map();

for (const className of classDefinitions.keys()) {
  const regex = buildExactClassRegex(className);
  const hits = [];

  for (const source of sourceCache) {
    regex.lastIndex = 0;

    let match;
    while ((match = regex.exec(source.content))) {
      hits.push({
        file: source.file,
        line: lineNumberForIndex(source.content, match.index),
      });

      if (hits.length >= 10) break;
    }

    if (hits.length >= 10) break;
  }

  if (hits.length > 0) {
    usedClasses.set(className, hits);
  }
}

const unused = [...classDefinitions.entries()]
  .filter(([className]) => !usedClasses.has(className))
  .sort(([a], [b]) => a.localeCompare(b));

const used = [...classDefinitions.entries()]
  .filter(([className]) => usedClasses.has(className))
  .sort(([a], [b]) => a.localeCompare(b));

console.log("CSS CLASS AUDIT");
console.log("===============");
console.log(`CSS files scanned: ${cssFiles.length}`);
console.log(`Source files scanned: ${sourceFiles.length}`);
console.log(`Unique CSS classes defined: ${classDefinitions.size}`);
console.log(`Classes found in source files: ${used.length}`);
console.log(`Classes NOT found in source files: ${unused.length}`);
console.log("");

console.log("LIKELY UNUSED CSS CLASSES");
console.log("-------------------------");

if (unused.length === 0) {
  console.log("No obviously unused CSS classes found.");
} else {
  for (const [className, definitions] of unused) {
    console.log(`\n.${className}`);

    for (const def of definitions.slice(0, 6)) {
      console.log(`  defined at ${normalize(def.cssFile)}:${def.line}`);
      console.log(`  selector: ${def.selector}`);
    }

    if (definitions.length > 6) {
      console.log(`  ...and ${definitions.length - 6} more definitions`);
    }
  }
}

console.log("");
console.log("NOTES");
console.log("-----");
console.log(
  "1. This detects classes defined in CSS but not found in JS/TS/JSX/TSX/MDX/HTML source.",
);
console.log(
  "2. Review before deleting. Dynamic class names can fool this script.",
);
console.log(
  "3. If you build classes like `press-${type}` or `status-${state}`, this script may mark them unused.",
);
console.log("4. After deleting CSS, run: npm run build");
