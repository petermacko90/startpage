import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRef } from "react";
import type { Category, Link, State } from "../../state/models";
import { StateContext } from "../../state/context";
import { createLink, updateLink } from "../../storage/localStorage/links";
import AddEditLink from "./AddEditLink";

vi.mock("../../storage/localStorage/links", () => ({
  createLink: vi.fn(),
  updateLink: vi.fn(),
}));

describe("AddEditLink", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:mock-url");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const user = userEvent.setup();
  const handleDeleteMock = vi.fn();

  function renderWithContext(
    categoryId: Category["id"],
    linkId: Link["id"] | null,
    isSynced?: boolean,
  ) {
    const state: State = {
      categories: [
        {
          customIconId: null,
          emoji: null,
          id: "123",
          links: [
            {
              customIconId: null,
              emoji: null,
              id: "456",
              order: 0,
              title: "Test",
              url: "https://test.com",
            },
          ],
          order: 0,
          title: "Category",
        },
      ],
    };

    const textInputRef = createRef<HTMLInputElement>();

    return {
      ...render(
        <StateContext.Provider value={state}>
          <AddEditLink
            cancel={vi.fn()}
            categoryId={categoryId}
            linkId={linkId}
            textInputRef={textInputRef}
            isSynced={isSynced}
            handleDeleteLink={linkId ? handleDeleteMock : undefined}
          />
        </StateContext.Provider>,
      ),
      contextValue: state,
    };
  }

  describe("editing existing link", () => {
    it("has fields filled in on load", () => {
      renderWithContext("123", "456");

      expect(screen.getByRole("textbox", { name: /textLabel/i })).toHaveValue(
        "Test",
      );

      expect(screen.getByRole("textbox", { name: /urlLabel/i })).toHaveValue(
        "https://test.com",
      );

      expect(screen.getByRole("radio", { name: /default/i })).toBeChecked();
    });

    it("has title and URL disabled if it is synced", () => {
      renderWithContext("123", "456", true);

      expect(
        screen.getByRole("textbox", { name: /textLabel/i }),
      ).toBeDisabled();

      expect(screen.getByRole("textbox", { name: /urlLabel/i })).toBeDisabled();
    });

    it("saves the link if everything is valid", async () => {
      renderWithContext("123", "456");
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);

      expect(updateLink).toHaveBeenCalledWith({
        categoryId: "123",
        link: {
          customIconId: null,
          emoji: null,
          id: "456",
          order: 0,
          title: "Test",
          url: "https://test.com",
        },
        customIcon: null,
        shouldRemoveIcon: true,
      });
    });

    it("saves the link with formatted url as title if title is empty", async () => {
      renderWithContext("123", "456");
      const title = screen.getByRole("textbox", { name: /textLabel/i });
      await user.clear(title);
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);

      expect(updateLink).toHaveBeenCalledWith({
        categoryId: "123",
        link: {
          customIconId: null,
          emoji: null,
          id: "456",
          order: 0,
          title: "https://test.com",
          url: "https://test.com",
        },
        customIcon: null,
        shouldRemoveIcon: true,
      });
    });

    it("saves the link with emoji", async () => {
      renderWithContext("123", "456");
      const emojiRadio = screen.getByRole("radio", { name: /emoji/i });
      await user.click(emojiRadio);
      const emojiInput = screen.getByRole("textbox", { name: /emoji/i });
      await user.type(emojiInput, "😀");
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);

      expect(updateLink).toHaveBeenCalledWith({
        categoryId: "123",
        link: {
          customIconId: null,
          emoji: "😀",
          id: "456",
          order: 0,
          title: "Test",
          url: "https://test.com",
        },
        customIcon: null,
        shouldRemoveIcon: true,
      });
    });

    it("saves the link with uploaded image", async () => {
      renderWithContext("123", "456");
      const uploadRadio = screen.getByRole("radio", { name: /upload/i });
      await user.click(uploadRadio);
      const fileInput = screen.getByLabelText("uploadIcon");

      const imageFile = new File(["(binary-data)"], "wallpaper.png", {
        type: "image/png",
      });

      await user.upload(fileInput, imageFile);
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);

      expect(updateLink).toHaveBeenCalledWith({
        categoryId: "123",
        link: {
          customIconId: null,
          emoji: null,
          id: "456",
          order: 0,
          title: "Test",
          url: "https://test.com",
        },
        customIcon: imageFile,
        shouldRemoveIcon: false,
      });
    });

    it("removes the link when clicking delete button", async () => {
      renderWithContext("123", "456");
      const deleteButton = screen.getByRole("button", { name: /deleteLink/i });
      await user.click(deleteButton);
      expect(handleDeleteMock).toHaveBeenCalledWith("456", 0);
    });
  });

  describe("adding new link", () => {
    it("has fields empty on load", () => {
      renderWithContext("123", null);

      expect(screen.getByRole("textbox", { name: /textLabel/i })).toHaveValue(
        "",
      );

      expect(screen.getByRole("textbox", { name: /urlLabel/i })).toHaveValue(
        "",
      );

      expect(screen.getByRole("radio", { name: /default/i })).toBeChecked();
    });

    it("shows error message when URL is empty", async () => {
      renderWithContext("123", null);
      const title = screen.getByRole("textbox", { name: /textlabel/i });
      await user.type(title, "Test");
      const URL = screen.getByRole("textbox", { name: /urlLabel/i });
      await user.type(URL, " ");
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);
      expect(screen.getByText("urlRequired")).toBeInTheDocument();
    });

    it("shows error message when URL is invalid", async () => {
      renderWithContext("123", null);
      const URL = screen.getByRole("textbox", { name: /urlLabel/i });
      await user.type(URL, "te st");
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);
      expect(screen.getByText("urlNotValid")).toBeInTheDocument();
    });

    it("shows error message whem emoji is not valid", async () => {
      renderWithContext("123", null);
      const URL = screen.getByRole("textbox", { name: /urlLabel/i });
      await user.type(URL, "gog.com");
      const emojiRadio = screen.getByRole("radio", { name: /emoji/i });
      await user.click(emojiRadio);
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);
      expect(screen.getByText("emojiNotValid")).toBeInTheDocument();

      const emojiInput = screen.getByRole("textbox", { name: /emoji/i });
      await user.type(emojiInput, " test ");
      await user.click(saveButton);
      expect(screen.getByText("emojiNotValid")).toBeInTheDocument();
    });

    it("shows error message when upload is checked and no image is uploaded", async () => {
      renderWithContext("123", null);
      const URL = screen.getByRole("textbox", { name: /urlLabel/i });
      await user.type(URL, "gog.com");
      const uploadRadio = screen.getByRole("radio", { name: /upload/i });
      await user.click(uploadRadio);
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);
      expect(screen.getByText("iconNotUploaded")).toBeInTheDocument();
    });

    it("creates the link if everything is valid", async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      renderWithContext("123", null);
      const URL = screen.getByRole("textbox", { name: /urlLabel/i });
      await user.type(URL, "gog.com");
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);

      expect(createLink).toHaveBeenCalledWith({
        categoryId: "123",
        order: 1,
        title: "https://gog.com",
        url: "https://gog.com",
        emoji: null,
        customIcon: null,
        linkCount: 1,
      });

      expect(URL).toHaveValue("");

      const title = screen.getByRole("textbox", { name: /textlabel/i });
      expect(title).toHaveValue("");

      act(() => {
        vi.advanceTimersByTime(50);
      });

      expect(title).toHaveFocus();
    });

    it("creates the link with emoji", async () => {
      renderWithContext("123", null);
      const URL = screen.getByRole("textbox", { name: /urlLabel/i });
      await user.type(URL, "gog.com");
      const emojiRadio = screen.getByRole("radio", { name: /emoji/i });
      await user.click(emojiRadio);
      const emojiInput = screen.getByRole("textbox", { name: /emoji/i });
      await user.type(emojiInput, "😀");
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);

      expect(createLink).toHaveBeenCalledWith({
        categoryId: "123",
        order: 1,
        title: "https://gog.com",
        url: "https://gog.com",
        emoji: "😀",
        customIcon: null,
        linkCount: 1,
      });
    });

    it("creates the link with uploaded image", async () => {
      renderWithContext("123", null);
      const URL = screen.getByRole("textbox", { name: /urlLabel/i });
      await user.type(URL, "gog.com");
      const uploadRadio = screen.getByRole("radio", { name: /upload/i });
      await user.click(uploadRadio);
      const fileInput = screen.getByLabelText("uploadIcon");

      const imageFile = new File(["(binary-data)"], "wallpaper.png", {
        type: "image/png",
      });

      await user.upload(fileInput, imageFile);
      const saveButton = screen.getByRole("button", { name: /save/i });
      await user.click(saveButton);

      expect(createLink).toHaveBeenCalledWith({
        categoryId: "123",
        order: 1,
        title: "https://gog.com",
        url: "https://gog.com",
        emoji: null,
        customIcon: imageFile,
        linkCount: 1,
      });
    });
  });
});
