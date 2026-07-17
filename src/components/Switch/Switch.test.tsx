import { describe, expect, it } from "vitest";

import { fireEvent, render, screen } from "@testing-library/react";

import { Switch } from "./Switch";

describe("Switch", () => {
  it("renders label", () => {
    render(<Switch label="Dark Mode" />);

    expect(screen.getByText("Dark Mode")).toBeInTheDocument();
  });

  it("can be toggled", () => {
    render(<Switch />);

    const checkbox = screen.getByRole("checkbox");

    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it("is disabled", () => {
    render(<Switch disabled />);

    expect(screen.getByRole("checkbox")).toBeDisabled();
  });

  it("shows error", () => {
    render(<Switch error="Required" />);

    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
