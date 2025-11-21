import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import React from 'react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { useMyFavourites } from '../../src/hooks/favourites/useMyFavourites'
import { server } from '../testServer'
import { graphql, HttpResponse } from 'msw'
import { ApolloProvider } from '@apollo/client/react'

function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  })
}

describe('useMyFavourites', () => {
  it('maps favourite trips from GraphQL', async () => {
    server.use(
      graphql.query('MyFavouriteTrips', () =>
        HttpResponse.json({ data: { myFavouriteTrips: [
          { id: '1', navn: 'A', lokasjon: 'Oslo', turtype: 'FOT', lengdeKm: 2.3, tid: '1t', hoydemeter: 100, vanskelighetsgrad: 'LETT', bilderGalleri: 'a.jpg', bilderSti: '/a', isFavourite: true, lat: 0, lon: 0}, 
        ], myFavouriteTripsTotal: 0} })
      )
    )

    const client = makeClient()
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    )

    const { result } = renderHook(() => useMyFavourites(), { wrapper })
    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.trips[0]).toMatchObject({ id: 1, navn: 'A', isFavourite: true })
  })
})
