import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ReviewsForm from "../../../src/components/reviews/ReviewsForm";

describe("ReviewsForm", () => {
  it("hindrer innsending når rating < 1", () => {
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

    // Uten rating (<1) skal onSubmit ikke trigges
    fireEvent.click(submit);
    expect(onSubmit).not.toHaveBeenCalled();

    // Når vi setter rating via knappen, skal setRating kalles
    fireEvent.click(screen.getByRole("button", { name: /gi 3 av 5/i }));
    expect(setRating).toHaveBeenCalledWith(3);
  });
});
