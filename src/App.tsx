import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import "./App.css";
import LoadingFallback from "./components/LoadingFallback";
import PageShell from "./components/PageShell";
import { ThemeProvider } from "./contexts/ThemeContext";

/**
 * Layout route. The shell (skip link, header, main, footer) is rendered once
 * here; pages load lazily into <main> through one Suspense boundary, so the
 * header stays visible while a page chunk loads.
 */
function App() {
  return (
    <ThemeProvider>
      <PageShell>
        <Suspense fallback={<LoadingFallback />}>
          <Outlet />
        </Suspense>
      </PageShell>
      {/* Scrolls to the top on a new page and restores the position on Back. */}
      <ScrollRestoration />
    </ThemeProvider>
  );
}

export default App;
