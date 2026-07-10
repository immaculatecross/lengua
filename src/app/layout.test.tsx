import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RootLayout from "./layout";

describe("RootLayout", () => {
  it("wraps children in an accessible document shell", () => {
    render(
      <RootLayout>
        <p>Child content</p>
      </RootLayout>,
    );
    expect(screen.getByText("Child content")).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("lang", "en");
  });
});
