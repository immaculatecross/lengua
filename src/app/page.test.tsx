import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("introduces Lengua and the voice-first promise", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Lengua" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/voice model listens — no transcript/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/pronunciation/i)).toBeInTheDocument();
  });
});
