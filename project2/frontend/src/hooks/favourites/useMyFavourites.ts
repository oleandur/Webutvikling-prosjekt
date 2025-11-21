// useMyFavourites.ts
import { useMemo } from "react";
import { useQuery } from "@apollo/client";
import { GET_MY_FAVOURITE_TRIPS } from "../../graphql/favourite";
import type { Trip } from "../../components/trips/TripCard";

type MyFavGql = {
  id: string | number;
  navn: string;
  lokasjon?: string | null;
  turtype?: string | null;
  lengdeKm?: number | null;
  tid?: string | null;
  hoydemeter?: number | null;
  vanskelighetsgrad?: "LETT" | "MODERAT" | "VANSKELIG" | string | null;
  bilderGalleri?: string | null;
  bilderSti?: string | null;
  isFavourite?: boolean | null;
  lat?: string | null;
  lon?: string | null;
};

type MyFavsData = {
  myFavouriteTrips: MyFavGql[];
  myFavouriteTripsTotal: number;
};
type MyFavsVars = { first: number; offset: number };

export function useMyFavourites(opts = { first: 50, offset: 0 }) {
  const { data, loading, error } = useQuery<MyFavsData, MyFavsVars>(
    GET_MY_FAVOURITE_TRIPS,
    { variables: opts, fetchPolicy: "cache-and-network" }
  );

  const trips: Trip[] = useMemo(() => {
    const list = data?.myFavouriteTrips ?? [];

    return list
      .map(
        (t): Trip => ({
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
          isFavourite: t.isFavourite ?? true, // keeps test happy & supports server flag
          lat: t.lat ?? undefined,
          lon: t.lon ?? undefined,
        })
      )
      .filter((trip) => trip.isFavourite);
  }, [data]);

  const total = data?.myFavouriteTripsTotal ?? trips.length;

  return { trips, loading, error, count: total };
}
