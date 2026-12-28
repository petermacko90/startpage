import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Dialog from "./Dialog";

describe("Dialog", () => {
  const user = userEvent.setup();
  const onClose = vi.fn();
  const onCloseButtonClick = vi.fn();
  const mockDialogRef = { current: null as HTMLDialogElement | null };

  const mockSetDialogRef = vi.fn((node: HTMLDialogElement | null) => {
    mockDialogRef.current = node;
    if (node) {
      node.setAttribute("open", "");
    }
  });

  describe("closedby closerequest", () => {
    it("should contain title and children", () => {
      render(
        <Dialog
          onClose={onClose}
          onCloseButtonClick={onCloseButtonClick}
          ref={mockSetDialogRef}
          title="Title"
        >
          <p>Content</p>
        </Dialog>,
      );

      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Content")).toBeInTheDocument();
    });

    it("should close by pressing close button", async () => {
      render(
        <Dialog
          onClose={onClose}
          onCloseButtonClick={onCloseButtonClick}
          ref={mockSetDialogRef}
          title="Title"
        >
          <p>Content</p>
        </Dialog>,
      );

      const closeButton = screen.getByRole("button");
      expect(closeButton).toBeInTheDocument();
      await user.click(closeButton);
      expect(onCloseButtonClick).toHaveBeenCalled();
    });

    it("should close by pressing Escape key", () => {
      render(
        <Dialog
          onClose={onClose}
          onCloseButtonClick={onCloseButtonClick}
          ref={mockSetDialogRef}
          title="Title"
        >
          <p>Content</p>
        </Dialog>,
      );

      const dialog = screen.getByRole("dialog");
      fireEvent(dialog, new Event("cancel", { cancelable: true }));
      fireEvent(dialog, new Event("close"));
      expect(onClose).toHaveBeenCalled();
    });
  });

  describe("closedby any", () => {
    it("should close by pressing close button", async () => {
      render(
        <Dialog
          closedby="any"
          onClose={onClose}
          onCloseButtonClick={onCloseButtonClick}
          ref={mockSetDialogRef}
          title="Title"
        >
          <p>Content</p>
        </Dialog>,
      );

      const closeButton = screen.getByRole("button");
      expect(closeButton).toBeInTheDocument();
      await user.click(closeButton);
      expect(onCloseButtonClick).toHaveBeenCalled();
    });

    it("should close by pressing Escape key", () => {
      render(
        <Dialog
          closedby="any"
          onClose={onClose}
          onCloseButtonClick={onCloseButtonClick}
          ref={mockSetDialogRef}
          title="Title"
        >
          <p>Content</p>
        </Dialog>,
      );

      const dialog = screen.getByRole("dialog");
      fireEvent(dialog, new Event("cancel", { cancelable: true }));
      fireEvent(dialog, new Event("close"));
      expect(onClose).toHaveBeenCalled();
    });
  });
});
