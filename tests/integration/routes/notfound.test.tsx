import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import NotFound from "@/app/not-found";

describe("Not Found Route", () => {
  it("renders 404 header and return home CTA", () => {
    render(<NotFound />);
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(
      screen.getByText("Lost in the Startup Ecosystem?")
    ).toBeInTheDocument();
    expect(screen.getByText("Return Home")).toBeInTheDocument();
  });
});
