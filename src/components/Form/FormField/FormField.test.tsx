import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FormField from "./FormField";

describe("FormField", () => {
  it("should display label and error", () => {
    render(
      <FormField labelText="Title" id="title" error="Title is empty">
        <input type="text" id="title" />
      </FormField>,
    );

    const label = screen.getByLabelText("Title");
    expect(label).toBeInTheDocument();

    const error = screen.getByText("Title is empty");
    expect(error).toBeInTheDocument();
  });
});
