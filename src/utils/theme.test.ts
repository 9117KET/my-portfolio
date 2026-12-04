import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getTheme } from "./theme";

// jsdom has no matchMedia, so each test stubs it with the system preference.
function stubSystemPrefersDark(dark: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: dark && query === "(prefers-color-scheme: dark)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

// An in-memory Storage. Node 25 and later ship their own localStorage global,
// which shadows jsdom's and is undefined without --localstorage-file, so the
// tests bring their own to behave the same on Node 24 (CI) and Node 26.
function stubLocalStorage(): Storage {
  const data = new Map<string, string>();
  const storage: Storage = {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) =>
      index >= 0
        ? (Array.from(data.keys())
            .slice(index, index + 1)
            .pop() ?? null)
        : null,
    removeItem: (key) => {
      data.delete(key);
    },
    setItem: (key, value) => {
      data.set(key, String(value));
    },
  };
  vi.stubGlobal("localStorage", storage);
  return storage;
}

describe("getTheme", () => {
  let storage: Storage;

  beforeEach(() => {
    storage = stubLocalStorage();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses a stored 'dark' over a light system preference", () => {
    stubSystemPrefersDark(false);
    storage.setItem("theme", "dark");
    expect(getTheme()).toBe("dark");
  });

  it("uses a stored 'light' over a dark system preference", () => {
    stubSystemPrefersDark(true);
    storage.setItem("theme", "light");
    expect(getTheme()).toBe("light");
  });

  it("falls back to a dark system preference when nothing is stored", () => {
    stubSystemPrefersDark(true);
    expect(getTheme()).toBe("dark");
  });

  it("falls back to light when nothing is stored and the system is light", () => {
    stubSystemPrefersDark(false);
    expect(getTheme()).toBe("light");
  });

  it("ignores an invalid stored value", () => {
    stubSystemPrefersDark(true);
    storage.setItem("theme", "purple");
    expect(getTheme()).toBe("dark");
  });

  it("ignores an empty stored value", () => {
    stubSystemPrefersDark(false);
    storage.setItem("theme", "");
    expect(getTheme()).toBe("light");
  });

  it("is case sensitive about the stored value", () => {
    stubSystemPrefersDark(false);
    storage.setItem("theme", "DARK");
    expect(getTheme()).toBe("light");
  });
});
