import "../../styles/global.css";
import "../../styles/HomePage.css";
import { type FormEvent, useMemo, useState } from "react";
import {
  type TurType,
  type Vanskelighet,
  type TurSort,
} from "../../hooks/trips/useTurer";
import { useFilterState } from "../../hooks/filter/useFilterState";
import SearchBar from "./SearchBar";
import SelectFilter from "../filter/SelectFilter";
import { ALL_TYPES, ALL_VANSKE } from "../../utils/turUtils";

import { GET_TRIP_FACETS } from "../../graphql/queries";
import { useQuery } from "@apollo/client/react";

type FiltersProps = {
  filters: ReturnType<typeof useFilterState>;
  resultsText: string;
  onFilterSubmit: (e: FormEvent) => void;
  onClear: () => void;
  canSort: boolean;
};

export default function Filters({
  filters,
  resultsText,
  onFilterSubmit,
  onClear,
  canSort,
}: FiltersProps) {
  const { q, type, setType, vanskelighet, setVanskelighet, sort, setSort } =
    filters;
  const {
    data: facetsData,
    loading: facetsLoading,
    error: facetsError,
  } = useQuery(GET_TRIP_FACETS, {
    variables: {
      q: q ?? null,
      lokasjon: null,
      type: type ?? null,
      vanskelighet: vanskelighet ?? null,
    },
    fetchPolicy: "cache-first",
  });
  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    type !== undefined || vanskelighet !== undefined || sort !== undefined;
  type FacetCounts = Record<string, number>;

  const { disabledTypes, disabledVanske } = useMemo(() => {
    if (facetsError) {
      return {
        disabledTypes: [] as TurType[],
        disabledVanske: [] as Vanskelighet[],
      };
    }
    if (!facetsData?.tripFacets) {
      return {
        disabledTypes: [] as TurType[],
        disabledVanske: [] as Vanskelighet[],
      };
    }

    const typeCounts: FacetCounts = {};
    for (const f of facetsData.tripFacets.typeCounts) {
      typeCounts[f.type] = f.count;
    }

    const vanskeCounts: FacetCounts = {};
    for (const f of facetsData.tripFacets.vanskeCounts) {
      vanskeCounts[f.vanskelighetsgrad] = f.count;
    }

    return {
      disabledTypes: ALL_TYPES.filter((t) => (typeCounts[t] ?? 0) === 0),
      disabledVanske: ALL_VANSKE.filter((v) => (vanskeCounts[v] ?? 0) === 0),
    };
  }, [facetsData, facetsError]);

  const typeCountMap: Record<string, number> = {};
  const vanskeCountMap: Record<string, number> = {};

  if (facetsData?.tripFacets) {
    for (const f of facetsData.tripFacets.typeCounts) {
      typeCountMap[f.type] = f.count;
    }
    for (const f of facetsData.tripFacets.vanskeCounts) {
      vanskeCountMap[f.vanskelighetsgrad] = f.count;
    }
  }

  return (
    <>
      <nav aria-label="Primær">
        <SearchBar
          id="q"
          ariaLabel="Søk etter tur"
          className="searchbar"
          to="/liste"
          param="q"
          value={q ?? ""}
          activeType={type?.toString()}
          activeVanskelighet={vanskelighet?.toString()}
        />
      </nav>

      <section aria-labelledby="filters-title">
        <header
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
              Filtre aktiv: {[type, vanskelighet, sort].filter(Boolean).length}
            </span>
          )}
        </header>

        <h2 id="filters-title" className="sr-only">
          Tilpass søket for turforslag
        </h2>

        {showFilters && (
          <form onSubmit={onFilterSubmit} aria-label="Filter for turer">
            {facetsLoading && (
              <p className="facet-loading" aria-live="polite">
                Laster filtervalg…
              </p>
            )}

            {facetsError && (
              <p className="facet-error" role="alert">
                Klarte ikke å hente filtervalg. Viser alle filtre.
              </p>
            )}
            <menu className="filters" aria-label="Filtre">
              <li>
                <SelectFilter
                  className="chip"
                  ariaLabel="Velg turtype"
                  value={type}
                  onChange={(val) => setType(val as TurType | undefined)}
                  options={["FOT", "SKI", "SYKKEL", "BREVANDRING"]}
                  count={["FOT", "SKI", "SYKKEL", "BREVANDRING"].map((t) => {
                    const c = typeCountMap[t] ?? 0;
                    return c > 0 ? `${c}` : `0`;
                  })}
                  optionAriaLabels={[
                    "Fottur",
                    "Skitur",
                    "Sykkeltur",
                    "Brevandring",
                  ]}
                  disabledOptions={disabledTypes}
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
                  options={["LETT", "MIDDELS", "VANSKELIG"]}
                  count={["LETT", "MIDDELS", "VANSKELIG"].map((t) => {
                    const c = vanskeCountMap[t] ?? 0;
                    return c > 0 ? `${c}` : `0`;
                  })}
                  optionAriaLabels={["Lett", "Middels", "Vanskelig"]}
                  disabledOptions={disabledVanske}
                />
              </li>
              <li>
                <SelectFilter
                  className="chip chip--sort"
                  ariaLabel={
                    canSort
                      ? "Sorter resultatene"
                      : "Sortering er deaktivert når det er færre enn to turer"
                  }
                  value={sort}
                  onChange={(val) => setSort(val as TurSort)}
                  sortBase={["NAVN", "LENGDE", "HOYDE"]}
                  options={[]}
                  count={[]}
                  disabled={!canSort}
                />
              </li>
              <li>
                <button
                  type="button"
                  className="chip clear-btn"
                  onClick={onClear}
                >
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
