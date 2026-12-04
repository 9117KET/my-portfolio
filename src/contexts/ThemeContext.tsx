import { useCallback, useEffect, useMemo, useState, ReactNode } from "react";
import {
  Theme,
  applyTheme,
  getStoredTheme,
  getTheme,
  onSystemThemeChange,
  storeTheme,
} from "../utils/theme";
import { ThemeContext, ThemeContextType } from "./theme-context";

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Holds the current theme. public/theme-init.js has already set the class on
 * <html> before first paint with the same rule, so the first render here
 * changes nothing on screen.
 *
 * The choice is stored only when the visitor uses the toggle. Until then the
 * site follows the system setting, also when it changes while the page is open.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(getTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(
    () =>
      onSystemThemeChange((system) => {
        if (getStoredTheme() === null) setTheme(system);
      }),
    [],
  );

  // The state updater stays pure: the choice is stored here, not inside it.
  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    storeTheme(next);
    setTheme(next);
  }, [theme]);

  const value: ThemeContextType = useMemo(
    () => ({ theme, toggleTheme }),
    [theme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
