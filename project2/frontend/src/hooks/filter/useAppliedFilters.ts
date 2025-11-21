import { useEffect } from "react";
import { type TurSort, type TurType, type Vanskelighet } from "../trips/useTurer";
import type React from "react";

import type { useFilterState } from "./useFilterState";

export type FiltersApi = ReturnType<typeof useFilterState>;

type Applied = {
  q: string;
  type: TurType | undefined;
  vanskelighet: Vanskelighet | undefined;
  sort: TurSort;
};

export function useAppliedFilters(
  filters: FiltersApi,
  deps: ReadonlyArray<unknown>,
  setPage: (n: number | ((p: number) => number)) => void,
  setApplied: (a: Applied) => void
) {
  const { q, type, vanskelighet, sort, activateFiltersOnly } = filters;

  // Når filtrene endres (unntatt q), “apply” dem
  useEffect(() => {
    const nextApplied = { q: q || "", type, vanskelighet, sort };
    setPage(1);
    setApplied(nextApplied);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  function submitFilters(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    activateFiltersOnly();
    const nextApplied = { q: filters.activeQ || "", type, vanskelighet, sort };
    setApplied(nextApplied);
  }

  return { submitFilters };
}
