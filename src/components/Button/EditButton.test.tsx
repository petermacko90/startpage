import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EditButton from "./EditButton";

describe("EditButton", () => {
  it("should call action on click", async () => {
    const action = vi.fn();
    render(<EditButton action={action} />);
    const user = userEvent.setup();
    const button = screen.getByRole("button", { name: /edit/i });
    await user.click(button);
    expect(action).toHaveBeenCalled();
  });
});
