import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { MemoryRouter } from "react-router-dom";
import { server } from "../testServer";
import { graphql, HttpResponse } from "msw";
import { useMyReview } from "../../src/hooks/reviews/useMyReview";
import { ApolloProvider } from "@apollo/client/react";

function wrapper({ children }: { children: React.ReactNode }) {
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: "/graphql", fetch: globalThis.fetch }),
  });
  return (
    <ApolloProvider client={client}>
      <MemoryRouter>{children}</MemoryRouter>
    </ApolloProvider>
  );
}

describe("useMyReview", () => {
  it("exposes basic shape and setters", async () => {
    // Default MSW handlers: ensure me is null to simplify
    server.use(
      graphql.query("Me", () => HttpResponse.json({ data: { me: null } })),
      graphql.query("ReviewsByTur", () => HttpResponse.json({ data: { reviewsByTur: [], turRating: {turId: 1,
          count: 0,
          average: 0,} } }))
    );

    const { result } = renderHook(() => useMyReview(1), { wrapper });

    // Basic shape
    expect(result.current.isLoggedIn).toBe(false);
    expect(typeof result.current.setRating).toBe("function");
    expect(typeof result.current.setMelding).toBe("function");

    act(() => result.current.setRating(4));
    act(() => result.current.setMelding("Hei"));
    expect(result.current.rating).toBe(4);
    expect(result.current.melding).toBe("Hei");
  });
});
