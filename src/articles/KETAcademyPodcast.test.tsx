import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import KETAcademyPodcast from "./KETAcademyPodcast";

describe("KET Academy podcast article", () => {
  it("does not insert the Spotify player until asked", () => {
    const { container } = render(<KETAcademyPodcast />);
    expect(container.querySelector("iframe")).toBeNull();
    expect(
      screen.getByRole("button", {
        name: "Play the episode on this page (loads Spotify)",
      }),
    ).toBeInTheDocument();
  });

  it("inserts the player when the button is pressed", () => {
    const { container } = render(<KETAcademyPodcast />);
    fireEvent.click(
      screen.getByRole("button", {
        name: "Play the episode on this page (loads Spotify)",
      }),
    );
    const frame = container.querySelector("iframe");
    expect(frame).not.toBeNull();
    expect(frame?.getAttribute("src")).toMatch(
      /^https:\/\/open\.spotify\.com\/embed\/episode\//,
    );
    expect(frame).toHaveAttribute("title");
    expect(frame).toHaveAttribute(
      "sandbox",
      "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox",
    );
    expect(frame).toHaveFocus();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("always offers a plain link to the episode on Spotify", () => {
    render(<KETAcademyPodcast />);
    const link = screen.getByRole("link", {
      name: /Open the episode on Spotify/,
    });
    expect(link.getAttribute("href")).toMatch(
      /^https:\/\/open\.spotify\.com\/episode\//,
    );
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});
