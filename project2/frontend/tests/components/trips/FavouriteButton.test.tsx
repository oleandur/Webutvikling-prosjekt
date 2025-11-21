import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FavouriteButton from '../../../src/components/trips/FavouriteButton'
import type { Trip } from '../../../src/components/trips/TripCard'

// 1) Mock the hook used by FavouriteButton
vi.mock('../../../src/hooks/favourites/useFavourite', () => ({
  useFavourite: vi.fn(),
}))

import { useFavourite } from '../../../src/hooks/favourites/useFavourite'

const mockedUseFavourite = useFavourite as unknown as vi.Mock

const trip: Trip = {
  id: 1,
  navn: 'Testtur',
  turtype: 'fot',
  vanskelighetsgrad: 'lett',
  isFavourite: false,
}

describe('FavouriteButton', () => {
  it('logged OUT: calls onShowPopup and does NOT call toggle', async () => {
    const user = userEvent.setup()
    const toggle = vi.fn()

    mockedUseFavourite.mockReturnValue({
      fav: false,
      toggle,
      loading: false,
      loggedIn: false,
    })

    const onShowPopup = vi.fn()

    render(<FavouriteButton trip={trip} onShowPopup={onShowPopup} />)

    const button = screen.getByRole('button', { name: /legg til i favoritter/i })
    expect(button).toHaveAttribute('data-active', 'false')
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await user.click(button)

    expect(onShowPopup).toHaveBeenCalledTimes(1)
    expect(toggle).not.toHaveBeenCalled()
  })

  it('logged IN: calls toggle and NOT onShowPopup', async () => {
    const user = userEvent.setup()
    const toggle = vi.fn()

    mockedUseFavourite.mockReturnValue({
      fav: false,
      toggle,
      loading: false,
      loggedIn: true,
    })

    const onShowPopup = vi.fn()

    render(<FavouriteButton trip={trip} onShowPopup={onShowPopup} />)

    const button = screen.getByRole('button', { name: /legg til i favoritter/i })
    await user.click(button)

    expect(toggle).toHaveBeenCalledTimes(1)
    expect(onShowPopup).not.toHaveBeenCalled()
  })

  it('reflects fav + loading state in attributes', () => {
    const toggle = vi.fn()

    mockedUseFavourite.mockReturnValue({
      fav: true,
      toggle,
      loading: true,
      loggedIn: true,
    })

    const onShowPopup = vi.fn()

    render(<FavouriteButton trip={trip} onShowPopup={onShowPopup} />)

    const button = screen.getByRole('button', { name: /fjern fra favoritter/i })
    expect(button).toHaveAttribute('data-active', 'true')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveAttribute('aria-busy', 'true')
  })
})
