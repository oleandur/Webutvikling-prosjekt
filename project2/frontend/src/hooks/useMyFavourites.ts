import { useMemo } from "react";
import { useQuery } from "@apollo/client";
import { GET_MY_FAVOURITE_TRIPS } from "../graphql/favourite";
import type { Trip } from "../components/trips/TripCard";

export function useMyFavourites(opts = { first: 50, offset: 0 }) {
  const { data, loading, error } = useQuery(GET_MY_FAVOURITE_TRIPS, {
    variables: opts,
    fetchPolicy: "cache-and-network",
  });

  const trips: Trip[] = useMemo(
    () =>
      (data?.myFavouriteTrips ?? []).map((t: any) => ({
        id: Number(t.id),
        navn: t.navn,
        lokasjon: t.lokasjon ?? "",
        turtype: (t.turtype ?? "ANNET").toString().toLowerCase(),
        info: {
          lengde: t.lengdeKm != null ? `${t.lengdeKm} km` : "–",
          tid: t.tid ?? "–",
          høydemeter: t.hoydemeter != null ? `${t.hoydemeter} hm` : "–",
        },
        vanskelighetsgrad:
          t.vanskelighetsgrad === "LETT"
            ? "lett"
            : t.vanskelighetsgrad === "MODERAT"
              ? "middels"
              : t.vanskelighetsgrad === "VANSKELIG"
                ? "vanskelig"
                : "middels",
        bilder: { galleri: t.bilderGalleri ?? "", sti: t.bilderSti ?? "" },
        isFavourite: true,
      })),
    [data]
  );

  return { trips, loading, error, count: trips.length };
}
