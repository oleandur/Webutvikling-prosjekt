import { describe, it, expect, vi } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import React from 'react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { useLogout } from '../../src/hooks/user/useLogout'
import { server } from '../testServer'
import { HttpResponse, http } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { ApolloProvider } from '@apollo/client/react'

function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  })
}

describe('useLogout', () => {
  it('calls LOGOUT and resolves', async () => {
    const client = makeClient()
    const clearSpy = vi.spyOn(client, 'clearStore')

    server.use(
      http.post('/graphql', async ({ request }) => {
        const body = await request.json() as { query?: string }
        if (body?.query?.includes('logout')) {
          return HttpResponse.json({ data: { logout: true } })
        }
        return undefined as unknown as Response
      })
    )

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}><MemoryRouter>{children}</MemoryRouter></ApolloProvider>
    )

    const { result } = renderHook(() => useLogout(), { wrapper })

    await act(async () => { await result.current.logout() })

    await waitFor(() => expect(clearSpy).toHaveBeenCalled())
  })
})
