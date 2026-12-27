import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Link } from "../../../../state/models";
import OrderHint from "./OrderHint";

describe("OrderHint", () => {
  const items: Link[] = [
    {
      customIconId: null,
      emoji: null,
      id: "123",
      order: 0,
      title: "First",
      url: "",
    },
    {
      customIconId: null,
      emoji: null,
      id: "456",
      order: 1,
      title: "",
      url: "",
    },
    {
      customIconId: null,
      emoji: null,
      id: "789",
      order: 2,
      title: "Third",
      url: "",
    },
  ];

  it("should not render anything if items are empty", () => {
    const { container } = render(<OrderHint items={[]} value={0} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("should be first item if value is 0", () => {
    render(<OrderHint items={items} value={0} />);
    const hint = screen.getByTitle("orderHintItemFirst:First");
    expect(hint).toBeInTheDocument();
    expect(hint.textContent).toContain("1");
    expect(hint.textContent).toContain("orderHintBefore");
    expect(hint.textContent).toContain("First");
  });

  it("should be last item if value is after last item", () => {
    render(<OrderHint items={items} value={3} />);
    const hint = screen.getByTitle("orderHintItemLast:4,Third");
    expect(hint).toBeInTheDocument();
    expect(hint.textContent).toContain("4");
    expect(hint.textContent).toContain("orderHintAfter");
    expect(hint.textContent).toContain("Third");
  });

  it("should be between items if value is between items", () => {
    render(<OrderHint items={items} value={1} />);
    const hint = screen.getByTitle("orderHintItemBetween:2,First,noTitle");
    expect(hint).toBeInTheDocument();
    expect(hint.textContent).toContain("2");
    expect(hint.textContent).toContain("orderHintBetween");
    expect(hint.textContent).toContain("First");
    expect(hint.textContent).toContain("orderHintAnd");
    expect(hint.textContent).toContain("noTitle");
  });
});
