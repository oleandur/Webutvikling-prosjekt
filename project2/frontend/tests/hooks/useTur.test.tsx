import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import React from 'react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { useTur } from '../../src/hooks/trips/useTur'
import { server } from '../testServer'
import { graphql, HttpResponse } from 'msw'
import { isFavourite } from '../../src/lib/favourites'
import { ApolloProvider } from '@apollo/client/react'

function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  })
}

describe('useTur', () => {
  it('maps single trip details', async () => {
    server.use(
      graphql.query('GetTur', () => HttpResponse.json({ data: { tur: {
        id: '10', navn: 'Topptur', lokasjon: 'Bergen', turtype: 'FOT', lengdeKm: 7, tid: '3t', hoydemeter: 600, vanskelighetsgrad: 'LETT', bilderGalleri: 'x.jpg', bilderSti: '/x', isFavourite: false, lat: 0, lon: 0
      } } }))
    )

    const client = makeClient()
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    )

    const { result } = renderHook(() => useTur('10'), { wrapper })
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.trip?.id).toBe(10)
    expect(result.current.trip?.navn).toBe('Topptur')
  })
})
