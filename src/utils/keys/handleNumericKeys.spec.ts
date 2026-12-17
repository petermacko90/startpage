import { describe, expect, it, vi } from "vitest";
import { handleNumericKeys } from "./handleNumericKeys";

function createMockItems(count = 10) {
  const items = Array.from({ length: count }, () => ({
    focus: vi.fn(),
    click: vi.fn(),
  }));

  const selectItems = vi.fn(
    () => items as unknown as NodeListOf<HTMLAnchorElement | HTMLButtonElement>,
  );

  return { items, selectItems };
}

describe("handleNumericKeys", () => {
  it("should not react when mod keys are pressed", () => {
    const e = {
      altKey: true,
      key: "1",
    } as KeyboardEvent;

    const { selectItems } = createMockItems();

    expect(handleNumericKeys(e, selectItems)).toBe(undefined);
  });

  it("should not react to non numeric keys", () => {
    const e = { key: "a" } as KeyboardEvent;
    const { selectItems } = createMockItems();

    expect(handleNumericKeys(e, selectItems)).toBe(undefined);
  });

  it("should handle pressing 0", () => {
    const e = { key: "0", preventDefault: vi.fn() } as unknown as KeyboardEvent;
    const { items, selectItems } = createMockItems();
    handleNumericKeys(e, selectItems);

    expect(e.preventDefault).toHaveBeenCalledTimes(1);
    expect(items[9].focus).toHaveBeenCalledTimes(1);
    expect(items[9].click).toHaveBeenCalledTimes(1);
  });

  it("should handle pressing 1", () => {
    const e = { key: "1", preventDefault: vi.fn() } as unknown as KeyboardEvent;
    const { items, selectItems } = createMockItems();
    handleNumericKeys(e, selectItems);

    expect(e.preventDefault).toHaveBeenCalledTimes(1);
    expect(items[0].focus).toHaveBeenCalledTimes(1);
    expect(items[0].click).toHaveBeenCalledTimes(1);
  });

  it("should do nothing if there is no item at the position", () => {
    const e = { key: "9", preventDefault: vi.fn() } as unknown as KeyboardEvent;
    const { items, selectItems } = createMockItems(1);
    handleNumericKeys(e, selectItems);

    expect(e.preventDefault).toHaveBeenCalledTimes(1);
    expect(items[0].focus).not.toHaveBeenCalled();
    expect(items[0].click).not.toHaveBeenCalled();
  });
});
