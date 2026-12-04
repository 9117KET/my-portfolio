// Gzip size of what the home page loads, against the budget in CLAUDE.md
// (SDLC, Budgets).
//
//   node scripts/check-size.mjs [build folder]     (default: dist)
//
// JavaScript: every script and modulepreload in the built index.html, plus
// the lazy Home chunk, plus every chunk those import statically, followed
// recursively. Dynamic import() calls are not followed: they load other pages.
// Budget 106 kB gzip; the script exits 1 when the total is over it.
// 106 kB is the old site's like-for-like figure: the same rule run on the
// build before the redesign (index 3.16, vendor 45.23, router 21.08, helmet
// 5.28, About 3.69, PageShell 8.69, icons 19.00) gives 106.1 kB. The earlier
// 94 kB figure left out chunks the old home page loaded. The redesigned home
// page measured 99.31 kB when the budget was set.
//
// CSS: every stylesheet in index.html. The 5.89 kB baseline had no font
// rules, so the @font-face blocks are measured apart and the rest is
// compared with 5.89 kB. CSS is reported only; it never fails the check.
//
// kB is 1000 bytes and gzip uses zlib defaults, as in Vite's build output.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

export const JS_BUDGET_KB = 106;
export const CSS_BASELINE_KB = 5.89;

/**
 * @param {string} text
 * @returns {number} gzip size in bytes
 */
export function gzipSize(text) {
  return gzipSync(Buffer.from(text, "utf8")).length;
}

/**
 * @param {number} bytes
 * @returns {string}
 */
export function kb(bytes) {
  return (bytes / 1000).toFixed(2);
}

/**
 * Same-origin script, modulepreload and stylesheet paths in index.html.
 * @param {string} html
 * @returns {{ scripts: string[]; styles: string[] }}
 */
export function readIndexHtml(html) {
  /** @type {string[]} */
  const scripts = [];
  /** @type {string[]} */
  const styles = [];
  for (const match of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)) {
    scripts.push(match[1]);
  }
  for (const match of html.matchAll(/<link\b[^>]*>/g)) {
    const tag = match[0];
    const href = /\bhref="([^"]+)"/.exec(tag)?.[1];
    if (!href) continue;
    if (/\brel="modulepreload"/.test(tag)) scripts.push(href);
    if (/\brel="stylesheet"/.test(tag)) styles.push(href);
  }
  const local = (/** @type {string} */ path) =>
    path.startsWith("/") && !path.startsWith("//");
  return { scripts: scripts.filter(local), styles: styles.filter(local) };
}

/**
 * Relative paths a chunk imports statically: `import{a}from"./x.js"`,
 * `export{b}from"./y.js"` and the bare `import"./z.js"`: a quoted relative
 * `.js` path right after `from` or `import`. A dynamic `import("./page.js")`
 * has a parenthesis after `import` and never matches. One flat pattern, with
 * no nested repetition (ESLint security/detect-unsafe-regex).
 * @param {string} code
 * @returns {string[]}
 */
export function staticImports(code) {
  const pattern = /\b(?:from|import)\s*["'](\.{1,2}\/[^"']+\.js)["']/g;
  return [...code.matchAll(pattern)].map((match) => match[1]);
}

/**
 * @param {string} dir build folder
 * @returns {{ js: { file: string; bytes: number; shell: boolean }[]; css:{ file: string; total: number; fonts: number; rest: number }[] }}
 */
