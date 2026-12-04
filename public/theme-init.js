// Sets the theme class before the first paint, so a dark-mode visitor never
// sees a light flash. Loaded as a plain blocking script from index.html (not
// inline, so the Content Security Policy needs no 'unsafe-inline').
// Same key and rule as src/utils/theme.ts: a stored "dark" or "light" wins,
// otherwise the system setting decides.
(function () {
  var stored = null;
  try {
    stored = window.localStorage.getItem("theme");
  } catch (e) {
    stored = null;
  }
  var dark =
    stored === "dark" ||
    (stored !== "light" &&
      !!window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();
