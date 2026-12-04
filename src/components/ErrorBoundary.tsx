import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

const action =
  "inline-flex min-h-11 items-center justify-center rounded-control px-[22px] py-3 font-medium leading-tight no-underline transition-colors";

/**
 * Catches a render error anywhere below it and shows a plain page in its
 * place: what happened and two ways on. It sits outside the router, Helmet
 * and the theme provider (src/main.tsx), so it uses a plain link and button
 * and only the colour tokens (the theme class is already on <html>). The
 * error text is shown in development only; production shows no stack.
 */
class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback) return this.props.fallback;

    return (
      <main className="min-h-screen bg-ground px-5 pt-20 text-ink min-[480px]:px-8">
        <div className="mx-auto max-w-container">
          <h1 className="text-[clamp(32px,4.2vw,48px)] leading-[1.1]">
            Something went wrong on this page.
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={`${action} bg-accent text-on-accent hover:bg-accent/90`}
            >
              Reload the page
            </button>
            <a
              href="/"
              className={`${action} border border-ink text-ink hover:bg-ink/5`}
            >
              Go to the home page
            </a>
          </div>
          {import.meta.env.DEV && this.state.error ? (
            <details className="mt-10 max-w-[65ch]">
              <summary className="cursor-pointer text-muted">
                Error details (development build only)
              </summary>
              <pre className="mt-2 overflow-auto rounded-panel border border-rule bg-surface p-3 text-[15px]">
                {this.state.error.toString()}
              </pre>
            </details>
          ) : null}
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
