// hooks/useReviews.ts
import { useQuery } from "@apollo/client";
import { REVIEWS_BY_TUR } from "../../graphql/reviews";

type ReviewItem = {
  id: string | number;
  turId: number;
  melding?: string;
  rating: number;
  createdAt: string;
  user?: { id: string | number; email: string; displayName?: string | null };
};

type Summary = { turId: number; count: number; average: number };

export function useReviews(
  turId: number,
  opts?: { first?: number; offset?: number }
) {
  const { data, loading, error, refetch } = useQuery(REVIEWS_BY_TUR, {
    variables: { turId, first: opts?.first ?? 50, offset: opts?.offset ?? 0 },
    fetchPolicy: "cache-and-network",
  });

  const list: ReviewItem[] = data?.reviewsByTur ?? [];
  const summary: Summary | null = data?.turRating ?? null;

  return { list, summary, loading, error, refetch };
}
