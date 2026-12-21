import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Toast from "./Toast";

describe("Toast", () => {
  describe("ErrorToast", () => {
    it("should display toast with error message", () => {
      const { rerender } = render(
        <Toast type="error" text="Error message" show={true} />,
      );

      const toast = screen.getByRole("alert");
      expect(toast).toHaveTextContent("Error message");

      rerender(<Toast type="error" text="Error message" show={false} />);
      expect(toast).toHaveAttribute("inert");
    });
  });

  describe("UndoToast", () => {
    it("should display undo toast", async () => {
      const action = vi.fn();

      render(
        <Toast
          type="undo"
          show={true}
          text="Category removed"
          undo={action}
          undoButtonRef={{ current: null }}
        />,
      );

      expect(screen.getByText("Category removed")).toBeInTheDocument();

      const undoButton = screen.getByRole("button", { name: /undo/i });
      const user = userEvent.setup();
      await user.click(undoButton);
      expect(action).toHaveBeenCalled();
    });
  });
});
