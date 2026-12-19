import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import NumberBadge from "./NumberBadge";

describe("NumberBadge", () => {
  it("should show 0 if index is 9", () => {
    render(<NumberBadge index={9} />);
    const badge = screen.getByText("0");
    expect(badge).toBeInTheDocument();
  });

  it("should show 1 if index is 0", () => {
    render(<NumberBadge index={0} />);
    const badge = screen.getByText("1");
    expect(badge).toBeInTheDocument();
  });
});
