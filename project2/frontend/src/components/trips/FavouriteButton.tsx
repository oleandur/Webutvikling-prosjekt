import type { Trip } from "./TripCard";
import { useFavourite } from "../../hooks/favourites/useFavourite";

type Props = { trip: Trip; onShowPopup: () => void };

export default function FavouriteButton({ trip, onShowPopup }: Props) {
  const { fav, toggle, loading, loggedIn } = useFavourite(trip);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (loggedIn) {
      toggle();
    } else {
      onShowPopup();
    }
  };

  return (
    <button
      type="button"
      className="fav"
      data-active={fav}
      onClick={handleClick}
      aria-pressed={fav}
      aria-busy={loading || undefined}
      aria-label={fav ? "Fjern fra favoritter" : "Legg til i favoritter"}
      title={fav ? "Fjern fra favoritter" : "Legg til i favoritter"}
    >
      <span aria-hidden="true">{fav ? "★" : "☆"}</span>
      <span>Favoritt</span>
    </button>
  );
}
