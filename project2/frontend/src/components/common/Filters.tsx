import "../../styles/global.css";
import "../../styles/HomePage.css";
import { type FormEvent, useState } from "react";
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
  suggestionBaseTrips: Array<{lokasjon?: string | null}>;
};

export default function Filters({
  suggestionBaseTrips,
  filters,
  resultsText,
  onFilterSubmit,
  onClear,
}: FiltersProps) {
  const { q, type, setType, vanskelighet, setVanskelighet, sort, setSort } =
  filters;

  /* const hasSuggestionFilters = (type && type !== "Turtype") || (vanskelighet && vanskelighet !== "Vanskelighetsgrad"); */

  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    type !== undefined || vanskelighet !== undefined || sort !== undefined;

  return (
    <>
      <nav aria-label="Primær">
        {/* Søket står øverst – standard flyt er "søk først" */}
        <SearchBar
          id="q"
          ariaLabel="Søk etter tur"
          className="searchbar"
          to="/liste"
          param="q"
          value={q ?? ""}

          filterType={type}
          filterVanskelighet={vanskelighet}
        />
      </nav>

      <section aria-labelledby="filters-title">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: ".5rem",
            marginTop: "0.75rem",
            marginBottom: "0.5rem",
          }}
        >
          <button
            type="button"
            className="toggle-filters-btn"
            onClick={() => setShowFilters((prev) => !prev)}
          >
            {showFilters ? "Skjul filtre" : "Vis filtre"}
          </button>

          {hasActiveFilters && (
            <span className="filters-active-indicator">
              Filtre aktiv:{" "}
              {[type, vanskelighet, sort].filter(Boolean).length}
            </span>
          )}
        </div>

        <h2 id="filters-title" className="sr-only">
          Tilpass søket for turforslag
        </h2>

        {showFilters && (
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
                  className="chip"
                  ariaLabel="Sorter etter"
                  value={sort}
                  onChange={(val) => setSort(val as TurSort)}
                  sortBase={["NAVN", "LENGDE", "HOYDE"]}
                  options={[]}
                />
              </li>
              <li>
                <button type="button" className="chip clear-btn" onClick={onClear}>
                ↺ Tilbakestill
              </button>
              </li>
            </menu>
          </form>
        )}

        

        <p className="results-info" role="status" aria-live="polite">
          {resultsText}
        </p>
      </section>
    </>
  );
}