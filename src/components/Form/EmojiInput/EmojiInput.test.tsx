import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import EmojiInput from "./EmojiInput";

describe("EmojiInput", () => {
  const setEmoji = vi.fn();
  const setEmojiError = vi.fn();
  const handleSave = vi.fn();
  const user = userEvent.setup();

  it("should display emoji if provided", () => {
    render(
      <EmojiInput
        emoji="😀"
        emojiError=""
        setEmoji={setEmoji}
        setEmojiError={setEmojiError}
        handleSave={handleSave}
      />,
    );

    const emojiInput = screen.getByRole("textbox");
    expect(emojiInput).toHaveValue("😀");
  });

  it("should be empty if emoji is null", () => {
    render(
      <EmojiInput
        emoji={null}
        emojiError=""
        setEmoji={setEmoji}
        setEmojiError={setEmojiError}
        handleSave={handleSave}
      />,
    );

    const emojiInput = screen.getByRole("textbox");
    expect(emojiInput).toHaveValue("");
  });

  it("should submit on pressing enter", async () => {
    render(
      <EmojiInput
        emoji="😀"
        emojiError=""
        setEmoji={setEmoji}
        setEmojiError={setEmojiError}
        handleSave={handleSave}
      />,
    );

    const emojiInput = screen.getByRole("textbox");
    await user.type(emojiInput, "{Enter}");
    expect(handleSave).toHaveBeenCalled();
  });

  it("should overwrite emoji if pasting a new one", async () => {
    const TestWrapper = () => {
      const [emoji, setEmoji] = useState<string | null>("😀");

      return (
        <EmojiInput
          emoji={emoji}
          emojiError=""
          setEmoji={setEmoji}
          setEmojiError={setEmojiError}
          handleSave={handleSave}
        />
      );
    };

    render(<TestWrapper />);

    const emojiInput = screen.getByRole("textbox");
    expect(emojiInput).toHaveValue("😀");
    await user.type(emojiInput, "🫠");
    expect(emojiInput).toHaveValue("🫠");
  });

  it("should keep last emoji if pasting multiple", async () => {
    const TestWrapper = () => {
      const [emoji, setEmoji] = useState<string | null>("");

      return (
        <EmojiInput
          emoji={emoji}
          emojiError=""
          setEmoji={setEmoji}
          setEmojiError={setEmojiError}
          handleSave={handleSave}
        />
      );
    };

    render(<TestWrapper />);

    const emojiInput = screen.getByRole("textbox");
    await user.type(emojiInput, "🫠😀");
    expect(emojiInput).toHaveValue("😀");
  });

  it("should clear whole emoji on backspace", async () => {
    const TestWrapper = () => {
      const [emoji, setEmoji] = useState<string | null>("🧑‍💻");

      return (
        <EmojiInput
          emoji={emoji}
          emojiError=""
          setEmoji={setEmoji}
          setEmojiError={setEmojiError}
          handleSave={handleSave}
        />
      );
    };

    render(<TestWrapper />);

    const emojiInput = screen.getByRole("textbox");
    await user.type(emojiInput, "{Backspace}");
    expect(emojiInput).toHaveValue("");
  });

  it("should clear error message on change", async () => {
    const TestWrapper = () => {
      const [emoji, setEmoji] = useState<string | null>("a");
      const [emojiError, setEmojiError] = useState("not emoji");

      return (
        <EmojiInput
          emoji={emoji}
          emojiError={emojiError}
          setEmoji={setEmoji}
          setEmojiError={setEmojiError}
          handleSave={handleSave}
        />
      );
    };

    render(<TestWrapper />);
    const emojiInput = screen.getByRole("textbox");
    const error = screen.queryByText("not emoji");
    expect(error).toBeInTheDocument();

    await user.type(emojiInput, "b");
    expect(error).not.toBeInTheDocument();
  });
});
