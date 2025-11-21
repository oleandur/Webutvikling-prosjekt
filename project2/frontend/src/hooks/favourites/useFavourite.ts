import { useEffect, useMemo, useState } from "react";
import { ApolloCache, useMutation } from "@apollo/client";

import {
  TOGGLE_FAVOURITE,
  GET_MY_FAVOURITE_TRIPS,
} from "../../graphql/favourite";
import {
  isFavourite,
  addFavourite,
  removeFavourite,
} from "../../lib/favourites";
import type { Trip } from "../../components/trips/TripCard";
import { useMe } from "../user/useMe";

type ToggleFavouriteData = { toggleFavourite: boolean };
type ToggleFavouriteVars = { turId: number };

export function useFavourite(trip: Trip) {
  const { me } = useMe();
  const loggedIn = !!me;

  const initialFav = useMemo(
    () =>
      typeof trip.isFavourite === "boolean"
        ? trip.isFavourite
        : isFavourite(trip.id),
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

      const cacheId = cache.identify({
        __typename: "Tur",
        id: String(trip.id),
      });
      if (cacheId) {
        cache.modify({
          id: cacheId,
          fields: {
            isFavourite: () => next,
          },
        });
      }
    },

    refetchQueries: [
      {
        query: GET_MY_FAVOURITE_TRIPS,
      },
    ],
    awaitRefetchQueries: false,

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
