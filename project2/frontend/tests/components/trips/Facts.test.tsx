import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import Facts from "../../../src/components/trips/Facts";

describe("Facts", () => {
  it("renders fact labels and values", () => {
    renderWithProviders(
      <Facts
        typeLabel="Fottur"
        vanskelighet="Lett"
        lengde="5 km"
        tid="1t 30m"
        hoydemeter="200 m"
        lokasjon="Oslo"
      />
    );
    expect(screen.getByRole("heading", { name: /fakta/i })).toBeInTheDocument();
    expect(screen.getByText(/fottur/i)).toBeInTheDocument();
    expect(screen.getByText(/lett/i)).toBeInTheDocument();
    expect(screen.getByText(/5 km/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/varighet/i)).toBeInTheDocument();
    expect(screen.getByText(/oslo/i)).toBeInTheDocument();
  });
});
