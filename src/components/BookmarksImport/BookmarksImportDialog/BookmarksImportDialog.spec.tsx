import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { importCategories } from "../../../storage/localStorage/categories";
import BookmarksImportDialog from "./BookmarksImportDialog";

vi.mock("../../../storage/localStorage/categories", () => ({
  importCategories: vi.fn(),
}));

describe("BookmarksImportDialog", () => {
  const user = userEvent.setup();
  const closeMock = vi.fn();

  beforeEach(() => {
    vi.mocked<() => Promise<chrome.bookmarks.BookmarkTreeNode[]>>(
      browser.bookmarks.getTree,
    ).mockResolvedValue(mockBookmarksTree);
  });

  it("closes the dialog by icon button in dialog header", async () => {
    render(<BookmarksImportDialog close={closeMock} />);
    const closeIcon = screen.getAllByRole("button", { name: /close/i })[0];
    await user.click(closeIcon);
    expect(closeMock).toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the dialog by text button in dialog content", async () => {
    render(<BookmarksImportDialog close={closeMock} />);
    const closeButton = screen.getAllByRole("button", { name: /close/i })[1];
    await user.click(closeButton);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows a toast when importing and no bookmark folder is selected", async () => {
    render(<BookmarksImportDialog close={closeMock} />);

    expect(await screen.findByText("Bookmarks Menu")).toBeInTheDocument();
    expect(await screen.findByText("Bookmarks Toolbar")).toBeInTheDocument();

    const importButton = screen.getByRole("button", { name: /import/i });
    await user.click(importButton);
    const toast = screen.getByRole("alert");
    expect(toast).toBeInTheDocument();
    expect(toast).toHaveTextContent("noBookmarksSelected");
  });

  it("shows a toast when loading of bookmarks fails", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    vi.mocked<() => Promise<chrome.bookmarks.BookmarkTreeNode[]>>(
      browser.bookmarks.getTree,
    ).mockRejectedValue("error");

    render(<BookmarksImportDialog close={closeMock} />);
    const toast = await screen.findByRole("alert");
    expect(toast).toBeInTheDocument();
    expect(toast).toHaveTextContent("failedToLoadBookmarks");

    consoleSpy.mockRestore();
  });

  it("imports selected bookmark folders", async () => {
    render(<BookmarksImportDialog close={closeMock} />);

    const bookmarksMenuToggle = await screen.findByRole("button", {
      name: /Bookmarks Menu/i,
    });

    await user.click(bookmarksMenuToggle);
    const gamesChecbox = screen.getByRole("checkbox", { name: /games/i });
    await user.click(gamesChecbox);
    expect(gamesChecbox).toBeChecked();

    const keepInSyncCheckbox = screen.getByRole("checkbox", {
      name: /keepInSync/i,
    });

    await user.click(keepInSyncCheckbox);
    expect(keepInSyncCheckbox).toBeChecked();

    const importButton = screen.getByRole("button", { name: /import/i });
    await user.click(importButton);
    expect(importCategories).toHaveBeenCalledWith(["hfkhfks"], true);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows a toast when loaded bookmarks are empty", async () => {
    vi.mocked<() => Promise<chrome.bookmarks.BookmarkTreeNode[]>>(
      browser.bookmarks.getTree,
    ).mockResolvedValue([]);

    render(<BookmarksImportDialog close={closeMock} />);
    const message = await screen.findByText("noItems");
    expect(message).toBeInTheDocument();
  });
});

const mockBookmarksTree: chrome.bookmarks.BookmarkTreeNode[] = [
  {
    id: "root",
    syncing: false,
    title: "",
    children: [
      {
        id: "menu",
        syncing: false,
        title: "Bookmarks Menu",
        children: [
          {
            id: "hfkhfks",
            syncing: false,
            title: "Games",
            children: [
              {
                id: "jdakdjpqoi",
                syncing: false,
                title: "Steam",
                url: "https://store.steampowered.com/",
              },
              {
                id: "hkfslifja",
                syncing: false,
                title: "GOG.com",
                url: "https://www.gog.com/en/",
              },
            ],
            url: undefined,
          },
        ],
        url: undefined,
      },
      {
        id: "toolbar",
        syncing: false,
        title: "Bookmarks Toolbar",
        children: [],
        url: undefined,
      },
    ],
  },
];
