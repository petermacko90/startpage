import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { State } from "../../state/models";
import { StateContext } from "../../state/context";
import { updateCategory } from "../../storage/localStorage/categories";
import EditCategoryDialog from "./EditCategoryDialog";

vi.mock("../../storage/localStorage/categories", () => ({
  updateCategory: vi.fn(),
}));

describe("EditCategoryDialog", () => {
  const user = userEvent.setup();
  const handleDeleteCategoryMock = vi.fn();

  function renderWithContext() {
    const state: State = {
      categories: [
        {
          customIconId: null,
          emoji: null,
          id: "123",
          links: [],
          order: 0,
          title: "Test",
          bookmarkFolderId: "456",
        },
      ],
    };

    return {
      ...render(
        <StateContext.Provider value={state}>
          <EditCategoryDialog
            category={state.categories[0]}
            close={vi.fn()}
            handleDeleteCategory={handleDeleteCategoryMock}
          />
        </StateContext.Provider>,
      ),
      contextValue: state,
    };
  }

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("closes the dialog when clicking on close icon in dialog header", async () => {
    renderWithContext();
    const closeIcon = screen.getAllByRole("button", { name: /close/i })[0];
    await user.click(closeIcon);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("saves the category when everything is valid", async () => {
    renderWithContext();
    const saveButton = screen.getByRole("button", { name: /save/i });
    await user.click(saveButton);

    expect(updateCategory).toHaveBeenCalledWith({
      categoryId: "123",
      title: "Test",
      order: 0,
      emoji: null,
      customIconId: null,
      customIcon: null,
      shouldRemoveIcon: true,
    });
  });

  it("deletes the category when clicking on delete button", async () => {
    renderWithContext();

    const deleteButton = screen.getByRole("button", {
      name: /deleteCategory/i,
    });

    await user.click(deleteButton);
    expect(handleDeleteCategoryMock).toHaveBeenCalledWith("123", 0);
  });
});
