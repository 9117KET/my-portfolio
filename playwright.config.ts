import { defineConfig, devices } from "@playwright/test";

// Smoke tests run against the production build served by `vite preview`.
// Port 4321 keeps clear of the dev server ports (5173, 5174).
// E2E_PORT and E2E_OUTDIR let two runs share one checkout without colliding.
const port = process.env.E2E_PORT ?? "4321";
const outDir = process.env.E2E_OUTDIR ?? "dist";
const origin = `http://localhost:${port}`;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  outputDir: process.env.E2E_OUTDIR ? `test-results-${port}` : "test-results",
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: origin,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: `npm run build -- --outDir ${outDir} && npm run preview -- --outDir ${outDir} --port ${port} --strictPort`,
    url: origin,
    // Never attach to a server that is already on the port: it may be another app.
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
