// components/reviews/ReviewsList.tsx
type ReviewUser = {
  id: string | number;
  email: string;
  displayName?: string | null | undefined;
};

export type ReviewItem = {
  id: string | number;
  turId: number;
  melding?: string | null;
  rating: number;
  createdAt: string;
  user: ReviewUser;
};

export default function ReviewsList({ items }: { items: ReviewItem[] }) {
  return (
    <ul className="reviews_list" aria-label="Omtaleliste">
      {items.map((r) => (
        <li key={r.id} className="review_item">
          <p className="review_header">
            <strong className="review_author">
              {r.user.displayName ?? r.user.email}
            </strong>
            <span
              className="ratingStars"
              aria-label={`Rating ${r.rating} av 5`}
            >
              {"★".repeat(r.rating)}
              {"☆".repeat(5 - r.rating)}
            </span>
            <small className="review_date">
              <time dateTime={r.createdAt}>
                {new Date(r.createdAt).toLocaleString()}
              </time>
            </small>
          </p>

          {r.melding && <p className="review_text">{r.melding}</p>}
        </li>
      ))}
    </ul>
  );
}
