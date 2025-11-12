import "../styles/global.css";
import "../styles/HomePage.css";

import { useMemo } from "react";
import NavBar from "../components/common/NavBar";
import TripCard from "../components/trips/TripCard";
import Pagination from "../components/common/Pagination";
import Filters from "../components/common/Filters";
import { useFilterState } from "../hooks/useFilterState";
import { useTurer } from "../hooks/useTurer";
import Footer from "../components/common/Footer";
import EmptyState from "../components/common/EmptyStateProps";
import { useResponsivePageSize } from "../hooks/useResponsivePageSize";
import { useAppliedFilters } from "../hooks/useAppliedFilters";
import ErrorMessage from "../components/ui/ErrorMessage";

import SkeletonCard from "../components/ui/SkeletonCard";


export default function ListPage() {
  const filters = useFilterState("turfinder:filters");
  const pageSize = useResponsivePageSize();

  const {
    trips,
    loading,
    error,
    totalPages,
    page,
    setPage,
    goNext,
    setApplied,
  } = useTurer(filters.getActiveCombo(), { PAGE_SIZE: pageSize });

  const { q, type, vanskelighet, sort, activateQOnly, clearFilters } = filters;

  
  

  const { submitFilters } = useAppliedFilters(
    filters,
    [type, vanskelighet, sort],
    setPage,
    setApplied
  );

  function clearOnlySearch() {
    filters.setQ("");
    setPage(1);
    filters.activateFiltersOnly();
    setApplied({ q: "", type, vanskelighet, sort });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    activateQOnly();
    setApplied({ q, type, vanskelighet, sort });
  }

  function handleClear() {
    const reset = clearFilters();
    setPage(1);
    setApplied(reset);
  }

  const hasActiveFilters = type !== undefined || vanskelighet !== undefined;

  const resultsText = useMemo(() => {
    if (loading) return "Laster turer…";
    if (error) return "Kunne ikke laste turer.";
    return `Viser ${trips.length} turer`;
  }, [loading, error, trips.length]);

  return (
    <>
      <NavBar />

      <header className="container">
        <h1 className="section__title" style={{ marginTop: "1rem" }}>
          Turer
        </h1>
        <p className="subtitle">Søk og filtrer blant alle våre turer!</p>
      </header>

      <main id="main" className="container">
        {/* Filtre (samme API/klasser som før) */}
        <Filters
          filters={filters}
          resultsText={resultsText}
          onSearchSubmit={handleSearchSubmit}
          onFilterSubmit={submitFilters}
          onClear={handleClear}
        />

        {/* Feil- og lastingstilstander */}
        {error ? (
          <ErrorMessage error={error} />
        ) : loading && trips.length === 0 ? (
          <ul className="cards-list" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
          </ul>
        ) : (
          // Innhold
          <section aria-labelledby="results">
            <h3 id="results" className="sr-only">
              Resultater
            </h3>

            {trips.length > 0 ? (
              <ul className="cards-list" aria-label="Liste av TurCards" aria-live="polite">
                {trips.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </ul>
            ) : (
              <li className="empty-state">
                <EmptyState
                  q={filters.activeQ ?? q}
                  hasActiveFilters={hasActiveFilters}
                  onClearAll={handleClear}
                  onClearSearch={clearOnlySearch}
                />
              </li>
            )}

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              isLoading={loading}
              onFirst={() => setPage(1)}
              onPrev={() => setPage((p) => Math.max(1, p - 1))}
              onNext={goNext}
              onLast={() => totalPages && setPage(totalPages)}
            />
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
