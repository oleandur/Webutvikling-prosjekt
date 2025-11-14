import TripCard, { type Trip } from "../trips/TripCard";
import "../../styles/TripCard.css";

export default function FavouriteList({ trips }: { trips: Trip[] }) {
  return (
    <section aria-labelledby="fav-results" style={{ marginTop: "1rem" }}>
      <h2 id="fav-results" className="sr-only">
        Favorittresultater
      </h2>
      <ul
        className="cards-list"
        aria-label="Liste over favoritt-turer"
        aria-live="polite"
      >
        {trips.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </ul>
    </section>
  );
}
