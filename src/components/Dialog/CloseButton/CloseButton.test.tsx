import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CloseButton from "./CloseButton";

describe("CloseButton", () => {
  it("should close dialog on click", async () => {
    const user = userEvent.setup();
    const close = vi.fn();
    render(<CloseButton action={close} />);

    const closeButton = screen.getByRole("button");
    expect(closeButton).toHaveAttribute("title", "close");

    await user.click(closeButton);
    expect(close).toHaveBeenCalled();
  });
});
