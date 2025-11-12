import { useState, useEffect, useCallback, useMemo } from "react";
import type { TurType, Vanskelighet, TurSort } from "./useTurer";
import { useSearchParams } from "react-router-dom";

export type FilterValues = {
  q: string;
  type: TurType | undefined;
  vanskelighet: Vanskelighet | undefined;
  sort: TurSort;
};

export function useFilterState(storageKey = "turfinder:filters") {
  const [searchParams] = useSearchParams();
  const saved = (() => {
    if (typeof window === "undefined") return {};
    try {
      return JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    } catch {
      return {};
    }
  })();

  const initialFromUrl = useMemo(() => {
    const q = searchParams.get("q") ?? undefined;
    const type = searchParams.get("type")?.toUpperCase() as TurType | undefined;
    return {
      q: q ?? saved.q ?? "",
      type: type ?? saved.type,
    };
  }, [searchParams]);

  const [q, setQ] = useState<string>(saved.q ?? "");
  const [type, setType] = useState<TurType | undefined>(saved.type);
  const [vanskelighet, setVanskelighet] = useState<Vanskelighet | undefined>(
    saved.vanskelighet
  );
  const [sort, setSort] = useState<TurSort>(saved.sort ?? "NAVN_ASC");

  const [activeQ, setActiveQ] = useState<string>(saved.activeQ ?? "");
  const [activeFilters, setActiveFilters] = useState<{
    type?: TurType;
    vanskelighet?: Vanskelighet;
    sort: TurSort;
  }>({
    type: saved.activeFilters?.type,
    vanskelighet: saved.activeFilters?.vanskelighet,
    sort: saved.activeFilters?.sort ?? "NAVN_ASC",
  });

  useEffect(() => {
    const qUrl = searchParams.get("q") ?? "";
    const typeUrl = (searchParams.get("type")?.toUpperCase() ?? "") as
      | TurType
      | "";

    setQ(qUrl);
    setType((typeUrl || undefined) as TurType | undefined);

    setActiveFilters((prev) => ({
      ...prev,
      q: qUrl,
      type: (typeUrl || undefined) as TurType | undefined,
    }));
  }, [searchParams]);

  useEffect(() => {
    const toSave = {
      q,
      type,
      vanskelighet,
      sort,
      activeQ,
      activeFilters,
    };
    sessionStorage.setItem(storageKey, JSON.stringify(toSave));
  }, [q, type, vanskelighet, sort, activeQ, activeFilters, storageKey]);

  const getDraft = useCallback(() => {
    return { q, type, vanskelighet, sort, activeQ, activeFilters };
  }, [q, type, vanskelighet, sort, activeQ, activeFilters]);

  const getActiveCombo = useCallback(() => {
    return {
      q: saved.activeQ ?? (activeQ || ""),
      type: saved.activeFilters?.type ?? activeFilters.type,
      vanskelighet:
        saved.activeFilters?.vanskelighet ?? activeFilters.vanskelighet,
      sort: saved.activeFilters?.sort ?? activeFilters.sort,
    };
  }, [saved.activeQ, activeFilters]);

  // Dette gjør gjeldende q til den nye aktive søketeksten
  const activateQOnly = useCallback(() => {
    setActiveQ(saved.q ?? q);
    setActiveFilters({
      type,
      vanskelighet,
      sort,
    });
  }, [q, type, vanskelighet, sort]);

  const activateFiltersOnly = useCallback(() => {
    setActiveFilters({
      type,
      vanskelighet,
      sort,
    });
  }, [type, vanskelighet, sort]);

  const clearFilters = useCallback(() => {
    setQ("");
    setType(undefined);
    setVanskelighet(undefined);
    setSort("NAVN_ASC");
    sessionStorage.removeItem(storageKey);

    setActiveQ("");
    setActiveFilters({
      type: undefined,
      vanskelighet: undefined,
      sort: "NAVN_ASC",
    });

    return {
      q: "",
      type: undefined,
      vanskelighet: undefined,
      sort: "NAVN_ASC" as TurSort,
    } satisfies FilterValues;
  }, [storageKey]);

  return {
    q,
    setQ,
    type,
    setType,
    vanskelighet,
    setVanskelighet,
    sort,
    setSort,

    activeQ,
    activeFilters,

    getDraft,
    getActiveCombo,
    activateQOnly,
    activateFiltersOnly,
    clearFilters,
  };
}
