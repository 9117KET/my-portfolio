import type { NavLinkItem } from "../data/constants";

/** True when the path is the item's page or below it (or an alias of it). */
export function isActivePath(pathname: string, item: NavLinkItem): boolean {
  return [item.to, ...(item.alsoActiveOn ?? [])].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
