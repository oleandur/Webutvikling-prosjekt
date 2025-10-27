import { useState, useEffect, useCallback } from "react";
import type { TurType, Vanskelighet, TurSort } from "./useTurer";

export type FilterValues = {
  q: string;
  type: TurType | undefined;
  vanskelighet: Vanskelighet | undefined;
  lokasjon: string | undefined;
  sort: TurSort;
};

export function useFilterState(storageKey = "turfinder:filters") {
  const saved = (() => {
    if (typeof window === "undefined") return {};
    try {
      return JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    } catch {
      return {};
    }
  })();

  
  const [q, setQ] = useState<string>(saved.q ?? "");
  const [type, setType] = useState<TurType | undefined>(saved.type);
  const [vanskelighet, setVanskelighet] = useState<Vanskelighet | undefined>(
    saved.vanskelighet
  );
  const [lokasjon, setLokasjon] = useState<string | undefined>(saved.lokasjon);
  const [sort, setSort] = useState<TurSort>(saved.sort ?? "NAVN_ASC");


  useEffect(() => {
    const toSave = { q, type, vanskelighet, lokasjon, sort };
    sessionStorage.setItem(storageKey, JSON.stringify(toSave));
  }, [q, type, vanskelighet, lokasjon, sort, storageKey]);


  const getApplied = useCallback(
    (): FilterValues => ({ q, type, vanskelighet, lokasjon, sort }),
    [q, type, vanskelighet, lokasjon, sort]
  );

  const clearFilters = useCallback(() => {
    setQ("");
    setType(undefined);
    setVanskelighet(undefined);
    setLokasjon(undefined);
    setSort("NAVN_ASC");
    sessionStorage.removeItem(storageKey);

    return {
      q: "",
      type: undefined,
      vanskelighet: undefined,
      lokasjon: undefined,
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
    lokasjon,
    setLokasjon,
    sort,
    setSort,
    getApplied,     // returnerer gjeldende verdier som objekt
    clearFilters,   // nullstiller alt
  };
}
