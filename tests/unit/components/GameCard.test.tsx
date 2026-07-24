import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { GameCard } from "@/components/game/GameCard";

describe("GameCard Component", () => {
  it("renders children correctly", () => {
    render(<GameCard>Startup Mission Content</GameCard>);
    expect(screen.getByText("Startup Mission Content")).toBeInTheDocument();
  });

  it("applies variant styling classes", () => {
    const { container } = render(
      <GameCard variant="highlight">Highlight Card</GameCard>
    );
    expect(container.firstChild).toHaveClass("bg-yellow");
  });
});
