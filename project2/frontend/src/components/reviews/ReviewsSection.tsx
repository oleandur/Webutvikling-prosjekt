// components/reviews/ReviewsSection.tsx
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { Link } from "react-router-dom";
import { ME } from "../../graphql/auth";
import { REVIEWS_BY_TUR, UPSERT_REVIEW } from "../../graphql/reviews";
import ReviewsList, { type ReviewItem } from "./ReviewsList";
import ReviewsForm from "./ReviewsForm";

type Props = { turId: number };

export default function ReviewsSection({ turId }: Props) {
  const { data: meData } = useQuery(ME);

  const { data, refetch } = useQuery(REVIEWS_BY_TUR, {
    variables: { turId, first: 20, offset: 0 },
    fetchPolicy: "cache-and-network",
  });

  const [upsertReview, { loading: saving }] = useMutation(UPSERT_REVIEW);

  // Finn min review (om jeg er innlogget)
  const myReview = useMemo(() => {
    if (!meData?.me || !data?.reviewsByTur) return undefined;
    return (data.reviewsByTur as ReviewItem[]).find(
      (r) => String(r.user.id) === String(meData.me.id)
    );
  }, [meData, data]);

  const [rating, setRating] = useState<number>(myReview?.rating ?? 0);
  const [melding, setMelding] = useState<string>(myReview?.melding ?? "");

  useEffect(() => {
    if (myReview) {
      setRating(myReview.rating);
      setMelding(myReview.melding ?? "");
    } else {
      setRating(0);
      setMelding("");
    }
  }, [myReview]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!meData?.me) return;
    if (rating < 1 || rating > 5) return;

    await upsertReview({
      variables: { turId, rating, melding: melding.trim() || null },
    });
    await refetch();
  }

  const list: ReviewItem[] = (data?.reviewsByTur ?? []) as ReviewItem[];
  const summary = data?.turRating;

  return (
    <section className="reviews" aria-labelledby="omtaler-heading">
      <h2 id="omtaler-heading">Omtaler</h2>
      <hr className="reviews_rule" />

      {/* aggregat */}
      <p className="reviews_summary">
        {summary
          ? `Snitt: ${summary.average?.toFixed(1) ?? "–"} (${summary.count} vurderinger)`
          : "Ingen vurderinger ennå"}
      </p>

      {/* liste (presenter) */}
      <ReviewsList items={list} />

      {/* skjema (presenter) */}
      {meData?.me ? (
        <ReviewsForm
          rating={rating}
          setRating={setRating}
          melding={melding}
          setMelding={setMelding}
          saving={saving}
          onSubmit={onSubmit}
          hasMyReview={!!myReview}
        />
      ) : (
        <p>
          <Link className="knapp" to="/auth?mode=login">
            Logg inn
          </Link>{" "}
          for å skrive omtale.
        </p>
      )}
    </section>
  );
}
