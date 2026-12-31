import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { BACKGROUND_KEY } from "../../constants";
import { saveImage, removeImage } from "../../storage/indexedDB";
import WallpaperDialog from "./WallpaperDialog";

vi.mock("../../storage/indexedDB", () => ({
  saveImage: vi.fn().mockResolvedValue(undefined),
  removeImage: vi.fn().mockResolvedValue(undefined),
}));

describe("WallpaperDialog", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const closeMock = vi.fn();

  it("does nothing when there is no file selected", async () => {
    render(
      <WallpaperDialog
        close={closeMock}
        backgroundUrl={null}
        setBackgroundUrl={vi.fn()}
      />,
    );

    const fileInput = screen.getByLabelText("uploadImage");
    fireEvent.change(fileInput, { target: { files: [] } });
    expect(saveImage).not.toHaveBeenCalled();
  });

  it("shows a toast when uploaded file is not an image", async () => {
    const user = userEvent.setup({ applyAccept: false });

    render(
      <WallpaperDialog
        close={closeMock}
        backgroundUrl={null}
        setBackgroundUrl={vi.fn()}
      />,
    );

    const fileInput = screen.getByLabelText("uploadImage");
    const textFile = new File(["hello"], "notes.txt", { type: "text/plain" });
    await user.upload(fileInput, textFile);
    expect(saveImage).not.toHaveBeenCalled();
    const toast = screen.getByRole("alert");
    expect(toast).toBeInTheDocument();
    expect(toast).toHaveTextContent("pleaseSelectImage");
  });

  it("uploads and saves a valid image", async () => {
    const user = userEvent.setup();

    const TestWrapper = () => {
      const [backgroundUrl, setBackgroundUrl] = useState<string | null>(null);

      return (
        <WallpaperDialog
          close={closeMock}
          backgroundUrl={backgroundUrl}
          setBackgroundUrl={setBackgroundUrl}
        />
      );
    };

    render(<TestWrapper />);
    const fileInput = screen.getByLabelText("uploadImage");

    const imageFile = new File(["(binary-data)"], "wallpaper.png", {
      type: "image/png",
    });

    await user.upload(fileInput, imageFile);
    expect(saveImage).toHaveBeenCalledWith("background", imageFile);

    const imageFile2 = new File(["(binary-data)"], "wallpaper2.png", {
      type: "image/png",
    });

    await user.upload(fileInput, imageFile2);
    expect(saveImage).toHaveBeenCalledWith(BACKGROUND_KEY, imageFile2);
  });

  it("removes the wallpaper when remove button is clicked", async () => {
    const user = userEvent.setup();

    const TestWrapper = () => {
      const [backgroundUrl, setBackgroundUrl] = useState<string | null>("img");

      return (
        <WallpaperDialog
          close={closeMock}
          backgroundUrl={backgroundUrl}
          setBackgroundUrl={setBackgroundUrl}
        />
      );
    };

    render(<TestWrapper />);
    await user.click(screen.getByRole("button", { name: /wallpaperRemove/i }));
    expect(removeImage).toHaveBeenCalledWith(BACKGROUND_KEY);
    expect(screen.getByRole("button", { name: /upload/i })).toHaveFocus();
  });

  it("displays a toast when saving fails", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    vi.mocked(saveImage).mockRejectedValueOnce(new Error("failed to save"));
    const user = userEvent.setup();

    render(
      <WallpaperDialog
        close={closeMock}
        backgroundUrl={null}
        setBackgroundUrl={vi.fn()}
      />,
    );

    const fileInput = screen.getByLabelText("uploadImage");

    const imageFile = new File(["(binary-data)"], "wallpaper.png", {
      type: "image/png",
    });

    await user.upload(fileInput, imageFile);
    const toast = screen.getByRole("alert");
    expect(toast).toBeInTheDocument();
    expect(toast).toHaveTextContent("failedToSetWallpaper");

    consoleSpy.mockRestore();
  });

  it("displays a toast when removing fails", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    vi.mocked(removeImage).mockRejectedValueOnce(new Error("failed to save"));
    const user = userEvent.setup();

    render(
      <WallpaperDialog
        close={closeMock}
        backgroundUrl={"img"}
        setBackgroundUrl={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: /wallpaperRemove/i }));
    const toast = screen.getByRole("alert");
    expect(toast).toBeInTheDocument();
    expect(toast).toHaveTextContent("failedToRemoveWallpaper");

    consoleSpy.mockRestore();
  });
});
