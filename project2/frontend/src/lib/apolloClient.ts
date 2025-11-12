import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

export const apolloClient = new ApolloClient({
  link: new HttpLink({
    uri:
      import.meta.env.VITE_GRAPHQL_URL ??
      "http://it2810-27.idi.ntnu.no:3001/graphql",
    credentials: "include",
  }),
  cache: new InMemoryCache(),
});
