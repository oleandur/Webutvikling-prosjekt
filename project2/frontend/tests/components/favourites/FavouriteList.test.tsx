import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import FavouriteList from "../../../src/components/favourites/FavouriteList";
import type { Trip } from "../../../src/components/trips/TripCard";

describe("FavouriteList", () => {
  it("renders trips list with items", () => {
    const trips: Trip[] = [
      { id: 1, navn: "Favoritt A", turtype: "fot", vanskelighetsgrad: "lett" },
    ];
    renderWithProviders(<FavouriteList trips={trips} />);
    const list = screen.getByRole("list", { name: /liste over favoritt-turer/i });
    expect(list).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /åpne detaljer for favoritt a/i })).toBeInTheDocument();
  });
});
