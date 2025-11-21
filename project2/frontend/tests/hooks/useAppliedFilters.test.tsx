import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { FiltersApi, useAppliedFilters } from '../../src/hooks/filter/useAppliedFilters'

function makeFilters() {
  return {
    q: '',
    activeQ: '',
    type: undefined as string | undefined,
    vanskelighet: undefined as string | undefined,
    sort: 'NAVN_ASC',
    activateQOnly: vi.fn(),
    activateFiltersOnly: vi.fn(),
    clearFilters: vi.fn(),
  }
}

describe('useAppliedFilters', () => {
  it('applies filters on deps change and submitFilters uses activeQ', () => {
    const filters = makeFilters()
    const setPage = vi.fn()
    const setApplied = vi.fn()
  const { result, rerender } = renderHook(() => useAppliedFilters(filters as unknown as FiltersApi, [filters.type, filters.vanskelighet, filters.sort], setPage, setApplied))

    // Change a dep
    filters.type = 'FOT'
    rerender()

    expect(setPage).toHaveBeenCalledWith(1)
    expect(setApplied).toHaveBeenCalled()

    // submitFilters uses activeQ
    act(() => {
      filters.activeQ = 'skog'
      result.current.submitFilters({ preventDefault: vi.fn() } as unknown as React.FormEvent)
    })

    expect(filters.activateFiltersOnly).toHaveBeenCalled()
  })
})
