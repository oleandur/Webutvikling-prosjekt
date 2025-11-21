import "../styles/global.css";
import "../styles/HomePage.css";

import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import NavBar from "../components/links/NavBar";
import TripCard from "../components/trips/TripCard";
import Pagination from "../components/common/Pagination";
import Filters from "../components/filter/Filters";
import { useFilterState } from "../hooks/filter/useFilterState";
import { useTurer } from "../hooks/trips/useTurer";
import Footer from "../components/links/Footer";
import EmptyState from "../components/ui/EmptyStateProps";
import { useResponsivePageSize } from "../hooks/common/useResponsivePageSize";
import { useAppliedFilters } from "../hooks/filter/useAppliedFilters";
import ErrorMessage from "../components/ui/ErrorMessage";
import SkeletonCard from "../components/ui/SkeletonCard";
import { useResetFilters } from "../hooks/filter/useResetFilters";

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

  const { q, type, vanskelighet, sort, clearFilters, setQ } = filters;

  const { submitFilters } = useAppliedFilters(
    filters,
    [type, vanskelighet, sort],
    setPage,
    setApplied
  );

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0,0);
  }, [page, filters.activeQ, type, vanskelighet, sort, pageSize]);

  function handleClear() {
    navigate({ pathname: location.pathname, search: "" }, { replace: true });

    const reset = clearFilters(); 
    filters.setQ("");
    setPage(1);
    setApplied(reset);
  }

  const hasActiveFilters = type !== undefined || vanskelighet !== undefined;

  const resultsText = useMemo(() => {
    if (loading) return "Laster turer…";
    if (error) return "Kunne ikke laste turer.";
    return `Viser ${trips.length} turer`;
  }, [loading, error, trips.length]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const qFromUrl = (params.get("q") ?? "").trim();

    setQ(qFromUrl);
    setPage(1);
    setApplied({
      q: qFromUrl,
      type,
      vanskelighet,
      sort,
    });
  }, [location.search, setQ, type, vanskelighet, sort, setPage, setApplied]);

  useResetFilters();

  const canSort = trips.length > 1;
  return (
    <>
      <NavBar />

      <main id="main" className="container">
        <Filters
          filters={filters}
          resultsText={resultsText}
          onFilterSubmit={submitFilters}
          onClear={handleClear}
          canSort={canSort}
        />

        {error ? (
          <ErrorMessage error={error} />
        ) : loading && trips.length === 0 ? (
          <ul className="cards-list" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </ul>
        ) : (
          <section aria-labelledby="results">
            <h3 id="results" className="sr-only">
              Resultater
            </h3>

            {trips.length > 0 ? (
              <ul
                className="cards-list"
                aria-label="Liste av TurCards"
                aria-live="polite"
              >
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
                  onClearSearch={() => {
                    navigate(
                      { pathname: location.pathname, search: "" },
                      { replace: true }
                    );
                    filters.setQ("");
                    setPage(1);
                    filters.activateFiltersOnly();
                    setApplied({ q: "", type, vanskelighet, sort });
                  }}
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
