import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import React from 'react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { useSiteStats } from '../../src/hooks/common/useSiteStats'
import { ApolloProvider } from '@apollo/client/react'

function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  })
}

describe('useSiteStats', () => {
  it('returns site stats from server', async () => {
    const client = makeClient()
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    )

    const { result } = renderHook(() => useSiteStats(), { wrapper })

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.stats.turer).toBeGreaterThanOrEqual(0)
    expect(result.current.stats).toHaveProperty('brukere')
    expect(result.current.stats).toHaveProperty('kilometer')
  })
})
