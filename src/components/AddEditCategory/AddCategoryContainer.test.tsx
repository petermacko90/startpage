import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Category } from "../../state/models";
import AddCategoryContainer from "./AddCategoryContainer";

vi.mock("./AddCategoryDialog", () => ({
  default: ({ close }: { close: (id?: Category["id"]) => void }) => (
    <div role="dialog">
      <button onClick={() => close()}>Close</button>
      <button onClick={() => close("123")}>Save</button>
    </div>
  ),
}));

describe("AddCategoryContainer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const user = userEvent.setup();
  const setIdToFocusMock = vi.fn();

  it("opens and closes the dialog", async () => {
    render(
      <AddCategoryContainer
        addCategoryButtonRef={{ current: null }}
        setIdToFocus={setIdToFocusMock}
      />,
    );

    const addCategoryButton = screen.getByRole("button", {
      name: /addCategory/i,
    });

    await user.click(addCategoryButton);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    const closeButton = screen.getAllByRole("button", { name: /close/i })[0];
    await user.click(closeButton);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("focuses the new category when category is saved", async () => {
    render(
      <AddCategoryContainer
        addCategoryButtonRef={{ current: null }}
        setIdToFocus={setIdToFocusMock}
      />,
    );

    const addCategoryButton = screen.getByRole("button", {
      name: /addCategory/i,
    });

    await user.click(addCategoryButton);
    const saveButton = screen.getByRole("button", { name: /save/i });
    await user.click(saveButton);
    expect(setIdToFocusMock).toHaveBeenCalledWith("123");
  });
});
