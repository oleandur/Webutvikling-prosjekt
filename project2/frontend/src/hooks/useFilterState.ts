import type { TurType, Vanskelighet, TurSort } from "./useTurer";
import { useFilterLogic } from "./useFilterLogic";
import { useFilterUrlSync } from "./useFilterUrlSync";
import { usePersistedFilters } from "./usePersistedFilters";

export type FilterValues = {
  q: string;
  type: TurType | undefined;
  vanskelighet: Vanskelighet | undefined;
  sort: TurSort;
};

type PersistedFilters = FilterValues & {
  activeQ: string;
  activeFilters: {
    type?: TurType;
    vanskelighet?: Vanskelighet;
    sort: TurSort;
  };
};

export function useFilterState(storageKey = "turfinder:filters") {
  // 1. Les fra sessionStorage
  const saved: Partial<PersistedFilters> = (() => {
    if (typeof window === "undefined") {
      return {};
    }
    try {
      const raw = sessionStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as PersistedFilters) : {};
    } catch {
      return {};
    }
  })();

  // 2. Sett opp ren filter-logikk med initialverdier
  const filters = useFilterLogic({
    q: saved.q ?? "",
    type: saved.type,
    vanskelighet: saved.vanskelighet,
    sort: saved.sort ?? "NAVN_ASC",
  });

  // 3. Sync mot URL (?q=, ?type=)
  useFilterUrlSync({
    setQ: filters.setQ,
    setType: filters.setType,
  });

  // 4. Persistér alle relevante verdier (draft + active)
  usePersistedFilters<PersistedFilters>(storageKey, {
    q: filters.q,
    type: filters.type,
    vanskelighet: filters.vanskelighet,
    sort: filters.sort,
    activeQ: filters.activeQ,
    activeFilters: filters.activeFilters,
  });

  return filters;
}
