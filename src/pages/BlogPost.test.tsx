import { render, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import BlogPost from "./BlogPost";

test("code blocks and tables that scroll sideways can be reached by keyboard", async () => {
  const { container } = render(
    <BlogPost
      title="A title"
      date="2026-01-01"
      content="OntologyPhysicsTutor"
      category="AI"
    />,
  );

  await waitFor(
    () => expect(container.querySelectorAll("pre").length).toBeGreaterThan(0),
    { timeout: 5000 },
  );
  const regions = [...container.querySelectorAll("pre, table")];
  await waitFor(() =>
    expect(regions.map((el) => el.getAttribute("tabindex"))).toEqual(
      regions.map(() => "0"),
    ),
  );
});
