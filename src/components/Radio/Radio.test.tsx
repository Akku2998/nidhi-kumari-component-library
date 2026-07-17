import { describe, expect, it } from "vitest";

import { fireEvent, render, screen } from "@testing-library/react";

import { Radio } from "./Radio";

describe("Radio", () => {
  it("renders label", () => {
    render(<Radio label="Male" />);

    expect(screen.getByText("Male")).toBeInTheDocument();
  });

  it("can be selected", () => {
    render(<Radio label="Male" name="gender" />);

    const radio = screen.getByRole("radio");

    fireEvent.click(radio);

    expect(radio).toBeChecked();
  });

  it("is disabled", () => {
    render(<Radio disabled />);

    expect(screen.getByRole("radio")).toBeDisabled();
  });

  it("shows error", () => {
    render(<Radio error="Required" />);

    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
