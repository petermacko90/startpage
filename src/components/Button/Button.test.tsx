import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ChevronLeft } from "@material-symbols-svg/react/icons/chevron-left";
import Button from "./Button";

describe("Button", () => {
  const action = vi.fn();
  const user = userEvent.setup();

  it("should have type default when no type specified", () => {
    render(<Button action={action}>Save</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("default");
  });

  it("should have type danger if specified", () => {
    render(
      <Button action={action} type="danger">
        Delete
      </Button>,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveClass("danger");
  });

  it("should call action on click", async () => {
    render(<Button action={action}>Save</Button>);
    const button = screen.getByRole("button");
    await user.click(button);
    expect(action).toHaveBeenCalled();
  });

  it("should not call action when disabled", async () => {
    render(
      <Button action={action} disabled={true}>
        Save
      </Button>,
    );

    const button = screen.getByRole("button");
    await user.click(button);
    expect(action).not.toHaveBeenCalled();
  });

  it("should have the same text in title and aria-label if passed in", () => {
    render(
      <Button action={action} title="Test">
        <ChevronLeft size={16} aria-hidden="true" />
      </Button>,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("title", "Test");
    expect(button).toHaveAttribute("aria-label", "Test");
  });
});
