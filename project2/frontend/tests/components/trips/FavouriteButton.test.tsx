import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FavouriteButton from '../../../src/components/trips/FavouriteButton'
import type { Trip } from '../../../src/components/trips/TripCard'

import { ApolloClient, ApolloProvider, InMemoryCache, HttpLink } from '@apollo/client'
import { server } from '../../testServer'
import { graphql, HttpResponse, http } from 'msw'
import { MemoryRouter } from 'react-router-dom'

// Spy on your local favourites lib (no full mock needed)
import * as favLib from '../../../src/lib/favourites'

export function renderWithProviders(ui: React.ReactNode) {
  const client = new ApolloClient({
    link: new HttpLink({ uri: '/graphql', fetch }),
    cache: new InMemoryCache({
      typePolicies: { Tur: { keyFields: ['id'] } },
    }),
  })

  return render(
    <MemoryRouter initialEntries={['/']}>
      <ApolloProvider client={client}>{ui}</ApolloProvider>
    </MemoryRouter>
  )
}

const trip: Trip = { id: 1, navn: 'Testtur', turtype: 'fot', vanskelighetsgrad: 'lett', isFavourite: false }

describe('FavouriteButton (MSW)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    document.body.innerHTML = ''
  })

  it('logged OUT: toggles local favourites via lib + updates UI/aria', async () => {
    const user = userEvent.setup()

    // ME → not logged in
    server.use(
      graphql.query('Me', () => HttpResponse.json({ data: { me: null } }))
    )

    // Start with NOT favourite from local fallback
    vi.spyOn(favLib, 'isFavourite').mockReturnValue(false)
    const addSpy = vi.spyOn(favLib, 'addFavourite').mockImplementation(() => {})
    const rmSpy  = vi.spyOn(favLib, 'removeFavourite').mockImplementation(() => {})

    renderWithProviders(<FavouriteButton trip={trip} />)

    const button = await screen.findByRole('button', { name: /legg til lokal favoritt|legg til i favoritter/i })
    expect(button).toHaveAttribute('data-active', 'false')
    expect(button).toHaveAttribute('aria-pressed', 'false')

    // Click #1 → add local favourite
    await user.click(button)
    expect(addSpy).toHaveBeenCalledWith(trip)
    expect(button).toHaveAttribute('data-active', 'true')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveAccessibleName('Fjern fra favoritter')

    // Click #2 → remove local favourite
    await user.click(button)
    expect(rmSpy).toHaveBeenCalledWith(trip.id)
    expect(button).toHaveAttribute('data-active', 'false')
    expect(button).toHaveAccessibleName(/legg til lokal favoritt|legg til i favoritter/i)
  })

  it('logged IN: calls ToggleFavourite mutation and optimistically flips UI', async () => {
    const user = userEvent.setup()

    // Track mutation calls
    const toggleCalled = vi.fn()

    server.use(
      // ME → logged in
      graphql.query('Me', () => HttpResponse.json({ data: { me: { id: 'u1', email: 'a@b.no', displayName: "u1" } } })),
      // Intercept POST /graphql and branch by operation content
      http.post('/graphql', async ({ request }) => {
        const body = await request.json() as { query?: string }
        const q = body?.query ?? ''
        if (q.includes('toggleFavourite')) {
          toggleCalled()
          return HttpResponse.json({ data: { toggleFavourite: true } })
        }
        if (q.includes('myFavouriteTrips')) {
          return HttpResponse.json({ data: { myFavouriteTrips: [] } })
        }
        return undefined as unknown as Response
      })
    )

    // local fallback should not be used in logged-in flow
    vi.spyOn(favLib, 'isFavourite').mockReturnValue(false)
    vi.spyOn(favLib, 'addFavourite').mockImplementation(() => {})
    vi.spyOn(favLib, 'removeFavourite').mockImplementation(() => {})

    renderWithProviders(<FavouriteButton trip={trip} />)

    const button = await screen.findByRole('button', { name: /legg til i favoritter/i })
    // Initial (from prop/isFavourite false)
    expect(button).toHaveAttribute('data-active', 'false')

    // Click → optimistic flip + mutation fired
    await user.click(button)
    expect(button).toHaveAttribute('data-active', 'true')
    expect(button).toHaveAccessibleName(/fjern fra favoritter/i)
    expect(toggleCalled).toHaveBeenCalledTimes(1)
  })

  it('uses lib.isFavourite() when trip.isFavourite is undefined', async () => {
    server.use(
      graphql.query('Me', () => HttpResponse.json({ data: { me: null } }))
    )
    vi.spyOn(favLib, 'isFavourite').mockReturnValue(true)

  const t: Trip = { id: 99, navn: 'UtenProp', turtype: 'fot', vanskelighetsgrad: 'lett' }
  renderWithProviders(<FavouriteButton trip={t} />)

    const button = await screen.findByRole('button', { name: /fjern lokal favoritt|fjern fra favoritter/i })
    expect(favLib.isFavourite).toHaveBeenCalledWith(99)
    expect(button).toHaveAttribute('data-active', 'true')
  })
})
