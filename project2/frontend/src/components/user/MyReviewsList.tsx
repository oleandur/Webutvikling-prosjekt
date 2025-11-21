import "../../styles/UserPage.css";
import { NavLink } from "react-router-dom";
import "../../styles/global.css";

export type Review = {
  id: string | number;
  rating: number;
  createdAt: string;
  melding?: string;
  turId: string | number;
  tur: { id: string | number; navn: string };
};
type Props = {
  loading: boolean;
  error?: Error | null;
  reviews: Review[];
};
export function MyReviewsList({ loading, error, reviews }: Props) {
  function truncateChars(text: string, maxChars: number): string {
    if (text.length <= maxChars) return text;
    return text.slice(0, maxChars) + "…";
  }

  return (
    <section className="user_reviews" aria-labelledby="user-reviews-title">
      <h2 id="user-reviews-title">Mine omtaler</h2>
      {loading && <p>Laster omtaler…</p>}
      {error && <p>Kunne ikke hente omtaler: {String(error.message)}</p>}
      {!loading && !error && reviews.length === 0 && (
        <p>Du har ikke skrevet noen omtaler ennå.</p>
      )}
      <ul className="reviews_grid" aria-label="Liste over dine omtaler">
        {reviews.map((r) => (
          <li key={r.id} className="review_card">
            <header className="review_cardHeader">
              <span
                className="review_tur_navn"
                title={r.tur.navn} // full tekst på hover
              >
                {truncateChars(r.tur.navn, 20)}
              </span>
            </header>
            <span
              className="review_stars"
              aria-label={`Rating ${r.rating} av 5`}
            >
              {"★".repeat(r.rating)}
              {"☆".repeat(5 - r.rating)}
            </span>
            {r.melding && (
              <p className="review_text" title={r.melding}>
                {truncateChars(r.melding, 50)}
              </p>
            )}
            <footer className="review_footer">
              <NavLink className="knapp sekundar" to={`/tur/${r.turId}`}>
                Åpne tur
              </NavLink>
            </footer>
            <small className="review_date">
              <time dateTime={r.createdAt}>
                {new Date(r.createdAt).toLocaleString("nb-NO", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </time>
            </small>
          </li>
        ))}
      </ul>
    </section>
  );
}
