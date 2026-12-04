import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Date tests use date-only strings. Pinning the time zone makes them give the
// same day on a laptop in Berlin and on a CI runner in UTC.
process.env.TZ = "UTC";

// Unit tests run in jsdom. End-to-end specs live in e2e/ and run under
// Playwright, so they are excluded here, as are agent worktrees.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: [...configDefaults.exclude, "e2e/**", ".claude/**"],
    restoreMocks: true,
  },
});
