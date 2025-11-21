import { useState, useCallback } from "react";
import type { TurType, Vanskelighet, TurSort } from "../trips/useTurer";

type FilterLogicInit = {
  q?: string;
  type?: TurType;
  vanskelighet?: Vanskelighet;
  sort?: TurSort;
};

export function useFilterLogic(init: FilterLogicInit) {
  // Draft-verdier (det brukeren har i input-feltene)
  const [q, setQ] = useState<string>(init.q ?? "");
  const [type, setType] = useState<TurType | undefined>(init.type);
  const [vanskelighet, setVanskelighet] = useState<Vanskelighet | undefined>(
    init.vanskelighet
  );
  const [sort, setSort] = useState<TurSort>(init.sort ?? "NAVN_ASC");

  // "Applied" / aktive verdier (det som faktisk brukes i søket)
  const [activeQ, setActiveQ] = useState<string>(init.q ?? "");
  const [activeFilters, setActiveFilters] = useState<{
    type?: TurType;
    vanskelighet?: Vanskelighet;
    sort: TurSort;
  }>(() => ({
    type: init.type,
    vanskelighet: init.vanskelighet,
    sort: init.sort ?? "NAVN_ASC",
  }));

  const getDraft = useCallback(
    () => ({ q, type, vanskelighet, sort, activeQ, activeFilters }),
    [q, type, vanskelighet, sort, activeQ, activeFilters]
  );

  const getActiveCombo = useCallback(
    () => ({
      q: activeQ || "",
      type: activeFilters.type,
      vanskelighet: activeFilters.vanskelighet,
      sort: activeFilters.sort,
    }),
    [activeQ, activeFilters]
  );

  // Gjør gjeldende q + filtre til "aktive"
  const activateQOnly = useCallback(() => {
    setActiveQ(q);
    setActiveFilters({ type, vanskelighet, sort });
  }, [q, type, vanskelighet, sort]);

  const activateFiltersOnly = useCallback(() => {
    setActiveFilters({ type, vanskelighet, sort });
  }, [type, vanskelighet, sort]);

  const clearFilters = useCallback(() => {
    const reset = {
      q: "",
      type: undefined,
      vanskelighet: undefined,
      sort: "NAVN_ASC" as TurSort,
    };

    setQ(reset.q);
    setType(reset.type);
    setVanskelighet(reset.vanskelighet);
    setSort(reset.sort);

    setActiveQ("");
    setActiveFilters({
      type: reset.type,
      vanskelighet: reset.vanskelighet,
      sort: reset.sort,
    });

    return reset;
  }, []);

  return {
    // draft
    q,
    setQ,
    type,
    setType,
    vanskelighet,
    setVanskelighet,
    sort,
    setSort,

    // active
    activeQ,
    activeFilters,

    // helpers
    getDraft,
    getActiveCombo,
    activateQOnly,
    activateFiltersOnly,
    clearFilters,
  };
}
