import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Tooltip } from "@/components/ui/tooltip";

describe("Accessible Tooltip Component", () => {
  it("connects trigger with tooltip using aria-describedby", () => {
    render(
      <Tooltip content="Tooltip Content">
        <button>Hover Me</button>
      </Tooltip>
    );

    const trigger = screen.getByRole("button");
    fireEvent.mouseEnter(trigger);

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-describedby", tooltip.id);
  });
});
