import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmptyStateProps from '../../../src/components/common/EmptyStateProps'

describe('EmptyState', () => {
  it('viser standardmelding når det ikke er søk eller filtre', () => {
    const onClearAll = vi.fn()
    render(<EmptyStateProps onClearAll={onClearAll} />)

    expect(screen.getByRole('heading', { name: /ingen treff/i })).toBeInTheDocument()
    expect(screen.getByText(/vi har ingen turer å vise akkurat nå/i)).toBeInTheDocument()
    // Ingen knapper i denne tilstanden
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('viser søketekst og "Fjern søk"-knapp når det finnes søk', async () => {
    const user = userEvent.setup()
    const onClearAll = vi.fn()
    const onClearSearch = vi.fn()
    render(<EmptyStateProps q="fjelltur" onClearAll={onClearAll} onClearSearch={onClearSearch} />)

    expect(screen.getByText(/søket «/i)).toHaveTextContent('søket «fjelltur»')
    expect(screen.getByRole('button', { name: /fjern søk/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /nullstill filtre/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /fjern søk/i }))
    expect(onClearSearch).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole('button', { name: /nullstill filtre/i }))
    expect(onClearAll).toHaveBeenCalledTimes(1)
  })

  it('viser filtertekst og kun "Nullstill filtre"-knapp når bare filtre er aktive', async () => {
    const user = userEvent.setup()
    const onClearAll = vi.fn()
    render(<EmptyStateProps hasActiveFilters onClearAll={onClearAll} />)

    expect(screen.getByText(/filtrene dine/i)).toBeInTheDocument()
    const resetButton = screen.getByRole('button', { name: /nullstill filtre/i })
    expect(resetButton).toBeInTheDocument()

    await user.click(resetButton)
    expect(onClearAll).toHaveBeenCalledTimes(1)
  })

  it('viser både søke- og filtertekst når begge er aktive', () => {
  const onClearAll = vi.fn()
  render(<EmptyStateProps q="skogstur" hasActiveFilters onClearAll={onClearAll} />)

  // Find at least one element whose combined text includes the phrase
  const paragraphs = screen.getAllByText((_, element) =>
    Boolean(element && element.textContent && element.textContent.includes('søket «skogstur» og filtrene dine'))
  )

  // We don't care how many duplicates StrictMode creates — at least one should match
  expect(paragraphs.length).toBeGreaterThan(0)
  expect(paragraphs[0]).toBeInTheDocument()

  expect(screen.getByRole('button', { name: /nullstill filtre/i })).toBeInTheDocument()
})


})
