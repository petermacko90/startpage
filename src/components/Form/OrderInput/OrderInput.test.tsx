import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import type { Link } from "../../../state/models";
import OrderInput from "./OrderInput";

describe("OrderInput", () => {
  const setValueMock = vi.fn();
  const user = userEvent.setup();

  const links: Link[] = [
    {
      customIconId: null,
      emoji: null,
      id: "123",
      order: 0,
      title: "Item 1",
      url: "",
    },
    {
      customIconId: null,
      emoji: null,
      id: "456",
      order: 1,
      title: "Item 2",
      url: "",
    },
  ];

  describe("editing existing item", () => {
    it("buttons should be disabled if editing the only item", () => {
      const oneLink: Link[] = [
        {
          customIconId: null,
          emoji: null,
          id: "123",
          order: 0,
          title: "Item 1",
          url: "",
        },
      ];

      render(
        <OrderInput
          itemId="123"
          items={oneLink}
          max={0}
          setValue={setValueMock}
          value={0}
        />,
      );

      const [moveBackward, moveForward] = screen.getAllByRole("button");
      expect(moveBackward).toBeDisabled();
      expect(moveForward).toBeDisabled();
    });
  });

  it("buttons should be disabled if isDisabled is true", () => {
    render(
      <OrderInput
        itemId="123"
        items={links}
        max={1}
        setValue={setValueMock}
        value={0}
        isDisabled={true}
      />,
    );

    const [moveBackward, moveForward] = screen.getAllByRole("button");
    expect(moveBackward).toBeDisabled();
    expect(moveForward).toBeDisabled();
  });

  it("buttons should be enabled when there are more than 1 items and isDisabled is false", () => {
    render(
      <OrderInput
        itemId="123"
        items={links}
        max={1}
        setValue={setValueMock}
        value={0}
      />,
    );

    const [moveBackward, moveForward] = screen.getAllByRole("button");
    expect(moveBackward).toBeEnabled();
    expect(moveForward).toBeEnabled();
  });

  it("should not decrement value when current item is on 1st position", async () => {
    render(
      <OrderInput
        itemId="123"
        items={links}
        max={1}
        setValue={setValueMock}
        value={0}
      />,
    );

    const [moveBackward] = screen.getAllByRole("button");
    await user.click(moveBackward);
    expect(setValueMock).not.toHaveBeenCalled();
  });

  it("should decrement value when current item is not on 1st position", async () => {
    const TestWrapper = () => {
      const [value, setValue] = useState(1);

      return (
        <OrderInput
          itemId="123"
          items={links}
          max={1}
          setValue={setValue}
          value={value}
        />
      );
    };

    render(<TestWrapper />);

    const [moveBackward] = screen.getAllByRole("button");
    await user.click(moveBackward);
    expect(screen.getByDisplayValue("0")).toBeInTheDocument();
  });

  it("should not increment when current item is on last position", async () => {
    render(
      <OrderInput
        itemId="123"
        items={links}
        max={1}
        setValue={setValueMock}
        value={1}
      />,
    );

    const [, moveForward] = screen.getAllByRole("button");
    await user.click(moveForward);
    expect(setValueMock).not.toHaveBeenCalled();
  });

  it("should increment when current item is not on last position", async () => {
    const TestWrapper = () => {
      const [value, setValue] = useState(0);

      return (
        <OrderInput
          itemId="123"
          items={links}
          max={1}
          setValue={setValue}
          value={value}
        />
      );
    };

    render(<TestWrapper />);

    const [, moveForward] = screen.getAllByRole("button");
    await user.click(moveForward);
    expect(screen.getByDisplayValue("1")).toBeInTheDocument();
  });

  describe("adding new item", () => {
    it("buttons should be disabled if adding first item", () => {
      render(
        <OrderInput
          itemId={null}
          items={[]}
          max={0}
          setValue={setValueMock}
          value={0}
        />,
      );

      const [moveBackward, moveForward] = screen.getAllByRole("button");
      expect(moveBackward).toBeDisabled();
      expect(moveForward).toBeDisabled();
    });
  });
});
