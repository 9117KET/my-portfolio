import {
  projectGroupLabels,
  projectGroups,
  projects,
  type Project,
  type ProjectGroup,
} from "../../data/projects";

export interface WorkGroup {
  group: ProjectGroup;
  label: string;
  projects: Project[];
}

const labels = new Map<string, string>(Object.entries(projectGroupLabels));

/** The groups in order, each with its projects in Work order. */
export function workGroups(): WorkGroup[] {
  return projectGroups.map((group) => ({
    group,
    label: labels.get(group) ?? group,
    projects: projects.filter((project) => project.group === group),
  }));
}
