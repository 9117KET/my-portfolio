import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link, useLocation } from "react-router";
import { cvLink, navLinks, siteName } from "../data/constants";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import Icon from "./Icon";
import { isActivePath } from "./nav";
import ThemeToggle from "./ThemeToggle";

// Below this width the links move into a menu panel behind a button.
const NARROW_QUERY = "(max-width: 767.98px)";

function useIsNarrow(): boolean {
  const [narrow, setNarrow] = useState(
    () => window.matchMedia(NARROW_QUERY).matches,
  );
  useEffect(() => {
    const query = window.matchMedia(NARROW_QUERY);
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return narrow;
}

/**
 * Site header: wordmark, main navigation, "Download CV", theme toggle.
 *
 * Under 768 px the links sit in a panel opened by the "Menu" button. While
 * closed the panel is inert and hidden, so Tab cannot reach its links. It
 * closes on Escape, on navigation and on a press outside the header, and
 * focus goes back to the button. No ancestor uses backdrop-filter, which
 * would trap the fixed and absolute layout of the panel.
 */
export default function Header() {
  const narrow = useIsNarrow();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const closed = narrow && !open;

  // React 18 does not know the inert attribute, so it is set on the node.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (closed) panel.setAttribute("inert", "");
    else panel.removeAttribute("inert");
  }, [closed]);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Close on navigation. If focus was in the panel, hand it to the button
  // so it does not fall back to the page body.
  useEffect(() => {
    const focusInPanel =
      !!panelRef.current &&
      panelRef.current.contains(document.activeElement) &&
      window.matchMedia(NARROW_QUERY).matches;
    setOpen(false);
    if (focusInPanel) buttonRef.current?.focus();
  }, [pathname, hash]);

  // A wide screen has no menu; drop the open state when the window grows.
  useEffect(() => {
    if (!narrow) setOpen(false);
  }, [narrow]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  return (
    <header ref={headerRef} className="relative z-40 bg-ground">
      <Container className="flex items-center justify-between gap-4 py-3 md:py-6">
        <Link
          to="/"
          translate="no"
          className="py-3 font-heading text-xl font-[650] text-ink no-underline"
        >
          {siteName}
        </Link>

        <div className="flex items-center gap-1 md:gap-3">
          <nav aria-label="Main" className="flex items-center">
            <button
              ref={buttonRef}
              type="button"
              className="inline-flex h-11 items-center gap-2 rounded-control px-3 text-ink hover:bg-ink/5 md:hidden"
              aria-expanded={open}
              aria-controls="main-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "close" : "menu"} />
              <span>Menu</span>
            </button>

            <div
              id="main-menu"
              ref={panelRef}
              className={[
                // Phone: a panel under the header bar.
                "menu-panel absolute inset-x-0 top-full border-b border-rule bg-ground px-5 pb-6 pt-2 shadow-sm",
                "transition-[transform,opacity,visibility] duration-200 ease-out",
                open
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0",
                // Wide: one row in the bar.
                "md:visible md:static md:flex md:translate-y-0 md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:opacity-100 md:shadow-none md:transition-none",
              ].join(" ")}
            >
              <ul className="flex flex-col md:flex-row md:items-center md:gap-7">
                {navLinks.map((item) => {
                  const active = isActivePath(pathname, item);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        aria-current={active ? "page" : undefined}
                        className={[
                          "flex min-h-11 items-center text-lg text-ink no-underline hover:text-accent md:inline-flex md:px-1 md:text-base",
                          active
                            ? "underline decoration-accent decoration-2 underline-offset-[6px]"
                            : "",
                        ].join(" ")}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <ButtonLink
                href={cvLink}
                variant="ink"
                className="mt-4 w-full px-[18px] md:mt-0 md:w-auto"
              >
                Download CV
              </ButtonLink>
            </div>
          </nav>

          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
