import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import IconSelector from "./IconSelector";

describe("IconSelector", () => {
  it("should have passed in value checked", async () => {
    const setIconType = vi.fn();

    render(
      <IconSelector
        iconType="default"
        setIconType={setIconType}
        focusRef={{ current: null }}
      />,
    );

    const defaultIcon = screen.getByRole("radio", { name: /default/i });
    expect(defaultIcon).toBeChecked();
  });

  it("should change icon type", async () => {
    const user = userEvent.setup();
    const setIconType = vi.fn();

    const { rerender } = render(
      <IconSelector
        iconType="default"
        setIconType={setIconType}
        focusRef={{ current: null }}
      />,
    );

    const defaultIcon = screen.getByRole("radio", { name: /default/i });
    const upload = screen.getByRole("radio", { name: /upload/i });
    const emoji = screen.getByRole("radio", { name: /emoji/i });

    await user.click(upload);
    expect(setIconType).toHaveBeenCalledWith("upload");
    rerender(
      <IconSelector
        iconType="upload"
        setIconType={setIconType}
        focusRef={{ current: null }}
      />,
    );

    await user.click(emoji);
    expect(setIconType).toHaveBeenCalledWith("emoji");
    rerender(
      <IconSelector
        iconType="emoji"
        setIconType={setIconType}
        focusRef={{ current: null }}
      />,
    );

    await user.click(defaultIcon);
    expect(setIconType).toHaveBeenCalledWith("default");
  });
});
