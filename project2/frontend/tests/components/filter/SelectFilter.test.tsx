import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import SelectFilter from "../../../src/components/filter/SelectFilter";

describe("SelectFilter", () => {
  it("renders options and calls onChange", () => {
    const onChange = vi.fn();
    renderWithProviders(
      <SelectFilter
        className="chip"
        ariaLabel="Velg turtype"
        value={undefined}
        onChange={onChange}
        options={["FOT", "SKI", "SYKKEL", "BREVANDRING"]}  count={["3", "5"]} optionAriaLabels={["Fottur", "Sykkeltur"]}
    disabledOptions={[]}      />
    );

    const select = screen.getByRole("combobox", { name: /velg turtype/i });
    fireEvent.change(select, { target: { value: "SKI" } });
    expect(onChange).toHaveBeenCalledWith("SKI");
  });
});
