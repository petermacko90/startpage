import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Add } from "@material-symbols-svg/react/icons/add";
import AddImportCategoryButton from "./AddImportCategoryButton";
import userEvent from "@testing-library/user-event";

describe("AddImportCategoryButton", () => {
  it("should call action on click", async () => {
    const action = vi.fn();
    const user = userEvent.setup();

    render(
      <AddImportCategoryButton
        action={action}
        icon={<Add />}
        text="Add Category"
      />,
    );

    const button = screen.getByRole("button", { name: /add category/i });
    await user.click(button);
    expect(action).toHaveBeenCalled();
  });
});
