import { describe, it, expect, beforeEach, } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { useFilterState } from '../../src/hooks/useFilterState'

// Wrapper for å gi useSearchParams() en router-kontekst
function wrapper({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter initialEntries= { ['/turer?q=skog&type=fjelltur']} >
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
    expect(result.current.type).toBe('FJELLTUR')
    expect(result.current.sort).toBe('NAVN_ASC')

    const stored = JSON.parse(sessionStorage.getItem('testkey')!)
    expect(stored.q).toBe('skog')
    expect(stored.type).toBe('FJELLTUR')
  })

  it('oppdaterer verdier og reflekterer i getDraft()', () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => {
      result.current.setQ('fjelltur')
      result.current.setType('FJELLTUR' as any)
      result.current.setVanskelighet('LETT' as any)
      result.current.setSort('LENGDE_DESC' as any)
    })

    const draft = result.current.getDraft()
    expect(draft.q).toBe('fjelltur')
    expect(draft.vanskelighet).toBe('LETT')
    expect(draft.sort).toBe('LENGDE_DESC')

    const stored = JSON.parse(sessionStorage.getItem('testkey')!)
    expect(stored.q).toBe('fjelltur')
  })
  it('kan aktivere kun søk (activateQOnly) og bruker saved.q når tilgjengelig', async () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => result.current.setQ('nytur'))

    await act(async () => { })

    act(() => result.current.activateQOnly())

    // Hooken henter saved.q = 'skog', ikke 'nytur'
    expect(result.current.activeQ).toBe('skog')
    expect(result.current.activeFilters.sort).toBe('NAVN_ASC')
  })
  it('kan aktivere kun filtre (activateFiltersOnly)', async () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => {
      result.current.setType('FJELLTUR' as any)
      result.current.setVanskelighet('MODERAT' as any)
      result.current.setSort('TID_DESC' as any)
    })

    // 🧽 vent på at state commit’er
    await act(async () => { })

    act(() => result.current.activateFiltersOnly())

    expect(result.current.activeFilters.type).toBe('FJELLTUR')
    expect(result.current.activeFilters.vanskelighet).toBe('MODERAT')
    expect(result.current.activeFilters.sort).toBe('TID_DESC')
  })

  it('clearFilters nullstiller alt og skriver tom-state', async () => {
    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })

    act(() => {
      result.current.setQ('hei')
      result.current.setType('SKOGSTUR' as any)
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

  it('getActiveCombo prioriterer saved active values når de finnes', () => {
    sessionStorage.setItem(
      'testkey',
      JSON.stringify({
        q: '',
        type: undefined,
        vanskelighet: undefined,
        sort: 'NAVN_ASC',
        activeQ: 'lagret',
        activeFilters: {
          type: 'FJELLTUR',
          vanskelighet: 'LETT',
          sort: 'TID_ASC',
        },
      })
    )

    const { result } = renderHook(() => useFilterState('testkey'), { wrapper })
    const combo = result.current.getActiveCombo()

    expect(combo).toEqual({
      q: 'lagret',
      type: 'FJELLTUR',
      vanskelighet: 'LETT',
      sort: 'TID_ASC',
    })
  })
})
