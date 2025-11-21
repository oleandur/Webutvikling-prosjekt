import { useQuery } from "@apollo/client";
import { ME } from "../../graphql/auth";

export type ReviewUser = {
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
  const { data: meData } = useQuery(ME);
  const myId = meData?.me?.id;
  
  return (
    <ul className="reviews_list" aria-label="Omtaleliste">
      {items.map((r) => {
        const isMine = myId != null && String(r.user.id) === String(myId);
        
        return (
          <li
            key={r.id}
            className={`review_item ${isMine ? "review_item--mine" : ""}`}
            aria-label={isMine ? "Din omtale" : undefined}
          >
            {isMine && <span className="sr-only">Din omtale</span>}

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
        );
      })}
    </ul>
  );
}
