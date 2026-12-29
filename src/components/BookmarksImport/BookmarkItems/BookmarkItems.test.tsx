import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import BookmarkItems from "./BookmarkItems";

describe("BookmarkItems", () => {
  const user = userEvent.setup();
  const setSelectedBookmarksMock = vi.fn();

  it("should display no items message if there are no bookmarks", () => {
    render(
      <BookmarkItems
        bookmarkItems={[]}
        selectedBookmarks={{}}
        setSelectedBookmarks={setSelectedBookmarksMock}
      />,
    );

    const message = screen.getByText("noItems");
    expect(message).toBeInTheDocument();
  });

  it("should expand/collapse bookmark folders", async () => {
    render(
      <BookmarkItems
        bookmarkItems={bookmarks}
        selectedBookmarks={{}}
        setSelectedBookmarks={setSelectedBookmarksMock}
      />,
    );

    const bookmarksMenuToggle = screen.getByRole("button", {
      name: /Bookmarks Menu/i,
    });

    const bookmarksToolbarToggle = screen.getByRole("button", {
      name: /Bookmarks Toolbar/i,
    });

    await user.click(bookmarksMenuToggle);
    const gamesToggle = screen.getByRole("button", { name: /games/i });
    await user.click(gamesToggle);

    expect(
      screen.getByText("Steam | https://store.steampowered.com/"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("GOG.com | https://www.gog.com/en/"),
    ).toBeInTheDocument();

    await user.click(bookmarksMenuToggle);
    expect(screen.queryByText("Games")).not.toBeInTheDocument();

    await user.click(bookmarksToolbarToggle);
    expect(screen.getByText("noItems")).toBeInTheDocument();
  });

  it("should check/uncheck bookmark folders", async () => {
    const TestWrapper = () => {
      const [selectedBookmarks, setSelectedBookmarks] = useState<
        Record<string, boolean>
      >({});

      return (
        <BookmarkItems
          bookmarkItems={bookmarks}
          selectedBookmarks={selectedBookmarks}
          setSelectedBookmarks={setSelectedBookmarks}
        />
      );
    };

    render(<TestWrapper />);

    const bookmarksMenuToggle = screen.getByRole("button", {
      name: /Bookmarks Menu/i,
    });

    await user.click(bookmarksMenuToggle);
    const gamesChecbox = screen.getByRole("checkbox", { name: /Games/i });
    await user.click(gamesChecbox);
    expect(gamesChecbox).toBeChecked();
    await user.click(gamesChecbox);
    expect(gamesChecbox).not.toBeChecked();
  });
});

const bookmarks: chrome.bookmarks.BookmarkTreeNode[] = [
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
];
