import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { State } from "../../state/models";
import { StateContext } from "../../state/context";
import { createCategory } from "../../storage/localStorage/categories";
import AddCategoryDialog from "./AddCategoryDialog";

vi.mock("../../storage/localStorage/categories", () => ({
  createCategory: vi.fn(),
}));

vi.mock("uuid", () => ({
  v4: vi.fn(() => "123"),
}));

describe("AddCategoryDialog", () => {
  const user = userEvent.setup();

  function renderWithContext() {
    const state: State = {
      categories: [],
    };

    return {
      ...render(
        <StateContext.Provider value={state}>
          <AddCategoryDialog close={vi.fn()} />
        </StateContext.Provider>,
      ),
      contextValue: state,
    };
  }

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("saves the category when everything is valid", async () => {
    renderWithContext();
    const title = screen.getByRole("textbox", { name: /titleLabel/i });
    await user.type(title, "Test");
    const saveButton = screen.getByRole("button", { name: /save/i });
    await user.click(saveButton);

    expect(createCategory).toHaveBeenCalledWith({
      id: "123",
      order: 0,
      title: "Test",
      emoji: null,
      customIcon: null,
      categoriesCount: 0,
    });
  });

  it("shows error message when emoji is not valid", async () => {
    renderWithContext();
    const emojiRadio = screen.getByRole("radio", { name: /emoji/i });
    await user.click(emojiRadio);
    const saveButton = screen.getByRole("button", { name: /save/i });
    await user.click(saveButton);
    expect(screen.getByText("emojiNotValid")).toBeInTheDocument();
  });

  it("shows error message when upload is checked and no image is uploaded", async () => {
    renderWithContext();
    const uploadRadio = screen.getByRole("radio", { name: /upload/i });
    await user.click(uploadRadio);
    const saveButton = screen.getByRole("button", { name: /save/i });
    await user.click(saveButton);
    expect(screen.getByText("iconNotUploaded")).toBeInTheDocument();
  });

  it("saves the category with emoji", async () => {
    renderWithContext();
    const emojiRadio = screen.getByRole("radio", { name: /emoji/i });
    await user.click(emojiRadio);
    const emojiInput = screen.getByRole("textbox", { name: /emoji/i });
    await user.type(emojiInput, "😀");
    const saveButton = screen.getByRole("button", { name: /save/i });
    await user.click(saveButton);

    expect(createCategory).toHaveBeenCalledWith({
      id: "123",
      order: 0,
      title: "",
      emoji: "😀",
      customIcon: null,
      categoriesCount: 0,
    });
  });

  it("saves the category with uploaded image", async () => {
    renderWithContext();
    const uploadRadio = screen.getByRole("radio", { name: /upload/i });
    await user.click(uploadRadio);
    const fileInput = screen.getByLabelText("uploadIcon");

    const imageFile = new File(["(binary-data)"], "icon.png", {
      type: "image/png",
    });

    await user.upload(fileInput, imageFile);
    const saveButton = screen.getByRole("button", { name: /save/i });
    await user.click(saveButton);

    expect(createCategory).toHaveBeenCalledWith({
      id: "123",
      order: 0,
      title: "",
      emoji: null,
      customIcon: imageFile,
      categoriesCount: 0,
    });
  });
});
