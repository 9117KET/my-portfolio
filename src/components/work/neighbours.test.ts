import { describe, expect, it } from "vitest";
import { projects } from "../../data/projects";
import { neighbours } from "./neighbours";

describe("neighbours", () => {
  it("follows the Work order", () => {
    const { previous, next } = neighbours("ket-academy");
    expect(previous?.slug).toBe("infraradar");
    expect(next?.slug).toBe("deepblock");
  });

  it("has no previous for the first project and no next for the last", () => {
    expect(neighbours(projects[0]?.slug ?? "").previous).toBeUndefined();
    expect(neighbours(projects.slice(-1)[0]?.slug ?? "").next).toBeUndefined();
  });

  it("returns nothing for an unknown slug", () => {
    expect(neighbours("no-such-project")).toEqual({
      previous: undefined,
      next: undefined,
    });
  });
});
