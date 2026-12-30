import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getImage } from "../../storage/indexedDB";
import WallpaperContainer from "./WallpaperContainer";

vi.mock("../../storage/indexedDB", () => ({
  getImage: vi.fn(),
}));

describe("WallpaperContainer", () => {
  const user = userEvent.setup();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:mock-url");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  });

  it("button displays 'wallpaperAdd' when there is no wallpaper", async () => {
    vi.mocked(getImage).mockResolvedValue(null);
    render(<WallpaperContainer />);
    const button = await screen.findByRole("button", { name: /wallpaperAdd/i });
    expect(button).toBeInTheDocument();
  });

  it("button has focus after closing WallpaperDialog", async () => {
    vi.mocked(getImage).mockResolvedValue(null);
    render(<WallpaperContainer />);
    const button = await screen.findByRole("button", { name: /wallpaperAdd/i });
    await user.click(button);
    const closeIcon = screen.getAllByRole("button", { name: /close/i })[0];
    await user.click(closeIcon);
    expect(button).toHaveFocus();
  });

  it("button displays 'wallpaperChange' when there is wallpaper", async () => {
    const blob = new Blob(["image-bytes"], { type: "image/png" });
    vi.mocked(getImage).mockResolvedValue(blob);
    render(<WallpaperContainer />);

    const button = await screen.findByRole("button", {
      name: /wallpaperChange/i,
    });

    expect(button).toBeInTheDocument();
  });
});
