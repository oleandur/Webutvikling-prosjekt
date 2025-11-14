import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import TripCard, { type Trip } from "../../../src/components/trips/TripCard";

describe("TripCard", () => {
  it("renders trip info and link to details", () => {
    const trip: Trip = {
      id: 1,
      navn: "Testtur",
      turtype: "fot",
      vanskelighetsgrad: "lett",
    };

    renderWithProviders(
      <ul>
        <TripCard trip={trip} />
      </ul>
    );

    expect(
      screen.getByRole("link", { name: /åpne detaljer for testtur/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /testtur/i })).toBeInTheDocument();
  });
});
