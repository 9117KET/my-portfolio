import { vi } from "vitest";

// jsdom has no matchMedia. Each test says which media queries match.
// Returns a function that flips a query and fires its change listeners.
export function stubMatchMedia(matching: (query: string) => boolean) {
  const listeners = new Map<string, Set<(e: MediaQueryListEvent) => void>>();
  let current = matching;
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      get matches() {
        return current(query);
      },
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: (_: string, fn: (e: MediaQueryListEvent) => void) => {
        if (!listeners.has(query)) listeners.set(query, new Set());
        listeners.get(query)?.add(fn);
      },
      removeEventListener: (
        _: string,
        fn: (e: MediaQueryListEvent) => void,
      ) => {
        listeners.get(query)?.delete(fn);
      },
      dispatchEvent: vi.fn(),
    })),
  );
  return (next: (query: string) => boolean) => {
    current = next;
    for (const [query, set] of listeners) {
      for (const fn of set)
        fn({ matches: next(query), media: query } as MediaQueryListEvent);
    }
  };
}

// A data router builds a fetch Request for every navigation and passes it an
// AbortSignal. Under Vitest the Request class is Node's while AbortSignal is
// jsdom's, and Node rejects the foreign signal, so navigation fails in tests
// only. This Request drops the signal; nothing in the app aborts navigations.
export function stubRequestForRouter() {
  const NodeRequest = globalThis.Request;
  class TestRequest extends NodeRequest {
    constructor(input: RequestInfo | URL, init?: RequestInit) {
      const { signal: _signal, ...rest } = init ?? {};
      void _signal;
      super(input, rest);
    }
  }
  vi.stubGlobal("Request", TestRequest);
}

// An in-memory Storage. Node 25 and later ship their own localStorage global,
// which shadows jsdom's, so tests bring their own (see utils/theme.test.ts).
export function stubLocalStorage(): Storage {
  const data = new Map<string, string>();
  const storage: Storage = {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => Array.from(data.keys()).slice(index, index + 1)[0] ?? null,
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
