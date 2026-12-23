import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Form from "./Form";

describe("Form", () => {
  it("should render children", () => {
    render(
      <Form>
        <input type="text" />
      </Form>,
    );

    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });
});
