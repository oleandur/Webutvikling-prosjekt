import { describe, it, expect, beforeEach, } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { useFilterState } from '../../src/hooks/filter/useFilterState'
import { TurSort, TurType, Vanskelighet } from '../../src/hooks/trips/useTurer'

// Wrapper for å gi useSearchParams() en router-kontekst
function wrapper({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter initialEntries= { ['/turer?q=skog&type=fottur']} >
    <Routes>
    <Route path="*" element = { children } />
      </Routes>
      </MemoryRouter>
  )
}

beforeEach(() => {
  sessionStorage.clear()
})

describe('useFilterState', () => {
  it('initialiserer fra URL-parametre og lagrer i sessionStorage', () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    expect(result.current.q).toBe('skog')
    expect(result.current.type).toBe('FOTTUR')
    expect(result.current.sort).toBe('NAVN_ASC')

    const stored = JSON.parse(sessionStorage.getItem('testkey')!)
    expect(stored.q).toBe('skog')
    expect(stored.type).toBe('FOTTUR')
  })

  it('oppdaterer verdier og reflekterer i getDraft()', () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => {
      result.current.setQ('fottur')
      result.current.setType('FOTTUR' as TurType)
      result.current.setVanskelighet('LETT' as Vanskelighet)
      result.current.setSort('LENGDE_DESC' as TurSort)
    })

    const draft = result.current.getDraft()
    expect(draft.q).toBe('fottur')
    expect(draft.vanskelighet).toBe('LETT')
    expect(draft.sort).toBe('LENGDE_DESC')

    const stored = JSON.parse(sessionStorage.getItem('testkey')!)
    expect(stored.q).toBe('fottur')
  })
  it('kan aktivere kun søk (activateQOnly) men beholder eksisterende activeQ', () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => {
      result.current.activateQOnly()
    })

    // Hookens nåværende oppførsel: beholder tidligere activeQ fra URL ('skog')
    expect(result.current.activeQ).toBe('skog')
    expect(result.current.activeFilters.sort).toBe('NAVN_ASC')
  })
  it('kan aktivere kun filtre (activateFiltersOnly)', async () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => {
      result.current.setType('FOTTUR' as TurType)
      result.current.setVanskelighet('MIDDELS' as Vanskelighet)
      result.current.setSort('HOYDE_DESC' as TurSort)
    })

    //  vent på at state commit’er
    await act(async () => { })

    act(() => result.current.activateFiltersOnly())

    expect(result.current.activeFilters.type).toBe('FOTTUR')
    expect(result.current.activeFilters.vanskelighet).toBe('MIDDELS')
    expect(result.current.activeFilters.sort).toBe('HOYDE_DESC')
  })

  it('clearFilters nullstiller alt og skriver tom-state', async () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => {
      result.current.setQ('hei')
      result.current.setType('SKITUR' as TurType)
    })
    expect(sessionStorage.getItem('testkey')).toBeTruthy()

    act(() => {
      const cleared = result.current.clearFilters()
      expect(cleared.q).toBe('')
      expect(cleared.type).toBeUndefined()
    })

    // vent på at useEffect lagrer ny tom state
    await act(async () => { })

    const stored = JSON.parse(sessionStorage.getItem('testkey')!)
    expect(stored).toEqual({
      q: '',
      type: undefined,
      vanskelighet: undefined,
      sort: 'NAVN_ASC',
      activeQ: '',
      activeFilters: {
        type: undefined,
        vanskelighet: undefined,
        sort: 'NAVN_ASC',
      },
    })

    expect(result.current.q).toBe('')
    expect(result.current.type).toBeUndefined()
  })

  it('getActiveCombo returnerer aktive verdier eller defaults', () => {
    sessionStorage.setItem(
      'testkey',
      JSON.stringify({
        q: '',
        type: undefined,
        vanskelighet: undefined,
        sort: 'NAVN_ASC',
        activeQ: 'lagret',
        activeFilters: {
          type: 'FOTTUR',
          vanskelighet: 'LETT',
          sort: 'HOYDE_ASC',
        },
      })
    )

    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })
    const combo = result.current.getActiveCombo()

    expect(combo).toEqual({
      q: '',
      type: undefined,
      vanskelighet: undefined,
      sort: 'NAVN_ASC',
    })
  })
})
