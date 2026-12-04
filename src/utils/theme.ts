export type Theme = "light" | "dark";

// public/theme-init.js applies the theme before first paint with the same key
// and the same rule. Change both together.
export const THEME_STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** The theme the visitor chose with the toggle, or null if they never did. */
export function getStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "dark" || stored === "light" ? stored : null;
  } catch {
    // Storage can be blocked (privacy settings); fall back to the system.
    return null;
  }
}

export function getSystemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/** The stored choice wins; without one the system setting decides. */
export function getTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

export function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Not persisted; the toggle still works for this page view.
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

/** Calls back when the system setting changes. Returns the unsubscribe. */
export function onSystemThemeChange(callback: (theme: Theme) => void) {
  const query = window.matchMedia(DARK_QUERY);
  const listener = (event: MediaQueryListEvent) =>
    callback(event.matches ? "dark" : "light");
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}
