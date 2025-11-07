import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { ME } from "../graphql/auth";
import { TOGGLE_FAVOURITE, GET_MY_FAVOURITE_TRIPS } from "../graphql/favourite";
import { isFavourite, addFavourite, removeFavourite } from "../lib/favourites"; // local fallback ok
import type { Trip } from "./TripCard";

type Props = { trip: Trip };

export default function FavouriteButton({ trip }: Props) {
  const navigate = useNavigate();
  const { data: meData } = useQuery(ME);
  const loggedIn = !!meData?.me;

  const initialFav = useMemo(
    () =>
      typeof trip.isFavourite === "boolean"
        ? trip.isFavourite
        : isFavourite(trip.id),
    [trip.id, trip.isFavourite]
  );
  const [fav, setFav] = useState<boolean>(initialFav);
  useEffect(() => {
    setFav(initialFav);
  }, [initialFav]);

  const [toggleFavourite] = useMutation(TOGGLE_FAVOURITE, {
    variables: { turId: trip.id },
    optimisticResponse: () => ({ toggleFavourite: !fav }), // bruk nåværende fav
    update(cache, { data }) {
      const next = data?.toggleFavourite ?? !fav;

      const id = cache.identify({ __typename: "Tur", id: String(trip.id) });
      if (id) {
        cache.modify({
          id,
          fields: {
            isFavourite() {
              return next;
            },
          },
        });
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

  async function onClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (loggedIn) {
      setFav((x) => !x); // optimistic UI
      await toggleFavourite();
      return;
    }
    // fallback – localStorage
    if (fav) {
      removeFavourite(trip.id);
      setFav(false);
    } else {
      addFavourite(trip);
      setFav(true);
    }
  }

  return (
    <button
      type="button"
      className="fav"
      data-active={fav} // ← for CSS-stylingen
      onClick={onClick}
      aria-pressed={fav}
      aria-label={fav ? "Fjern fra favoritter" : "Legg til i favoritter"}
      title={
        loggedIn
          ? fav
            ? "Fjern fra favoritter"
            : "Legg til i favoritter"
          : fav
            ? "Fjern lokal favoritt"
            : "Legg til lokal favoritt"
      }
    >
      {/* Ikon + tekst */}
      <span aria-hidden="true">{fav ? "★" : "☆"}</span>
      <span>Favoritt</span>
    </button>
  );
}
