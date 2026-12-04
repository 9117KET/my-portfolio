/** @type {import('tailwindcss').Config} */

// A colour backed by a CSS variable in src/App.css, so light and dark switch
// by class and Tailwind can still add an alpha (bg-accent/10).
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}", "./src/**/*.css"],
  theme: {
    extend: {
      colors: {
        // Colour tokens, defined in src/App.css
        ground: token("ground"),
        surface: token("surface"),
        ink: token("ink"),
        "ink-soft": token("ink-soft"),
        muted: token("muted"),
        rule: token("rule"),
        "control-border": token("control-border"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
        "status-live": token("status-live"),
        "inverse-ground": token("inverse-ground"),
        "inverse-ink": token("inverse-ink"),
        "inverse-muted": token("inverse-muted"),
        "inverse-link": token("inverse-link"),
        error: token("error"),

        // Legacy names still used by src/articles. They point at the new tokens so nothing renders unstyled.
        // Remove once nothing uses them.
        primary: token("accent"),
        "on-primary": token("on-accent"),
        background: token("ground"),
        "on-background": token("ink"),
        "on-surface": token("ink"),
        "on-surface-variant": token("muted"),
        outline: token("muted"),
        "outline-variant": token("rule"),
        "surface-container-lowest": token("surface"),
        "surface-container-low": token("ground"),
        "surface-container": token("ground"),
        "surface-container-high": token("ground"),
        "surface-container-highest": token("surface"),
        "surface-variant": token("ground"),
      },
      fontFamily: {
        heading: [
          '"Bricolage Grotesque Variable"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        body: ['"IBM Plex Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        // Legacy names, same as above.
        headline: [
          '"Bricolage Grotesque Variable"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        label: ['"IBM Plex Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        // Real monospace: code blocks and <pre> depend on this via preflight.
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
      borderRadius: {
        control: "6px",
        panel: "8px",
      },
      maxWidth: {
        container: "1120px",
      },
    },
  },
  plugins: [],
  darkMode: "selector",
};
