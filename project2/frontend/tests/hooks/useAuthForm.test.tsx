import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import React from 'react'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { MemoryRouter } from 'react-router-dom'
import { useAuthForm } from '../../src/hooks/user/useAuthForm'
import { server } from '../testServer'
import { graphql, HttpResponse } from 'msw'
import { ApolloProvider } from '@apollo/client/react'

function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  })
}

describe('useAuthForm', () => {
  beforeEach(() => {
    // default server already has Me=null, Login/Register handlers
  })

  it('validates input and sets formError', async () => {
    const client = makeClient()
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}>
        <MemoryRouter>{children}</MemoryRouter>
      </ApolloProvider>
    )

    const { result } = renderHook(() => useAuthForm('login'), { wrapper })

    await act(async () => {
      await result.current.submit()
    })
    expect(result.current.formError).toMatch(/ugyldig e-post/i)
  })

  it('can switch mode to register and submit', async () => {
    const client = makeClient()
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ApolloProvider client={client}>
        <MemoryRouter>{children}</MemoryRouter>
      </ApolloProvider>
    )

    const { result } = renderHook(() => useAuthForm('login'), { wrapper })

    act(() => result.current.switchMode())
    expect(result.current.mode).toBe('register')

    // Fill fields
    act(() => {
      result.current.fields.setEmail('a@b.no')
      result.current.fields.setPassword('password123')
      result.current.fields.setConfirm('password123')
    })

    // Ensure server returns success
    server.use(
      graphql.mutation('Register', () => HttpResponse.json({ data: { register: { user: { id: '1', email: "a@a.no", displayName: "a" } } } }))
    )

    await act(async () => {
      await result.current.submit()
    })

    // No error after success
    expect(result.current.formError).toBeNull()
  })
})
