import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import Map from "../../../src/components/trips/Map";

describe("Map", () => {
  it("renders iframe with title", () => {
    renderWithProviders(<Map title="Kart over Oslo" lat="59.91" lon="10.75" />);
    expect(screen.getByTitle(/kart over oslo/i)).toBeInTheDocument();
  });
});
