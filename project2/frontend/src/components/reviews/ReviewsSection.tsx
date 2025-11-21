import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { Link } from "react-router-dom";
import { ME } from "../../graphql/auth";
import { REVIEWS_BY_TUR, UPSERT_REVIEW } from "../../graphql/reviews";
import ReviewsList, { type ReviewItem } from "./ReviewsList";
import ReviewsForm from "./ReviewsForm";

import Pagination from "../common/Pagination";

type Props = { turId: number };

const PAGE_SIZE = 5; //endre her for hvor mange omtaler om gangen

export default function ReviewsSection({ turId }: Props) {
  const { data: meData } = useQuery(ME);

  const [currentPage, setCurrentPage] = useState(1);

  const { data, refetch, loading } = useQuery(REVIEWS_BY_TUR, {
    variables: {
      turId,
      first: PAGE_SIZE,
      offset: (currentPage - 1) * PAGE_SIZE,
    },
    fetchPolicy: "cache-and-network",
  });

  const [upsertReview, { loading: saving }] = useMutation(UPSERT_REVIEW);

  const list: ReviewItem[] = (data?.reviewsByTur ?? []) as ReviewItem[];
  const summary = data?.turRating;

  // Pagination componenter <
  const totalPages = summary ? Math.max(1, Math.ceil(summary.count / PAGE_SIZE)) : 1;

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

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

      {/*Pagination*/}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        isLoading={loading}
        onFirst={() => setCurrentPage(1)}
        onPrev={() => setCurrentPage((page) => Math.max(1, page - 1))}
        onNext={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
        onLast={() => setCurrentPage(totalPages)}
      />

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
