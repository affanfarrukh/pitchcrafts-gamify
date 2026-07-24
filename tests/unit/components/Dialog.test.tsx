import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Dialog, DialogTitle } from "@/components/ui/dialog";

describe("Accessible Dialog Component", () => {
  it("renders with role='dialog' and aria-modal='true' when open", () => {
    render(
      <Dialog open={true}>
        <DialogTitle>Test Title</DialogTitle>
      </Dialog>
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("triggers onOpenChange when Escape key is pressed", () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog open={true} onOpenChange={onOpenChange}>
        <button>Inside Dialog</button>
      </Dialog>
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
