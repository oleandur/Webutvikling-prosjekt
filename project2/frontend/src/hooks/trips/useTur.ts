import { useMemo } from "react";
import { useQuery } from "@apollo/client";
import { GET_TUR } from "../../graphql/queries";
import { mapVanske } from "../../utils/turUtils";
import type { Trip } from "../../components/trips/TripCard";

export function useTur(id?: string) {
  const { data, loading, error } = useQuery(GET_TUR, {
    variables: { id },
    skip: !id,
    fetchPolicy: "cache-and-network",
  });

  const trip: Trip | undefined = useMemo(() => {
    const t = data?.tur;
    if (!t) return undefined;
    return {
      id: Number(t.id),
      navn: t.navn,
      lokasjon: t.lokasjon ?? "",
      turtype: (t.turtype ?? "ANNET").toString().toLowerCase(),
      info: {
        lengde: t.lengdeKm != null ? `${t.lengdeKm} km` : "–",
        tid: t.tid ?? "–",
        høydemeter: t.hoydemeter != null ? `${t.hoydemeter} hm` : "–",
      },
      vanskelighetsgrad: mapVanske(t.vanskelighetsgrad),
      bilder: { galleri: t.bilderGalleri ?? "", sti: t.bilderSti ?? "" },
      isFavourite: t.isFavourite ?? false,
      lat: t.lat ?? "",
      lon: t.lon ?? "",
    };
  }, [data]);

  return { trip, loading, error };
}
