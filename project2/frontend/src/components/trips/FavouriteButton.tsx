// components/FavouriteButton.tsx
import type { Trip } from "./TripCard";
import { useFavourite } from "../../hooks/useFavourite";

type Props = { trip: Trip };

export default function FavouriteButton({ trip }: Props) {
  const { fav, toggle, loading, loggedIn } = useFavourite(trip);

  return (
    <button
      type="button"
      className="fav"
      data-active={fav}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      }}
      aria-pressed={fav}
      aria-busy={loading || undefined}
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
      <span aria-hidden="true">{fav ? "★" : "☆"}</span>
      <span>Favoritt</span>
    </button>
  );
}
