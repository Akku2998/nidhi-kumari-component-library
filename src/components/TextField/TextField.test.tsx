import { describe, it, expect } from "vitest";

import { render, screen } from "@testing-library/react";

import { TextField } from "./TextField";

describe("TextField", () => {
  it("renders label", () => {
    render(<TextField label="Username" />);

    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  it("shows error", () => {
    render(<TextField error="Required field" />);

    expect(screen.getByText("Required field")).toBeInTheDocument();
  });

  it("renders input", () => {
    render(<TextField placeholder="Enter name" />);

    expect(screen.getByPlaceholderText("Enter name")).toBeInTheDocument();
  });
});
