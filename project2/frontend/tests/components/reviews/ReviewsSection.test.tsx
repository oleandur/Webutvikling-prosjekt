import { describe, it, expect } from "vitest";
import { renderWithProviders } from "../../test-utils";
import ReviewsSection from "../../../src/components/reviews/ReviewsSection";

describe("ReviewsSection", () => {
  it("renders heading", () => {
    const { getByRole } = renderWithProviders(<ReviewsSection turId={1} />);
    expect(getByRole("heading", { name: /omtaler/i })).toBeInTheDocument();
  });
});
