import { useEffect, useState } from "react";
import { isFavourite, addFavourite, removeFavourite } from "../lib/favourites";
import type { Trip } from "./TripCard";

type Props = {
  trip: Trip;
};
export default function FavouriteButton({ trip }: Props) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(isFavourite(trip.id));
  }, [trip.id]);

  function toggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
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
      className="chip"
      onClick={toggle}
      aria-pressed={fav}
      aria-label={fav ? "Fjern fra favoritter" : "Legg til i favoritter"}
      title={fav ? "Fjern fra favoritter" : "Legg til i favoritter"}
    >
      {fav ? "⭐ Favoritt" : "☆ Favoritt"}
    </button>
  );
}