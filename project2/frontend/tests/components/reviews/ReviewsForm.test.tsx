import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ReviewsForm from "../../../src/components/reviews/ReviewsForm";

describe("ReviewsForm", () => {
  it("renders rating controls and submit disabled when rating < 1", () => {
    const setRating = vi.fn();
    const setMelding = vi.fn();
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());

    render(
      <ReviewsForm
        rating={0}
        setRating={setRating}
        melding=""
        setMelding={setMelding}
        saving={false}
        onSubmit={onSubmit}
        hasMyReview={false}
      />
    );

    expect(screen.getByRole("heading", { name: /skriv en omtale/i })).toBeInTheDocument();
    const submit = screen.getByRole("button", { name: /publiser omtale/i });
    expect(submit).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /gi 3 av 5/i }));
    expect(setRating).toHaveBeenCalledWith(3);
  });
});
