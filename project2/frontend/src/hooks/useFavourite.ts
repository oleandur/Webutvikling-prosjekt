import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { ME } from "../graphql/auth";
import { TOGGLE_FAVOURITE, GET_MY_FAVOURITE_TRIPS } from "../graphql/favourite";
import { isFavourite, addFavourite, removeFavourite } from "../lib/favourites";
import type { Trip } from "../components/trips/TripCard";

export function useFavourite(trip: Trip) {
  const { data: meData } = useQuery(ME);
  const loggedIn = !!meData?.me;

  const initialFav = useMemo(
    () =>
      typeof trip.isFavourite === "boolean"
        ? trip.isFavourite
        : isFavourite(trip.id),
    [trip.id, trip.isFavourite]
  );
  const [fav, setFav] = useState(initialFav);
  useEffect(() => setFav(initialFav), [initialFav]);

  const [toggleFavourite, { loading }] = useMutation(TOGGLE_FAVOURITE, {
    variables: { turId: trip.id },
    optimisticResponse: () => ({ toggleFavourite: !fav }),
    update(cache, { data }) {
      const next = data?.toggleFavourite ?? !fav;
      const id = cache.identify({ __typename: "Tur", id: String(trip.id) });
      if (id) {
        cache.modify({ id, fields: { isFavourite: () => next } });
      }
      try {
        cache.updateQuery(
          {
            query: GET_MY_FAVOURITE_TRIPS,
            variables: { first: 50, offset: 0 },
          },
          (prev: any) => {
            if (!prev) return prev;
            const exists = prev.myFavouriteTrips?.some(
              (t: any) => Number(t.id) === trip.id
            );
            if (next && !exists) {
              return {
                ...prev,
                myFavouriteTrips: [
                  { ...trip, isFavourite: true },
                  ...(prev.myFavouriteTrips ?? []),
                ],
              };
            }
            if (!next && exists) {
              return {
                ...prev,
                myFavouriteTrips: prev.myFavouriteTrips.filter(
                  (t: any) => Number(t.id) !== trip.id
                ),
              };
            }
            return prev;
          }
        );
      } catch {}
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
