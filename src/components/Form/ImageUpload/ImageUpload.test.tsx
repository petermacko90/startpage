import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ImageUpload from "./ImageUpload";

describe("ImageUpload", () => {
  const handleDelete = vi.fn();
  const handleUpload = vi.fn();
  const user = userEvent.setup();

  it("should trigger file input click when pressing Enter or Space on the label", async () => {
    const clickSpy = vi.spyOn(HTMLInputElement.prototype, "click");

    render(
      <ImageUpload
        deleteLabel="Delete"
        handleDelete={handleDelete}
        handleUpload={handleUpload}
        label="Upload"
        showDelete={false}
      ></ImageUpload>,
    );

    const uploadButton = screen.getByRole("button", { name: /upload/i });
    uploadButton.focus();

    await user.keyboard("{Enter}");
    expect(clickSpy).toHaveBeenCalledTimes(1);

    await user.keyboard(" ");
    expect(clickSpy).toHaveBeenCalledTimes(2);

    await user.keyboard("{Backspace}");
    expect(clickSpy).toHaveBeenCalledTimes(2);

    clickSpy.mockRestore();
  });

  it("should display a preview if previewUrl is provided", () => {
    const dummyImgSrc =
      "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

    render(
      <ImageUpload
        deleteLabel="Delete"
        handleDelete={handleDelete}
        handleUpload={handleUpload}
        label="Upload"
        showDelete={false}
        previewUrl={dummyImgSrc}
      ></ImageUpload>,
    );

    const preview = screen.getByRole("img");
    expect(preview).toHaveAttribute("src", dummyImgSrc);
  });

  it("should display error message when customIconError is non-empty", () => {
    render(
      <ImageUpload
        deleteLabel="Delete"
        handleDelete={handleDelete}
        handleUpload={handleUpload}
        label="Upload"
        showDelete={false}
        customIconError="Error"
      ></ImageUpload>,
    );

    const errorMessage = screen.getByText("Error");
    expect(errorMessage).toBeInTheDocument();
  });

  it("should display children if provided", () => {
    render(
      <ImageUpload
        deleteLabel="Delete"
        handleDelete={handleDelete}
        handleUpload={handleUpload}
        label="Upload"
        showDelete={false}
      >
        <button type="button">Close</button>
      </ImageUpload>,
    );

    const closeButton = screen.getByRole("button", { name: /close/i });
    expect(closeButton).toBeInTheDocument();
  });

  it("should display delete button if showDelete is true", () => {
    render(
      <ImageUpload
        deleteLabel="Delete"
        handleDelete={handleDelete}
        handleUpload={handleUpload}
        label="Upload"
        showDelete={true}
      ></ImageUpload>,
    );

    const deleteButton = screen.getByRole("button", { name: /delete/i });
    expect(deleteButton).toBeInTheDocument();
  });
});
