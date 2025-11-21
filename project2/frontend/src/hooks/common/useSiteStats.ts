// hooks/useSiteStats.ts
import { useQuery } from "@apollo/client";
import { GET_SITE_STATS } from "../../graphql/queries";

export function useSiteStats() {
  const { data, loading, error, refetch } = useQuery(GET_SITE_STATS);
  const stats = data?.siteStats ?? { turer: 0, brukere: 0, kilometer: 0 };
  return { stats, loading, error, refetch };
}
