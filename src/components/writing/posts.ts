import type { Post } from "../../types/post";

// Helpers for the Writing list. Post dates in src/data/blog-posts.ts are
// strings such as "October 15, 2024" or "March 04, 2026"; they are read as
// calendar days in UTC so the order is the same in every time zone.

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/** Milliseconds since the epoch for the post's day, or -Infinity if unreadable. */
export function postTime(date: string): number {
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (iso) {
    return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  }
  const long = /^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/.exec(date.trim());
  if (long) {
    const month = MONTHS.indexOf(long[1].toLowerCase());
    if (month >= 0) {
      return Date.UTC(Number(long[3]), month, Number(long[2]));
    }
  }
  return Number.NEGATIVE_INFINITY;
}

/** "2026-03-04", for the datetime attribute of a time element. */
export function isoDate(date: string): string | undefined {
  const time = postTime(date);
  if (!Number.isFinite(time)) return undefined;
  return new Date(time).toISOString().slice(0, 10);
}

/** A new array, newest post first. */
export function sortNewestFirst(list: readonly Post[]): Post[] {
  return [...list].sort((a, b) => postTime(b.date) - postTime(a.date));
}

/** Every category once, in the order the list meets it. */
export function postCategories(list: readonly Post[]): string[] {
  return [...new Set(list.map((p) => p.category))];
}

/** The posts of one category; all of them when category is null. */
export function postsInCategory(
  list: readonly Post[],
  category: string | null,
): Post[] {
  return category === null
    ? [...list]
    : list.filter((p) => p.category === category);
}
