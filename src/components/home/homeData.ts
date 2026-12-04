import type { ExperienceItem } from "../../types/experience";
import type { Post } from "../../types/post";

/** The newest posts by date, newest first. The list given is not changed. */
export function newestPosts(list: Post[], count: number): Post[] {
  return [...list]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, count);
}

// "May 1, 2026" parses as local midnight. Keep the calendar day the text
// names, in UTC, so no time zone moves it to the day before.
function calendarDay(date: string): Date {
  const local = new Date(Date.parse(date));
  return new Date(
    Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()),
  );
}

/** "May 20, 2026" becomes "2026-05-20", for a time element. */
export function isoDay(date: string): string {
  return calendarDay(date).toISOString().slice(0, 10);
}

/** "May 20, 2026" becomes "May 2026". */
export function monthYear(date: string): string {
  return calendarDay(date).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Home lists the four newest roles, then KET Academy. */
export function homeRoles(list: ExperienceItem[]): ExperienceItem[] {
  const firstFour = list.slice(0, 4);
  const ket = list.find((item) => item.company === "KET Academy");
  if (!ket || firstFour.includes(ket)) return firstFour;
  return [...firstFour, ket];
}
