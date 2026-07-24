import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import LoginPage from "@/app/(auth)/login/page";

describe("Form Input Accessibility", () => {
  it("associates labels with inputs via htmlFor and id", () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/Password/i);

    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
  });
});
