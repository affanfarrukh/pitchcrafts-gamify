import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

describe("Accessible Dialog Component", () => {
  it("does not render when open is false", () => {
    const { container } = render(
      <Dialog open={false}>
        <DialogTitle>Hidden Title</DialogTitle>
      </Dialog>
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders with role='dialog', aria-modal='true', aria-labelledby, and aria-describedby when open", () => {
    render(
      <Dialog open={true}>
        <DialogHeader>
          <DialogTitle>Accessible Title</DialogTitle>
          <DialogDescription>Accessible Description</DialogDescription>
        </DialogHeader>
      </Dialog>
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");

    const title = screen.getByText("Accessible Title");
    const description = screen.getByText("Accessible Description");

    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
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

  it("triggers onOpenChange when backdrop overlay is clicked", () => {
    const onOpenChange = vi.fn();
    const { container } = render(
      <Dialog open={true} onOpenChange={onOpenChange}>
        <DialogTitle>Backdrop Test</DialogTitle>
      </Dialog>
    );

    // Backdrop element is the top-level fixed overlay container
    const backdrop = container.firstChild as HTMLElement;
    fireEvent.click(backdrop);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
