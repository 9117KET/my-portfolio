import { projects, type Project } from "../../data/projects";

/** The projects before and after this one, in Work order. */
export function neighbours(slug: string): {
  previous: Project | undefined;
  next: Project | undefined;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? projects.slice(index - 1, index)[0] : undefined,
    next: projects.slice(index + 1, index + 2)[0],
  };
}
