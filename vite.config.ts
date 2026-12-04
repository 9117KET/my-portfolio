import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

interface VercelConfig {
  headers: { source: string; headers: { key: string; value: string }[] }[];
}

// The production headers live in vercel.json. `vite preview` serves the same
// set, read from that file, so the end-to-end tests run under the exact
// Content Security Policy the host sends. The dev server gets them without
// the CSP: Vite injects an inline React refresh script that it would block.
const vercel = JSON.parse(
  readFileSync(new URL("./vercel.json", import.meta.url), "utf8"),
) as VercelConfig;
const siteHeaders = Object.fromEntries(
  (vercel.headers.find((rule) => rule.source === "/(.*)")?.headers ?? []).map(
    ({ key, value }) => [key, value],
  ),
);
if (!siteHeaders["Content-Security-Policy"]) {
  throw new Error("vercel.json has no Content-Security-Policy for /(.*)");
}
const devHeaders = Object.fromEntries(
  Object.entries(siteHeaders).filter(
    ([key]) => key !== "Content-Security-Policy",
  ),
);

/** The package path after the last node_modules segment, or null for app code. */
function packagePath(id: string): string | null {
  const parts = id.split(/node_modules[\\/]/);
  return parts.length > 1 ? parts[parts.length - 1].replace(/\\/g, "/") : null;
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    sourcemap: false,
    minify: "terser",
    rolldownOptions: {
      output: {
        // Three vendor chunks, matched by resolved module path rather than by
        // package name (the name form folded react into the router chunk
        // after the react-router 6.30 bump). Vite 8 bundles with Rolldown,
        // where `manualChunks` is deprecated; these groups replace it. A
        // group also captures what its modules import, so react goes first
        // (highest priority): the router and helmet groups cannot take it.
        codeSplitting: {
          groups: [
            {
              name: "vendor",
              priority: 3,
              test: (id) =>
                /^(?:react|react-dom|scheduler)\//.test(packagePath(id) ?? ""),
            },
            {
              name: "router",
              priority: 2,
              test: (id) =>
                /^(?:react-router|@remix-run)/.test(packagePath(id) ?? ""),
            },
            {
              name: "helmet",
              priority: 1,
              test: (id) => (packagePath(id) ?? "").startsWith("react-helmet"),
            },
          ],
        },
      },
    },
  },
  server: {
    headers: devHeaders,
  },
  preview: {
    headers: siteHeaders,
  },
});
