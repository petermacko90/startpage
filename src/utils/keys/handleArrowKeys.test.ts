// @vitest-environment happy-dom
import type { RefObject } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { handleArrowKeys } from "./handleArrowKeys";

describe("handleArrowKeys", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should do nothing if mod keys are pressed", () => {
    const e = createReactKeyEvent("ArrowRight", { altKey: true });
    const { containerRef, cleanup } = createMockGrid(2, 2);
    handleArrowKeys(e, containerRef, "");
    expect(e.preventDefault).not.toHaveBeenCalled();
    cleanup();
  });

  it("should do nothing when a key other than arrow key is pressed", () => {
    const e = createReactKeyEvent("a");
    const { containerRef, cleanup } = createMockGrid(2, 2);
    handleArrowKeys(e, containerRef, "");
    expect(e.preventDefault).not.toHaveBeenCalled();
    cleanup();
  });

  it("should do nothing when container is empty", () => {
    const e = createReactKeyEvent("ArrowRight");
    const emptyRef: RefObject<HTMLDivElement | null> = { current: null };
    handleArrowKeys(e, emptyRef, "");
    expect(e.preventDefault).not.toHaveBeenCalled();
  });

  it("should do nothing if there is no active element", () => {
    const e = createReactKeyEvent("ArrowRight");
    vi.spyOn(document, "activeElement", "get").mockReturnValue(null);
    const { containerRef, cleanup } = createMockGrid(2, 2);
    handleArrowKeys(e, containerRef, "");
    expect(e.preventDefault).not.toHaveBeenCalled();
    cleanup();
  });

  it("should do nothing if there are no items", () => {
    const e = createReactKeyEvent("ArrowRight");
    const { containerRef, cleanup } = createMockGrid(0, 2);
    handleArrowKeys(e, containerRef, "button");
    expect(e.preventDefault).not.toHaveBeenCalled();
    cleanup();
  });

  it("should navigate right and wrap around", () => {
    const { containerRef, items, cleanup } = createMockGrid(4, 2);
    items[0].focus();
    const e = createReactKeyEvent("ArrowRight");

    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[1]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[2]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[3]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[0]);

    cleanup();
  });

  it("should navigate left and wrap around", () => {
    const { containerRef, items, cleanup } = createMockGrid(4, 2);
    items[0].focus();
    const e = createReactKeyEvent("ArrowLeft");

    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[3]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[2]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[1]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[0]);

    cleanup();
  });

  it("should navigate down and not wrap around", () => {
    const { containerRef, items, cleanup } = createMockGrid(5, 2);
    items[1].focus();
    const e = createReactKeyEvent("ArrowDown");

    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[3]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[3]);

    cleanup();
  });

  it("should navigate up and not wrap around", () => {
    const { containerRef, items, cleanup } = createMockGrid(5, 2);
    items[4].focus();
    const e = createReactKeyEvent("ArrowUp");

    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[2]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[0]);
    handleArrowKeys(e, containerRef, "button");
    expect(document.activeElement).toBe(items[0]);

    cleanup();
  });
});

function createReactKeyEvent(
  key: string,
  overrides: Partial<React.KeyboardEvent<HTMLDivElement>> = {},
): React.KeyboardEvent<HTMLDivElement> {
  return {
    key,
    preventDefault: vi.fn(),
    ...overrides,
  } as React.KeyboardEvent<HTMLDivElement>;
}

function createMockGrid(itemCount: number, columns: number) {
  const container = document.createElement("div");
  container.style.gridTemplateColumns = Array(columns).fill("100px").join(" ");
  document.body.appendChild(container);

  const items = Array.from({ length: itemCount }, (_, i) => {
    const button = document.createElement("button");
    button.textContent = `Item ${i}`;
    container.appendChild(button);
    return button;
  });

  const containerRef: RefObject<HTMLDivElement | null> = {
    current: container,
  };

  return { containerRef, items, cleanup: () => container.remove() };
}
