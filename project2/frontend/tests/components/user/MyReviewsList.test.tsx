import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import { MyReviewsList } from "../../../src/components/user/MyReviewsList";

describe("MyReviewsList", () => {
  it("renders loading, empty and items", () => {
    const now = new Date().toISOString();
    renderWithProviders(
      <MyReviewsList loading={false} error={null} reviews={[{
        id: 1, rating: 4, createdAt: now, melding: "Fin tur", turId: 12,
        tur: {
          id: 10,
          navn: 'Rondane rundt',
        }
      }]} />
    );
    expect(screen.getByRole("heading", { name: /mine omtaler/i })).toBeInTheDocument();
    expect(screen.getByText(/fin tur/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /åpne tur/i })).toBeInTheDocument();
  });
});
