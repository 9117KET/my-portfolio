import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ExternalLink from "./ExternalLink";

describe("ExternalLink", () => {
  it("opens in a new tab with noopener and noreferrer", () => {
    render(
      <ExternalLink href="https://arxiv.org/abs/1706.03762">
        Paper
      </ExternalLink>,
    );
    const link = screen.getByRole("link", { name: /paper/i });
    expect(link).toHaveAttribute("href", "https://arxiv.org/abs/1706.03762");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("cannot be talked out of target and rel by a caller", () => {
    // The props type forbids them; a caller who forces them in still loses.
    const forced = { target: "_self", rel: "opener" } as Record<string, string>;
    render(
      <ExternalLink href="https://example.org" {...forced}>
        Example
      </ExternalLink>,
    );
    const link = screen.getByRole("link", { name: /example/i });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("tells screen reader users that a new tab opens", () => {
    render(<ExternalLink href="https://example.org">Example</ExternalLink>);
    // jsdom's name computation drops the space before the hidden text.
    expect(
      screen.getByRole("link", { name: /^Example ?\(opens in a new tab\)$/ }),
    ).toBeInTheDocument();
  });

  it("passes other attributes through", () => {
    render(
      <ExternalLink href="https://example.org" className="x" id="y">
        Example
      </ExternalLink>,
    );
    const link = screen.getByRole("link", { name: /example/i });
    expect(link).toHaveClass("x");
    expect(link).toHaveAttribute("id", "y");
  });
});
