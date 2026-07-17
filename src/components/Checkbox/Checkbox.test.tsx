import { describe, expect, it } from "vitest";

import { fireEvent, render, screen } from "@testing-library/react";

import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("renders label", () => {
    render(<Checkbox label="Accept Terms" />);

    expect(screen.getByText("Accept Terms")).toBeInTheDocument();
  });

  it("can be checked", () => {
    render(<Checkbox label="Accept Terms" />);

    const checkbox = screen.getByRole("checkbox");

    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it("is disabled", () => {
    render(<Checkbox disabled />);

    expect(screen.getByRole("checkbox")).toBeDisabled();
  });

  it("shows error", () => {
    render(<Checkbox error="Required" />);

    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
