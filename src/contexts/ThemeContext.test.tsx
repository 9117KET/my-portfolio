import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ThemeToggle from "../components/ThemeToggle";
import { stubLocalStorage, stubMatchMedia } from "../components/test-stubs";
import { ThemeProvider } from "./ThemeContext";

const DARK = "(prefers-color-scheme: dark)";

function renderToggle() {
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
}

const isDark = () => document.documentElement.classList.contains("dark");

describe("ThemeProvider", () => {
  let storage: Storage;

  beforeEach(() => {
    storage = stubLocalStorage();
    document.documentElement.classList.remove("dark");
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.classList.remove("dark");
  });

  it("follows a dark system setting and stores nothing on load", () => {
    stubMatchMedia((q) => q === DARK);
    renderToggle();
    expect(isDark()).toBe(true);
    expect(storage.getItem("theme")).toBeNull();
  });

  it("keeps following the system while nothing is stored", () => {
    const setSystem = stubMatchMedia(() => false);
    renderToggle();
    expect(isDark()).toBe(false);
    act(() => setSystem((q) => q === DARK));
    expect(isDark()).toBe(true);
  });

  it("stores the choice when the toggle is used, and then ignores the system", () => {
    const setSystem = stubMatchMedia(() => false);
    renderToggle();
    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    );
    expect(isDark()).toBe(true);
    expect(storage.getItem("theme")).toBe("dark");
    expect(
      screen.getByRole("button", { name: "Switch to light theme" }),
    ).toBeInTheDocument();

    act(() => setSystem(() => false));
    expect(isDark()).toBe(true);
  });

  it("starts from a stored choice over the system setting", () => {
    stubMatchMedia((q) => q === DARK);
    storage.setItem("theme", "light");
    renderToggle();
    expect(isDark()).toBe(false);
  });
});
