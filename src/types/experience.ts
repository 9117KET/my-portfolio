export type ExperienceCategory =
  "Software Development" | "Management & Others" | "Education";

/** One role. The shape the Experience page has always read. */
export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  /** Short form, e.g. "Feb 2026 to now". */
  duration: string;
  category: ExperienceCategory;
  /** At most four. */
  responsibilities: string[];
  companyDescription?: string;
}
