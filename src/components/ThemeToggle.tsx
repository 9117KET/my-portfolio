import { useTheme } from "../contexts/theme-context";
import Icon from "./Icon";

/**
 * Switches between light and dark. The label says what a press does. The
 * target is 44 by 44 px.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      className="inline-flex h-11 w-11 items-center justify-center rounded-control text-ink transition-colors hover:bg-ink/5"
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} />
    </button>
  );
}
