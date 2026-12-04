import { describe, expect, it } from "vitest";

// WCAG 2.x contrast, computed from the colour tokens in src/App.css, so the
// test checks the file the site ships and not a copy of it.
//
// The file is read from disk: Vitest blanks CSS imports (even "?raw") unless
// CSS processing is switched on, and the project has no @types/node, so fs
// is loaded by name and typed here.
const fsName = "node:fs";
const { readFileSync } = (await import(/* @vite-ignore */ fsName)) as {
  readFileSync: (path: string, encoding: "utf8") => string;
};
// Vitest runs from the repository root (vitest.config.ts).
const css = readFileSync("src/App.css", "utf8");

type Rgb = [number, number, number];
type Tokens = Map<string, Rgb>;

function block(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`No "${selector} {" block in App.css`);
  const end = css.indexOf("}", start);
  return css.slice(start, end);
}

function parseTokens(selector: string): Tokens {
  const tokens: Tokens = new Map();
  const line = /--([a-z-]+):\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*;/g;
  for (const m of block(selector).matchAll(line)) {
    tokens.set(m[1], [Number(m[2]), Number(m[3]), Number(m[4])]);
  }
  return tokens;
}

function get(tokens: Tokens, key: string): Rgb {
  const value = tokens.get(key);
  if (!value) throw new Error(`--${key} is missing`);
  return value;
}

function luminance([r, g, b]: Rgb): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const themes = {
  light: parseTokens(":root"),
  dark: parseTokens("html.dark"),
};

const backgrounds = ["ground", "surface"];

// Text pairs: 4.5:1 (WCAG 1.4.3).
const textPairs: [string, string][] = [
  ...["ink", "ink-soft", "muted", "accent"].flatMap((fg) =>
    backgrounds.map((bg): [string, string] => [fg, bg]),
  ),
  ["on-accent", "accent"],
];

// Control borders and the focus ring (accent) against what they sit on:
// 3:1 (WCAG 1.4.11).
const nonTextPairs: [string, string][] = ["control-border", "accent"].flatMap(
  (fg) => backgrounds.map((bg): [string, string] => [fg, bg]),
);

describe("colour tokens", () => {
  it("contrast() matches known values", () => {
    expect(contrast([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 5);
    expect(contrast([255, 255, 255], [255, 255, 255])).toBeCloseTo(1, 5);
  });

  for (const [name, tokens] of Object.entries(themes)) {
    describe(name, () => {
      it("defines every token the pairs use", () => {
        for (const key of [
          "ground",
          "surface",
          "ink",
          "ink-soft",
          "muted",
          "rule",
          "control-border",
          "accent",
          "on-accent",
          "status-live",
          "inverse-ground",
          "inverse-ink",
          "inverse-muted",
          "inverse-link",
        ]) {
          expect(tokens.get(key), `--${key} in ${name}`).toBeDefined();
        }
      });

      for (const [fg, bg] of textPairs) {
        it(`text ${fg} on ${bg} reaches 4.5:1`, () => {
          expect(
            contrast(get(tokens, fg), get(tokens, bg)),
          ).toBeGreaterThanOrEqual(4.5);
        });
      }

      for (const [fg, bg] of nonTextPairs) {
        it(`${fg} against ${bg} reaches 3:1`, () => {
          expect(
            contrast(get(tokens, fg), get(tokens, bg)),
          ).toBeGreaterThanOrEqual(3);
        });
      }

      // The dark band: its text and links on inverse-ground at 4.5:1, and
      // inverse-link as the focus ring there at 3:1.
      for (const fg of ["inverse-ink", "inverse-muted", "inverse-link"]) {
        it(`text ${fg} on inverse-ground reaches 4.5:1`, () => {
          expect(
            contrast(get(tokens, fg), get(tokens, "inverse-ground")),
          ).toBeGreaterThanOrEqual(4.5);
        });
      }
      it("inverse-link focus ring against inverse-ground reaches 3:1", () => {
        expect(
          contrast(get(tokens, "inverse-link"), get(tokens, "inverse-ground")),
        ).toBeGreaterThanOrEqual(3);
      });

      // The live dot is a graphic that carries meaning next to its label.
      for (const bg of backgrounds) {
        it(`status-live dot against ${bg} reaches 3:1`, () => {
          expect(
            contrast(get(tokens, "status-live"), get(tokens, bg)),
          ).toBeGreaterThanOrEqual(3);
        });
      }
    });
  }
});
