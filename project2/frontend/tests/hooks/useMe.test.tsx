import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import React from 'react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { useMe } from '../../src/hooks/user/useMe'
import { ApolloProvider } from '@apollo/client/react'

function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  })
}

describe('useMe', () => {
  it('returns null when not logged in', async () => {
    const client = makeClient()
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    )

    const { result } = renderHook(() => useMe(), { wrapper })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.me).toBeNull()
    expect(result.current.loggedIn).toBe(false)
  })
})
