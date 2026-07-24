import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import StartupDashboardPage from "@/app/(game)/app/dashboard/page";

describe("Startup Dashboard Integration", () => {
  it("renders startup metric cards and initial metrics", () => {
    render(<StartupDashboardPage />);
    expect(screen.getByText("AttendancePro SaaS")).toBeInTheDocument();
    expect(screen.getByText("₹10,00,000")).toBeInTheDocument();
    expect(screen.getByText("10 Months")).toBeInTheDocument();
    expect(
      screen.getByText("Mission 1.1 — Identifying Small Business Pain")
    ).toBeInTheDocument();
  });
});
