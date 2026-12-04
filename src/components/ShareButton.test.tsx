import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ShareButton from "./ShareButton";

const props = {
  title: "A post",
  url: "https://www.kinloephraim.com/blog/a-post",
  description: "About a post.",
};

describe("ShareButton", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("copies the address and says so when there is no share sheet", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<ShareButton {...props} />);

    expect(screen.getByRole("status")).toHaveTextContent("");
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Share: A post" }));
    });

    expect(writeText).toHaveBeenCalledWith(props.url);
    expect(screen.getByRole("status")).toHaveTextContent(/^Link copied$/);
  });

  it("uses the share sheet where the browser has one", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { share });
    render(<ShareButton {...props} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Share: A post" }));
    });

    expect(share).toHaveBeenCalledWith({
      title: props.title,
      text: props.description,
      url: props.url,
    });
    expect(screen.getByRole("status")).toHaveTextContent("");
  });
});
