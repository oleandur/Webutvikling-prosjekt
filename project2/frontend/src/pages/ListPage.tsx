import "../styles/global.css";
import "../styles/HomePage.css";

import { useEffect, useMemo } from "react";
import NavBar from "../components/NavBar";
import TripCard from "../components/TripCard";
import Pagination from "../components/Pagination";
import Filters from "../components/Filters";
import { useFilterState } from "../hooks/useFilterState";
import { useTurer } from "../hooks/useTurer";
import Footer from "../components/Footer";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function ListPage() {
  const filters = useFilterState("turfinder:filters");

  const {
    q,
    type,
    vanskelighet,
    sort,
    getActiveCombo,
    activateQOnly,
    activateFiltersOnly,
    clearFilters,
  } = filters;

  const isDesktop = useMediaQuery("(min-width: 1200px)");
  const isTablet  = useMediaQuery("(min-width: 768px)");

  const pageSize = isDesktop ? 20 : isTablet ? 15 : 10;

  const {
    trips,
    loading,
    error,
    totalPages,
    page,
    setPage,
    goNext,
    setApplied,
  } = useTurer(getActiveCombo(), { PAGE_SIZE: pageSize });

  useEffect(() => {
    const nextApplied = {
      q: q || "",
      type,
      vanskelighet,
      sort,
    };
    setPage(1);
    setApplied(nextApplied);
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, vanskelighet, sort]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);

    activateQOnly();

    const nextApplied = {
      q,
      type,
      vanskelighet,
      sort,
    };

    setApplied(nextApplied);
  }

  function handleFilterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);

    activateFiltersOnly();

    const nextApplied = {
      q: filters.activeQ || "",
      type,
      vanskelighet,
      sort,
    };

    setApplied(nextApplied);
  }

  function handleClear() {
    const reset = clearFilters();
    setPage(1);
    setApplied(reset);
  }

  const resultsText = useMemo(() => {
    if (loading) return "Laster turer...";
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
        <Filters
          filters={filters}
          resultsText={resultsText}
          onSearchSubmit={handleSearchSubmit}
          onFilterSubmit={handleFilterSubmit}
          onClear={handleClear}
        />

        <section aria-labelledby="results">
          <h3 id="results" className="sr-only">
            Resultater
          </h3>
          <ul
            className="cards-list"
            aria-label="Liste av TurCards"
            aria-live="polite"
          >
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </ul>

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
      </main>

      <Footer />
    </>
  );
}
