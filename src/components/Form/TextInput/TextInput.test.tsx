import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import TextInput from "./TextInput";

describe("TextInput", () => {
  const onChange = vi.fn();
  const onEnter = vi.fn();
  const user = userEvent.setup();

  it("should have text type by default", () => {
    render(
      <TextInput
        id="title"
        value=""
        onChange={onChange}
        onPressEnter={onEnter}
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("type", "text");
  });

  it("should have url type if specified", () => {
    render(
      <TextInput
        id="url"
        type="url"
        value=""
        onChange={onChange}
        onPressEnter={onEnter}
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("type", "url");
  });

  it("should call onChange when typing", async () => {
    render(
      <TextInput
        id="title"
        value=""
        onChange={onChange}
        onPressEnter={onEnter}
      />,
    );

    const input = screen.getByRole("textbox");
    await user.type(input, "N");
    expect(onChange).toHaveBeenCalled();
  });

  it("should call onPressEnter when pressing enter", async () => {
    render(
      <TextInput
        id="title"
        value=""
        onChange={onChange}
        onPressEnter={onEnter}
      />,
    );

    const input = screen.getByRole("textbox");
    await user.type(input, "News{Enter}");
    expect(onEnter).toHaveBeenCalled();
  });

  it("should have maxLength if specified", async () => {
    const TestWrapper = () => {
      const [value, setValue] = useState("");

      return (
        <TextInput
          id="title"
          value={value}
          maxLength={4}
          onChange={(e) => setValue(e.target.value)}
          onPressEnter={onEnter}
        />
      );
    };

    render(<TestWrapper />);

    const input = screen.getByRole("textbox");
    await user.type(input, "hello");
    expect(input).toHaveValue("hell");
  });

  it("should not change value when disabled", async () => {
    const TestWrapper = () => {
      const [value, setValue] = useState("Disabled");

      return (
        <TextInput
          id="title"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onPressEnter={onEnter}
          disabled={true}
        />
      );
    };

    render(<TestWrapper />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveValue("Disabled");
    await user.type(input, "hello");
    expect(input).toHaveValue("Disabled");
  });

  it("should call onKeyDown if provided", async () => {
    const onKeyDown = vi.fn();

    render(
      <TextInput
        id="title"
        value=""
        onChange={onChange}
        onPressEnter={onEnter}
        onKeyDown={onKeyDown}
      />,
    );

    const input = screen.getByRole("textbox");
    await user.type(input, "{Backspace}");
    expect(onKeyDown).toHaveBeenCalled();
  });
});
