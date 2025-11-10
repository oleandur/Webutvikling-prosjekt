import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { Link } from "react-router-dom";
import { ME } from "../graphql/auth";
import { REVIEWS_BY_TUR, UPSERT_REVIEW } from "../graphql/reviews";

type Props = { turId: number };

export default function ReviewsSection({ turId }: Props) {
  const { data: meData } = useQuery(ME);
  const { data, refetch } = useQuery(REVIEWS_BY_TUR, {
    variables: { turId, first: 20, offset: 0 },
    fetchPolicy: "cache-and-network",
  });

  const [upsertReview, { loading: saving }] = useMutation(UPSERT_REVIEW);
  /* const [deleteMyReview, { loading: deleting }] = useMutation(DELETE_MY_REVIEW); */

  const myReview = useMemo(() => {
    if (!meData?.me || !data?.reviewsByTur) return undefined;
    return data.reviewsByTur.find((r: any) => r.user.id === meData.me.id);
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

  async function onDelete() {
    if (!meData?.me) return;
    /* await deleteMyReview({ variables: { turId } }); */
    await refetch();
  }

  return (
    <section className="reviews" aria-labelledby="omtaler-heading">
      <h2 id="omtaler-heading">Omtaler</h2>
      <hr className="reviews_rule" />

      {/* aggregat */}
      <p className="reviews_summary">
        {data?.turRating
          ? `Snitt: ${data.turRating.average?.toFixed(1) ?? "–"} (${data.turRating.count} vurderinger)`
          : "Ingen vurderinger ennå"}
      </p>

      {/* liste */}
      <ul className="reviews_list" aria-label="Omtaleliste">
        {(data?.reviewsByTur ?? []).map((r: any) => (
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

      {/* skjema */}
      {meData?.me ? (
        <>
          <h3>{myReview ? "Rediger din omtale" : "Skriv en omtale"}</h3>
          <form
            className="reviews_form"
            onSubmit={onSubmit}
            noValidate
            aria-describedby="review-help"
          >
            <fieldset>
              <legend className="sr-only">Din vurdering</legend>
              <label htmlFor="rating" className="reviews_label">
                Rating (1–5)
              </label>
              <output
                htmlFor="rating"
                aria-live="polite"
                style={{ marginLeft: ".5rem" }}
              >
                {rating ? `${rating}/5` : "–"}
              </output>
              <input
                id="rating"
                className="reviews_range"
                type="range"
                min={1}
                max={5}
                value={rating || 0}
                onChange={(e) => setRating(Number(e.target.value))}
                required
                aria-required="true"
                disabled={saving /* || deleting */}
              />
            </fieldset>

            <fieldset>
              <legend className="sr-only">Din kommentar</legend>
              <label htmlFor="melding" className="reviews_label">
                Kommentar (valgfritt)
              </label>
              <textarea
                id="melding"
                className="reviews_textarea"
                rows={4}
                value={melding}
                onChange={(e) => setMelding(e.target.value)}
                disabled={saving /* || deleting */}
              />
            </fieldset>

            <menu className="reviews_toolbar" type="toolbar">
              <li>
                <button
                  className="knapp"
                  type="submit"
                  disabled={saving /* || deleting */ || rating < 1}
                >
                  {saving
                    ? "Lagrer…"
                    : myReview
                      ? "Oppdater omtale"
                      : "Publiser omtale"}
                </button>
              </li>
              {/* {myReview && (
            <li>
              <button className="knapp sekundar" type="button" onClick={onDelete} disabled={saving || deleting}>
                {deleting ? "Sletter…" : "Slett min omtale"}
              </button>
            </li>
          {)}} */}
            </menu>

            <p id="review-help" className="reviews_help">
              Du kan ha én omtale per tur. Du kan når som helst oppdatere eller
              slette den.
            </p>
          </form>
        </>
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
