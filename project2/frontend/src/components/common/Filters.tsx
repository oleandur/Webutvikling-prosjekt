// components/common/Filters.tsx
import "../../styles/global.css";
import "../../styles/HomePage.css";
import { type FormEvent, useMemo, useState } from "react";
import {
  type TurType,
  type Vanskelighet,
  type TurSort,
} from "../../hooks/useTurer";
import { useFilterState } from "../../hooks/useFilterState";
import SearchBar from "./SearchBar";
import SelectFilter from "../filter/SelectFilter";
import {
  ALL_TYPES,
  ALL_VANSKE,
  getTripType,
  getTripVanske,
} from "../../utils/turUtils";
import { GET_TURER_FACETS } from "../../graphql/queries";
import { useQuery } from "@apollo/client";

type FacetTrip = {
  id: string | number;
  turtype?: string | null;
  vanskelighetsgrad?: string | null;
  lokasjon?: string | null;
};

type FacetData = {
  typeFacet: FacetTrip[] | null;
  vanskeFacet: FacetTrip[] | null;
};

type FiltersProps = {
  filters: ReturnType<typeof useFilterState>;
  resultsText: string;
  onFilterSubmit: (e: FormEvent) => void;
  onClear: () => void;
  suggestionBaseTrips: Array<{ lokasjon?: string | null }>;
  canSort: boolean;
};

export default function Filters({
  suggestionBaseTrips,
  filters,
  resultsText,
  onFilterSubmit,
  onClear,
  canSort,
}: FiltersProps) {
  const { q, type, setType, vanskelighet, setVanskelighet, sort, setSort } =
    filters;

  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    type !== undefined || vanskelighet !== undefined || sort !== undefined;
  const searchTerm = q ?? "";
  const hasSearchQuery = searchTerm.trim().length > 0;

  // ÉN facet-query med aliaser
  const { data: facetData, loading: loadingFacets } = useQuery<FacetData>(
    GET_TURER_FACETS,
    {
      variables: {
        sok: searchTerm || undefined,
        type,
        vanskelighet,
      },
      fetchPolicy: "cache-and-network",
    }
  );

  const typeFacetTrips = facetData?.typeFacet ?? null;
  const vanskeFacetTrips = facetData?.vanskeFacet ?? null;

  // Lokasjonsforslag basert på suggestionBaseTrips (fra ListPage)
  const locationSuggestions = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of suggestionBaseTrips) {
      if (!t.lokasjon || typeof t.lokasjon !== "string") continue;
      const raw = t.lokasjon.trim();
      if (!raw) continue;
      const key = raw.toLowerCase();
      if (!map.has(key)) {
        const pretty = raw.charAt(0).toUpperCase() + raw.slice(1);
        map.set(key, pretty);
      }
    }
    return Array.from(map.values());
  }, [suggestionBaseTrips]);

  const { disabledTypes, disabledVanske } = useMemo(() => {
    if (loadingFacets) {
      return {
        disabledTypes: [] as TurType[],
        disabledVanske: [] as Vanskelighet[],
      };
    }

    const noTypeTrips = !typeFacetTrips || typeFacetTrips.length === 0;
    const noVanskeTrips = !vanskeFacetTrips || vanskeFacetTrips.length === 0;

    if (hasSearchQuery && noTypeTrips && noVanskeTrips) {
      return {
        disabledTypes: [...ALL_TYPES],
        disabledVanske: [...ALL_VANSKE],
      };
    }

    const availableTypes = new Set<TurType>();
    const availableVanske = new Set<Vanskelighet>();

    if (typeFacetTrips) {
      for (const trip of typeFacetTrips) {
        const t = getTripType(trip);
        if (t) availableTypes.add(t);
      }
    }

    if (vanskeFacetTrips) {
      for (const trip of vanskeFacetTrips) {
        const v = getTripVanske(trip);
        if (v) availableVanske.add(v);
      }
    }

    return {
      disabledTypes: ALL_TYPES.filter((t) => !availableTypes.has(t)),
      disabledVanske: ALL_VANSKE.filter((v) => !availableVanske.has(v)),
    };
  }, [typeFacetTrips, vanskeFacetTrips, loadingFacets, hasSearchQuery]);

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
          filterType={type}
          filterVanskelighet={vanskelighet}
          suggestions={locationSuggestions}
          loadingSuggestions={loadingFacets}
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
