import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { seedBrowserStorage } from "./test/mocks/storageMock";
import type { Category } from "./state/models";
import App from "./App";

vi.mock("./storage/indexedDB", () => ({
  getImage: vi.fn(),
}));

describe("App", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders with empty state", async () => {
    seedBrowserStorage({ categories: [] });
    render(<App />);

    expect(
      await screen.findByRole("button", { name: /addCategory/i }),
    ).toBeInTheDocument();

    expect(
      await screen.findByRole("button", { name: /importBookmarks/i }),
    ).toBeInTheDocument();

    expect(
      await screen.findByRole("button", { name: /wallpaperAdd/i }),
    ).toBeInTheDocument();
  });

  it("renders with one category", async () => {
    seedBrowserStorage({
      categories: [
        {
          customIconId: null,
          emoji: null,
          id: "123",
          links: [],
          order: 0,
          title: "Test",
        },
      ] as Category[],
    });

    render(<App />);
    expect(await screen.findByText("Test")).toBeInTheDocument();
  });
});
