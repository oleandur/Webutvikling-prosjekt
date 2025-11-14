// hooks/useTurer.ts
import { useState, useEffect, useMemo, useRef } from "react";
import { useLazyQuery } from "@apollo/client";
import { GET_TURER, GET_TURER_COUNT } from "../graphql/queries";
import { mapVanske } from "../utils/turUtils";
import { type Trip } from "../components/trips/TripCard";

export type TurType = "FOT" | "SKI" | "SYKKEL" | "BREVANDRING";
export type Vanskelighet = "LETT" | "MODERAT" | "VANSKELIG";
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

  // "flat" felter som mange av dine tidligere mapper brukte
  lengdeKm?: number | null;
  tid?: string | null;
  hoydemeter?: number | null;
  bilderGalleri?: string | null;
  bilderSti?: string | null;

  // om API-et senere blir nested:
  info?: { lengde?: number | null; tid?: string | null; høydemeter?: number | null } | null;
  bilder?: { galleri?: string | null; sti?: string | null } | null;

  vanskelighetsgrad?: string | null;
  isFavourite?: boolean | null;
  lat?: string | null;
  lon?: string | null;
};

type GetTurerData = { turer: TurGql[] | null };
type GetTurerVars = {
  sok?: string;
  type?: TurType;
  vanskelighet?: Vanskelighet;
  first: number;
  offset: number;
  sort: TurSort;
};

type GetTurerCountData = { turerCount: number };
type GetTurerCountVars = {
  sok?: string;
  type?: TurType;
  vanskelighet?: Vanskelighet;
};

type UseTurerOptions = { PAGE_SIZE: number };

export function useTurer(
  initialFilters: FiltersState,
  options?: UseTurerOptions
) {
  const [page, setPage] = useState(1);
  const [applied, setApplied] = useState<FiltersState>(initialFilters);
  const PAGE_SIZE = options?.PAGE_SIZE ?? 20;

  const [totalCount, setTotalCount] = useState<number | null>(null);

  const [loadTurer, { data, loading, error }] = useLazyQuery<GetTurerData, GetTurerVars>(GET_TURER, {
    fetchPolicy: "cache-and-network",
  });
  const [loadCount, { data: countData, loading: loadingCount }] = useLazyQuery<GetTurerCountData, GetTurerCountVars>(
    GET_TURER_COUNT,
    { fetchPolicy: "cache-first" }
  );

  const prevPageSizeRef = useRef(PAGE_SIZE);

  // kjør queries når page/applied endres
  useEffect(() => {
    const safePage = Math.max(1, page);
    const offset = (safePage - 1) * PAGE_SIZE;

    loadTurer({
      variables: {
        sok: applied.q || undefined,
        type: applied.type,
        vanskelighet: applied.vanskelighet,
        first: PAGE_SIZE,
        offset,
        sort: applied.sort,
      },
    });

    loadCount({
      variables: {
        sok: applied.q || undefined,
        type: applied.type,
        vanskelighet: applied.vanskelighet,
      },
    });
  }, [page, applied, PAGE_SIZE, loadTurer, loadCount]);

  useEffect(() => {
    setPage(1);
  }, [applied]);

  useEffect(() => {
    if (prevPageSizeRef.current === PAGE_SIZE) return;

    setPage((p) => {
      const prevPageSize = prevPageSizeRef.current;
      // behold “anker”-elementet: første element på gjeldende side
      const firstItemIndex = (Math.max(1, p) - 1) * prevPageSize;

      // ny side gitt nytt PAGE_SIZE
      let nextPage = Math.floor(firstItemIndex / PAGE_SIZE) + 1;

      // clamp til gyldig maks-side hvis vi kjenner totalCount
      if (totalCount != null) {
        const maxPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
        nextPage = Math.min(nextPage, maxPages);
      }

      return nextPage;
    });

    prevPageSizeRef.current = PAGE_SIZE;
  }, [PAGE_SIZE, totalCount]);

  // oppdater totalCount når den kommer inn
  useEffect(() => {
    if (countData?.turerCount != null) {
      setTotalCount(countData.turerCount);
    }
  }, [countData]);

  // shape turer -> TripCard props
  const trips: Trip[] = useMemo(() => {
  const list = data?.turer ?? [];
  return list.map((t): Trip => {
    // bilder (flat eller nested)
    const galleri = t.bilderGalleri ?? t.bilder?.galleri ?? "";
    const sti = t.bilderSti ?? t.bilder?.sti ?? "";

    // info (flat lengdeKm/hoydemeter eller nested info.*)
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
      turtype: (t.turtype ?? "ANNET").toString().toLowerCase(),
      info: { lengde, tid, høydemeter: hoyde },
      vanskelighetsgrad: mapVanske(t.vanskelighetsgrad ??undefined),
      bilder: { galleri, sti },
      isFavourite: Boolean(t.isFavourite),
      lat: t.lat ?? "",
      lon: t.lon ?? "",
    };
  });
}, [data]);

  // utregn totalPages
  const totalPages =
    totalCount != null ? Math.max(1, Math.ceil(totalCount / PAGE_SIZE)) : null;

  // helper for neste side
  function goNext() {
    setPage((p) => {
      if (totalPages) return Math.min(totalPages, p + 1);
      return p + 1;
    });
  }

  return {
    // data
    trips,
    loading: loading || loadingCount,
    error,
    // paginering
    page,
    setPage,
    totalPages,
    goNext,
    // filtre
    applied,
    setApplied,
  };
}
