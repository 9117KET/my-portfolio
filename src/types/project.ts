/** Where a project stands today. Labels are in projectGroupLabels. */
export type ProjectGroup = "running" | "measured" | "built-once";

export interface ProjectLink {
  /** Says where the link goes, e.g. "Source on GitHub". */
  label: string;
  /** https:// for other sites, a path starting with / for this site. */
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  group: ProjectGroup;
  /** Short line under the name, e.g. "Bachelor thesis, 2025". */
  meta: string;
  /** One or two sentences for the Work index. */
  summary: string;
  /** The larger sentence at the top of the case study. */
  lead: string;
  stack: string[];
  /** E.g. "Live, started January 2026". */
  status: string;
  /** True shows the green dot. */
  live?: boolean;
  /** The owner's part. Leave it empty to leave the row out. */
  myPart: string;
  links: ProjectLink[];
  /** Case study paragraphs. Absent when nothing is sourced: leave the section out. */
  problem?: string[];
  built?: string[];
  result?: string[];
  /** The panel beside a selected project on Home. */
  aside?: { title: string; items: string[]; ordered?: boolean };
  /** Order on Home. */
  selected?: 1 | 2 | 3;
}
