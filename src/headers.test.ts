import { describe, expect, it } from "vitest";
import vercel from "../vercel.json";

// The production headers. vite.config.ts serves the same set from
// `vite preview`, so the end-to-end tests also run under this policy.
const site = vercel.headers.find((rule) => rule.source === "/(.*)");
const header = (key: string) =>
  site?.headers.find((h) => h.key.toLowerCase() === key.toLowerCase())?.value;

function directives(csp: string): Map<string, string[]> {
  return new Map(
    csp
      .split(";")
      .map((part) => part.trim().split(/\s+/))
      .filter((words) => words[0])
      .map(([name, ...values]) => [name, values]),
  );
}

describe("vercel.json headers", () => {
  const csp = directives(header("Content-Security-Policy") ?? "");

  it("has a Content Security Policy on every path", () => {
    expect(csp.size).toBeGreaterThan(0);
  });

  it("runs scripts from this site only, with no inline script", () => {
    expect(csp.get("script-src")).toEqual(["'self'"]);
  });

  it("names no third-party origin except the Spotify frame", () => {
    for (const [name, values] of csp) {
      const origins = values.filter((v) => !v.startsWith("'"));
      if (name === "frame-src") {
        expect(origins).toEqual(["https://open.spotify.com"]);
      } else if (name === "img-src") {
        expect(origins).toEqual(["data:"]);
      } else {
        expect(origins, name).toEqual([]);
      }
    }
  });

  it("allows no Google font origin and no connection elsewhere", () => {
    expect(header("Content-Security-Policy")).not.toMatch(/google/i);
    expect(csp.get("connect-src")).toEqual(["'self'"]);
    expect(csp.get("font-src")).toEqual(["'self'"]);
  });

  it("blocks framing, plugins and base or form hijacks", () => {
    expect(csp.get("frame-ancestors")).toEqual(["'none'"]);
    expect(csp.get("object-src")).toEqual(["'none'"]);
    expect(csp.get("base-uri")).toEqual(["'self'"]);
    expect(csp.get("form-action")).toEqual(["'self'"]);
  });

  it("keeps the other security headers, HSTS without preload", () => {
    expect(header("X-Content-Type-Options")).toBe("nosniff");
    expect(header("X-Frame-Options")).toBe("DENY");
    expect(header("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(header("Permissions-Policy")).toContain("camera=()");
    expect(header("Strict-Transport-Security")).toMatch(/^max-age=\d+/);
    expect(header("Strict-Transport-Security")).not.toContain("preload");
    expect(header("X-XSS-Protection")).toBeUndefined();
  });
});
