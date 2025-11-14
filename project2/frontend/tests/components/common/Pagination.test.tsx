import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Pagination from "../../../src/components/common/Pagination";

describe("Pagination", () => {
  it("renders nav and buttons and calls handlers", () => {
    const onFirst = vi.fn();
    const onPrev = vi.fn();
    const onNext = vi.fn();
    const onLast = vi.fn();

    render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onFirst={onFirst}
        onPrev={onPrev}
        onNext={onNext}
        onLast={onLast}
      />
    );

    expect(
      screen.getByRole("navigation", { name: /side-navigasjon/i })
    ).toBeInTheDocument();
    expect(screen.getByText("2/5")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /første side/i }));
    fireEvent.click(screen.getByRole("button", { name: /forrige side/i }));
    fireEvent.click(screen.getByRole("button", { name: /neste side/i }));
    fireEvent.click(screen.getByRole("button", { name: /siste side/i }));

    expect(onFirst).toHaveBeenCalled();
    expect(onPrev).toHaveBeenCalled();
    expect(onNext).toHaveBeenCalled();
    expect(onLast).toHaveBeenCalled();
  });
});