export function measure(dir) {
  const indexPath = resolve(dir, "index.html");
  if (!existsSync(indexPath)) {
    throw new Error(
      `No index.html in ${dir}. Build first: npx vite build --outDir ${dir}`,
    );
  }
  const { scripts, styles } = readIndexHtml(readFileSync(indexPath, "utf8"));
  if (!scripts.some((path) => path.startsWith("/assets/"))) {
    throw new Error(
      "index.html loads no script from /assets/: is this a Vite build?",
    );
  }

  const homeChunks = readdirSync(resolve(dir, "assets")).filter((name) =>
    /^Home-[\w-]+\.js$/.test(name),
  );
  if (homeChunks.length !== 1) {
    throw new Error(
      `Expected one assets/Home-*.js chunk, found ${homeChunks.length}: ${homeChunks.join(", ") || "none"}`,
    );
  }

  /** @type {Map<string, number>} */
  const js = new Map();
  /** @param {string[]} queue */
  const follow = (queue) => {
    while (queue.length > 0) {
      const path = /** @type {string} */ (queue.shift());
      if (js.has(path)) continue;
      const file = resolve(dir, `.${path}`);
      if (!existsSync(file))
        throw new Error(`${path} is referenced but not in ${dir}`);
      const code = readFileSync(file, "utf8");
      js.set(path, gzipSize(code));
      for (const relative of staticImports(code)) {
        queue.push(posix.join(posix.dirname(path), relative));
      }
    }
  };
  // First what every page loads (index.html and its imports), then the Home
  // chunk and what only it adds. The early 94 kB figure was summed over the
  // first set, so the split is printed for a like-for-like comparison.
  follow([...scripts]);
  const shell = new Set(js.keys());
  follow([`/assets/${homeChunks[0]}`]);

  const css = styles.map((path) => {
    const file = resolve(dir, `.${path}`);
    if (!existsSync(file))
      throw new Error(`${path} is referenced but not in ${dir}`);
    const text = readFileSync(file, "utf8");
    const fontFaces = text.match(/@font-face\s*\{[^}]*\}/g) ?? [];
    let rest = text;
    for (const block of fontFaces) rest = rest.replace(block, "");
    return {
      file: path,
      total: gzipSize(text),
      fonts: fontFaces.length > 0 ? gzipSize(fontFaces.join("")) : 0,
      rest: gzipSize(rest),
    };
  });

  return {
    js: [...js].map(([file, bytes]) => ({
      file,
      bytes,
      shell: shell.has(file),
    })),
    css,
  };
}

function main() {
  const dir = resolve(process.argv[2] ?? "dist");
  const { js, css } = measure(dir);

  const jsTotal = js.reduce((sum, chunk) => sum + chunk.bytes, 0);
  console.log(`Home page JavaScript (${dir}), gzip:`);
  for (const chunk of [...js].sort((a, b) => b.bytes - a.bytes)) {
    const where = chunk.shell ? "every page" : "home only";
    console.log(
      `  ${kb(chunk.bytes).padStart(7)} kB  ${where.padEnd(10)}  ${chunk.file}`,
    );
  }
  const shellTotal = js
    .filter((chunk) => chunk.shell)
    .reduce((sum, chunk) => sum + chunk.bytes, 0);
  console.log(
    `  ${kb(shellTotal).padStart(7)} kB  loaded by every page (index.html and its imports)`,
  );
  console.log(
    `  ${kb(jsTotal - shellTotal).padStart(7)} kB  added by the Home chunk`,
  );
  const jsOver = jsTotal > JS_BUDGET_KB * 1000;
  console.log(
    `  ${kb(jsTotal).padStart(7)} kB  total, budget ${JS_BUDGET_KB} kB: ${jsOver ? "OVER" : "within"}`,
  );

  console.log("CSS, gzip (reported, not gated):");
  for (const sheet of css) {
    console.log(
      `  ${sheet.file}: ${kb(sheet.total)} kB in all; ${kb(sheet.fonts)} kB @font-face rules; ${kb(sheet.rest)} kB without them, baseline ${CSS_BASELINE_KB} kB: ${sheet.rest > CSS_BASELINE_KB * 1000 ? "above" : "within"}`,
    );
  }

  if (jsOver) {
    console.error(
      `check-size: home page JavaScript is ${kb(jsTotal)} kB gzip, over ${JS_BUDGET_KB} kB`,
    );
    process.exit(1);
  }
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    main();
  } catch (error) {
    console.error(
      `check-size: ${error instanceof Error ? error.message : error}`,
    );
    process.exit(1);
  }
}
