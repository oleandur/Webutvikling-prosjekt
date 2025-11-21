import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useResponsivePageSize } from '../../src/hooks/common/useResponsivePageSize'

// Hoisted flags for breakpoint simulation used by matchMedia
const flags = { desktop: true, tablet: false }

describe('useResponsivePageSize', () => {
  let originalMatchMedia: typeof window.matchMedia | undefined

  beforeAll(() => {
    originalMatchMedia = window.matchMedia
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        // Knytter matches til flags og query-innhold for dynamikk ved rerender
        matches: query.includes('936') ? flags.desktop : query.includes('768') ? flags.tablet : false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    })
  })

  afterAll(() => {
    if (originalMatchMedia) {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: originalMatchMedia,
      })
    }
  })

  // No vi.mock needed; we drive behavior via window.matchMedia above

  it('returns 21 on desktop, 14 on tablet, 10 on mobile', async () => {
    const first = renderHook(() => useResponsivePageSize())
    expect(first.result.current).toBe(21)
    first.unmount()

    // Switch mock to tablet (>=768px and <1200px)
    flags.desktop = false
    flags.tablet = true
    const second = renderHook(() => useResponsivePageSize())
    expect(second.result.current).toBe(14)
    second.unmount()

    // Switch mock to mobile (<768px)
    flags.desktop = false
    flags.tablet = false
    const third = renderHook(() => useResponsivePageSize())
    expect(third.result.current).toBe(10)
    third.unmount()
  })
})
