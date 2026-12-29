import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "..");
const globals = readFileSync(join(root, "src/app/globals.css"), "utf8");
const imports = [...globals.matchAll(/@import\s+["']([^"']+\.css)["']/g)]
  .map((match) => resolve(root, "src/app", match[1]));
const failures = [];
for (const file of imports) {
  if (!existsSync(file)) failures.push(`CSS import does not exist: ${relative(root, file)}`);
}

function cssFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? cssFiles(path) : path.endsWith(".css") ? [path] : [];
  });
}

const uiRoot = join(root, "src/components/ui");
const uiCss = cssFiles(uiRoot);
const featureCss = cssFiles(join(root, "src/features"));
for (const file of [...uiCss, ...featureCss]) {
  if (!imports.includes(file)) failures.push(`CSS is not imported by globals.css: ${relative(root, file)}`);
  if (/^\s*:root\b/m.test(readFileSync(file, "utf8"))) {
    failures.push(`Global token declarations belong in src/styles/tokens.css: ${relative(root, file)}`);
  }
}
for (const file of uiCss) {
  if (file.split(sep).at(-1) !== "styles.css") {
    failures.push(`Reusable UI CSS must be named styles.css: ${relative(root, file)}`);
  }
}
const tokenIndex = imports.indexOf(join(root, "src/styles/tokens.css"));
const baseIndex = imports.indexOf(join(root, "src/styles/base.css"));
const shellIndex = imports.indexOf(join(root, "src/components/layouts/app-shell.css"));
const templateIndex = imports.indexOf(join(root, "src/components/templates/styles.css"));
const uiIndexes = uiCss.map((file) => imports.indexOf(file));
const featureIndexes = featureCss.map((file) => imports.indexOf(file));
if (tokenIndex < 0 || baseIndex <= tokenIndex || shellIndex <= baseIndex || templateIndex <= shellIndex ||
    uiIndexes.some((index) => index <= templateIndex)) {
  failures.push("Import tokens, base, shell, templates and reusable UI CSS in that order.");
}
if (featureIndexes.some((index) => index <= Math.max(...uiIndexes))) {
  failures.push("Import feature CSS after reusable UI CSS.");
}
if (new Set(imports).size !== imports.length) failures.push("Duplicate CSS imports in globals.css.");

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Style architecture checked: ${uiCss.length} UI stylesheets, ${featureCss.length} feature stylesheets.`);
}
