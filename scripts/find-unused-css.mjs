import fs from "node:fs";
import path from "node:path";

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

const sourceExts = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".mdx",
  ".html",
  ".css",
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

function normalize(p) {
  return path.normalize(p).replaceAll("\\", "/");
}

function stripQueryAndHash(value) {
  return value.split("?")[0].split("#")[0];
}

const allFiles = walk(root);

const cssFiles = allFiles
  .filter((file) => file.endsWith(".css"))
  .map((file) => path.resolve(file));

const sourceFiles = allFiles.filter((file) => {
  const ext = path.extname(file);
  return sourceExts.has(ext);
});

const usedCss = new Set();
const weakRefs = new Map();

const importRegexes = [
  // import "./x.css"; import styles from "./x.module.css";
  /import\s+(?:[^'"]+\s+from\s+)?["']([^"']+\.css(?:[?#][^"']*)?)["']/g,

  // await import("./x.css")
  /import\s*\(\s*["']([^"']+\.css(?:[?#][^"']*)?)["']\s*\)/g,

  // require("./x.css")
  /require\s*\(\s*["']([^"']+\.css(?:[?#][^"']*)?)["']\s*\)/g,

  // @import "./x.css"; or @import url("./x.css")
  /@import\s+(?:url\()?["']?([^"')]+\.css(?:[?#][^"')]+)?)["']?\)?/g,

  // <link href="/x.css">
  /href=["']([^"']+\.css(?:[?#][^"']*)?)["']/g,
];

for (const sourceFile of sourceFiles) {
  const sourceDir = path.dirname(sourceFile);
  const content = fs.readFileSync(sourceFile, "utf8");

  for (const regex of importRegexes) {
    regex.lastIndex = 0;

    let match;
    while ((match = regex.exec(content))) {
      const rawRef = stripQueryAndHash(match[1]);

      let resolved = null;

      if (rawRef.startsWith(".")) {
        resolved = path.resolve(sourceDir, rawRef);
      } else if (rawRef.startsWith("/")) {
        resolved = path.resolve(root, `.${rawRef}`);
      }

      if (resolved && fs.existsSync(resolved)) {
        usedCss.add(path.resolve(resolved));
      }
    }
  }

  // Weak fallback: catches weird string references, but do not trust blindly.
  for (const cssFile of cssFiles) {
    if (path.resolve(cssFile) === path.resolve(sourceFile)) continue;

    const cssName = path.basename(cssFile);
    if (content.includes(cssName)) {
      const list = weakRefs.get(cssFile) ?? [];
      list.push(path.relative(root, sourceFile));
      weakRefs.set(cssFile, list);
    }
  }
}

const unused = cssFiles.filter((file) => !usedCss.has(file));

console.log("CSS FILE AUDIT");
console.log("==============");
console.log(`Total CSS files: ${cssFiles.length}`);
console.log(`Definitely imported/referenced CSS files: ${usedCss.size}`);
console.log(`Not directly imported: ${unused.length}`);
console.log("");

if (unused.length === 0) {
  console.log("No obviously abandoned CSS files found.");
  process.exit(0);
}

console.log("POSSIBLY ABANDONED CSS FILES");
console.log("----------------------------");

for (const file of unused) {
  const rel = normalize(path.relative(root, file));
  const weak = weakRefs.get(file) ?? [];

  console.log(`\n${rel}`);

  if (weak.length > 0) {
    console.log("  Weak filename references found in:");
    for (const ref of weak.slice(0, 8)) {
      console.log(`  - ${normalize(ref)}`);
    }

    if (weak.length > 8) {
      console.log(`  - ...and ${weak.length - 8} more`);
    }

    console.log("  Status: REVIEW MANUALLY");
  } else {
    console.log("  Status: LIKELY UNUSED");
  }
}

console.log("");
console.log("Important:");
console.log("- This detects unused CSS files, not unused CSS selectors.");
console.log(
  "- Review before deleting. Dynamic imports and unusual build tricks can fool any script, because frontend code enjoys being haunted.",
);
console.log("- After deleting anything, run: npm run build");
