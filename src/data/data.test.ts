import { describe, expect, it } from "vitest";
import { posts } from "./blog-posts";
import * as constants from "./constants";
import { currentStudyNote, education } from "./education";
import { experience } from "./experience";
import {
  projectBySlug,
  projectGroupLabels,
  projectGroups,
  projects,
  projectsByGroup,
  selectedProjects,
} from "./projects";
import { papers, papersInGroup, readingGroups, readingIntro } from "./reading";
import { recognition } from "./recognition";

/** Every string inside a value, however deeply nested. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object")
    return Object.values(value).flatMap(strings);
  return [];
}

const allData = {
  projects,
  projectGroupLabels,
  papers,
  readingGroups,
  readingIntro,
  recognition,
  education,
  currentStudyNote,
  experience,
  posts,
  tagline: constants.tagline,
  siteTitle: constants.siteTitle,
  siteDescription: constants.siteDescription,
  navLinks: constants.navLinks,
  contacts: constants.contacts,
  cvLink: constants.cvLink,
};

const projectLinks = projects.flatMap((p) => p.links.map((l) => l.href));

describe("projects", () => {
  it("has nine projects with unique slugs", () => {
    expect(projects).toHaveLength(9);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(9);
  });

  it("sorts them into the three groups, in order", () => {
    expect(projectGroups).toEqual(["running", "measured", "built-once"]);
    expect(Object.values(projectGroupLabels)).toEqual([
      "Running today",
      "Measured results",
      "Built once",
    ]);
    const groups = projectsByGroup();
    expect(Object.keys(groups)).toEqual(projectGroups);
    for (const [group, list] of Object.entries(groups)) {
      expect(list.length, group).toBeGreaterThan(0);
    }
    expect(Object.values(groups).flat()).toEqual(projects);
    expect(groups.running.map((p) => p.slug)).toEqual([
      "infraradar",
      "ket-academy",
      "deepblock",
    ]);
  });

  it("selects exactly three for Home, in order", () => {
    expect(projects.filter((p) => p.selected !== undefined)).toHaveLength(3);
    expect(selectedProjects().map((p) => p.slug)).toEqual([
      "infraradar",
      "bedrock-document-qa",
      "physics-tutor",
    ]);
    for (const project of selectedProjects()) {
      expect(project.aside?.items.length, project.slug).toBeGreaterThan(0);
    }
  });

  it("finds a project by slug and returns undefined for an unknown one", () => {
    expect(projectBySlug("paraquake")?.name).toBe("ParaQuake");
    expect(projectBySlug("no-such-project")).toBeUndefined();
    expect(projectBySlug("")).toBeUndefined();
  });

  it("fills the required fields of every project", () => {
    for (const p of projects) {
      for (const field of [p.name, p.meta, p.summary, p.lead, p.status]) {
        expect(field.trim(), p.slug).not.toBe("");
      }
      expect(p.stack.length, p.slug).toBeGreaterThan(0);
      for (const section of [p.problem, p.built, p.result]) {
        if (section) expect(section.length, p.slug).toBeGreaterThan(0);
      }
    }
  });

  it("never repeats the lead as one of its own case study paragraphs", () => {
    const norm = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
    for (const p of projects) {
      const paragraphs = [
        ...(p.problem ?? []),
        ...(p.built ?? []),
        ...(p.result ?? []),
      ].map(norm);
      expect(paragraphs, p.slug).not.toContain(norm(p.lead));
    }
  });

  it("links only to https:// addresses or paths on this site", () => {
    for (const href of projectLinks) {
      expect(href, href).toMatch(/^(https:\/\/|\/)/);
    }
  });

  it("links to GitHub repositories rather than profiles", () => {
    for (const href of projectLinks) {
      expect(href, href).not.toMatch(/^https:\/\/github\.com\/[^/]+\/?$/);
    }
  });

  it("links only to pages that exist", () => {
    const rmp = projectBySlug("rate-my-professor");
    expect(rmp?.links.some((l) => l.href.includes("vercel.app"))).toBe(false);
    for (const href of projectLinks) {
      expect(href).not.toMatch(
        /rate-my-professor-seven|my-portfolio-xi-flame-14/,
      );
    }
  });

  it("points every article link at a post that exists", () => {
    const ids = new Set(posts.map((post) => post.id));
    for (const href of projectLinks.filter((h) => h.startsWith("/blog/"))) {
      expect(ids.has(href.slice("/blog/".length)), href).toBe(true);
    }
  });
});

describe("reading list", () => {
  it("has 15 papers in the four groups, none of them empty", () => {
    expect(papers).toHaveLength(15);
    expect(readingGroups).toHaveLength(4);
    for (const group of readingGroups) {
      expect(papersInGroup(group).length, group).toBeGreaterThan(0);
    }
    for (const paper of papers) {
      expect(readingGroups, paper.title).toContain(paper.group);
    }
  });

  it("lists the papers oldest first inside each group", () => {
    for (const group of readingGroups) {
      const years = papersInGroup(group).map((paper) => paper.year);
      expect(years, group).toEqual([...years].sort((a, b) => a - b));
    }
    expect(papersInGroup("Before deep learning").map((p) => p.year)).toEqual([
      1948, 1950,
    ]);
  });

  it("fills every field of every paper", () => {
    for (const paper of papers) {
      for (const field of [paper.title, paper.authors, paper.note]) {
        expect(field.trim(), paper.title).not.toBe("");
      }
      expect(paper.href, paper.title).toMatch(/^https:\/\//);
      expect(Number.isInteger(paper.year), paper.title).toBe(true);
      expect(paper.year, paper.title).toBeGreaterThanOrEqual(1940);
      expect(paper.year, paper.title).toBeLessThanOrEqual(2026);
    }
  });
});

describe("experience, recognition, education", () => {
  it("keeps at most four bullets per role", () => {
    for (const role of experience) {
      expect(role.responsibilities.length, role.id).toBeLessThanOrEqual(4);
    }
  });

  it("role titles match the data: ABiQ", () => {
    const abiq = experience.find((role) => role.company === "ABiQ");
    expect(abiq?.role).toBe("Full-Stack Engineering Intern");
    expect(strings(abiq).join(" ")).not.toMatch(/openai|claude|gemini/i);
  });

  it("role titles match the data: Constructor Start", () => {
    const start = experience.find((r) => r.company === "Constructor Start");
    expect(start?.role).toContain(
      "(joined as Marketing Communications Specialist)",
    );
    expect(strings(start).join(" ")).not.toMatch(/launch/i);
    expect(strings(start).join(" ")).toMatch(/pitched/);
  });

  it("experience entries carry no company descriptions or money figures", () => {
    for (const role of experience) {
      expect(role.companyDescription, role.id).toBeUndefined();
      expect(strings(role).join(" "), role.id).not.toMatch(/€|\$\d/);
    }
  });

  it("lists the M.Sc. at FAU", () => {
    expect(education[0]).toEqual({
      degree: "M.Sc. Artificial Intelligence",
      school: "FAU Erlangen-Nürnberg",
      when: "since October 2026",
    });
    expect(currentStudyNote).toContain("FAU Erlangen-Nürnberg");
  });

  it("links recognition only over https", () => {
    expect(recognition).toHaveLength(3);
    for (const item of recognition) {
      if (item.href) expect(item.href).toMatch(/^https:\/\//);
    }
  });
});

describe("site constants", () => {
  it("exports the tagline and the home title once", () => {
    expect(constants.tagline).toBe(
      "I turn manual work into software, and use AI where it helps.",
    );
    expect(constants.siteTitle).toBe(
      "Kinlo Tangiri, software engineer for AI applications and digitalisation",
    );
    expect(constants.siteUrl).toBe("https://www.kinloephraim.com");
  });

  it("orders the navigation Work, Experience, Writing, Reading", () => {
    expect(constants.navLinks.map((l) => l.label)).toEqual([
      "Work",
      "Experience",
      "Writing",
      "Reading",
    ]);
  });
});

describe("every data string", () => {
  const all = strings(allData);

  it("is collected (sanity check)", () => {
    expect(all.length).toBeGreaterThan(200);
  });

  it.each([
    ["production-ready", /production-ready/i],
    ["enterprise", /enterprise/i],
    ["SaaS", /\bsaas\b/i],
    ["subscription", /subscription/i],
    ["anonymously", /anonymously/i],
  ])("never says %s", (_word, pattern) => {
    expect(all.filter((s) => pattern.test(s))).toEqual([]);
  });

  it("has no em dash", () => {
    expect(all.filter((s) => s.includes("—"))).toEqual([]);
  });
});

describe("post descriptions", () => {
  const descriptions = posts.map((p) => p.description);

  it.each([
    ["leverage", /\bleverag/i],
    ["comprehensive", /\bcomprehensive/i],
    ["transformative", /\btransformative/i],
    ["orchestrated", /\borchestrat/i],
    ["architected", /\barchitected/i],
    ["provisioned", /\bprovisioned/i],
    ["production-ready", /production-ready/i],
    ["enterprise", /enterprise/i],
    ["a spaced hyphen used as a dash", / - /],
    ["an em dash", /—/],
  ])("never use %s", (_word, pattern) => {
    expect(descriptions.filter((d) => pattern.test(d))).toEqual([]);
  });

  it("give KET Academy's reach in one wording", () => {
    const ket = descriptions.filter((d) => /\b700\b/.test(d));
    expect(ket.length).toBeGreaterThan(0);
    for (const d of ket) {
      expect(d).toContain("reached 700+ active students");
      expect(d).not.toMatch(/serving over/i);
    }
  });
});
