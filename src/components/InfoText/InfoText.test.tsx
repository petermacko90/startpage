import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import InfoText from "./InfoText";

describe("InfoText", () => {
  it("should render text", () => {
    render(<InfoText text="Info text" />);
    const text = screen.getByText("Info text");
    expect(text).toBeInTheDocument();
  });
});
