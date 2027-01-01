import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import BookmarksImport from "./BookmarksImport";

vi.mock("./BookmarksImportDialog/BookmarksImportDialog", () => ({
  default: ({ close }: { close: () => void }) => (
    <div role="dialog">
      <button type="button" onClick={close}>
        Close
      </button>
    </div>
  ),
}));

describe("BookmarksImport", () => {
  const user = userEvent.setup();

  it("should open and close bookmark import dialog", async () => {
    render(<BookmarksImport />);

    const importButton = screen.getByRole("button");
    await user.click(importButton);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    const closeButton = screen.getAllByRole("button", { name: /close/i })[0];
    await user.click(closeButton);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
