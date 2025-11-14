import { useEffect, useMemo, useState } from "react";
import { ApolloCache, useMutation} from "@apollo/client";

import { TOGGLE_FAVOURITE, GET_MY_FAVOURITE_TRIPS } from "../graphql/favourite";
import { isFavourite, addFavourite, removeFavourite } from "../lib/favourites";
import type { Trip } from "../components/trips/TripCard";
import { useMe } from "./useMe";


type ToggleFavouriteData = { toggleFavourite: boolean };
type ToggleFavouriteVars = { turId: number };

type MyFavouriteTripsData = { myFavouriteTrips: Trip[] };
type MyFavouriteTripsVars = { first: number; offset: number };

export function useFavourite(trip: Trip) {
  const { me }= useMe();
  const loggedIn = !!me

  const initialFav = useMemo(
    () =>
      typeof trip.isFavourite === "boolean" ? trip.isFavourite : isFavourite(trip.id),
    [trip.id, trip.isFavourite]
  );
  const [fav, setFav] = useState<boolean>(initialFav);
  useEffect(() => setFav(initialFav), [initialFav]);

  const [toggleFavourite, { loading }] = useMutation<
    ToggleFavouriteData,
    ToggleFavouriteVars
  >(TOGGLE_FAVOURITE, {
    variables: { turId: trip.id },
    optimisticResponse: { toggleFavourite: !fav },
    update(cache: ApolloCache<ToggleFavouriteData>, { data }) {
      const next = data?.toggleFavourite ?? !fav;

      const cacheId = cache.identify({ __typename: "Tur", id: String(trip.id) });
      if (cacheId) {
        cache.modify({
          id: cacheId,
          fields: {
            isFavourite: () => next,
          },
        });
      }
      try {
        cache.updateQuery<MyFavouriteTripsData, MyFavouriteTripsVars>(
          {
            query: GET_MY_FAVOURITE_TRIPS,
            variables: { first: 50, offset: 0 },
          },
          (prev) => {
            if (!prev) return prev;

            const list = prev.myFavouriteTrips ?? [];
            const exists = list.some((t) => Number((t as { id: number | string }).id) === trip.id);

            if (next && !exists) {
              return {
                ...prev,
                myFavouriteTrips: [{ ...trip, isFavourite: true }, ...list],
              };
            }

            if (!next && exists) {
              return {
                ...prev,
                myFavouriteTrips: list.filter(
                  (t) => Number((t as { id: number | string }).id) !== trip.id
                ),
              };
            }

            return prev;
          }
        );
      } catch {
          //
      }
    },
    onError() {
      setFav((x) => !x);
    },
  });

  async function toggle() {
    if (loggedIn) {
      setFav((x) => !x);
      await toggleFavourite();
      return;
    }
    if (fav) {
      removeFavourite(trip.id);
      setFav(false);
    } else {
      addFavourite(trip);
      setFav(true);
    }
  }

  return { fav, toggle, loading, loggedIn };
}
