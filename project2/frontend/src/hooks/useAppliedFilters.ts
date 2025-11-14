import { useEffect } from "react";

type Filters = {
  q?: string;
  activeQ?: string;
  type?: string;
  vanskelighet?: string;
  sort?: string;
  setQ?: (v: string) => void;
  activateQOnly: () => void;
  activateFiltersOnly: () => void;
  clearFilters: () => any;
};

export function useAppliedFilters(
  filters: Filters,
  deps: any[],
  setPage: (n: number) => void,
  setApplied: (a: any) => void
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
