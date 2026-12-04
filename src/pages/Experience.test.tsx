import { screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { headValue, renderPage } from "../components/writing/render";
import { education } from "../data/education";
import { experience } from "../data/experience";
import Experience from "./Experience";

describe("Experience page", () => {
  it("has one h1 and a plain intro sentence", () => {
    renderPage(<Experience />, "/experience");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "Experience" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Every role, newest first, with what I did in each."),
    ).toBeInTheDocument();
  });

  it("lists every role in the data order, newest first", () => {
    renderPage(<Experience />, "/experience");
    const roles = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent)
      .filter((text) => text !== "Education");
    expect(roles).toEqual(experience.map((r) => r.role));
  });

  it("shows the dates, the organisation and at most four points per role", () => {
    renderPage(<Experience />, "/experience");
    for (const role of experience) {
      const heading = screen.getByRole("heading", {
        level: 2,
        name: role.role,
      });
      const row = heading.closest("li");
      expect(row).not.toBeNull();
      const scope = within(row as HTMLElement);
      expect(scope.getByText(role.duration)).toBeInTheDocument();
      expect(row).toHaveTextContent(role.company);
      const points = scope.queryAllByRole("listitem");
      expect(points.length).toBeLessThanOrEqual(4);
      expect(points.length).toBe(Math.min(4, role.responsibilities.length));
    }
  });

  it("has no filter buttons", () => {
    renderPage(<Experience />, "/experience");
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("ends with education", () => {
    renderPage(<Experience />, "/experience");
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings[headings.length - 1]).toHaveTextContent("Education");
    for (const item of education) {
      expect(screen.getByText(item.degree)).toBeInTheDocument();
    }
  });

  it("sets the title and the canonical on the site's host", async () => {
    renderPage(<Experience />, "/experience");
    await waitFor(
      () => {
        expect(document.title).toBe("Experience, Kinlo Tangiri");
        expect(headValue('link[rel="canonical"]', "href")).toBe(
          "https://www.kinloephraim.com/experience",
        );
      },
      { timeout: 5000 },
    );
  });
});
