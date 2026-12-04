import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
// RouterProvider depends on react-dom, so v7 serves it from a deep import
import { RouterProvider } from "react-router/dom";
import { HelmetProvider } from "react-helmet-async";
import ErrorBoundary from "./components/ErrorBoundary";
import { routes } from "./routes";

const router = createBrowserRouter(routes);

// Render the application into the DOM
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error(
    "Root element not found. Make sure you have a div with id='root' in your HTML.",
  );
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        {/* useTransitions false keeps the v6 behaviour: router updates are
        not wrapped in React.startTransition, so lazy pages still show the
        loading fallback inside the shell. */}
        <RouterProvider router={router} useTransitions={false} />
      </HelmetProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
