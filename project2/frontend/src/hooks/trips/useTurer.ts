// hooks/useTurer.ts
import { useState, useEffect, useMemo, useRef } from "react";

import { GET_TURER_WITH_COUNT } from "../../graphql/queries"; // tilpass sti
import { mapVanske } from "../../utils/turUtils";
import { type Trip } from "../../components/trips/TripCard";
import { useLazyQuery } from "@apollo/client/react";

export type TurType = "FOT" | "SKI" | "SYKKEL" | "BREVANDRING";
export type Vanskelighet = "LETT" | "MIDDELS" | "VANSKELIG";
export type TurSort =
  | "LENGDE_ASC"
  | "LENGDE_DESC"
  | "TID_ASC"
  | "TID_DESC"
  | "HOYDE_ASC"
  | "HOYDE_DESC"
  | "NAVN_ASC"
  | "NAVN_DESC";

export type FiltersState = {
  q: string;
  type: TurType | undefined;
  vanskelighet: Vanskelighet | undefined;
  sort: TurSort;
};

type TurGql = {
  id: string | number;
  navn: string;
  turtype?: string | null;
  lokasjon?: string | null;
  lengdeKm?: number | null;
  tid?: string | null;
  hoydemeter?: number | null;
  bilderGalleri?: string | null;
  bilderSti?: string | null;
  info?: {
    lengde?: number | null;
    tid?: string | null;
    høydemeter?: number | null;
  } | null;
  bilder?: { galleri?: string | null; sti?: string | null } | null;
  vanskelighetsgrad?: string | null;
  isFavourite?: boolean | null;
  lat?: string | null;
  lon?: string | null;
};

type GetTurerWithCountData = {
  turer: TurGql[] | null;
  turerCount: number;
};

type GetTurerWithCountVars = {
  sok?: string;
  type?: TurType;
  vanskelighet?: Vanskelighet;
  lokasjon?: string;
  first: number;
  offset: number;
  sort: TurSort;
};

export type UseTurerOptions = { PAGE_SIZE: number };

export function useTurer(
  initialFilters: FiltersState,
  options?: UseTurerOptions
) {
  const [page, setPage] = useState(1);
  const [applied, setApplied] = useState<FiltersState>(initialFilters);
  const PAGE_SIZE = options?.PAGE_SIZE ?? 20;

  const [totalCount, setTotalCount] = useState<number | null>(null);

  const [loadTurer, { data, loading, error }] = useLazyQuery<
    GetTurerWithCountData,
    GetTurerWithCountVars
  >(GET_TURER_WITH_COUNT, {
    fetchPolicy: "cache-and-network",
  });

  const prevPageSizeRef = useRef(PAGE_SIZE);

  // Kjør query når page/applied endres
  useEffect(() => {
    const safePage = Math.max(1, page);
    const offset = (safePage - 1) * PAGE_SIZE;

    loadTurer({
      variables: {
        sok: applied.q || undefined,
        type: applied.type,
        vanskelighet: applied.vanskelighet,
        lokasjon: undefined,
        first: PAGE_SIZE,
        offset,
        sort: applied.sort,
      },
    });
  }, [page, applied, PAGE_SIZE, loadTurer]);

  // Reset side ved nye applied-filtre
  useEffect(() => {
    setPage(1);
  }, [applied]);

  // Håndter endring av PAGE_SIZE (responsiv)
  useEffect(() => {
  if (prevPageSizeRef.current === PAGE_SIZE) return;

  setPage((p) => {
    const prevPageSize = prevPageSizeRef.current;

    // 1-basert indeks for første element på nåværende side
    const firstItemIndex1 = (Math.max(1, p) - 1) * prevPageSize + 1;

    // Ny side: rund OPP slik at vi ikke "går bakover" i lista
    let nextPage = Math.ceil(firstItemIndex1 / PAGE_SIZE);

    if (totalCount != null) {
      const maxPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
      nextPage = Math.min(nextPage, maxPages);
    }

    return nextPage;
  });

  prevPageSizeRef.current = PAGE_SIZE;
}, [PAGE_SIZE, totalCount]);


  // Oppdater totalCount når data kommer
  useEffect(() => {
    if (data?.turerCount != null) {
      setTotalCount(data.turerCount);
    }
  }, [data?.turerCount]);

  // Mappe GraphQL → Trip (brukes av TripCard)
  const trips: Trip[] = useMemo(() => {
    const list = data?.turer ?? [];
    return list.map((t): Trip => {
      const galleri = t.bilderGalleri ?? t.bilder?.galleri ?? "";
      const sti = t.bilderSti ?? t.bilder?.sti ?? "";

      const lengde =
        t.lengdeKm != null
          ? `${t.lengdeKm} km`
          : t.info?.lengde != null
            ? `${t.info.lengde} km`
            : "–";

      const tid = t.tid ?? t.info?.tid ?? "–";

      const hoyde =
        t.hoydemeter != null
          ? `${t.hoydemeter} hm`
          : t.info?.høydemeter != null
            ? `${t.info.høydemeter} hm`
            : "–";

      return {
        id: Number(t.id),
        navn: t.navn,
        lokasjon: t.lokasjon ?? undefined,
        turtype: (t.turtype ?? "ANNET").toString().toLowerCase(),
        info: { lengde, tid, høydemeter: hoyde },
        vanskelighetsgrad: mapVanske(t.vanskelighetsgrad ?? undefined),
        bilder: { galleri, sti },
        isFavourite: Boolean(t.isFavourite),
        lat: t.lat ?? "",
        lon: t.lon ?? "",
      };
    });
  }, [data]);

  const totalPages =
    totalCount != null ? Math.max(1, Math.ceil(totalCount / PAGE_SIZE)) : null;

  function goNext() {
    setPage((p) => {
      if (totalPages) return Math.min(totalPages, p + 1);
      return p + 1;
    });
  }

  return {
    trips,
    loading,
    error,
    page,
    setPage,
    totalPages,
    goNext,
    applied,
    setApplied,
  };
}
