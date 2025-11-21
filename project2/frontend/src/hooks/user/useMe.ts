import { useQuery } from "@apollo/client";
import { ME } from "../../graphql/auth";

export function useMe() {
  const { data, loading, error, refetch } = useQuery(ME, {
    fetchPolicy: "cache-and-network",
  });
  return {
    me: data?.me ?? null,
    loading,
    error,
    refetch,
    loggedIn: !!data?.me,
  };
}
