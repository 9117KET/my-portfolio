// Writes public/sitemap.xml from the route list, the project slugs in
// src/data/projects.ts and the post ids in src/data/blog-posts.ts.
// Runs in `prebuild`, so every build ships a sitemap that matches the data.
//
// The data files are TypeScript with extensionless imports, which Node cannot
// load without a loader. Rather than add a dependency, this script reads the
// `slug:` and `id:` fields with a regular expression and checks the result
// against a second field in the same objects (`group:` for projects,
// `content:` and `date:` for posts). If a check fails it exits 1 and the
// build stops, so a sitemap never silently drops a page.
//
// Output is deterministic: static pages and case studies carry no lastmod
// (they have no publication date), posts carry the date from
// blog-posts.ts. The file is only rewritten when its content changes.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** Canonical host, no trailing slash. Same value as `siteUrl` in src/data/constants.ts. */
export const HOST = "https://www.kinloephraim.com";

/** Pages with a fixed address. `/blog` is left out: it is the same page as `/writing`. */
export const STATIC_ROUTES = [
  "/",
  "/work",
  "/experience",
  "/writing",
  "/reading",
];

/** The site lists nine projects. Change this when a project is added or removed. */
export const EXPECTED_PROJECTS = 9;

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/**
 * Every string value of a field such as `slug: "x"`, one per line.
 * @param {string} source
 * @param {string} field
 * @returns {string[]}
 */
export function fieldValues(source, field) {
  const pattern = new RegExp(`^\\s*${field}:\\s*"([^"]*)"`, "gm");
  return [...source.matchAll(pattern)].map((match) => match[1]);
}

/**
 * "October 15, 2024" or "March 04, 2026" to "2024-10-15". Month names are
 * mapped by hand: `new Date(text)` reads local time and can shift the day.
 * @param {string} text
 * @returns {string}
 */
export function isoDate(text) {
  const match = /^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/.exec(text.trim());
  if (!match) throw new Error(`Unreadable post date "${text}"`);
  const month = MONTHS.indexOf(match[1].toLowerCase());
  const day = Number(match[2]);
  if (month < 0 || day < 1 || day > 31) {
    throw new Error(`Unreadable post date "${text}"`);
  }
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/**
 * @param {string} message
 * @returns {never}
 */
function fail(message) {
  throw new Error(`generate-sitemap: ${message}`);
}

/**
 * Project slugs, checked: one `group:` per `slug:`, the expected count, no
 * duplicates, URL-safe.
 * @param {string} source contents of src/data/projects.ts
 * @returns {string[]}
 */
export function readProjectSlugs(source) {
  const slugs = fieldValues(source, "slug");
  const groups = fieldValues(source, "group");
  if (slugs.length !== groups.length) {
    fail(
      `projects.ts has ${slugs.length} slug fields but ${groups.length} group fields`,
    );
  }
  if (slugs.length !== EXPECTED_PROJECTS) {
    fail(`expected ${EXPECTED_PROJECTS} project slugs, found ${slugs.length}`);
  }
  checkIds(slugs, "project slug");
  return slugs;
}

/**
 * Post ids with their dates, checked: one `content:` and one `date:` per
 * `id:`, no duplicates, URL-safe.
 * @param {string} source contents of src/data/blog-posts.ts
 * @returns {{ id: string; lastmod: string }[]}
 */
export function readPosts(source) {
  const ids = fieldValues(source, "id");
  const contents = fieldValues(source, "content");
  const dates = fieldValues(source, "date");
  if (ids.length === 0) fail("no post ids found in blog-posts.ts");
  if (ids.length !== contents.length || ids.length !== dates.length) {
    fail(
      `blog-posts.ts has ${ids.length} id, ${contents.length} content and ${dates.length} date fields`,
    );
  }
  checkIds(ids, "post id");
  return ids.map((id, index) => ({
    id,
    lastmod: isoDate(dates.at(index) ?? ""),
  }));
}

/**
 * @param {string[]} values
 * @param {string} label
 */
function checkIds(values, label) {
  const seen = new Set();
  for (const value of values) {
    if (!/^[A-Za-z0-9_-]+$/.test(value))
      fail(`${label} "${value}" is not URL-safe`);
    if (seen.has(value)) fail(`${label} "${value}" appears twice`);
    seen.add(value);
  }
}

/**
 * @param {{ slugs: string[]; posts: { id: string; lastmod: string }[] }} data
 * @returns {string}
 */
export function buildSitemap({ slugs, posts }) {
  /** @type {{ path: string; lastmod?: string }[]} */
  const entries = [
    ...STATIC_ROUTES.map((path) => ({ path })),
    ...slugs.map((slug) => ({ path: `/work/${slug}` })),
    ...posts.map((post) => ({
      path: `/blog/${post.id}`,
      lastmod: post.lastmod,
    })),
  ];

  const paths = new Set(entries.map((entry) => entry.path));
  if (paths.size !== entries.length) fail("a route appears twice");

  const urls = entries.map((entry) => {
    const lastmod = entry.lastmod
      ? `\n    <lastmod>${entry.lastmod}</lastmod>`
      : "";
    return `  <url>\n    <loc>${HOST}${entry.path}</loc>${lastmod}\n  </url>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

function main() {
  const projects = readFileSync(resolve(root, "src/data/projects.ts"), "utf8");
  const blogPosts = readFileSync(
    resolve(root, "src/data/blog-posts.ts"),
    "utf8",
  );
  const slugs = readProjectSlugs(projects);
  const posts = readPosts(blogPosts);
  const xml = buildSitemap({ slugs, posts });

  const target = resolve(root, "public/sitemap.xml");
  // Compare without line endings: git may check the file out with CRLF.
  const current = existsSync(target)
    ? readFileSync(target, "utf8").replace(/\r\n/g, "\n")
    : "";
  const total = STATIC_ROUTES.length + slugs.length + posts.length;
  if (current === xml) {
    console.log(`sitemap.xml unchanged: ${total} URLs`);
    return;
  }
  writeFileSync(target, xml);
  console.log(
    `sitemap.xml written: ${total} URLs (${STATIC_ROUTES.length} pages, ${slugs.length} case studies, ${posts.length} posts)`,
  );
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
