import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import React from 'react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { useReviews } from '../../src/hooks/reviews/useReviews'
import { server } from '../testServer'
import { graphql, HttpResponse } from 'msw'
import { ApolloProvider } from '@apollo/client/react'

function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  })
}

describe('useReviews', () => {
  it('returns list and summary', async () => {
    server.use(
      graphql.query('ReviewsByTur', () => HttpResponse.json({ data: {
        reviewsByTur: [ { id: 'r1', turId: 5, rating: 4, createdAt: new Date().toISOString(), melding: 'Bra', user: { id: 'u1', email: 'a@b.no', displayName: 'a' } } ],
        turRating: { turId: 5, count: 1, average: 4 }
      } }))
    )

    const client = makeClient()
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    )

    const { result } = renderHook(() => useReviews(5), { wrapper })
    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.list.length).toBe(1)
    expect(result.current.summary?.count).toBe(1)
  })
})
