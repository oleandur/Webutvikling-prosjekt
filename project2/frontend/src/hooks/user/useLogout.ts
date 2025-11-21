import { useApolloClient, useMutation } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { LOGOUT } from "../../graphql/auth";

export function useLogout() {
  const client = useApolloClient();
  const navigate = useNavigate();
  const [mutate, { loading }] = useMutation(LOGOUT, {
    onCompleted: async () => {
      await client.clearStore();
      navigate("/?resetFilters=1", { replace: true });
    },
  });
  return { logout: () => mutate(), loading };
}
