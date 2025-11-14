import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import FavouritesEmptyState from "../../../src/components/favourites/FavouritesEmptyState";

describe("FavouritesEmptyState", () => {
  it("renders informative text", () => {
    renderWithProviders(<FavouritesEmptyState />);
    expect(
      screen.getByText(/du har ikke lagt til noen favoritter/i)
    ).toBeInTheDocument();
  });
});
