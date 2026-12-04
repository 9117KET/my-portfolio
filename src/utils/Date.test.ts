import { describe, expect, it } from "vitest";
import { formatDate } from "./Date";

// vitest.config.ts pins TZ to UTC, so date-only strings land on the same day
// on every machine and in CI.
describe("formatDate", () => {
  it("formats an ISO date", () => {
    expect(formatDate("2024-10-15")).toBe("15 October 2024");
  });

  it("does not zero-pad single-digit days", () => {
    expect(formatDate("2024-03-05")).toBe("5 March 2024");
  });

  it("formats the 'Month Day, Year' style used in blog-posts.ts", () => {
    expect(formatDate("October 15, 2024")).toBe("15 October 2024");
  });

  it("formats a 'Day Month Year' string", () => {
    expect(formatDate("1 January 2025")).toBe("1 January 2025");
  });

  it("returns an empty string unchanged", () => {
    expect(formatDate("")).toBe("");
  });

  it("returns text that is not a date unchanged", () => {
    expect(formatDate("not a date")).toBe("not a date");
  });

  it("returns an ISO-shaped but invalid date unchanged", () => {
    expect(formatDate("2024-13-45")).toBe("2024-13-45");
  });

  it("returns an unknown month name unchanged", () => {
    expect(formatDate("Smarch 3, 2024")).toBe("Smarch 3, 2024");
  });

  it("rolls an out-of-range day over, as the Date constructor does", () => {
    // Current behaviour, recorded so a change to it is noticed.
    expect(formatDate("2024-02-30")).toBe("1 March 2024");
  });
});
