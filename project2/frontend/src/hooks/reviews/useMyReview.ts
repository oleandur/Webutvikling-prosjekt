// hooks/useMyReview.ts
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { ME } from "../../graphql/auth";
import { REVIEWS_BY_TUR, UPSERT_REVIEW } from "../../graphql/reviews";

type ReviewItem = {
  id: string | number;
  turId: number;
  melding?: string;
  rating: number;
  createdAt: string;
  user?: { id: string | number; email: string; displayName?: string | null };
};

/**
 * Hook for å hente/redigere MIN review for gitt tur.
 * - Leser `ME` for å vite hvem jeg er
 * - Leser `REVIEWS_BY_TUR` (cache-first) og finner min review i lista
 * - Bruker `UPSERT_REVIEW` ved lagring, og refetcher `REVIEWS_BY_TUR`
 */
export function useMyReview(turId: number) {
  const { data: meData } = useQuery(ME, { fetchPolicy: "cache-first" });
  const meId = meData?.me?.id;

  // Hent (fra cache/nett) alle reviews + rating summary (samme query som liste-hooken)
  const { data, refetch } = useQuery(REVIEWS_BY_TUR, {
    variables: { turId, first: 200, offset: 0 },
    fetchPolicy: "cache-first",
  });

  const myExisting: ReviewItem | null = useMemo(() => {
    const all: ReviewItem[] = data?.reviewsByTur ?? [];
    if (!meId) return null;
    return all.find((r) => String(r.user?.id) === String(meId)) ?? null;
  }, [data, meId]);

  const [rating, setRating] = useState<number>(myExisting?.rating ?? 0);
  const [melding, setMelding] = useState<string>(myExisting?.melding ?? "");

  useEffect(() => {
    setRating(myExisting?.rating ?? 0);
    setMelding(myExisting?.melding ?? "");
  }, [myExisting?.rating, myExisting?.melding]);

  const [saveMut, { loading: saving, error }] = useMutation(UPSERT_REVIEW);

  async function save() {
    await saveMut({
      variables: { turId, rating, melding: melding || null },
    });
    // sørg for at både liste og summary oppdateres
    await refetch();
  }

  return {
    myReview: myExisting,
    rating,
    setRating,
    melding,
    setMelding,
    save,
    saving,
    error,
    isLoggedIn: !!meId,
  };
}
