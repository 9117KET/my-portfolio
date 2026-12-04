import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Home loads lazily, so the browser cannot jump to "#recognition" itself:
 * the element is not there yet when the URL arrives (/misc redirects here).
 * Once the page has rendered, scroll the named element into view.
 */
export function useScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return; // A malformed hash names no element.
    }
    // Optional call: jsdom (unit tests) has no scrollIntoView.
    document.getElementById(id)?.scrollIntoView?.();
  }, [hash]);
}
