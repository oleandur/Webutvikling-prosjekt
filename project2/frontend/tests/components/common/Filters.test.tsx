import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import Filters from "../../../src/components/filter/Filters";
type FiltersType = ReturnType<typeof import("../../../src/hooks/filter/useFilterState").useFilterState>;

type MockFilters = {
  q: string;
  type: string | undefined;
  setType: (v: string | undefined) => void;
  vanskelighet: string | undefined;
  setVanskelighet: (v: string | undefined) => void;
  sort: string;
  setSort: (v: string) => void;
};

describe("Filters", () => {
  it("renders search and selects, triggers change handlers", () => {
    const filters: MockFilters = {
      q: "",
      type: undefined,
      setType: vi.fn(),
      vanskelighet: undefined,
      setVanskelighet: vi.fn(),
      sort: "NAVN_ASC",
      setSort: vi.fn(),
    };

    const onFilterSubmit = vi.fn();
    const onClear = vi.fn();

    renderWithProviders(
      <Filters
        filters={filters as unknown as FiltersType}
        resultsText="42 treff"
        onFilterSubmit={onFilterSubmit}
        onClear={onClear}
        canSort={true}
      />
    );

    // Search landmark
    expect(screen.getByRole("search")).toBeInTheDocument();

    // 👉 Open the filters so the selects are rendered
    const toggleButton = screen.getByRole("button", { name: /vis filtre/i });
    fireEvent.click(toggleButton);

    // First select: turtype
    const selects = screen.getAllByRole("combobox");
    expect(selects.length).toBeGreaterThanOrEqual(3);
    fireEvent.change(selects[0], { target: { value: "FOT" } });
    expect(filters.setType).toHaveBeenCalledWith("FOT");

    // Clear button
    fireEvent.click(screen.getByRole("button", { name: /tilbakestill/i }));
    expect(onClear).toHaveBeenCalled();
  });
});