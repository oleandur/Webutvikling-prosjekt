import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import SearchBar from "../../../src/components/filter/SearchBar";

describe("SearchBar", () => {
  it("renders a search form with input and submit button", () => {
    renderWithProviders(<SearchBar value="Oslo" />);
    expect(screen.getByRole("search")).toBeInTheDocument();
  // input type=search exposes role "searchbox"
  expect(screen.getByRole("searchbox", { name: /hvor vil du på tur\?/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /søk/i })).toBeInTheDocument();
  });
});
