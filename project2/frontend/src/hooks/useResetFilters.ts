import { useEffect } from "react";
import { useFilterState } from "./useFilterState";
import { useLocation, useSearchParams } from "react-router-dom";

export function useResetFilters() {
  const filters = useFilterState("turfinder:filters");
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    const reset = searchParams.get("resetFilters");
    const isHome = location.pathname === "/";

    if (isHome) {
      filters.clearFilters();
    }
    if (reset === "1") {
      filters.clearFilters();

      searchParams.delete("resetFilters");
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams, filters]);
}
