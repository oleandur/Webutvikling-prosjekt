import { useEffect } from "react";
import { useFilterState } from "./useFilterState";
import { useSearchParams } from "react-router-dom";

export function useResetFilters() {
  const filters = useFilterState("turfinder:filters");
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const reset = searchParams.get("resetFilters");

    if (reset === "1") {
      filters.clearFilters();

      searchParams.delete("resetFilters");
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams, filters]);
}
