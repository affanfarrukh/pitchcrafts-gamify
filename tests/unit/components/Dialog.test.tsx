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

  it("omits aria-labelledby and aria-describedby when title/description are absent", () => {
    render(
      <Dialog open={true}>
        <button>No Header Button</button>
      </Dialog>
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).not.toHaveAttribute("aria-labelledby");
    expect(dialog).not.toHaveAttribute("aria-describedby");
  });

  it("dynamically registers aria-labelledby and aria-describedby when header components are present", () => {
    render(
      <Dialog open={true}>
        <DialogHeader>
          <DialogTitle>Accessible Title</DialogTitle>
          <DialogDescription>Accessible Description</DialogDescription>
        </DialogHeader>
      </Dialog>
    );

    const dialog = screen.getByRole("dialog");
    const title = screen.getByText("Accessible Title");
    const description = screen.getByText("Accessible Description");

    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
  });

  it("supports custom caller-provided IDs on title and description", () => {
    render(
      <Dialog open={true}>
        <DialogHeader>
          <DialogTitle id="custom-title-id">Custom Title</DialogTitle>
          <DialogDescription id="custom-desc-id">
            Custom Description
          </DialogDescription>
        </DialogHeader>
      </Dialog>
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-labelledby", "custom-title-id");
    expect(dialog).toHaveAttribute("aria-describedby", "custom-desc-id");
  });

  it("assigns initial focus inside dialog and restores focus when unmounted", () => {
    const triggerButton = document.createElement("button");
    document.body.appendChild(triggerButton);
    triggerButton.focus();
    expect(document.activeElement).toBe(triggerButton);

    const { unmount } = render(
      <Dialog open={true}>
        <button id="dialog-inside-btn">Inside Button</button>
      </Dialog>
    );

    const insideBtn = screen.getByRole("button", { name: "Inside Button" });
    expect(document.activeElement).toBe(insideBtn);

    unmount();
    expect(document.activeElement).toBe(triggerButton);
    document.body.removeChild(triggerButton);
  });

  it("wraps focus inside dialog when Tab or Shift+Tab is pressed", () => {
    render(
      <Dialog open={true}>
        <button id="btn1">Button 1</button>
        <button id="btn2">Button 2</button>
      </Dialog>
    );

    const btn1 = screen.getByRole("button", { name: "Button 1" });
    const btn2 = screen.getByRole("button", { name: "Button 2" });

    btn2.focus();
    expect(document.activeElement).toBe(btn2);

    // Tab forward from last element should loop to first
    fireEvent.keyDown(document, { key: "Tab", shiftKey: false });
    expect(document.activeElement).toBe(btn1);

    // Shift+Tab backward from first element should loop to last
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(btn2);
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

    const backdrop = container.firstChild as HTMLElement;
    fireEvent.click(backdrop);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
