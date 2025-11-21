import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ReviewsList from "../../../src/components/reviews/ReviewsList";
import { renderWithProviders } from "../../test-utils";

const now = new Date().toISOString();

describe("ReviewsList", () => {
  it("renders items with author, rating, and message", () => {
    renderWithProviders(
      <ReviewsList
        items={[
          {
            id: 1,
            turId: 10,
            rating: 4,
            createdAt: now,
            melding: "Fin tur",
            user: { id: "u1", email: "a@b.no", displayName: "Ola" },
          },
        ]}
      />
    );

    expect(screen.getByRole("list", { name: /omtaleliste/i })).toBeInTheDocument();
    expect(screen.getByText(/ola/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/rating 4 av 5/i)).toBeInTheDocument();
    expect(screen.getByText(/fin tur/i)).toBeInTheDocument();
  });
});
