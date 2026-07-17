import { describe, it, expect } from "vitest";

import { render, screen } from "@testing-library/react";

import { Textarea } from "./Textarea";

describe("Textarea", () => {
  it("renders label", () => {
    render(<Textarea label="Description" />);

    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("shows error", () => {
    render(<Textarea error="Required field" />);

    expect(screen.getByText("Required field")).toBeInTheDocument();
  });

  it("is disabled", () => {
    render(<Textarea disabled />);

    expect(screen.getByRole("textbox")).toBeDisabled();
  });
});
