import "../../styles/global.css";
import "../../styles/HomePage.css";
import { type FormEvent } from "react";
import {
  type TurType,
  type Vanskelighet,
  type TurSort,
} from "../../hooks/useTurer";
import { useFilterState } from "../../hooks/useFilterState";
import SearchBar from "./SearchBar";
import SelectFilter from "../filter/SelectFilter";

type FiltersProps = {
  filters: ReturnType<typeof useFilterState>;
  resultsText: string;
  onFilterSubmit: (e: FormEvent) => void;
  onClear: () => void;
};

export default function Filters({
  filters,
  resultsText,
  onFilterSubmit,
  onClear,
}: FiltersProps) {
  const { q, type, setType, vanskelighet, setVanskelighet, sort, setSort } =
    filters;

  return (
    <>
      <nav aria-label="Primær">
        {/* Bruk felles SearchBar – value kommer fra filter-state/URL */}
        <SearchBar
          id="q"
          ariaLabel="Søk etter tur"
          className="searchbar"
          to="/liste"
          param="q"
          value={q ?? ""}
        />
      </nav>

      <section aria-labelledby="filters-title">
        <h2 id="filters-title">Tilpass søket for turforslag</h2>
        <form onSubmit={onFilterSubmit}>
          <menu className="filters" aria-label="Filtre">
            <li>
              <SelectFilter
                className="chip"
                ariaLabel="Velg turtype"
                value={type}
                onChange={(val) => setType(val as TurType | undefined)}
                options={["FOT", "SKI", "SYKKEL", "BREVANDRING"]}
                optionAriaLabels={[
                  "Fottur",
                  "Skitur",
                  "Sykkeltur",
                  "Brevandring",
                ]}
              />
            </li>
            <li>
              <SelectFilter
                className="chip"
                ariaLabel="Velg Vanskelighetsgrad"
                value={vanskelighet}
                onChange={(val) =>
                  setVanskelighet(val as Vanskelighet | undefined)
                }
                options={["LETT", "MODERAT", "VANSKELIG"]}
                optionAriaLabels={["Lett", "Moderat", "Vanskelig"]}
              />
            </li>
            <li>
              <SelectFilter
                className="chip chip--sort"
                ariaLabel="Sorter etter"
                value={sort}
                onChange={(val) => setSort(val as TurSort)}
                sortBase={["NAVN", "LENGDE", "HOYDE"]}
                options={[]}
              />
            </li>
          </menu>
        </form>

        <button type="button" className="clear-btn" onClick={onClear}>
          ↺ Tilbakestill
        </button>

        <p className="results-info" role="status" aria-live="polite">
          {resultsText}
        </p>
      </section>
    </>
  );
}
