import { useState } from "react";

type Props = {
  rating: number;
  setRating: (n: number) => void;
  melding: string;
  setMelding: (s: string) => void;
  saving: boolean;
  onSubmit: (e: React.FormEvent) => void;
  hasMyReview: boolean;
};

export default function ReviewsForm({
  rating = 0,
  setRating,
  melding,
  setMelding,
  saving,
  onSubmit,
  hasMyReview,
}: Props) {
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (saving || rating < 1) {
      e.preventDefault();
      setErrorMessage(
        "Du må legge til en stjernerating for å publisere omtale."
      );
      setSuccessMessage("");
    } else {
      setErrorMessage("");
      // viser melding etter vellykket publisering/oppdatering
      const message = hasMyReview
        ? "Omtalen din er oppdatert!"
        : "Omtalen din er publisert!";
      setSuccessMessage(message);

      // skjul meldingen etter 3 sekunder
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  return (
    <>
      <h3>{hasMyReview ? "Rediger din omtale" : "Skriv en omtale"}</h3>

      <form
        className="reviews_form"
        onSubmit={onSubmit}
        noValidate
        aria-describedby="review-help"
      >
        <fieldset>
          <legend className="sr-only">Din vurdering</legend>
          <label className="reviews_label">Rating (1–5)</label>

          <span className="reviews_stars" aria-label="Velg rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className="reviews_starButton"
                onClick={() => setRating(n)}
                disabled={saving}
                aria-pressed={rating === n}
                aria-label={`Gi ${n} av 5`}
              >
                <span className="reviews_star" aria-hidden="true">
                  {n <= rating ? "★" : "☆"}
                </span>
              </button>
            ))}
            <output aria-live="polite" style={{ marginLeft: ".5rem" }}>
              {rating ? `${rating}/5` : ""}
            </output>
          </span>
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
            disabled={saving}
          />
        </fieldset>

        <menu className="reviews_toolbar" type="toolbar">
          <li>
            <button className="knapp" type="submit" onClick={handleClick}>
              {saving
                ? "Lagrer…"
                : hasMyReview
                  ? "Oppdater omtale"
                  : "Publiser omtale"}
            </button>
          </li>
        </menu>

        {errorMessage && (
          <p
            className="reviews_error"
            style={{ color: "red", marginTop: "0.5rem" }}
          >
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p
            className="reviews_success"
            style={{ color: "green", marginTop: "0.5rem" }}
          >
            {successMessage}
          </p>
        )}

        <p id="review-help" className="reviews_help">
          Du kan ha én omtale per tur. Du kan når som helst oppdatere den.
        </p>
      </form>
    </>
  );
}
