import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Loading from "@/app/loading";

describe("Root Loading Skeleton Route", () => {
  it("renders loading skeleton elements without crashing", () => {
    const { container } = render(<Loading />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
